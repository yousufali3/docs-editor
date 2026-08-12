import { AuthConfig } from "convex/server";

export default {
  providers: [
    {
      domain: "https://amazing-sheep-66.clerk.accounts.dev",
      applicationID: "convex",
    },
  ]
} satisfies AuthConfig;