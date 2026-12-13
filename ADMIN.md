# Editing the website

The site has a simple admin at **https://mattnicholson.homes/admin/**.

From there Matt can:
- add, edit or remove listings, with photos
- pick the featured home (Buy page header) and the three homes on the home page
- add, edit or remove places on the Things to Do page, and choose his picks
- change page headlines and intros, his story and photos on the About page
- update his phone, email, license number and office details
- turn off the sample listings once real ones are in

Every save goes live by itself in about two minutes.

## One-time setup (Steve)
1. Repo **Settings → Collaborators → Add people**: add Matt's GitHub username with
   **Write** access. Matt accepts the email invite.

## One-time setup (Matt)
1. Make a free account at github.com if you don't have one, and accept Steve's invite.
2. Go to **github.com → your photo → Settings → Developer settings → Personal access
   tokens → Tokens (classic) → Generate new token (classic)**.
   - Note: `Website admin`
   - Expiration: 1 year (you'll repeat this step when it expires)
   - Scope: check **repo** only
   - Click **Generate token** and copy it. GitHub only shows it once.
3. Open the admin link above, click **Sign In Using Access Token**, and paste it.
   The browser remembers you, so you only do this once per computer.

Keep the token private, like a password. If it ever leaks, delete it on the same
GitHub page and make a new one.

## Everyday editing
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
- **Contact details:** Site settings.
- **Forms:** Site settings → **Form key**. Every form on the site (contact, home value,
  showings, guide, listing alerts) emails Matt through that key. **Lead webhook** also
  sends each form to the CRM (see LAUNCH.md for the Zapier → Lofty setup).
- **State comparison:** State comparison → edit rates, notes, drive times and sources.
  Rates are decimals: 0.0399 means 3.99%. Update **Figures last checked** when you do.
- **Rental guide:** Rental guide → one entry per county. Update **Rules last checked**.
- **Landmarks:** Landmarks → each place in the home page's rotating card. Add photos
  (only Matt's own or ones you have permission to use) and pick a season for each; the
  card shows the current season's photo, or an "any" photo.
- **IDX (Lofty):** Site settings → the four **IDX** fields. All are optional and each
  turns on one thing: MLS search links, the saved-search link under the alert signup,
  the Lofty Featured Listings widget, and (advanced) a listings feed.
- **Going live in Google:** only once the broker has approved the site and the custom
  domain is connected: Site settings → set **Website address** to the new domain and turn
  on **Let Google and other search engines list the site**.
- **Sample listings:** when your real listings are in, Site settings → turn off
  **Show sample listings**, or delete the sample entries.

## Good to know
- Changes appear on the site about two minutes after you save. Refresh the page to see them.
- A listing missing its title, type, price or town is left off the site (nothing breaks).
  The same goes for a place missing its name, category, county, state or location.
- Photos: landscape JPGs around 2000 px wide look best and load fast.
- Your saves show in the site's history under your own GitHub name.
