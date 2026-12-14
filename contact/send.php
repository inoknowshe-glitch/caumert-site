<?php
/* CAUMERT V21.6 inquiry mail endpoint.
 * Requires PHP mail() enabled by the hosting provider. mail() acceptance does not guarantee inbox delivery.
 */
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('X-Content-Type-Options: nosniff');
function reply(int $status, array $data): never { http_response_code($status); echo json_encode($data, JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES); exit; }
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') reply(405, ['sent'=>false,'code'=>'method_not_allowed','message'=>'Only POST is supported.']);
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$host = strtolower(preg_replace('/:\\d+$/', '', $_SERVER['HTTP_HOST'] ?? ''));
if ($origin !== '') {
  $originHost = strtolower((string)parse_url($origin, PHP_URL_HOST));
  $allowed = array_filter([$host, 'caumert.com', 'www.caumert.com']);
  if ($originHost === '' || !in_array($originHost, $allowed, true)) reply(403, ['sent'=>false,'code'=>'origin_rejected','message'=>'Request origin was not accepted.']);
}
$length = (int)($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($length > 50000) reply(413, ['sent'=>false,'code'=>'payload_too_large','message'=>'Inquiry is too large.']);
$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);
if (!is_array($data)) reply(400, ['sent'=>false,'code'=>'invalid_payload','message'=>'Invalid inquiry data.']);
$clean = static function($v, int $max=3000): string {
  $v = is_scalar($v) ? (string)$v : '';
  $v = str_replace(["\r", "\n", "\0"], [' ', ' ', ''], $v);
  $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', ' ', $v) ?? '';
  $v = trim($v);
  if (function_exists('mb_substr')) return mb_substr($v, 0, $max, 'UTF-8');
  return substr($v, 0, $max);
};
if ($clean($data['website'] ?? '', 200) !== '') reply(200, ['sent'=>true,'code'=>'accepted','message'=>'Thank you.']);
// Basic privacy-preserving IP throttle: at most 20 attempts per 15 minutes; stores timestamps only.
$ip = $_SERVER['HTTP_CF_CONNECTING_IP'] ?? ($_SERVER['REMOTE_ADDR'] ?? 'unknown');
$ratePath = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . 'caumert-inquiry-' . substr(hash('sha256', $ip), 0, 24) . '.json';
$rateHandle = @fopen($ratePath, 'c+');
if ($rateHandle) {
  if (flock($rateHandle, LOCK_EX)) {
    $rawRate = stream_get_contents($rateHandle);
    $events = json_decode($rawRate ?: '[]', true);
    if (!is_array($events)) $events = [];
    $now = time();
    $events = array_values(array_filter($events, static fn($t) => is_int($t) && $t > $now - 900));
    if (count($events) >= 20) { flock($rateHandle, LOCK_UN); fclose($rateHandle); reply(429, ['sent'=>false,'code'=>'rate_limited','message'=>'Too many inquiries from this connection. Please use WhatsApp or try again later.']); }
    $events[] = $now;
    rewind($rateHandle); ftruncate($rateHandle, 0); fwrite($rateHandle, json_encode($events)); fflush($rateHandle);
    flock($rateHandle, LOCK_UN);
  }
  fclose($rateHandle);
}
$name = $clean($data['name'] ?? '', 120);
$email = $clean($data['email'] ?? '', 254);
if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) reply(422, ['sent'=>false,'code'=>'validation_failed','message'=>'Please provide your name and a valid email address.']);
$routes = [
 'product_quote' => 'quote@caumert.com',
 'sales_distribution' => 'sales@caumert.com',
 'technical_support' => 'support@caumert.com',
 'export_logistics' => 'export@caumert.com',
 'business_cooperation' => 'stanley@caumert.com',
 'general' => 'info@caumert.com'
];
$type = $clean($data['inquiry_type'] ?? 'product_quote', 64);
$to = $routes[$type] ?? $routes['product_quote'];
$fields = [
 'Inquiry type' => $type,
 'Name' => $name,
 'Company' => $clean($data['company'] ?? ''),
 'Country' => $clean($data['country'] ?? '', 120),
 'Customer email' => $email,
 'WhatsApp / phone' => $clean($data['phone'] ?? '', 120),
 'Product family' => $clean($data['family'] ?? '', 180),
 'Series' => $clean($data['series'] ?? '', 180),
 'Model / part number' => $clean($data['model'] ?? '', 240),
 'Quantity' => $clean($data['quantity'] ?? '', 120),
 'Special requirements' => $clean($data['requirements'] ?? '', 1600),
 'Application details' => $clean($data['message'] ?? '', 5000),
 'Source page' => $clean($data['source'] ?? '', 1000)
];
$body = "CAUMERT WEBSITE INQUIRY\n\n";
foreach ($fields as $key => $value) $body .= $key . ': ' . ($value !== '' ? $value : '-') . "\n";
$subjectText = 'CAUMERT Website Inquiry - ' . ($fields['Model / part number'] ?: $fields['Inquiry type']);
$subject = '=?UTF-8?B?' . base64_encode($subjectText) . '?=';
$from = getenv('CAUMERT_MAIL_FROM') ?: 'info@caumert.com';
if (!filter_var($from, FILTER_VALIDATE_EMAIL)) $from = 'info@caumert.com';
$headers = [
 'From: CAUMERT Website <' . $from . '>',
 'Reply-To: ' . $email,
 'MIME-Version: 1.0',
 'Content-Type: text/plain; charset=UTF-8',
 'X-Mailer: CAUMERT Inquiry Service'
];
if (getenv('CAUMERT_MAIL_DISABLE') === '1') reply(503, ['sent'=>false,'code'=>'mail_disabled_for_test','message'=>'Mail sending is disabled in this test environment. Use WhatsApp or the email draft fallback.']);
if (!function_exists('mail')) reply(503, ['sent'=>false,'code'=>'mail_unavailable','message'=>'The hosting server does not provide PHP mail(). Use WhatsApp or the email draft fallback.']);
$ok = false;
try { $ok = @mail($to, $subject, $body, implode("\r\n", $headers)); } catch (Throwable $e) { $ok = false; }
if (!$ok) reply(503, ['sent'=>false,'code'=>'mail_rejected','message'=>'The server mail service did not accept the message. Use WhatsApp or the email draft fallback.']);
reply(200, ['sent'=>true,'code'=>'accepted_by_host','recipient'=>$to,'message'=>'The hosting mail service accepted the inquiry. Delivery is subject to the host mail configuration.']);
