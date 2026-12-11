# Rezha's Assistant (stage 6)

A floating chat widget on every public page (`src/components/chat-widget.tsx`; `/ask` redirects to `/#chat`, which opens it). It is a chat grounded in this site's own content: profile, CV, projects and published posts are sent to the model as JSON in the system prompt (`src/lib/chat-rules.ts`). The content is small, so there is no vector store; edit the content files and the assistant knows it on the next deploy.

- `POST /api/chat` validates the history (12 messages, 1000 chars each), rate-limits 20 questions per IP per 10 minutes, and streams the answer as plain text.
- The model runs on the self-hosted LiteLLM gateway (OpenAI-compatible, on the private network). Nothing is stored.

## Turn it on

In the LiteLLM admin UI, create a virtual key for this site, limited to one model, with a budget and an RPM limit. Then add three lines to `/opt/stacks/rezhanoe-web/.env` on the Docker host and run `docker compose up -d`:

```sh
LLM_URL=http://<docker-host-lan-ip>:4000
LLM_MODEL=minimaxai/minimax-m3.1-flash   # answers in seconds; some models on the gateway take minutes
LLM_API_KEY=<the virtual key>
```

Without them the page shows "The assistant is offline right now."
