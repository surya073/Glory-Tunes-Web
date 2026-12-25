# Glory Tunes website

React + TypeScript + Vite + Tailwind CSS, with a small Node server that emails inquiries over SMTP.

## Run

```
npm install
npm run dev      # development, http://localhost:5173
npm run build    # type-check and build into /dist
npm start        # serve /dist and the inquiry endpoint, http://localhost:8080
```

Browsers cannot send SMTP mail, so the site needs `npm start` (or any host that runs Node 22+) for the forms to work. On static-only hosting the pages load, but the forms report that the message was not sent.

## Turn on inquiry emails

1. Copy `.env.example` to `.env`.
2. Set `SMTP_USER` and `SMTP_PASS`. For Gmail, `SMTP_PASS` is a 16-character app password.
3. Set `INQUIRY_TO` if inquiries should go to a different inbox.
4. Restart the server.

Never commit `.env`, and never prefix these names with `VITE_`: that would publish them in the browser bundle.

If the pages and the server are on different domains, set `VITE_API_URL` when building and `ALLOWED_ORIGIN` on the server.

## Replace placeholder content

| What | Where |
| --- | --- |
| Email, phone, WhatsApp, social links | `src/config/site.ts` |
| Songs (MP3s go in `public/audio`) | `src/data/tracks.ts` |
| Changing words beside the logo (`songForYour`) | `src/data/content.ts` |
| Customer reviews (hidden until one has `placeholder: false`) | `src/data/content.ts` |
| Services | `src/data/services.ts` |
| Languages, genres, moods | `src/data/songForm.ts` |
| Colours and fonts | `src/index.css` |

Remove private metadata (lyrics, names) from MP3s before publishing:

```
ffmpeg -i input.mp3 -map 0:a -map_metadata -1 -c copy public/audio/song.mp3
```

Photo sources are listed in `IMAGE_CREDITS.md`.

## SEO

Page titles and descriptions live in `src/data/seo.ts`. `npm run build` writes every page as HTML, plus `sitemap.xml` and `robots.txt`. Set `SITE_URL` on the server once the site has its own domain. A new page needs a route in `src/App.tsx` and an entry in `src/data/seo.ts`.

## Deploy to Zoho Catalyst

The site runs as the AppSail service `glory-tunes` in the `Glory-tunes-web` project (India data centre).

```
npm run package:catalyst     # builds .catalyst/ from the files tracked by git, plus the mail settings in .env
cd .catalyst
catalyst deploy --only appsail:glory-tunes -ni
```

`.catalyst/` contains the mail password, so never commit or share it.

Every push to `main` does this automatically (`.github/workflows/deploy.yml`). It uses the repository secrets
`CATALYST_TOKEN`, `SMTP_USER`, `SMTP_PASS` and `INQUIRY_TO`.

## Deploy to Google Cloud Run

`.gcloudignore` keeps `.env` out of the upload. Store the app password in Secret Manager as `glory-tunes-smtp-pass`, then run:

```
gcloud run deploy glory-tunes --source . --region asia-south1 --allow-unauthenticated --max-instances 2 \
  --set-env-vars SMTP_USER=glorytunes.in@gmail.com,INQUIRY_TO=glorytunes.in@gmail.com,TRUST_PROXY=1 \
  --set-secrets SMTP_PASS=glory-tunes-smtp-pass:latest
```
