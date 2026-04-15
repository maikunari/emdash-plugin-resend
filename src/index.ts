import type { PluginDescriptor } from "emdash";

export function emdashResend(): PluginDescriptor {
  return {
    id: "emdash-resend",
    version: "0.2.0",
    capabilities: ["email:provide", "network:fetch"],
    allowedHosts: ["api.resend.com"],
    entrypoint: "emdash-plugin-resend/sandbox",
    format: "standard",
    options: {},
    adminPages: [{ path: "/settings", label: "Resend", icon: "email" }],
  };
}

export default emdashResend;
