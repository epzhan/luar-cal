# Lunar Calendar Frontend

Next.js App Router frontend for the Lunar Calendar API.

## Run locally

```sh
npm install
npm run dev
```

By default, the app requests `http://localhost:5012`. Set
`NEXT_PUBLIC_API_BASE_URL` to the backend origin when it runs elsewhere, for
example:

```sh
NEXT_PUBLIC_API_BASE_URL=https://api.example.com npm run dev
```

The calendar page displays the Zhai Ten, Shuo-Wang, and Guan Yin observances
for the selected year. The iCal exports page downloads the selected year's
calendar directly from the matching backend endpoint.
