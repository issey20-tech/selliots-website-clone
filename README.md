# Selliots POS — marketing site (static)

Plain HTML/CSS/JS rebuild of the public Selliots site: landing page, sign-in and sign-up screens.

    python3 -m http.server 8080   # then open http://localhost:8080

- `index.html`, `login.html`, `signup.html` — pages
- `assets/site.css` — compiled stylesheet (dark + light themes), `assets/extra.css` — slider, card and toast styles
- `assets/app.js` — theme toggle, mobile menu, hero slider, install prompt, AI Selli chat, form behaviour

The sign-in and sign-up forms are front end only: submitting shows a notice and sends nothing.
Connect them to your auth API in `initLogin` / `initSignup` in `assets/app.js`.
