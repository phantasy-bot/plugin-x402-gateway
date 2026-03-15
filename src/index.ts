import { BasePlugin, type PluginTool } from "@phantasy/agent/plugins";

export class X402GatewayPlugin extends BasePlugin {
  name = "x402-gateway";
  version = "2.0.0";
  description = "x402 payment-gateway plugin for Phantasy businesses.";

  protected displayName = "X402 Gateway";
  protected category = "commerce";
  protected tags = ["x402","payments","gateway","commerce"];
  protected permissions = ["internet"];
  protected workspace = "business" as const;
  protected extensionKind = "integration" as const;
  protected adminSurface =   {
    "tabId": "x402-gateway",
    "label": "X402 Gateway",
    "section": "business",
    "workspace": "business",
    "kind": "generic",
    "keywords": [
      "x402",
      "payments",
      "gateway",
      "commerce"
    ]
  } as const;
  protected configSchema =   {
    "type": "object",
    "properties": {
      "enabled": {
        "type": "boolean",
        "default": true
      }
    }
  };

  getTools(): PluginTool[] {
    return [];
  }
}

export default X402GatewayPlugin;
