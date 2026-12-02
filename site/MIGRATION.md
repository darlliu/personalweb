# Move yuliublog.com from EC2 to Cloudflare Pages

## Recommendation and cost

Use **Astro + Cloudflare Pages**. This site renders to static HTML/CSS, with a small amount of browser JavaScript for navigation, filtering, and restrained motion. The Bayesian tool already runs in the browser. There is no server-side feature that requires EC2.

Expected hosting cost for the current site: **$0/month on the Cloudflare Pages Free plan**, within its limits. Keep paying Namecheap for domain renewal. Cloudflare provides managed HTTPS, so a separate Namecheap SSL renewal should no longer be necessary for this site after cutover. Do not cancel a certificate used by any other service.

Cloudflare's documented Free plan includes 500 builds/month, up to 20,000 files, and a maximum individual asset size of 25 MiB. All current PDFs are below that file limit. Future unusually large artifacts can be served from R2 or another object store; those services have separate pricing. This recommendation is for static Pages without paid add-ons, Functions, or Workers services.

Official sources checked November 21, 2026:

- [Pages pricing](https://pages.cloudflare.com/)
- [Pages limits](https://developers.cloudflare.com/pages/platform/limits/)
- [Custom domains and apex-domain nameservers](https://developers.cloudflare.com/pages/configuration/custom-domains/)
- [Astro deployment and Pages build settings](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/)
- [Namecheap nameserver changes](https://www.namecheap.com/support/knowledgebase/article.aspx/767/10/how-to-change-dns-for-a-domain/)

## 1. Back up the current service

Before any DNS changes, save the current EC2 instance's app source, deployed files, nginx/web-server configuration, and the database (including comments, if any). Save the current DNS records and nameservers. A local Git checkout does not necessarily contain database data or every file currently on EC2.

Keep the EC2 instance running through the cutover and verification window. Do not terminate it yet. Record the old Elastic/public IP. If its address is not stable, avoid stopping the instance during the rollback window.

## 2. Deploy the new source to a Pages preview

The repository is already configured with `origin` pointing at `https://github.com/darlliu/personalweb.git`. Review the new `site/` directory and commit/push it to a branch you choose. The legacy source can remain in place. No existing remote branch was pushed as part of the local redesign.

In Cloudflare, choose **Workers & Pages → Create application → Pages → Import an existing Git repository**. Connect your GitHub repository and select the branch containing the new site.

Use these settings:

| Setting | Value |
| --- | --- |
| Root directory | `site` |
| Build command | `npm run build` |
| Build output directory | `dist` (relative to `site`) |
| Node version | `24` (`.node-version` is included; set `NODE_VERSION=24` if needed) |
| Framework | Astro / static |
| Runtime secrets / database | None |

Cloudflare installs from `package-lock.json`. Use a current npm in your local development environment. No Cloudflare SSR adapter is needed for this static site.

Deploy, then review the assigned `*.pages.dev` address. Test the home/profile pages, mobile menu, research search and topic filters, blog, RSS, PDFs, and Bayesian demo before connecting the real domain. The included `npm run verify` checks built internal links, assets, PDFs, structured data, and WebAssembly validity. If an account or build-system option differs, use the official guide linked above.

Alternative manual deployment: upload the contents of `site/dist/` as a static Pages project. For ongoing posts, the Git integration is easier because every push rebuilds the site.

## 3. Move DNS hosting while keeping Namecheap as registrar

For the apex address `yuliublog.com`, Cloudflare Pages requires the domain to use Cloudflare's nameservers. This changes the DNS host; it does **not** transfer ownership or registration away from Namecheap.

1. In Cloudflare, add `yuliublog.com` as a zone and select the Free plan.
2. Review the imported records against the Namecheap DNS backup. Preserve all MX/email records, SPF, DKIM, DMARC, verification TXT records, and unrelated subdomains. Initially keep the old website A/AAAA records pointing at EC2 until you are ready to connect Pages.
3. Check DNSSEC first. If Namecheap currently publishes a DS record for the old DNS provider, remove/disable that old DNSSEC configuration before switching nameservers. A stale DS record can make the domain fail to resolve. After the Cloudflare zone is active, enable Cloudflare DNSSEC and add its supplied DS values at Namecheap if desired. Use the providers' current DNSSEC guidance; do not invent values.
4. Copy the two nameservers assigned to this specific zone by Cloudflare.
5. In Namecheap: **Domain List → Manage (yuliublog.com) → Nameservers → Custom DNS**. Enter exactly those two nameservers and save.
6. Wait until Cloudflare reports the zone active. Confirm that email and unrelated subdomains still work.

If you prefer to leave DNS entirely at Namecheap, Cloudflare permits a CNAME-based **subdomain** setup, such as `www.yuliublog.com`. The apex would then need a separately managed redirect or another hosting arrangement. Using Cloudflare DNS for the existing apex is the cleaner recommendation here.

## 4. Connect the live domain and HTTPS

In the Pages project, open **Custom domains → Set up a domain**, and add `yuliublog.com`. Let Pages create/manage the necessary DNS record, resolving any conflicting old apex A/AAAA record only when you are ready to cut over. Add `www.yuliublog.com` too, then redirect `www` to the apex with a Cloudflare redirect rule so canonical URLs remain consistent.

Adding only a DNS CNAME without registering the hostname under the Pages project's Custom domains can fail. Use the project flow first. If certificate issuance is pending, inspect any restrictive CAA records and follow Cloudflare's guidance; do not broadly delete unrelated DNS records.

Wait for the custom-domain status and certificate to become active. Verify `https://yuliublog.com` without any certificate warning. No copying of the old Namecheap certificate or private key is required for Pages.

## 5. Verify and retain rollback

Check these paths on the real domain:

```text
/
/about/
/writing/
/research/
/library/
/blog/vibe-coding-wasm/
/bayes/
/bayes_app/
/pdf/cv.pdf
/pdf/atlas.pdf
/rss.xml
/sitemap.xml
/papers        → /research/ (301)
/blogs         → /writing/ (301)
/blog/multimodal/ → custom 404, HTTP 404
/a-page-that-does-not-exist  → custom 404, HTTP 404
```

Also check a few PDFs shared in older emails, non-trailing-slash blog links, the browser tool's built-in demo loader, and navigation at 390px width. The original paper filenames and `/bayes_app/` assets are preserved. The `_redirects` and `_headers` files in `public/` are copied to `dist/` for Cloudflare Pages. Astro also emits static fallback pages for the legacy list routes.

The original app's sitemap used an inconsistent `yuliu.io` origin; the new sitemap consistently uses `yuliublog.com`. Once public, submit `https://yuliublog.com/sitemap.xml` in Google Search Console if you manage it. If you own other domains, redirect them to this canonical domain instead of publishing duplicate sites.

Leave EC2 available for several days after successful cutover. If something fails, point the website DNS record back at the recorded EC2 address and restore the prior proxy mode if needed. Keeping the old app and certificate usable makes this rollback practical. You normally do not need another nameserver change to roll the website back.

## 6. Retire the old hosting after verification

Once satisfied, archive the EC2 data and stop/terminate the old resources you no longer need. Inspect the AWS bill for attached EBS volumes, snapshots, reserved Elastic IP/public IPv4 charges, load balancers, and other independently billed resources. Stopping a VM alone may not remove all costs.

Only after the Pages certificate is active, decide whether to disable the separate Namecheap SSL renewal. Keep domain auto-renewal enabled. No EC2, DNS, billing, or subscription changes have been made by the redesign itself.

## Day-to-day publishing

Add Markdown under `site/src/content/blog/`, or add a shared file and library card, commit/push, and Cloudflare rebuilds automatically. Pull-request previews let you review changes before merging to the production branch. See the README for the post format and file locations.

The static redesign does not migrate existing database comments or provide new comment posting. Keep the database export; a comment service can be added later if you want one. The public résumé is intentionally a separate version from the private 2026 source CVs.
