# Garmin Connect MCP 0.3.0

Read your Garmin Connect data from an AI chat that supports remote MCP. Bring your own account, your own credentials and your own Worker. No dashboard, no always-on computer. The default setup needs no database; optional OAuth uses Workers KV only for login state.

**Example:** “Read yesterday’s sleep and HRV and summarize my recent swims. Say which metrics are missing.”

![Architecture: AI client to private Worker to Garmin Connect](docs/architecture.svg)

[Guida in italiano](docs/IT.md) · [Client setup](docs/CLIENTS.md) · [Security](SECURITY.md)

## 1. Try it without credentials

Install Node.js 22 or newer and run this command in the downloaded project:

```sh
npm ci
npm test
npm run test:oauth
```

The core tests use synthetic responses and FIT fixtures and never contact Garmin. The OAuth tests use an in-memory KV substitute.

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
| `garmin_capabilities` | Catalog of all 28 documented read-only Personal API endpoints, plus supported parameters and limits. |
| `garmin_personal_data` | One selected dataset at a time: activities, sleep, HRV, heart rate, Body Battery, stress, VO₂max, SpO₂, nutrition, hydration, weight and more. Date and paging limits vary. |
| `garmin_swim_details` | Pool lengths, active pace, recorded rests and timer events in separate views. |

The two original tools still cover **1–28 days** per call, with at most **20 activities** through `garmin_activities`. Use `garmin_personal_data` with `activity_search` to page through larger results. See [the full API catalog and swim examples](docs/PERSONAL-API.md).

No GPS coordinates, direct profile identifiers, activity titles, notes, health-data database or training-plan writes. The FIT reader extracts recorded swim lengths and session, lap, record, event and strength data where present. Recorded idle intervals are shown separately; missing pauses are not inferred. It does not expose raw FIT files. Matching proprietary readiness scores are not implemented. Missing data can reflect Garmin coverage or an API error; it is not zero. Not a medical assessment.

## Example chats

These English chat mockups use **synthetic data**. They illustrate the kinds of answers you can get, not screenshots of a live account or proof that every Garmin metric is available. The [compatibility notes](#verified-compatibility) describe what was actually tested.

### Morning recovery

![Simulated Garmin chat showing sleep, overnight HRV and resting heart rate](docs/screenshots/recovery.svg)

### Pool swim: active pace versus rests

![Simulated Garmin chat showing pool lengths, active pace and recorded rests as separate values](docs/screenshots/pool.svg)

### Remote connection

![Simulated ChatGPT tool discovery through a self-hosted Cloudflare Worker](docs/screenshots/cloud.svg)

## Verified compatibility

- **ChatGPT:** a reference deployment was verified in ChatGPT with live Garmin data; discovery listed 28 endpoints. The FIT parser was also tested with a real pool activity. Not every endpoint has been verified with live records. The public OAuth integration tests use synthetic data. Availability depends on your ChatGPT account.
- **Other MCP clients:** the default endpoint supports Streamable HTTP and Bearer authentication. The [client guide](docs/CLIENTS.md) explains how to try it; Claude and Gemini are not certified end to end.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| The client lists no tools | Confirm the HTTPS endpoint ends in `/mcp`, your client supports Streamable HTTP, and authentication has completed. |
| HTTP 401 | For Bearer mode, check the separate MCP token. For OAuth mode, disconnect and reconnect if the session has expired. |
| Tools are listed but data is missing | Check the Garmin key, select a known date with synced data and try a single source. Some metrics depend on device and activity type. |
| Fewer than expected activities | Use a smaller date window. Use the paginated activity search for longer histories. |

The AI client receives the metrics you request. Review its privacy and data retention settings; the server does not retain health records. This project provides data, not a medical assessment or training prescription.

## Status and scope

Unofficial personal-use integration. Not affiliated with Garmin or any AI provider. The MIT license covers this code, not Garmin APIs, Garmin data, or trademarks. Read [SECURITY.md](SECURITY.md) before deploying or choosing a client.
