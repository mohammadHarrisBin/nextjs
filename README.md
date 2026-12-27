# Akira AI

![Akira AI banner](docs/banner.png)

Akira is an AI chat assistant. This repo has a landing page (`/`) and a chat workspace (`/chat`) with conversation history, settings (dark mode, language, font size) and suggested tasks. Replies come from Claude through the Anthropic SDK in a server action.

## Screenshots

![Landing page](docs/screenshots/01-home.jpg)

![Chat workspace with a demo reply](docs/screenshots/02-chat.jpg)

## Chat works without a key now

Before, sending a message with no `ANTHROPIC_API_KEY` threw an error and the chat died. Now:

- With no key, the server action returns a clear demo reply that repeats your question and says how to turn on live answers. The workspace stays usable: history, settings and suggested tasks all work.
- If the model call fails (bad key, retired model, network), the action logs the error and returns the same friendly demo reply instead of crashing the page.
- The model id is `ANTHROPIC_MODEL` (default `claude-sonnet-4-5`). The old hard-coded `claude-3-5-sonnet-20240620` is retired.
- The input clears after sending, empty messages are ignored, and the header avatar is a real local SVG instead of a missing `/placeholder.svg`.
- The missing `/placeholder-user.jpg` is gone: user and testimonial avatars now use their initials, so the browser console has no 404.
- Page title and description are set to Akira (they said "Create Next App"), and the leftover "ChatGPT" labels are gone.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 for the landing page and http://localhost:3000/chat for the chat.

For live replies, add to `.env.local`:

```env
ANTHROPIC_API_KEY=your_key
# optional
ANTHROPIC_MODEL=claude-sonnet-4-5
```

## Hosting

Akira is a Next.js server app (a server action calls Claude), so it needs a Node host. The repo has a one-click Render blueprint (`render.yaml`): a free Node web service in Singapore. No env vars are needed for demo mode.

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/mohammadHarrisBin/nextjs)

Render asks you to sign in with GitHub, then builds and starts the app for you. The free plan sleeps after 15 minutes idle, so the first load can take about a minute. Add `ANTHROPIC_API_KEY` in the Render dashboard to turn on live Claude replies.

Vercel works too if you prefer it: import the repo, no env vars needed for demo mode.

## Stack

Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/ui, Anthropic SDK.

## License

MIT
