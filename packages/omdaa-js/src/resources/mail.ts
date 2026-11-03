/**
 * Omdaa Mail — IMAP/SMTP message ops (/api/v1/mail)
 * Pass mailboxId in query/body as required by the API.
 */

import type { OmdaaClient } from '../client';

export class MailResource {
  constructor(private client: OmdaaClient) {}

  async listFolders(params?: Record<string, string>) {
    return this.client.get('/mail/folders', params);
  }

  async listMessages(params?: Record<string, string>) {
    return this.client.get('/mail/messages', params);
  }

  async getMessage(uid: string, params?: Record<string, string>) {
    return this.client.get(`/mail/messages/${encodeURIComponent(uid)}`, params);
  }

  async getAttachment(uid: string, index: string | number, params?: Record<string, string>) {
    return this.client.get(
      `/mail/messages/${encodeURIComponent(uid)}/attachment/${encodeURIComponent(String(index))}`,
      params,
    );
  }

  async markSeen(uid: string, body?: Record<string, unknown>) {
    return this.client.patch(`/mail/messages/${encodeURIComponent(uid)}/seen`, body);
  }

  async markStarred(uid: string, body?: Record<string, unknown>) {
    return this.client.patch(`/mail/messages/${encodeURIComponent(uid)}/starred`, body);
  }

  async moveMessage(uid: string, body: Record<string, unknown>) {
    return this.client.patch(`/mail/messages/${encodeURIComponent(uid)}/move`, body);
  }

  async deleteMessage(uid: string, params?: Record<string, string>) {
    return this.client.request({
      method: 'DELETE',
      path: `/mail/messages/${encodeURIComponent(uid)}`,
      searchParams: params,
    });
  }

  async send(body: Record<string, unknown>) {
    return this.client.post('/mail/send', body);
  }

  async saveDraft(body: Record<string, unknown>) {
    return this.client.post('/mail/draft', body);
  }

  async setPushWatch(body: Record<string, unknown>) {
    return this.client.post('/mail/push-watch', body);
  }
}
