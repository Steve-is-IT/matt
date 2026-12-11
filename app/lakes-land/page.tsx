import type { Metadata } from 'next';
import { PageHero } from '../../components/PageHero';
import { Listings } from '../../components/Listings';
import { Section, Cards, Checklist, CtaBand, Note } from '../../components/Blocks';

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
      />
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
      <CtaBand title="Found a lot or a lake house you like?" text="Send it over. Matt will pull the permits, plat and lake rules before you fall for it." primary={['Contact Matt', '/contact/']} secondary={['Buying guide', '/buy/']} />
    </main>
  );
}
