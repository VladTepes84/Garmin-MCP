# Personal API coverage

**Scope:** 28 official read-only API endpoints, Garmin Connect Personal API Swagger 1.0.0. Documentation checked 7 December 2026. A listed endpoint is implemented, not an assurance of live availability or field coverage for every Garmin device. This is not a Garmin Business integration.

- **Activity (6):** activity types, detail, performed workouts, paginated activity search, original FIT download, wellness activity summaries.
- **Health (19):** heart-rate zones, fitness age, weight goals, day HRV, range HRV, VO₂max, nutrition, day sleep, range sleep, hydration, steps, stress, daily wellness summary, range daily wellness summaries, all weight entries, range weight summary, Body Battery, SpO₂ and daily heart-rate sample data.
- **Women's health (2):** cycle summary and detailed cycle day, only by direct request. No background collection.
- **Profile (1):** profile settings with direct identifiers omitted.

The new tools are additive: `garmin_capabilities` lists the catalog and accepted parameters; `garmin_personal_data` selects one read-only dataset; `garmin_swim_details` reads a pool swim by Garmin activity identifier. The original `garmin_recovery` and `garmin_activities` keep their behavior. The API key exchange is internal and never exposed as a tool. No unofficial endpoints are used.

Example arguments:

```json
{"dataset":"activity_search","parameters":{"startDate":"2025-01-03","endDate":"2025-01-03","activityType":"swimming","start":0,"limit":20}}
```

```json
{"activityId":12345,"section":"activeLengths","offset":0,"limit":50}
```

Use a returned activity identifier, not the example ID, on your own deployment. For the swim total use section `summary`; for pauses use `restIntervals`; separate timer stops are listed as `timerEvents`. The time attributed to active lengths uses the FIT timer field when present (elapsed-time fallback); pace uses only lengths with both time and a valid pool distance. Idle lengths are counted separately. Missing or ambiguous lengths are not silently filled. For JSON charts such as `heartRateValues`, use the section selector and offset/limit. Garmin activity pagination uses the inner parameters `start` and `limit`, with `garminPage.nextStart` provided when a further page might exist. Paginators have bounds, and older ranges may require separate requests.

## Privacy and validation gates

- Endpoints target only the fixed Garmin origin. No arbitrary URLs, no location search filters or raw payloads. Scoped requests discard raw route coordinates, account identifiers, notes and media before returning results. Sensitive wellness categories are available only to the authenticated user and only when requested. Your chat client may retain the data returned to it.
- Original activity ZIP/FIT has bounded input, one FIT file, and integrity checking. No raw file is returned or stored by the Worker. Very large activities may exceed limits or the chosen Cloudflare plan’s runtime limits; this was not benchmarked on all devices.
- To validate the replacement, set up a **separate private preview Worker** with its own tokens and optional OAuth KV. Run local tests with `npm ci && npm test && npm run test:oauth`. Validate live only against the owner's authorized data. Start with one pool swim, compare the distance and values against Garmin Connect, then verify availability and units on other documented endpoints. Keep secrets out of the repo, chat and logs.
- Do not interpret Training Readiness or Training Status as supported merely because a different Garmin integration or the official Connect app displays them. Unavailable data is not zero.

Sources: [Personal API Swagger](https://developer.garmin.com/gc-developer-program/personal/swagger-docs), [Garmin's Personal API client](https://github.com/garmin/connect-personal-api-python), [Garmin FIT activity decoder cookbook](https://developer.garmin.com/fit/articles/cookbook/decoding_activity_files.html).
