<?php

declare(strict_types=1);

namespace Omdaa\Api\Resource;

use Omdaa\Api\Client;

/** Omdaa Mail — mailbox lifecycle (/api/v1/mailboxes). JWT required. */
final class MailboxesResource
{
    public function __construct(private Client $client) {}

    public function list(array $params = []): array
    {
        return $this->client->get('/mailboxes', $params);
    }

    public function checkAvailability(array $params): array
    {
        return $this->client->get('/mailboxes/check-availability', $params);
    }

    public function create(array $body): array
    {
        return $this->client->post('/mailboxes', $body);
    }

    public function update(string $id, array $body): array
    {
        return $this->client->patch('/mailboxes/' . rawurlencode($id), $body);
    }

    public function updatePassword(string $id, array $body): array
    {
        return $this->client->patch('/mailboxes/' . rawurlencode($id) . '/password', $body);
    }

    public function remove(string $id): array
    {
        return $this->client->delete('/mailboxes/' . rawurlencode($id));
    }

    public function getCredentials(string $id): array
    {
        return $this->client->get('/mailboxes/' . rawurlencode($id) . '/credentials');
    }

    public function createAppPassword(string $id, array $body = []): array
    {
        return $this->client->post('/mailboxes/' . rawurlencode($id) . '/app-password', $body);
    }

    public function deleteAppPassword(string $id, string $pwId): array
    {
        return $this->client->delete(
            '/mailboxes/' . rawurlencode($id) . '/app-password/' . rawurlencode($pwId)
        );
    }
}
