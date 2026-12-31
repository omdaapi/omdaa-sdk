#!/usr/bin/env php
<?php
/**
 * Send plain-text mail via omdaa/omdaa-php
 * composer install in packages/omdaa-php first.
 */
declare(strict_types=1);

$apiKey = getenv('OMDAA_API_KEY') ?: '';
$mailboxId = getenv('OMDAA_MAILBOX_ID') ?: '';
if ($apiKey === '' || $mailboxId === '') {
    fwrite(STDERR, "Set OMDAA_API_KEY and OMDAA_MAILBOX_ID.\n");
    exit(1);
}

require __DIR__ . '/../../packages/omdaa-php/vendor/autoload.php';

use Omdaa\Api\OmdaaClient;

$client = new OmdaaClient($apiKey);
$to = getenv('OMDAA_MAIL_TO') ?: 'recipient@example.com';

try {
    $res = $client->mail()->send([
        'mailboxId' => $mailboxId,
        'to' => [$to],
        'subject' => 'Omdaa Mail test',
        'text' => 'Hello from examples/mail/send-text.php',
    ]);
    echo json_encode($res, JSON_PRETTY_PRINT) . "\n";
} catch (Throwable $e) {
    fwrite(STDERR, $e->getMessage() . "\n");
    exit(1);
}