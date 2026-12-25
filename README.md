# LearnFunGames Cartoon Studio

A browser-first zero-cost learning and cartoon-making app.

## Included

- Six learning category quizzes with feedback, scores and retry controls.
- Manual cartoon scene editor for character, background, action, caption and duration.
- Story-to-scenes planner using local rules.
- Canvas animation preview for all scenes.
- Browser WebM export using MediaRecorder.
- Voice and music file preview controls.
- Local project saving with optional Supabase saving.

## Run locally

The project is served from the repository root. No build step is required.

```sh
python3 -m http.server 4173
```

Open `http://localhost:4173/index.html` in a modern browser.

## Publish with GitHub Pages

The repository includes a GitHub Actions workflow that deploys the static app whenever changes are pushed to `main`.

1. In the repository, open **Settings → Pages**.
2. Set the build and deployment source to **GitHub Actions**.
3. Push the project to `main`, or run **Deploy to GitHub Pages** from the **Actions** tab.
4. After the workflow succeeds, visit <https://nomzanmazi.github.io/LearnFunGames-Cartoon-Studio-github.io/>.

No build step or hosting subscription is needed.

## Optional Supabase

The app remains usable without Supabase. To configure it:

1. Run `schema.sql` in your Supabase SQL Editor.
2. Copy `config.js.example` to `config.js` in the repository root.
3. Set `supabaseUrl` and the public `supabaseAnonKey` in `config.js`.
4. Do not place a Supabase service-role key in browser code.

The app will save projects locally first, and will also post to `cartoon_projects` when valid Supabase configuration is present.

## Browser notes

- WebM export requires a browser that supports Canvas capture and MediaRecorder.
- Uploaded voice and music files are previews only; they are not mixed into exported video.
- Learning lesson text is available in English; the app does not claim that the lessons are translated.
- Keep projects adult-managed and avoid collecting children's personal data.
