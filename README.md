# Esakki Sathish — Frontend Developer Portfolio

A lightweight, responsive portfolio built with plain HTML, CSS, and JavaScript. It introduces my frontend services, selected projects, certificate, and a client inquiry form.

## View the portfolio

This project has no build step or package dependencies.

1. Download or clone this repository.
2. Open `index.html` in a browser.

For the closest match to a hosted site, open the folder in VS Code and use a local static server. The portfolio and its project screenshots work offline; opening external live demos or submitting the inquiry form needs an internet connection.

## What's included

- `index.html` — page content, SEO and social metadata, project links, and inquiry form.
- `style.css` — design tokens, responsive layouts, and reduced-motion styles.
- `script.js` — accessible mobile navigation, active section indicator, and client-side form validation/submission.
- `certificate.jpeg` — frontend developer internship certificate.
- `kumar-photography-preview.jpg` and `climatact-preview.jpg` — screenshots of the live project websites.
- `favicon.svg` — portfolio favicon.
- `social-preview.svg` — social sharing preview artwork.

## Featured projects

### Kumar Photography

A visual-first photography and video-editing studio portfolio.

- [Live website](https://kumarphotography.vercel.app/)
- [GitHub repository](https://github.com/sathish-dev-21/kumarphotography-)

### Climatact

A weather dashboard with current conditions, hourly and five-day forecasts, and light and dark themes.

- [Live website](https://climatact-drab.vercel.app/)
- [GitHub repository](https://github.com/sathish-dev-21/climatact)

### TEAM LAZZY

A Free Fire guild recruitment website with guild information, leadership, rules, social links, and a reviewed player application form using Web3Forms.

- [GitHub repository](https://github.com/sathish-dev-21/team_lazzy)

## Contact form

The inquiry form submits to [Web3Forms](https://web3forms.com/) through its official API endpoint. Its access key is included in the static page and is visible to visitors; restrict the key to your deployed domain in Web3Forms if supported. The notification uses the portfolio name as its From Name, and the submitter's email as Reply-To. Form submissions require an internet connection. Visitors can also use the direct email link.

## Before deploying

- Update the Open Graph image URL in `index.html` to the absolute HTTPS URL of `social-preview.svg` on the deployed site. Social sharing crawlers generally need an absolute image URL.
- Add the deployed site URL to the social metadata if a canonical portfolio URL is available.
- Test the contact form and verify that the certificate link opens.

## Notes

The original README mentioned a to-do app and hotel feedback form, a resume section, and several placeholder URLs. Those do not appear in the current website, so they were removed to keep the project documentation accurate. The existing live project links, certificate, email address, GitHub profile, LinkedIn profile, and inquiry form have been preserved.
