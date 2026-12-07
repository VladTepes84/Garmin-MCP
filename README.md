# Garmin Connect MCP

Read your Garmin Connect data from an AI chat that supports remote MCP. Bring your own account, your own credentials and your own Worker. No dashboard, no always-on computer. The default setup needs no database; optional OAuth uses Workers KV only for login state.

**Example:** “Read yesterday’s sleep and HRV and summarize my recent swims. Say which metrics are missing.”

![Architecture: AI client to private Worker to Garmin Connect](docs/architecture.svg)

[Guida in italiano](docs/IT.md) · [Client setup](docs/CLIENTS.md) · [Security](SECURITY.md)

## 1. Try it without credentials

Install Node.js 22 or newer and run this command in the downloaded project:

```sh
npm test
```

The core tests use synthetic data, need no npm dependencies, and never contact Garmin. To also check the optional OAuth flow with an in-memory KV substitute, run `npm ci` and `npm run test:oauth`. These checks do not prove a live Garmin connection or support for any specific AI account.

## 2. Deploy your own private-data endpoint

1. Open [Garmin Connect’s Personal API Key settings](https://connect.garmin.com/app/settings/personalApiToken). Review the [Personal API terms and instructions](https://developer.garmin.com/gc-developer-program/personal/personal-api/) and create a revocable key for your own data. Keep it in a password manager.
2. In your own [Cloudflare Workers Free](https://developers.cloudflare.com/workers/platform/pricing/) account, use a unique Worker name in `wrangler.toml`, log in with Wrangler and run:

   ```sh
   npx wrangler@4.170.0 login
   npx wrangler@4.170.0 deploy
   ```

   The project does not need paid infrastructure or an AI API key. Check your Workers plan and the current Free quotas; your chat or AI client may have separate fees.
3. In **Cloudflare → your Worker → Settings → Variables and Secrets**, add these as **Secret**, in **Production**:

   | Secret | What goes there |
   | --- | --- |
   | `GARMIN_API_KEY` | Your personal Garmin key. This stays on your Worker. |
   | `MCP_ACCESS_TOKEN` | A separate random token: 32 random bytes, base64url without padding (43 characters). Save it in your password manager. |

   Do not paste either value into chat, Git, screenshots or shell commands. Until you configure the token, every MCP request is denied. Until you also configure Garmin, no data is fetched.
4. Copy the HTTPS address Wrangler assigned and append **`/mcp`**. Add the URL and the **MCP access token**, never the Garmin key, to a client that accepts a Bearer header. See [client setup](docs/CLIENTS.md).

To smoke-test your deployment on macOS/Linux, run `npm run smoke -- https://your-worker.example/mcp`. The script first verifies that an unauthenticated request is blocked and, if you enter your token at the hidden prompt, checks tool discovery. It does not read health data.

## 3. Connect to ChatGPT with OAuth (optional)

If your ChatGPT account supports custom remote MCP apps, follow the [OAuth setup guide](docs/OAUTH.md). Other MCP clients can keep using the basic Bearer setup.

![Example connection and tool output, using synthetic data](docs/example.svg)

## What it can read

| Tool | Returns |
| --- | --- |
| `garmin_recovery` | Nightly HRV, weekly average and personal baseline fields; sleep duration, score and stages; resting heart rate. Each field is returned only if Garmin supplies it. |
| `garmin_activities` | Up to 20 recent activities in the requested date range. Returned fields can include duration, distance, speed or pace, elevation, heart rate, power, swim metrics and aerobic/anaerobic Training Effect when recorded. |

Each request covers an inclusive date range of **1–28 days**. Activity-heavy periods may need shorter windows because results are capped at **20 activities per request**. Historical comparisons require multiple queries and client-side aggregation; there is no automatic history import.

No GPS coordinates, direct profile identifiers, activity titles, notes, health-data database or training-plan writes. FIT files, strength sets/reps/weights, and matching proprietary readiness or load scores are not implemented. Missing data can reflect Garmin coverage or an API error; it is not zero. Not a medical assessment.

## Verified compatibility

- **ChatGPT:** the private reference deployment returned real Garmin recovery data through the native ChatGPT MCP connection. The portable OAuth setup uses synthetic data in the integration test. Availability depends on your ChatGPT account.
- **Other MCP clients:** the default endpoint supports Streamable HTTP and Bearer authentication. The [client guide](docs/CLIENTS.md) explains how to try it; Claude and Gemini are not certified end to end.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| The client lists no tools | Confirm the HTTPS endpoint ends in `/mcp`, your client supports Streamable HTTP, and authentication has completed. |
| HTTP 401 | For Bearer mode, check the separate MCP token. For OAuth mode, disconnect and reconnect if the session has expired. |
| Tools are listed but data is missing | Check the Garmin key, select a known date with synced data and try a single source. Some metrics depend on device and activity type. |
| Fewer than expected activities | Use a smaller date window. The activity tool does not automatically paginate older records. |

The AI client receives the metrics you request. Review its privacy and data retention settings; the server does not retain health records. This project provides data, not a medical assessment or training prescription.

## Status and scope

Unofficial personal-use integration. Not affiliated with Garmin or any AI provider. The MIT license covers this code, not Garmin APIs, Garmin data, or trademarks. Read [SECURITY.md](SECURITY.md) before deploying or choosing a client.
