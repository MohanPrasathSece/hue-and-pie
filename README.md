# Screenshot Replica

Implement exactly the screenshot and nothing else

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c682f124-2a4f-4206-8b41-809dccde8101).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Contact form email (SMTP)

The consultation / enquiry form on the site sends email over SMTP using
`nodemailer`, from the server function in `src/lib/contact.ts`. Configure these
environment variables in your deployment (Vercel → Settings → Environment
Variables) or in a local `.env` file. They are **server-only** — never prefix
them with `VITE_`.

| Variable              | Required | Default                    | Description                                                        |
| --------------------- | -------- | -------------------------- | ------------------------------------------------------------------ |
| `SMTP_PASS`           | Yes      | —                          | SMTP password / Gmail App Password for the sending account.        |
| `SMTP_USER`           | No       | `zyradigitalsofficial@gmail.com` | SMTP username (also used as the `From` address).              |
| `SMTP_HOST`           | No       | `smtp.gmail.com`           | SMTP server host.                                                   |
| `SMTP_PORT`           | No       | `465`                      | SMTP port (`465` = implicit TLS, `587` = STARTTLS).                 |
| `SMTP_SECURE`         | No       | auto (`true` on port 465)  | Set to `false` to disable implicit TLS (use with port `587`).       |
| `CONTACT_TO_EMAIL`    | No       | `praveengorla150@gmail.com` | Inbox that receives form submissions.                              |
| `CONTACT_FROM_NAME`   | No       | `Hue & Pie Website`        | Friendly name shown on the sent email.                             |
| `SMTP_DEBUG`          | No       | `false`                    | Set to `true` to dump the raw SMTP protocol (includes auth tokens). |

### Using Gmail

Gmail requires an **App Password** (regular account passwords are rejected).
Enable 2-Step Verification on the account, then create an App Password at
<https://myaccount.google.com/apppasswords> and set it as `SMTP_PASS`.

> **Runtime note:** SMTP needs a Node.js server runtime (e.g. Vercel Node
> functions). It will not work on edge / Cloudflare Workers-style runtimes, so
> deploy the server bundle to a Node runtime.

If `SMTP_PASS` is not set, the form does not fail silently — it shows the visitor
an inline error with a `mailto:` fallback to `praveengorla150@gmail.com`.

### Delivery diagnostics

Each submission logs full SMTP details (host, port, TLS mode, sender, recipient,
subject, verification result, message id, server response, accepted/rejected
addresses and any error) to the **server terminal** via `console.log`. The same
diagnostics object is returned to the browser, so the **browser console** prints
it as well (see `src/lib/contact.ts` and `src/components/ConsultationDialog.tsx`).
The password is always masked in these logs.

