# Garrick Studios website

One-page site for Garrick Studios: "The future, built properly."

- Everything lives in `index.html` (styles and the booking demo script are inline).
- No build step. Any static host can serve this folder as it is.
- Before launch, replace `YOUR_EMAIL` in the contact section (two places).

## Studio booking demo (`/demo/`)

A Mindbody-ready class timetable and booking journey for a fictional studio (Halden Strength Club).

- Runs on sample data shaped like Mindbody Public API v6 `GET /class/classes`.
- To go live: deploy `integrations/mindbody-proxy.js` as the Worker script, add `MINDBODY_API_KEY` (secret) and `MINDBODY_SITE_ID` (`-99` for the sandbox), then set `CONFIG.live = true` in `demo/index.html`.
- Booking is simulated. The live version would use `POST /client/addclient` and `POST /class/addclienttoclass`.
