# Optional ChatGPT OAuth setup

Use this route if your ChatGPT account can add custom remote MCP apps. The default Worker works without OAuth or KV for clients with Bearer authentication.

1. Complete [the basic deployment](../README.md#2-deploy-your-own-private-data-endpoint). Use a dedicated Worker if you do not want to change an existing deployment.
2. Run `npx wrangler@4.170.0 kv namespace create OAUTH_KV`. Copy `wrangler.oauth.example.toml` to `wrangler.oauth.toml`. Enter your own namespace ID, Worker name and exact HTTPS origin (no path or trailing slash). Leave the public-fetch compatibility flag enabled. The local configuration is ignored by Git.
3. Run `npm ci`, then `npx wrangler@4.170.0 deploy --config wrangler.oauth.toml`. Existing secrets remain available if the deployment uses the same Worker name. In the Cloudflare dashboard, add a third independent **Secret**, `OAUTH_PAIRING_CODE`, in the same format as `MCP_ACCESS_TOKEN`. Do not reuse the Garmin key or an access token.
4. In ChatGPT's custom-app setup, use the Worker URL ending in `/mcp`, choose OAuth and follow the authorization link. Check that the pairing page is on your own Worker before entering **only** the pairing code. Approve the `garmin:read` scope.
5. Check that all five tools are available. Call `garmin_capabilities` to confirm that the catalog lists 28 endpoints. Then ask for one recovery metric on a date with a known record. Authentication success is distinct from Garmin returning the requested metric.

The OAuth entry point implements authorization code with S256 PKCE, constrained ChatGPT callbacks, discovery and compatible registration. KV holds authorization state, not Garmin metrics. Bearer clients keep working. To revoke access, disconnect the client and invalidate authorization state; if unsure, redeploy with a **new empty KV namespace**, rotate pairing code and Bearer token, and revoke the Garmin key if it may have been exposed. Changing just the pairing code does not invalidate existing grants.

Hosting can fit within Cloudflare Free quotas; Garmin access and the AI client have separate terms and eligibility.
