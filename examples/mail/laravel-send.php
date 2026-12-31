<?php
/**
 * Laravel facade usage (snippet — run inside a Laravel app with omdaa/omdaa-laravel installed).
 *
 * .env: OMDAA_API_KEY=...
 * php artisan tinker < examples/mail/laravel-send.php  # or paste into a route
 */
// @codeCoverageIgnoreStart
if (!class_exists(\Omdaa\Laravel\Facades\Omdaa::class)) {
    fwrite(STDERR, "Install omdaa/omdaa-laravel in a Laravel app to run this example.\n");
    exit(1);
}

use Omdaa\Laravel\Facades\Omdaa;

$mailboxId = getenv('OMDAA_MAILBOX_ID') ?: 'YOUR_MAILBOX_ID';
$res = Omdaa::mail()->send([
    'mailboxId' => $mailboxId,
    'to' => [getenv('OMDAA_MAIL_TO') ?: 'recipient@example.com'],
    'subject' => 'Laravel + Omdaa Mail',
    'text' => 'Sent via Omdaa facade',
]);
var_export($res);