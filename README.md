# Eventous

[Open Eventous on Vercel](https://eventous.vercel.app)

Eventous is a Web App Development course project for discovering events and booking tickets across Pakistan. Visitors can search by city or category, review ticket prices in PKR and select a quantity. Organizers can submit an event with a poster through [Contact](https://eventous.vercel.app/contact?role=organizer). Administrators review submissions and manage event listings.

The checkout uses Safepay sandbox payments. Demo tickets are for testing only.

## Roles and demo

- Visitors can filter the directory and open an event at `/events/[id]`.
- Users can book through `/booking/[id]` and download a PDF ticket after test checkout.
- Admins manage events and submissions at `/admin`. Under Users, assign a worker to an event.
- Workers open `/worker` to look up tickets and check in attendees for assigned events. This requires the existing Supabase `eventous_staff` function.

## Screenshots

![Event directory](docs/screenshots/events.jpg)


### Account registration
![Registration page in dark mode](docs/screenshots/register.jpg)

### Organizer submission
![Contact page with the organizer form selected](docs/screenshots/organizer.jpg)

## Technology

- Next.js App Router, React, JavaScript, HTML and Tailwind CSS v4 via Turbopack
- Shared navigation and footer in `app/layout.js`, with `next/image` for login artwork and posters
- Supabase Authentication and PostgreSQL
- Safepay sandbox, GitHub and Vercel

## Run locally

Use Node.js 22 LTS, npm and Git. You need access to a configured Eventous Supabase project with its existing schema, policies and storage, plus Safepay sandbox credentials.

```sh
git clone https://github.com/Muhammad-Ahmar-Sajjad/eventous.git
cd eventous
npm ci
```

Create an untracked `.env.local` in the project root. Fill these names with your own configuration. Keep the service role key and Safepay secret on the server.

```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SERVICE_ROLE_KEY=
SAFEPAY_PUBLIC_KEY=
SAFEPAY_SECRET_KEY=
SITE_URL=
```

Set SITE_URL to the local application origin for development and the public HTTPS origin on Vercel. Configure the same variable names in Vercel and redeploy after changes.

```sh
npm run dev
```

Open [localhost:3000](http://localhost:3000). To check a production build, stop the development server and run `npm run build`, then `npm start`.

## Team

Muhammad Ahmar Sajjad, Hassan Gulzar and Abdullah Khan
