# Dad's Daily

A simple, big-text website for Dad: daily goals, walks, easy Parkinson's-friendly workouts, foods he likes, and progress.

- **Today**: six big check-off goals and today's workout.
- **Walk**: start a walk outside (the phone measures distance) or on the treadmill, a walk log with weekly miles, and turnaround spots near home.
- **Workouts**: six easy 10 to 15 minute workouts. Every move has reps, a timer where needed, and a short how-to video.
- **Food**: foods Dad likes. Tap one for meal ideas. Sweet swaps.
- **More**: streak, last 7 days, weekly weigh-in, doctor questions, settings.
- **Log in**: one family username and password. Dad's phone and Grace's phone share the same data.

## How it runs

Cloudflare Worker (`wrangler.jsonc`). Static files are in `public/`. `src/worker.js` is the login/sync API, stored in a SQLite-backed Durable Object that Cloudflare creates on deploy. Pushing to `main` deploys.

Local: `npx wrangler dev`.

General wellness ideas only, not medical advice.
