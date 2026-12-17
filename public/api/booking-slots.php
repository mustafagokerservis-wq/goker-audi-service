<?php
declare(strict_types=1);

date_default_timezone_set('Europe/Istanbul');

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($method !== 'GET' && $method !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'ok' => false,
        'message' => 'Yalnızca GET ve POST istekleri desteklenir.',
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

$dataDir = __DIR__ . '/data';
$dataFile = $dataDir . '/booked-slots.json';

if (!is_dir($dataDir)) {
    @mkdir($dataDir, 0755, true);
}

$dataHtaccess = $dataDir . '/.htaccess';
if (!file_exists($dataHtaccess)) {
    @file_put_contents(
        $dataHtaccess,
        "<IfModule mod_authz_core.c>\n  Require all denied\n</IfModule>\n<IfModule !mod_authz_core.c>\n  Deny from all\n</IfModule>\n"
    );
}

/**
 * Geçmiş tarihleri temizler ve her günün saatlerini tekilleştirip sıralar.
 *
 * @param array<string, mixed> $raw
 * @return array<string, array<int, string>>
 */
function pruneBookedSlots(array $raw, string $todayIso): array
{
    $clean = [];
    foreach ($raw as $dateKey => $slots) {
        if (!is_string($dateKey) || !preg_match('/^\d{4}-\d{2}-\d{2}$/', $dateKey)) {
            continue;
        }
        if ($dateKey < $todayIso || !is_array($slots)) {
            continue;
        }
        $valid = [];
        foreach ($slots as $slot) {
            if (is_string($slot) && preg_match('/^\d{2}:\d{2}$/', $slot)) {
                $valid[] = $slot;
            }
        }
        if (!empty($valid)) {
            $valid = array_values(array_unique($valid));
            sort($valid);
            $clean[$dateKey] = $valid;
        }
    }
    ksort($clean);
    return $clean;
}

/**
 * Seçilen tarihe göre geçerli 30 dakikalık slot listesini döndürür.
 *
 * @return array<int, string>
 */
function getAllowedSlotsForDate(string $dateIso): array
{
    $dt = DateTimeImmutable::createFromFormat('!Y-m-d', $dateIso, new DateTimeZone('Europe/Istanbul'));
    if (!$dt || $dt->format('Y-m-d') !== $dateIso) {
        return [];
    }
    $dayOfWeek = (int)$dt->format('w'); // 0 = Pazar, 6 = Cumartesi
    if ($dayOfWeek === 0) {
        return [];
    }

    $startMinutes = 8 * 60 + 30;
    $endMinutes = ($dayOfWeek === 6) ? (19 * 60 + 30) : (21 * 60 + 30);

    $slots = [];
    for ($m = $startMinutes; $m <= $endMinutes; $m += 30) {
        $slots[] = sprintf('%02d:%02d', intdiv($m, 60), $m % 60);
    }
    return $slots;
}

/**
 * Dosya kilidi altında JSON içeriğini okur.
 *
 * @param resource $fp
 * @return array<string, mixed>
 */
function readLockedJson($fp): array
{
    rewind($fp);
    $contents = stream_get_contents($fp);
    if ($contents === false || trim($contents) === '') {
        return [];
    }
    $decoded = json_decode($contents, true);
    return is_array($decoded) ? $decoded : [];
}

/**
 * Dosya kilidi altında JSON içeriğini atomik biçimde yazar.
 *
 * @param resource $fp
 * @param array<string, array<int, string>> $data
 */
function writeLockedJson($fp, array $data): void
{
    rewind($fp);
    ftruncate($fp, 0);
    $encoded = empty($data)
        ? "{}\n"
        : json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE) . "\n";
    fwrite($fp, $encoded);
    fflush($fp);
}

$todayIso = (new DateTimeImmutable('now', new DateTimeZone('Europe/Istanbul')))->format('Y-m-d');

$fp = @fopen($dataFile, 'c+');
if ($fp === false) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'message' => 'Randevu veri dosyası açılamadı (izinleri kontrol edin).',
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($method === 'GET') {
    flock($fp, LOCK_SH);
    $raw = readLockedJson($fp);
    $booked = pruneBookedSlots($raw, $todayIso);
    flock($fp, LOCK_UN);
    fclose($fp);

    echo json_encode([
        'ok' => true,
        'bookedSlots' => empty($booked) ? new stdClass() : $booked,
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

// POST — Tekil slotu kilitle
$bodyRaw = file_get_contents('php://input');
$payload = is_string($bodyRaw) ? json_decode($bodyRaw, true) : null;

$dateIso = is_array($payload) && isset($payload['date']) && is_string($payload['date'])
    ? trim($payload['date'])
    : '';
$timeSlot = is_array($payload) && isset($payload['time']) && is_string($payload['time'])
    ? trim($payload['time'])
    : '';

$now = new DateTimeImmutable('now', new DateTimeZone('Europe/Istanbul'));
$maxDateIso = $now->modify('+90 days')->format('Y-m-d');

$allowedSlots = getAllowedSlotsForDate($dateIso);
if ($dateIso < $todayIso || $dateIso > $maxDateIso || empty($allowedSlots) || !in_array($timeSlot, $allowedSlots, true)) {
    flock($fp, LOCK_UN);
    fclose($fp);
    http_response_code(400);
    echo json_encode([
        'ok' => false,
        'message' => 'Geçersiz randevu tarihi veya saati.',
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($dateIso === $todayIso) {
    [$h, $m] = array_map('intval', explode(':', $timeSlot));
    $slotMinutes = $h * 60 + $m;
    $nowMinutes = ((int)$now->format('G')) * 60 + ((int)$now->format('i'));
    if ($slotMinutes <= $nowMinutes + 15) {
        fclose($fp);
        http_response_code(400);
        echo json_encode([
            'ok' => false,
            'message' => 'Seçilen saat dilimi geçtiği için randevu oluşturulamadı.',
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }
}

flock($fp, LOCK_EX);
$raw = readLockedJson($fp);
$booked = pruneBookedSlots($raw, $todayIso);

$daySlots = $booked[$dateIso] ?? [];
if (in_array($timeSlot, $daySlots, true)) {
    flock($fp, LOCK_UN);
    fclose($fp);
    http_response_code(409);
    echo json_encode([
        'ok' => false,
        'conflict' => true,
        'message' => 'Bu saat az önce başka bir müşteri tarafından alındı. Lütfen müsait başka bir saat seçin.',
        'bookedSlots' => empty($booked) ? new stdClass() : $booked,
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

$daySlots[] = $timeSlot;
$daySlots = array_values(array_unique($daySlots));
sort($daySlots);
$booked[$dateIso] = $daySlots;
ksort($booked);

writeLockedJson($fp, $booked);
flock($fp, LOCK_UN);
fclose($fp);

echo json_encode([
    'ok' => true,
    'bookedSlots' => $booked,
], JSON_UNESCAPED_UNICODE);
