# Editing the website

There are two admin panels:

| Panel | Who | What it covers |
|---|---|---|
| **https://mattnicholson.homes/admin/** | Matt (and Steve) | Listings, blog, Things to Do, landmarks, page wording, state comparison, rental guide, featured homes, contact details |
| **https://mattnicholson.homes/admin/owner/** | Steve | Everything above, plus **Owner: integrations & launch** (IDX, form key, lead webhook, sign-in service, launch switch) |

Every save goes live by itself in about two minutes. "Big changes" (owner settings,
site design, code) go live only when Steve makes them, or approves them: if Matt saves
one, the deploy stops and GitHub emails Steve. Steve opens the failed run under the
repo's **Actions** tab and clicks **Re-run jobs** to approve it, or undoes the change.

## Signing in
Everyone signs in with their own GitHub account: username, password and a two-factor
code (GitHub requires 2FA on accounts that change code). Every save is recorded under
the person who made it.

**Until the sign-in service is set up** (LAUNCH.md, step "Admin sign-in"), the admin asks
for a GitHub token instead:
1. github.com → your photo → Settings → Developer settings → Personal access tokens →
   Tokens (classic) → Generate new token (classic). Note `Website admin`, expiration
   1 year, scope **repo** only. Copy the token.
2. Open the admin, click **Sign In Using Access Token**, paste it.

Once the sign-in service is on, the admin shows **Sign In with GitHub** instead and
tokens are no longer needed.

## One-time setup (Steve)
1. Repo **Settings → Collaborators → Add people**: add Matt's GitHub username with
   **Write** access. Matt accepts the email invite and turns on 2FA when GitHub asks.

## Everyday editing
- **Write an article:** Blog → New article. Title, date, a one-line summary, an optional
  cover photo, then write. Headings, bold, lists, links and photos all work. Turn on
  **Draft** to save without publishing. The Blog link appears in the footer once the
  first article is live.
- **Highlight a listing:** open it and set **Highlight badge** (New listing, Price
  reduced, Open house, Coming soon, Under contract, Just sold). Turn on **Feature on the
  home page** to put it first there (up to three).
- **Price changes:** change **Price** to the new MLS price. After a real reduction, put
  the old price in **Was** to show it crossed out. **Price note** adds a short line
  under the price (check concessions with the broker before advertising them). Prices
  must match the MLS: the site never changes prices on IDX listings from other firms.
- **Add a listing:** Listings → New Listing. Fill in title, type, price, town, county,
  acres and a description, add photos (the first one is the cover), then **Save**.
  If the listing belongs to another brokerage, fill in **Listing firm**: the site shows
  "Listing courtesy of" on it, which IDX rules require.
- **Sold or pending:** open the listing and change **Status**. Sold listings are hidden.
- **Feature a home:** Featured homes → pick from the drop-downs → Save.
- **Things to Do:** Things to Do → New Place (or open one). Pick one or more
  categories (the first sets the dot color on the map), write a sentence or two, paste
  the official website, and set the location: in Google Maps, right-click the spot and
  click the numbers to copy them; the first is Latitude, the second (negative) is
  Longitude. Turn on **Matt's pick** to put it in the Don't Miss list at the top
  (the first nine picks show). Add **Best seasons** to list it under A Year at a Glance.
- **Change wording:** Page wording → pick the page → edit → Save. Keep headlines short.
- **Contact details:** Contact details.
- **Forms (owner panel):** Integrations → **Form key**. Every form on the site (contact,
  home value, showings, guide, listing alerts) emails Matt through that key. **Lead
  webhook** also sends each form to Lofty (see LAUNCH.md).
- **State comparison:** State comparison → edit rates, notes, drive times and sources.
  Rates are decimals: 0.0399 means 3.99%. Update **Figures last checked** when you do.
- **Rental guide:** Rental guide → one entry per county. Update **Rules last checked**.
- **Landmarks:** Landmarks → each place in the home page's rotating card. Add photos
  (only Matt's own or ones you have permission to use) and pick a season for each; the
  card shows the current season's photo, or an "any" photo.
- **IDX (owner panel):** Integrations → fields 1–4. Each is optional and turns on one
  thing: MLS search links, the saved-search link under the alert signup, the Lofty
  Featured Listings widget, and (advanced) a listings feed. Paste, save, done.
- **Going live in Google (owner panel):** Integrations → turn on the **LAUNCH SWITCH**,
  only once the broker has approved the site.
- **Sample listings:** when your real listings are in, Contact details → turn off
  **Show sample listings**, or delete the sample entries.

## Good to know
- Changes appear on the site about two minutes after you save. Refresh the page to see them.
- A listing missing its title, type, price or town is left off the site (nothing breaks).
  The same goes for a place missing its name, category, county, state or location.
- Photos: landscape JPGs around 2000 px wide look best and load fast.
- Your saves show in the site's history under your own GitHub name.
