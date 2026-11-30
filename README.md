# Car Park Shading

Premium shade and shelter solutions website for Car Park Shading, based in Mabopane / Rosslyn, Pretoria and serving customers nationwide.

## Development

```bash
npm install
npm run dev
```

The site uses locally hosted CPS imagery and footage from `public/images/` and `public/videos/`. Run `npm run lint` and `npm run build` before deployment.

## Quote delivery

The quote form validates submissions on the client and server. Configure one delivery option in the deployment environment:

- Resend: `RESEND_API_KEY`, `QUOTE_TO_EMAIL`, and optionally `QUOTE_FROM_EMAIL` (use a sender domain verified with Resend).
- Webhook: `QUOTE_WEBHOOK_URL` pointing to an HTTPS endpoint that accepts the quote JSON payload.

If delivery is not configured or the provider is unavailable, the form displays an error and asks the customer to call or WhatsApp instead of showing a false success.
