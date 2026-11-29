export type Probe = {
  label: string;
  permission: string;
  tool: string;
  args: Record<string, unknown>;
};

/** Maps catalog permissions to safe read-mostly MCP probes */
export const PROBES: Probe[] = [
  { label: 'Health', permission: '(any)', tool: 'get_health', args: {} },
  { label: 'Sessions list', permission: 'sessions:read', tool: 'list_sessions', args: {} },
  { label: 'Contacts', permission: 'contacts:read', tool: 'list_contacts', args: {} },
  { label: 'Webhooks', permission: 'webhooks:manage', tool: 'get_webhook_config', args: {} },
  { label: 'Integrations', permission: 'integrations:manage', tool: 'list_integrations', args: {} },
  { label: 'Dashboard stats', permission: 'dashboard:read', tool: 'get_account_stats', args: {} },
  { label: 'Geo links', permission: 'dashboard:read', tool: 'list_geo_links', args: { limit: 1 } },
  { label: 'Templates list', permission: 'messages:send', tool: 'list_message_templates', args: { limit: 1 } },
  { label: 'Mail list', permission: 'messages:send', tool: 'list_mailboxes', args: {} },
];