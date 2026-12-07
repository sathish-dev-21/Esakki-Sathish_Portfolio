# Free Fire Guild Recruitment

A responsive, no-build guild recruitment landing page made with plain HTML, CSS, and JavaScript. It includes guild and leadership details, editable rules, and a validated player profile application with an optional WhatsApp hand-off.

## Run locally

Open `index.html` in a browser, or serve this folder with any static-file server. There are no package dependencies or build step. Google Fonts load when online; the page has system-font fallbacks.

## Personalize the guild

Edit the `GUILD_CONFIG` object near the top of `script.js`. It contains TEAM LAZZY's name, tagline, guild ID/server/level/member activity, leader profiles, all ten rules, social URLs, and the WhatsApp admin number.

- Update the guild details and rules in `GUILD_CONFIG` if they change. The guild logo and leader portraits are optimized images in `assets/`.
- Add real YouTube, Instagram, and Discord links as full `https://` URLs. Unconfigured links stay non-clickable.
- Set `whatsappNumber` to the guild admin's number including country code and digits only (no `+`, spaces, or punctuation). It is blank by default. Applicants review their details first, then must press **Send** in WhatsApp; the form does not send or store applications itself.
- Update the labeled inputs and options in `index.html` if you want to change the application questions.
- Replace `favicon.svg` and the images in `assets/` if the guild branding or profile artwork changes. The hero uses the TEAM LAZZY logo; leader cards use the supplied leader and co-leader images.

The application never asks for passwords, OTPs, or account login details. The site is fan-made and is not an official Garena website.
