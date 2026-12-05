# Ezaha — provider dashboard

Ezaha (إزاحة) is a Saudi app for renting waste containers: a customer asks for
a container for rubble, house or restaurant waste, nearby providers send an
offer, and the provider delivers the container and picks it up when the rental
ends. This repo is the dashboard the container companies use to run that side:
their fleet, incoming requests, offers, deliveries, pickups and payouts.

**Live demo:** https://ezaha.framecasts.com — the dashboard runs on mock data,
so press *Log in* on the login screen (any name and password work).

| Orders | Order details |
| --- | --- |
| ![Orders](docs/orders.jpg) | ![Order details](docs/order.jpg) |

| Login | Arabic (RTL) |
| --- | --- |
| ![Login](docs/login.jpg) | ![Containers in Arabic](docs/containers-ar.jpg) |

## What's inside

- **My containers** — the provider's fleet by size (6, 10~12, 20 and 30 yards):
  dimensions, capacity, how many are available and three photos each. Add a
  new size, edit counts and replace photos.
- **Orders** in six tabs: search, today, active, pending, history and pickup
  requests, with search by order ID / name / phone, filters by status, size
  and date range, sorting and pagination.
- **Order details** with the action for each stage:
  - new request → send a price offer or reject it
  - paid → mark as delivered
  - early pickup or final date reached → set completed or send a pickup date
  - invoice with VAT and payment details once the customer has paid
- **Notifications** grouped by today, yesterday and older.
- **Payments** — transfers to the provider's bank account and the total.
- **My account** — company info, overall rating and customer reviews, and a
  "request an edit" flow for name, phone and password.
- English and Arabic with full RTL, and a dark mode.

## Stack

React 17, React Router 5, Tailwind CSS, Semantic UI React, Formik + Yup, axios.

## Running locally

```bash
npm install
cp .env.example .env
npm start
```

Opens on http://localhost:3000.

### Mock API

By default every request is answered by `src/mocks/adapter.js`, an axios
adapter that returns the same shapes as the real backend (`src/mocks/data.js`,
generated from a fixed seed so it's the same on every load). Dates are placed
relative to today, so the "today" and pickup tabs always have rows. Text comes
back in the language from the `Accept-Language` header, like the real API, and
actions such as sending an offer or marking an order delivered update the
in-memory data, so the order moves to the next stage.

To point the dashboard at a real server:

```env
REACT_APP_USE_MOCKS=false
REACT_APP_DEV_URL=http://localhost:5000/api
REACT_APP_SERVER_URL=https://api.example.com/api
```

## Deploying

The demo is a static build served by nginx in a container behind Caddy:

```bash
./deploy/deploy.sh
```

It builds locally, ships `build/` to the server, rebuilds the container and
publishes it on `ezaha.framecasts.com`. A regular multi-stage `Dockerfile` is
included too if you'd rather build on the server.

## Project layout

```
src/
  pages/             routes: auth, containers, orders, notifications, payments, account
  component/         page sections and shared UI (sidebar, tables, order modals)
  layouts/           app, auth, edit-info and payment shells
  mocks/             fake API used for the demo
  localization/      English and Arabic strings
  lib/               useAxios, useFilter, useLocalStorage helpers
  api.js, routes.js  endpoint and route maps
```
