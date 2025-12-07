## AI vs Cost: Why This Runs Fully Client-Side

GlassForge is designed to feel like an AI-powered UI generator without forcing
you (or me) to pay inference costs for every single demo run.

Under the hood, the current implementation uses a lightweight, client-side
classifier that maps the prompt text to one of a few predefined templates:

- `finance`
- `weather`
- `crypto`
- `fitness`

This keeps:

- **Latency** near zero (no network round-trips)
- **Cost** at exactly **$0** (no API usage)
- **Complexity** low (no env vars or backend deps required to run the demo)

If I ever want to turn this into a truly AI-driven generator, the path is
already sketched out:

- `app/api/generate-card/route.ts` shows how to call OpenAI's API to classify
  the prompt into a template id.
- The frontend `handleGenerate` handler is written to easily swap between
  the local keyword-based classifier and a server-side model call.

For the purpose of this portfolio piece, I chose to keep the default demo
completely free and frictionless to run, and documented the OpenAI integration
path instead of enabling it by default.
