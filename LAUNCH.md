# Going live

1. **GitHub:** create a private repository and push `main` to it.
2. **Cloudflare:** Workers & Pages, connect the repository. Build command `npm run build`, deploy command `npx wrangler deploy`. The rest is in `wrangler.jsonc`.
3. **Web address:** in Cloudflare, add `SITE_URL` under Settings > Build > Build variables with the real address, e.g. `https://yourschool.com`. Without it, every page asks Google not to list it.
4. **Forms:** get a free access key at web3forms.com with the owner's email. Add it in `src/data/settings.json` (or later in Pages CMS, under "School details and contact").
5. **Editing:** the owner logs in at app.pagescms.org with GitHub and opens this repository.
6. **Check:** send one test from each form, tap WhatsApp on a phone, then submit `/sitemap.xml` in Google Search Console.

**Delete `public/video/sample` before unlocking the site.** That trailer uses other dancers' clips.

Replace every placeholder first: names, phone, address, fees, timings, numbers, reviews and photos.
