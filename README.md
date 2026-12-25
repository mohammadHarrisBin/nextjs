# Akira AI

![Akira AI banner](docs/banner.png)

Akira is an AI chat assistant. This repo has a landing page and a chat workspace with conversation history, settings (dark mode, language, font size) and suggested tasks. Replies come from Claude through the Anthropic SDK in a server action.

Live: https://nextjs-three-eta-91.vercel.app/

## Screenshots

![Landing page](docs/screenshots/01-home.jpg)

![Chat workspace](docs/screenshots/02-chat.jpg)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 for the landing page and http://localhost:3000/chat for the chat.

Sending a message needs `ANTHROPIC_API_KEY` in `.env.local`. See `app/(solution)/chat/actions.js`. The model in the code is `claude-3-5-sonnet-20240620`.

## Stack

Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/ui, Anthropic SDK.

## License

MIT
