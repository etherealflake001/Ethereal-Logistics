# Ethereal Logistics

Logistics website with customer accounts, a staff dashboard, price quotes, Paystack checkout and public parcel tracking.

Next.js (App Router) + TypeScript + Tailwind CSS v4 + Prisma + PostgreSQL.

## What is included

- Home, quote and booking page, customer sign-up and login, customer dashboard
- Staff dashboard that lists every shipment and updates its status
- Price = base fee + a city rate for the first 25 km + a cheaper long-distance rate after that + a rate per kg, multiplied by the service. The rates are demo values in `src/lib/pricing.ts`
- Paystack checkout (card and bank transfer) with a signed, verified, duplicate-safe webhook
- Public tracking page with a status timeline
- Riders: staff create rider accounts and assign shipments; riders get a phone page for their jobs
- Live map: a rider shares their phone's location and the customer's tracking page shows a moving pin

Not included yet: WhatsApp/SMS updates, invoices, analytics.

## Easiest route: no commands on your computer

The build step creates the database tables by itself, so you can do everything from the websites.

1. **Database:** sign up at neon.tech, create a project, switch **Connection pooling** off, and copy the connection string (it starts with `postgresql://`).
2. **GitHub:** create a new repository and upload the contents of this folder.
3. **Vercel:** sign in with GitHub, import the repository, and add these environment variables: `DATABASE_URL`, `SESSION_SECRET`, `PAYSTACK_SECRET_KEY`, `STAFF_ACCESS_CODE`. Then press Deploy. You do not need `APP_URL` on Vercel.
4. **Paystack:** copy your Vercel address, then paste `https://YOUR-SITE.vercel.app/api/webhooks/paystack` into the Test Webhook URL box and save.

The build runs `prisma db push` on every deploy. That is fine for a demo. Use proper Prisma migrations for a real client.

## Run it locally

You need Node.js 20.9 or newer and a PostgreSQL database. A free Neon or Supabase database works.

```bash
npm install
cp .env.example .env     # then fill in the values
npm run db:push          # creates the tables
npm run db:seed          # optional: creates staff@ethereal.test (password ChangeMe123!)
npm run dev
```

Open http://localhost:3000.

## Environment variables

| Name | What it is |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string |
| `SESSION_SECRET` | Long random string (`openssl rand -base64 32`) |
| `PAYSTACK_SECRET_KEY` | Paystack **test** secret key (`sk_test_...`) |
| `APP_URL` | Public site URL, no trailing slash |
| `STAFF_ACCESS_CODE` | Code staff enter when registering. `001` is for testing only. |
| `GEOCODE_COUNTRY` | Country code used to look up addresses (default `ng`) |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID (optional, turns on Continue with Google) |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret (optional) |

## Google sign-in

Login and register pages have a **Continue with Google** button.

1. In console.cloud.google.com create a project, then APIs & Services > OAuth consent screen (External). Add your Gmail as a test user while the app is in Testing.
2. Credentials > Create credentials > OAuth client ID > Web application.
3. Authorised JavaScript origins: your Vercel URL and `http://localhost:3000`.
4. Authorised redirect URIs: `https://YOUR-SITE.vercel.app/api/auth/google/callback` and `http://localhost:3000/api/auth/google/callback`.
5. Add `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in Vercel (Settings > Environment Variables) and redeploy.

How it behaves:

- New Google sign-ups are always customers. Staff still register with the staff code.
- If the Google email already has an account, the two are linked and the account keeps its role (customer, staff or rider).
- Only Google emails that Google reports as verified are accepted.
- Google-only accounts have no password, so email login tells them to use Google.
- The deploy runs `prisma db push`, which makes `passwordHash` optional and adds a `googleId` column. Nothing is deleted.
- The redirect URI uses `APP_URL` if it is set, otherwise the address the visitor used. It must match Google's list exactly.

## Staff accounts

Register at `/register` and enter the staff code. Staff land on `/staff`. Customers leave the code empty.

## Test a payment

1. Expose your local site with a tunnel, e.g. `ngrok http 3000`.
2. In the Paystack dashboard (test mode), open Settings, then API Keys & Webhooks, and set the test webhook URL to `https://YOUR-TUNNEL/api/webhooks/paystack`.
3. Book a delivery, choose Pay, and use a Paystack test card (see Paystack's test card docs).
4. The success page updates to "Payment received" once the webhook arrives.

A shipment only becomes paid through the webhook. The success page never marks anything as paid.

## Riders and the live map

1. Log in as staff, open `/staff`, and use **Add a rider** (name, email, starting password).
2. In the table, choose a rider for a paid shipment and select **Assign**.
3. The rider logs in on their phone with the same login page and lands on **My jobs**.
4. The rider sets the status to **Picked up**, then taps **Start sharing location** and keeps the screen open.
5. The customer's tracking page now shows the map and the moving red dot, updating every 5 seconds.

Riders can install it like an app: open the site in Chrome (Android) or Safari (iPhone) and choose Add to Home Screen.

Things to know:

- Phone location only works on HTTPS. Test on the deployed Vercel site or through an ngrok link, not `http://192.168...`.
- Phones may pause location when the screen is locked, especially iPhones. The app asks the phone to keep the screen on.
- The pin is only visible while the status is Picked up, In transit or Out for delivery.
- Anyone with a tracking ID can see the map, so treat the ID like a password.
- Map tiles come from the free OpenStreetMap server, which is fine for testing. Use a paid tile provider (MapTiler, Mapbox) for a busy live site.

## Updating from the first zip

Run `npm install` and `npm run db:push` again. Existing shipments keep working, but only new bookings have map coordinates for pickup and drop-off.

## Deploy to Vercel

1. Push this folder to GitHub and import the repo in Vercel.
2. Add the same environment variables. Set `APP_URL` to your Vercel URL.
3. Run `npm run db:push` once against the production database.
4. Set the Paystack webhook URL to `https://YOUR-SITE/api/webhooks/paystack`.

## Before a real client uses it

- Change `STAFF_ACCESS_CODE` and the seed password.
- Set real rates in `src/lib/pricing.ts` and real company details in `src/lib/company.ts` (the email is still a placeholder).
- Switch to Paystack live keys only after a full test payment works.
- Distance is an estimate (straight line x 1.3) from free OpenStreetMap geocoding. Replace `src/lib/distance.ts` with Google Maps for real road distance.
- Some photos in `public/images` have stock-site watermarks or other companies' logos. That is fine for a private demo, but replace them with your own or licensed photos before a public launch.
