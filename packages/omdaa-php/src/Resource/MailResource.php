<?php

declare(strict_types=1);

namespace Omdaa\Api\Resource;

use Omdaa\Api\Client;

/** Omdaa Mail — message ops (/api/v1/mail). JWT required. */
final class MailResource
{
    public function __construct(private Client $client) {}

    public function listFolders(array $params = []): array
    {
        return $this->client->get('/mail/folders', $params);
    }

    public function listMessages(array $params = []): array
    {
        return $this->client->get('/mail/messages', $params);
    }

    public function getMessage(string $uid, array $params = []): array
    {
        return $this->client->get('/mail/messages/' . rawurlencode($uid), $params);
    }

    public function markSeen(string $uid, array $body = []): array
    {
        return $this->client->patch('/mail/messages/' . rawurlencode($uid) . '/seen', $body);
    }

    public function markStarred(string $uid, array $body = []): array
    {
        return $this->client->patch('/mail/messages/' . rawurlencode($uid) . '/starred', $body);
    }

    public function moveMessage(string $uid, array $body): array
    {
        return $this->client->patch('/mail/messages/' . rawurlencode($uid) . '/move', $body);
    }

    public function deleteMessage(string $uid): array
    {
        return $this->client->delete('/mail/messages/' . rawurlencode($uid));
    }

    public function send(array $body): array
    {
        return $this->client->post('/mail/send', $body);
    }

    public function saveDraft(array $body): array
    {
        return $this->client->post('/mail/draft', $body);
    }

    public function setPushWatch(array $body): array
    {
        return $this->client->post('/mail/push-watch', $body);
    }
}
