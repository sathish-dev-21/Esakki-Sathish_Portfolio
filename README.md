# Free Fire Guild Recruitment

A responsive, no-build guild recruitment landing page made with plain HTML, CSS, and JavaScript. It includes guild and leadership details, editable rules, and a validated player profile application with an optional WhatsApp hand-off.

## Run locally

Open `index.html` in a browser, or serve this folder with any static-file server. There are no package dependencies or build step. Google Fonts load when online; the page has system-font fallbacks.

## Personalize the guild

Edit the `GUILD_CONFIG` object near the top of `script.js`. It contains the guild name and initials, tagline, description, guild ID/server/level/member status, leader profiles, rules, social URLs, and the WhatsApp admin number.

- Replace all sample values marked `YOUR`, `EDIT`, or described as placeholders; change the rule cards to match your guild.
- Add real YouTube, Instagram, and Discord links as full `https://` URLs. Unconfigured links stay non-clickable.
- Set `whatsappNumber` to the guild admin's number including country code and digits only (no `+`, spaces, or punctuation). It is blank by default. Applicants review their details first, then must press **Send** in WhatsApp; the form does not send or store applications itself.
- Update the labeled inputs and options in `index.html` if you want to change the application questions.
- Replace `favicon.svg` with a guild logo if available. Leader portraits use CSS placeholder artwork; the hero displays the animated Garena logo from `garena-logo.png`.

The application never asks for passwords, OTPs, or account login details. The site is fan-made and is not an official Garena website.
