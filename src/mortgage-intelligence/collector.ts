/**
 * Future collector. It is not enabled and is not an OpenClaw agent.
 * It cannot confirm, publish, read client data or secrets, or collect over the network.
 */
export const MORTGAGE_COLLECTOR = {
  id: "mortgage-collector",
  enabled: false,
  openclaw: false,
  networkCollection: false,
  capabilities: ["prepare_manual_import"],
  denied: [
    "confirm_version",
    "approve_publication",
    "publish_site",
    "read_client_data",
    "read_secrets",
    "read_reviewer_passphrase",
    "community_publish",
    "network_collection",
  ],
} as const;

export function collectorMay(action: string): boolean {
  return (
    MORTGAGE_COLLECTOR.enabled &&
    (MORTGAGE_COLLECTOR.capabilities as readonly string[]).includes(action) &&
    !(MORTGAGE_COLLECTOR.denied as readonly string[]).includes(action)
  );
}
