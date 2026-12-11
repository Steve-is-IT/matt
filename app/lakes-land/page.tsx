import type { Metadata } from 'next';
import { PageHero } from '../../components/PageHero';
import { Listings } from '../../components/Listings';
import { Section, Cards, Checklist, CtaBand, Note, Faq, JumpNav } from '../../components/Blocks';
import { FeaturedHome } from '../../components/FeaturedHome';
import { LeadForm } from '../../components/LeadForm';
import { NAME_FIELDS } from '../../lib/leadFields';

export const metadata: Metadata = { title: 'Lakes and land' };

const LAKES = [
  { label: 'TVA · CHEROKEE CO., NC', title: 'Hiwassee Lake', text: 'Deep, long and mostly wooded, ten minutes from Murphy. Big seasonal drawdown, so ask how the water looks at a dock in winter.' },
  { label: 'TVA · CLAY CO., NC & TOWNS CO., GA', title: 'Lake Chatuge', text: 'Mountain views all around, shared by Hayesville and Hiawassee. Popular for boating, with plenty of lake-access communities.' },
  { label: 'TVA · CHEROKEE CO., NC', title: 'Apalachia Lake', text: 'Below Hiwassee Dam, narrow and remote. Very little private shoreline, so it stays quiet.' },
  { label: 'TVA · GRAHAM & SWAIN CO., NC', title: 'Fontana Lake', text: 'Huge and wild, bordered largely by national forest and the Smokies. Most homes nearby are lake-view rather than lakefront.' },
  { label: 'NOT TVA · GRAHAM CO., NC', title: 'Lake Santeetlah', text: 'A hydro lake near Robbinsville with most of its shore in national forest. Shoreline rules come from the lake’s owner and the Forest Service, not TVA.' },
  { label: 'TVA · UNION CO., GA', title: 'Lake Nottely', text: 'West of Blairsville, with a mix of lake homes and coves. Georgia buyers are served through a referral partner.' },
];

export default function LakesLandPage() {
  return (
    <main>
      <PageHero
        eyebrow="LAKES, RIVERS & ACREAGE"
        title="Lake homes and land, with the fine print explained."
        lede="Waterfront and acreage are what bring most people to these mountains. Both come with rules and quirks that are easy to miss from a listing photo."
        aside={<FeaturedHome id="s-hiwassee-dock" tag="FEATURED LAKEFRONT" />}
      >
        <JumpNav items={[['The lakes', 'lakes'], ['Lake rules', 'lake-rules'], ['Land checklist', 'land'], ['Listings', 'listings'], ['Land search', 'land-search'], ['FAQ', 'faq']]} />
      </PageHero>
      <Section id="lakes" eyebrow="THE LAKES" title="Six lakes within an hour" intro="Most lakes here are run by the Tennessee Valley Authority (TVA). That shapes everything from docks to winter water levels.">
        <Cards items={LAKES} />
      </Section>
      <Section id="lake-rules" tone="card" eyebrow="BEFORE YOU BUY ON THE WATER" title="What every lake buyer should know">
        <Checklist
          items={[
            { title: 'Winter drawdown', text: 'TVA lowers its lakes in the fall and refills them in spring. A dock that floats in July can sit on mud in February. Ask what the property looks like at winter pool.' },
            { title: 'Dock permits (TVA Section 26a)', text: 'Building or changing a dock, boathouse or seawall on TVA shoreline needs a Section 26a permit. Confirm an existing dock is permitted before you buy.' },
            { title: 'Who owns the shoreline', text: 'On many lakes, TVA or the Forest Service owns a strip between the lot line and the water. "Lakefront" may mean access rights, not ownership.' },
            { title: 'Deep water and coves', text: 'Main-channel water stays usable longer in winter; shallow coves can go dry. The view and the depth are separate questions.' },
          ]}
        />
      </Section>
      <Section id="land" eyebrow="BUYING LAND" title="Land checklist" intro="Raw land is where a careful buyer saves the most money, and where a rushed one loses it.">
        <Checklist
          items={[
            { title: 'Perc test / septic permit', text: 'No septic permit, no house. Get a soil evaluation from the county before closing, and check that it supports the number of bedrooms you want.' },
            { title: 'Legal, year-round access', text: 'A deeded easement or a state-maintained road, not just a path the neighbors let you use. Ask who maintains it.' },
            { title: 'Power and internet', text: 'How far is the nearest pole, and what will the utility charge to bring it in? Is fiber or another real internet option available?' },
            { title: 'Water', text: 'Neighbor well depths give a rough idea of what drilling will cost. A spring or creek is a bonus, not a plan.' },
            { title: 'Survey, slope and flood zone', text: 'A current survey, a look at the building site’s slope, and a flood map check for creek and river bottoms.' },
            { title: 'Restrictions', text: 'Read any restrictive covenants and HOA rules: some ban short-term rentals, mobile homes or subdividing.' },
          ]}
        />
        <Note>This is general information, not legal or survey advice. Your closing attorney, surveyor and county offices have the final word.</Note>
      </Section>
      <Listings browse initial={{ cat: 'lake' }} eyebrow="ON THE MARKET" heading="Lake homes and land for sale" />
      <section className="duo" id="land-search" aria-label="Land and lake search">
        <div className="duo__col">
          <span className="eyebrow eyebrow--brown">OFF-MARKET LAND</span>
          <h2>Tell Matt what you need, and he&rsquo;ll go find it.</h2>
          <p className="sect__body">Good land often sells by word of mouth before it is ever listed. Give Matt your must-haves and he will watch for it, including tracts that are not on the market yet.</p>
          <ul className="ticks">
            <li>Acreage, budget and how you plan to use it</li>
            <li>Must-haves: road frontage, creek, views, pasture, perc</li>
            <li>Lake buyers: which lakes, dock needs, and winter depth</li>
          </ul>
        </div>
        <LeadForm
          heading="Start a land or lake search"
          source="website-lakes-land"
          submit="Start my search"
          fields={[
            ...NAME_FIELDS,
            { name: 'type', label: 'Looking for', type: 'select', options: ['Land / acreage', 'Lakefront', 'Lake access or view', 'Small farm'], half: true },
            { name: 'acres', label: 'Acreage', type: 'select', options: ['Any', 'Under 2', '2 to 10', '10 to 50', '50+'], half: true },
            { name: 'message', label: 'Must-haves', type: 'textarea', rows: 2 },
          ]}
        />
      </section>

      <Section id="faq" tone="card" eyebrow="QUESTIONS" title="Lake and land FAQ">
        <Faq
          items={[
            { q: 'Can I build a dock on any lakefront lot?', a: 'Not always. On TVA lakes you need a Section 26a permit, and some shoreline is not eligible. Matt checks the lot\u2019s shoreline status and any existing permits before you offer.' },
            { q: 'How far do the lakes drop in winter?', a: 'It varies by lake and by year. Some drop many feet, which can leave coves and docks dry. TVA publishes the operating guide for each lake, and Matt can show you how a specific lot looks at winter pool.' },
            { q: 'Can I finance land?', a: 'Yes, but land loans usually need a bigger down payment and shorter terms than a home loan. Local banks and farm credit lenders are often the best fit.' },
            { q: 'What does a perc test cost and who orders it?', a: 'The county health department does the soil evaluation for a fee. Buyers usually order it during due diligence, or make the offer conditional on it.' },
            { q: 'Can I put a cabin or tiny home on land?', a: 'It depends on county rules and any restrictive covenants. Some areas allow it, some subdivisions do not. Matt checks before you buy.' },
            { q: 'Is the shoreline mine?', a: 'On many lakes, TVA or the Forest Service owns a strip between your lot and the water. You may have access rights rather than ownership.' },
          ]}
        />
      </Section>

      <CtaBand title="Found a lot or a lake house you like?" text="Send it over. Matt will pull the permits, plat and lake rules before you fall for it." primary={['Contact Matt', '/contact/']} secondary={['Buying guide', '/buy/']} />
    </main>
  );
}
