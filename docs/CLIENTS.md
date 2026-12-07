# Connect your AI client

**Transport:** MCP Streamable HTTP. **URL:** `https://your-worker.example/mcp`. **Authentication:** HTTPS with `Authorization: Bearer <your-mcp-token>` or optional OAuth for ChatGPT.

| Client | Setup and verification |
| --- | --- |
| ChatGPT | Follow the [OAuth setup](OAUTH.md). A private reference deployment has been tested with the native MCP integration; the portable package's OAuth test uses synthetic data. Access to custom apps depends on your plan and workspace. [Official guide](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt) |
| Claude custom connectors | Use the remote URL and set the Bearer header if your connector supports custom request headers. Configuration recipe, not an end-to-end certification. [Official guide](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities) |
| Claude Code | Configure a remote HTTP MCP server with a Bearer header. Keep the token in a secret environment variable or untracked user-level settings. [Official guide](https://code.claude.com/docs/en/mcp) |
| Gemini CLI | Set the MCP server's `httpUrl` and its `Authorization` header. CLI support does not imply support in the Gemini web or mobile app. [Official guide](https://geminicli.com/docs/tools/mcp-server/) |
| OpenAI Codex | Set `url` and `bearer_token_env_var = "MCP_ACCESS_TOKEN"` in user-level MCP settings. [Official guide](https://developers.openai.com/codex/mcp) |
| Other MCP clients | Confirm remote Streamable HTTP and supported authentication before configuring. |

Use the **MCP token**, never the Garmin key, in client configuration. Keep secrets out of prompts and source control. If a browser-based client sends an Origin header that is rejected, do not disable authentication; prefer a client that calls from a back end. Only allow a specific trusted origin if needed. Start by requesting a single known date. Missing metrics are not zeros.
