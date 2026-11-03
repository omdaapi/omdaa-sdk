/**
 * Omdaa Mail — mailbox lifecycle (/api/v1/mailboxes)
 * Requires JWT (same as dashboard / MCP mail tools).
 */

import type { OmdaaClient } from '../client';

export class MailboxesResource {
  constructor(private client: OmdaaClient) {}

  async list(params?: Record<string, string>) {
    return this.client.get('/mailboxes', params);
  }

  async checkAvailability(params: { localPart: string; domain?: string }) {
    return this.client.get('/mailboxes/check-availability', params as Record<string, string>);
  }

  async create(body: Record<string, unknown>) {
    return this.client.post('/mailboxes', body);
  }

  async update(id: string, body: Record<string, unknown>) {
    return this.client.patch(`/mailboxes/${encodeURIComponent(id)}`, body);
  }

  async updatePassword(id: string, body: Record<string, unknown>) {
    return this.client.patch(`/mailboxes/${encodeURIComponent(id)}/password`, body);
  }

  async remove(id: string) {
    return this.client.delete(`/mailboxes/${encodeURIComponent(id)}`);
  }

  async getCredentials(id: string) {
    return this.client.get(`/mailboxes/${encodeURIComponent(id)}/credentials`);
  }

  async createAppPassword(id: string, body?: Record<string, unknown>) {
    return this.client.post(`/mailboxes/${encodeURIComponent(id)}/app-password`, body);
  }

  async deleteAppPassword(id: string, pwId: string) {
    return this.client.delete(
      `/mailboxes/${encodeURIComponent(id)}/app-password/${encodeURIComponent(pwId)}`,
    );
  }
}
