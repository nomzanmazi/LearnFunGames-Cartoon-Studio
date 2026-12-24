# LearnFunGames Cartoon Studio

A browser-first zero-cost cartoon maker prototype.

## Included
- Manual scene editor: character, background, action, caption and duration.
- Story-to-scenes planner (local rule-based; no paid AI API).
- SVG-style cartoon drawing with Canvas animation.
- Browser video recording to WebM using MediaRecorder.
- Optional Supabase project saving.

## Run
Open `public/index.html` in Chrome. For deployment, create a new GitHub repository and upload this folder. Connect it to Cloudflare Pages with no build command and `public` as the output directory.

## Optional Supabase
Run `supabase/schema.sql` in Supabase SQL Editor. Copy `public/config.js.example` to `public/config.js` and enter the Supabase project URL and public anon key. Never put a service-role key in browser code.

## Notes
This does not generate AI video. It animates original simple cartoon scenes locally in the browser. Export is WebM; MP4 conversion and audio mixing are future improvements. Keep projects adult-managed and avoid collecting children's personal data.
