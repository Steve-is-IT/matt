# Going live: what's needed

Everything on the site is built and wired. The items below are the only things
missing, and each one says where it goes. "Admin" means https://mattnicholson.homes/admin/
(Matt's panel); "Owner admin" means https://mattnicholson.homes/admin/owner/ (Steve's panel).

## 1. Must have before launch

| # | What | Who gets it | Where it goes |
|---|------|-------------|---------------|
| 1 | **Broker sign-off.** The broker-in-charge at RE/MAX Mountain Properties reviews the site. Points to confirm: (a) Matt's title "Broker" (or provisional broker), (b) the privacy policy draft at /privacy/, (c) the consent wording on the forms, (d) the GA/TN referral wording, (e) the disclaimers on /compare/ and /second-homes/. | Matt asks the BIC | Send me any changes. I remove the "DRAFT" note on /privacy/ once it's approved. |
| 2 | **Matt's NC license number** | Matt | Admin → Contact details → NC license number |
| 3 | **Matt's business email** | Matt | Admin → Contact details → Matt's email |
| 4 | **Form key (free).** Go to web3forms.com, enter Matt's email, and the key arrives in that inbox. Free plan: 250 messages a month. | Steve or Matt | Owner admin → Integrations → Form key. Then send a test from /contact/ and check Matt's inbox. |
| 5 | **Logos:** the official RE/MAX logo (from the office or RE/MAX brand portal), the Equal Housing Opportunity logo, and the REALTOR® logo if Matt is an NAR member | Matt / office | Send me the files and I'll place them in the footer. |
| 6 | **Matt's headshot and his story** (how he came to Murphy, what he did before real estate, what he does on a day off) | Matt | Admin → Page wording → About (headshot, story, story photo), or send to me |
| 7 | **2–3 short reviews** (first name, town, one or two sentences) and any recent sales for the Sell page | Matt | Send to me |
| 8 | **Office hours** for the Contact page (or tell me to hide that line) | Matt | Admin → Contact details → Office hours |
| 9 | **Default listing firm** for hand-entered listings ("Listing courtesy of") | Matt | Admin → Contact details → Default listing firm |
| 10 | **Real listings or none.** Turn off sample listings once real ones (or the Lofty widget) are in. | Matt | Admin → Contact details → Show sample listings: off |
| 11 | **Open houses block on /buy/.** Send me this week's open houses to show, or tell me to hide the block until the IDX feed fills it. | Matt | Send to me |
| 12 | **Matt's admin access:** add Matt as a collaborator (Write) on the GitHub repo, and set up the sign-in service in section 2 below. | Steve | GitHub → repo Settings → Collaborators |
| 13 | **HTTPS check:** make sure "Enforce HTTPS" is ticked, and that www.mattnicholson.homes also points to GitHub Pages (CNAME `www` → `steve-is-it.github.io`). | Steve | GitHub → repo Settings → Pages; your DNS provider |

## 2. Admin sign-in: username, password and 2FA (about 15 minutes, free)

Both admin panels sign in through GitHub, so everyone uses their own GitHub username,
password and two-factor code, and every change is recorded under their name.

1. Turn on 2FA on your own GitHub account (github.com → Settings → Password and
   authentication). Matt does the same when he accepts the invite.
2. Make a free Cloudflare account. Open https://github.com/sveltia/sveltia-cms-auth and
   click **Deploy to Cloudflare**. Copy the worker address it gives you
   (`https://sveltia-cms-auth.<name>.workers.dev`).
3. GitHub → Settings → Developer settings → OAuth Apps → **New OAuth App**.
   Homepage: `https://mattnicholson.homes`. Callback URL: the worker address + `/callback`.
   Create it, then **Generate a new client secret**.
4. Cloudflare → the worker → Settings → Variables: add `GITHUB_CLIENT_ID`,
   `GITHUB_CLIENT_SECRET` (click Encrypt) and `ALLOWED_DOMAINS` = `mattnicholson.homes`.
5. Owner admin → Integrations → **Admin sign-in service URL**: paste the worker address
   and save. About two minutes later both panels show **Sign In with GitHub**, and
   tokens are no longer used.

**Who can do what.** You are the repo owner: everything you save goes live. Matt
(Write access) can change listings, the blog, places, landmarks, page wording, the state
comparison, the rental guide, featured homes and contact details, and those go live by
themselves. If anything else changes (owner settings, design, code), the deploy stops and
GitHub emails you. Approve it with **Re-run jobs** on that run (repo → Actions), or undo it.
This guardrail stops accidental big changes. It is not a hard lock: a Write user could
still edit files on github.com. A hard lock needs GitHub Team's push rules on a private
repo, which isn't worth it for a family site.

## 3. Listings and leads (Lofty, through The Poltrock Team)

Each of these switches on one feature by itself. Leave any of them blank and the site keeps working without it.

| # | What | Who gets it | Where it goes |
|---|------|-------------|---------------|
| 14 | **Matt's Lofty search page.** On Matt's Lofty site (or the team site with leads assigned to Matt), run a search with a town and a max price, then copy the address bar. I'll turn it into the template so every on-site search gets a "See every match on the MLS" link with the same filters. | Matt / John Poltrock | Send me the URL, or paste it in Owner admin → Integrations → 1. IDX search page |
| 15 | **Saved-search page:** the Lofty page where a buyer registers and saves a search (Lofty then emails them new listings automatically) | Matt / John | Owner admin → Integrations → 2. saved-search page |
| 16 | **Featured Listings widget code:** Lofty CMS → Widgets → Featured Listings → Generate Code. This needs a Lofty Enterprise agent website, and the MLS has to approve mattnicholson.homes as an IDX display site. Ask John whether the team plan covers both. | John Poltrock (team admin) | Owner admin → Integrations → 3. widget code. It appears on the home and Buy pages. |
| 17 | **Leads into Lofty.** Make a free Zapier account. Create a Zap with the trigger "Webhooks by Zapier → Catch Hook", then add the action "Lofty → Create Lead": map name, email/phone and message, and assign the lead to Matt. Connecting Lofty may need John's admin login. | Steve + John | Copy the catch-hook URL into Owner admin → Integrations → Lead webhook. Every form then goes to Matt's inbox and into Lofty. |
| 18 | **MLS display rules:** the MLS's required IDX disclaimer text and logo, if it has them | Matt | Send to me |
| 19 | *(Optional, later)* A full listings feed shown natively in the site's own search. This needs an MLS data feed through a vendor plus a small proxy, and usually costs money. I don't recommend it for launch; items 14–16 cover search, alerts and featured homes. | | Owner admin → Integrations → 4. feed URL |

## 4. Nice to have

- **Landmark photos** for the rotating "Around the Corner" card. Use Matt's own shots, landscape, at least 1200 px wide, one per landmark. A different photo per season is optional. Add them in Admin → Landmarks → Photos. I could not download licensed stock photos from here, so the card stays text-only until photos are added, which is how it looks now.
- **Sanity check** of the drive times on /compare/ and the Fannin County rental rules on /second-homes/. Matt knows these roads and rules first-hand.
- **Google Business Profile** for Matt, if the brokerage allows it.

## 5. Launch day (in this order)

1. Section 1 is done (and section 2, so Matt can sign in).
2. Owner admin → Integrations → turn on the **LAUNCH SWITCH**. The site rebuilds in about two minutes.
3. Google Search Console: add the domain `mattnicholson.homes`, verify with the DNS TXT record, then submit `https://mattnicholson.homes/sitemap.xml`. Import into Bing Webmaster Tools.
4. Send a test from each kind of form (contact, home value, showing, alert signup) and check that each one arrives.
