# My Car Guy — Netlify website

Buildless static website for My Car Guy. The Netlify publish directory is the repository root (`.`); no build command or environment variables are needed.

## Deploy from GitHub to Netlify

1. In Netlify, choose **Add new site → Import an existing project** and connect GitHub.
2. Select `ajeeshkp868-spec/mycarguy-website` and the `main` branch.
3. Set the build command to blank and publish directory to `.`. The included `netlify.toml` already sets the publish directory.
4. Start the deploy. Netlify will give you a temporary `*.netlify.app` URL.

## Connect `mycarguy.in` and `www.mycarguy.in`

1. In Netlify, open the site’s **Domain management** and add both `mycarguy.in` and `www.mycarguy.in`. Choose `www.mycarguy.in` as the primary domain, as Netlify recommends for external DNS. The apex domain will redirect to `www`.
2. In GoDaddy, open **Domain Portfolio → mycarguy.in → DNS → Manage DNS**. Keep GoDaddy as the DNS provider; do not change nameservers for this setup.
3. Create/update these records:

   | Type | Name/Host | Value | TTL |
   | --- | --- | --- | --- |
   | A | `@` | `75.2.60.5` | Default |
   | CNAME | `www` | `<your-site-name>.netlify.app` | Default |

   Replace `<your-site-name>` with the exact Netlify subdomain shown in the site dashboard. Use the fallback A record Netlify shows unless GoDaddy offers an ALIAS, ANAME, or flattened CNAME option in the DNS record type menu. Remove conflicting old A/AAAA records for `@` and A/AAAA/CNAME records for `www`, leaving only the records above; keep MX and unrelated TXT records used for email or verification.
4. Back in Netlify, wait until domain verification succeeds and HTTPS is provisioned. DNS updates can take up to 24–48 hours to appear everywhere. Confirm both `https://mycarguy.in` and `https://www.mycarguy.in` load, and that the apex redirects to the `www` primary.

If Netlify presents custom DNS targets for this particular site, use the values shown in its Domain management panel. This website uses external DNS and does not require Netlify nameservers.

## Site contents

- Responsive automotive concierge website with service explorer and booking modal
- WhatsApp enquiry flow to +91 99958 80272; requests are not stored and appointment availability is not automatically confirmed
- Showroom/dealer support and renewal coordination (insurance, PUC, registration, fitness and permit enquiries)
- Approximate local coverage, FAQ, click-to-call, sitemap and robots file
- No invented testimonials, prices, guarantees or confirmed availability

Photography and Google Fonts load from external providers. Replace those URLs with locally hosted, licensed assets if preferred. Verify the company’s exact service policies before publishing.

## Visual asset credit

The homepage background video is a Pexels clip by Erik Mclean, listed as free to use: https://www.pexels.com/video/car-driving-at-night-13643105/. The clip is stored locally in `assets/hero-drive.mp4` and compressed for web delivery.

## Design direction

The one-page service structure and visual hierarchy take inspiration from the ProMotors reference: https://demo.bravisthemes.com/promotors/. The implementation uses original My Car Guy copy and styling, with service coordination and Kerala availability caveats tailored to this business. No ProMotors theme files or proprietary page content are included.
