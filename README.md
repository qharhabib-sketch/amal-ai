# AMAL AI

A responsive installable web app (PWA) starter for iPhone, Android/Samsung, and desktop.

## Included
- Responsive chat interface
- Server-side OpenAI Responses API connection
- Kurdish Badini-oriented assistant instructions, plus Arabic and English UI choices
- Browser speech recognition and text-to-speech when supported by the device/browser
- PWA manifest and offline-cached app shell

## What is not automatically included
This project is not yet deployed to a public URL or installed as a native App Store / Google Play app. A real AI connection requires an API key and a running server. API usage may incur charges. Browser speech support and Kurdish voice availability vary by device and browser. Offline mode caches the interface only; online AI answers require internet.

## Run locally
1. Install Node.js 20 or newer.
2. In this folder, run `npm install`.
3. Copy `.env.example` to `.env`.
4. Put your secret API key in `.env` as `OPENAI_API_KEY=...`. Never put it in frontend files or share it publicly.
5. Run `npm start`.
6. Open `http://localhost:3000`.

## Deploy
Deploy this folder to a Node.js hosting provider that supports environment variables and HTTPS. Set `OPENAI_API_KEY`, optionally `OPENAI_MODEL`, and `PORT` in the provider's server settings. Then open the HTTPS URL on the phone and choose “Add to Home Screen” (iPhone Safari) or “Install app” (supported Android browsers).

## API
The backend uses the OpenAI Responses API. See the official [API quickstart](https://platform.openai.com/docs/quickstart).


## AMAL AI deployment note
Set `OPENAI_MODEL` to a model name available to your API account. The project intentionally does not guess a model name. The site must be deployed to a Node.js host with HTTPS and a valid API key before cloud AI chat works.
