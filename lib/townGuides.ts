import type { StateKey } from './data';

/**
 * Town guide copy. Keep it to things a local would say and that are easy to
 * check; no statistics that go stale (prices, populations, tax rates).
 */
export type TownGuide = {
  intro: string;
  highlights: { title: string; text: string }[];
  livingHere: string;
  goodFor: string[];
};

export const GUIDES: Record<string, TownGuide> = {
  murphy: {
    intro:
      'Murphy is the Cherokee County seat and the biggest town in the far western tip of North Carolina. The Hiwassee and Valley rivers meet right downtown, and most of daily life for the surrounding valleys runs through here.',
    highlights: [
      { title: 'Murphy River Walk', text: 'A paved trail along the Hiwassee and Valley rivers, with access points near downtown and Konehete Park.' },
      { title: 'Hiwassee Lake', text: 'A TVA lake with deep water and a largely wooded shoreline, about ten minutes from the courthouse.' },
      { title: 'Everyday services', text: 'The county hospital, Tri-County Community College, big-box shopping and the Valley River casino are all close.' },
    ],
    livingHere:
      'Homes range from in-town bungalows with city water to ridge-top houses and lake homes a few miles out. Most rural property is on a well and septic, and road type (paved, gravel, private) matters a lot for winter access.',
    goodFor: ['Full-time living', 'Lake homes', 'Walkable in-town homes', 'Land and acreage'],
  },
  andrews: {
    intro:
      'Andrews sits in the Valley River valley below the Snowbird Mountains, about twenty minutes northeast of Murphy. It is quieter than Murphy, with a small main street and plenty of land on the edges of town.',
    highlights: [
      { title: 'The Snowbirds and Nantahala', text: 'National forest backs much of the valley, with trailheads and back roads into the Snowbird Mountains.' },
      { title: 'Western Carolina Regional Airport', text: 'The general aviation airport for the area is just outside town.' },
      { title: 'Valley River', text: 'The river runs the length of the valley, with flat bottomland along the way.' },
    ],
    livingHere:
      'Andrews has a good mix of older homes in town and bigger rural lots outside it. Acreage here often costs less per acre than closer to Murphy or the lakes.',
    goodFor: ['Land and acreage', 'Cabins', 'First homes', 'Quiet full-time living'],
  },
  hayesville: {
    intro:
      'Hayesville is the Clay County seat, built around a historic courthouse square. Lake Chatuge is just south of town, and the Tusquittee range rises to the north.',
    highlights: [
      { title: 'Lake Chatuge', text: 'A TVA lake shared with Georgia, ringed by mountain views and popular for boating.' },
      { title: 'Jackrabbit Mountain', text: 'A Forest Service recreation area on Chatuge with a campground and a well-known mountain bike trail system.' },
      { title: 'The courthouse square', text: 'A small downtown with local shops, events and a summer concert series.' },
    ],
    livingHere:
      'Lake-access and lake-view homes are the main draw, along with farmhouses and acreage in the coves and valleys around town.',
    goodFor: ['Lake homes', 'Second homes', 'Retirement', 'Small-town living'],
  },
  brasstown: {
    intro:
      'Brasstown is a rural community on the Clay and Cherokee county line, between Murphy and Hayesville. It is farmland, river bottoms and back roads more than a town center.',
    highlights: [
      { title: 'John C. Campbell Folk School', text: 'A craft school founded in 1925, with classes, concerts and a crafts shop open to visitors.' },
      { title: 'Hiwassee River', text: 'The river winds through open bottomland on its way to Hiwassee Lake.' },
      { title: 'Close to both county seats', text: 'Murphy and Hayesville are each a short drive away.' },
    ],
    livingHere: 'Expect small farms, pasture and homes on a few acres. Flat, usable land is the attraction here, which is less common in the mountains.',
    goodFor: ['Small farms', 'Land and acreage', 'Quiet full-time living'],
  },
  blairsville: {
    intro:
      'Blairsville is the Union County seat in North Georgia, about thirty minutes south of Murphy. It is a busy small town with a courthouse square, shopping and quick access to the national forest.',
    highlights: [
      { title: 'Vogel State Park', text: 'One of Georgia’s oldest state parks, with a mountain lake, camping and trails.' },
      { title: 'Lake Nottely', text: 'A TVA lake west of town with a mix of lake homes and quiet coves.' },
      { title: 'The square', text: 'The historic courthouse square, local restaurants and seasonal festivals.' },
    ],
    livingHere: 'A popular area for retirees and second-home buyers, with everything from lake homes to mountain cabins and newer subdivisions.',
    goodFor: ['Lake homes', 'Second homes', 'Retirement'],
  },
  'young-harris': {
    intro: 'Young Harris is a small college town in Towns County, Georgia, in the valley below Brasstown Bald.',
    highlights: [
      { title: 'Young Harris College', text: 'The college brings concerts, sports and a bit of life to a small town.' },
      { title: 'Brasstown Bald', text: 'The highest point in Georgia, with an observation deck looking into four states.' },
      { title: 'Between two lakes', text: 'Lake Chatuge and Lake Nottely are both a short drive away.' },
    ],
    livingHere: 'Mountain homes, cabins and acreage in the hills around town, with resort-style communities nearby.',
    goodFor: ['Mountain homes', 'Second homes', 'Cabins'],
  },
  hiawassee: {
    intro: 'Hiawassee is the Towns County seat, on the Georgia side of Lake Chatuge.',
    highlights: [
      { title: 'Lake Chatuge', text: 'Marinas, public ramps and mountain views across the water.' },
      { title: 'Georgia Mountain Fairgrounds', text: 'Home of the county fair and a concert venue that draws a crowd all summer.' },
      { title: 'Close to North Carolina', text: 'Hayesville is a few minutes across the state line.' },
    ],
    livingHere: 'Lake homes, condos and mountain houses with lake views. A strong second-home and retirement market.',
    goodFor: ['Lake homes', 'Second homes', 'Retirement'],
  },
  'blue-ridge': {
    intro:
      'Blue Ridge is the busiest town in the area, with a walkable downtown and a big cabin-rental market. It is the Fannin County seat and the closest of these mountain towns to Atlanta, other than Ellijay.',
    highlights: [
      { title: 'Blue Ridge Scenic Railway', text: 'A train ride along the Toccoa River from downtown to McCaysville and back.' },
      { title: 'Lake Blue Ridge', text: 'A TVA lake with clear water, mostly surrounded by national forest.' },
      { title: 'Toccoa River', text: 'Known for trout fishing and lazy tubing trips in summer.' },
    ],
    livingHere: 'Cabins built for short-term rental are a big part of the market. Check any rental plans against county and community rules before you buy.',
    goodFor: ['Rental cabins', 'Second homes', 'Walkable downtown'],
  },
  mccaysville: {
    intro: 'McCaysville is Copperhill’s twin across the Georgia and Tennessee line. The two towns share one downtown along the river.',
    highlights: [
      { title: 'The state line', text: 'A line on the ground downtown lets you stand in two states at once.' },
      { title: 'Scenic Railway stop', text: 'The Blue Ridge train turns around here, bringing visitors to the shops and restaurants.' },
      { title: 'Toccoa and Ocoee', text: 'The Toccoa River becomes the Ocoee as it crosses into Tennessee.' },
    ],
    livingHere: 'Smaller in-town homes plus cabins and acreage in the hills around the Copper Basin.',
    goodFor: ['Cabins', 'Small-town living', 'River property'],
  },
  ellijay: {
    intro: 'Ellijay is the Gilmer County seat and the apple capital of Georgia, with the shortest drive to Atlanta of any town on this map.',
    highlights: [
      { title: 'Apple country', text: 'Orchards and farm stands line the highways, and the apple festival fills town every October.' },
      { title: 'Wineries', text: 'A growing number of vineyards and tasting rooms in the surrounding hills.' },
      { title: 'Carters Lake', text: 'A deep, undeveloped Corps of Engineers lake south of town.' },
    ],
    livingHere: 'Mountain homes, cabins and gated communities, popular with buyers who still need to get to Atlanta.',
    goodFor: ['Commuter-friendly mountain homes', 'Cabins', 'Second homes'],
  },
  copperhill: {
    intro: 'Copperhill is a small river town in the Copper Basin of Polk County, Tennessee, sharing its downtown with McCaysville, Georgia.',
    highlights: [
      { title: 'Ocoee River', text: 'World-class whitewater rafting starts a short drive downstream.' },
      { title: 'Ocoee Whitewater Center', text: 'Built for the 1996 Olympic canoe and kayak events, now a park with trails along the river.' },
      { title: 'Copper Basin history', text: 'Mining shaped the land and the towns here for more than a century.' },
    ],
    livingHere: 'Older homes in town and cabins in the hills. Tennessee has no state income tax on wages, which draws some buyers.',
    goodFor: ['Cabins', 'River property', 'Small-town living'],
  },
  ducktown: {
    intro: 'Ducktown is a quiet Copper Basin town a few minutes from Copperhill, with deep mining roots.',
    highlights: [
      { title: 'Ducktown Basin Museum', text: 'Copper-mining history at the old Burra Burra mine site.' },
      { title: 'Ocoee whitewater', text: 'Rafting outfitters and the Whitewater Center are close by on US 64.' },
      { title: 'Cherokee National Forest', text: 'National forest surrounds the basin, with trails and back roads.' },
    ],
    livingHere: 'Modest homes and acreage at lower prices than the lake towns, with quick access to both Georgia and North Carolina.',
    goodFor: ['Land and acreage', 'First homes', 'Outdoor recreation'],
  },
  benton: {
    intro: 'Benton is the Polk County seat, at the western end of the Ocoee River gorge.',
    highlights: [
      { title: 'Ocoee River gorge', text: 'US 64 follows the river through the gorge, past rafting put-ins and overlooks.' },
      { title: 'Lake Ocoee', text: 'Also called Parksville Lake, a TVA lake ringed by national forest.' },
      { title: 'Cherokee National Forest', text: 'Trails, camping and back roads in every direction.' },
    ],
    livingHere: 'Rural homes, farms and land at lower elevation, closer to Cleveland and Chattanooga for shopping and work.',
    goodFor: ['Land and acreage', 'Small farms', 'Commuter-friendly'],
  },
  'tellico-plains': {
    intro: 'Tellico Plains is a small Monroe County town at the western end of the Cherohala Skyway.',
    highlights: [
      { title: 'Cherohala Skyway', text: 'A high, winding scenic road across the mountains to Robbinsville, North Carolina.' },
      { title: 'Bald River Falls', text: 'A big roadside waterfall on the Tellico River, a short drive from town.' },
      { title: 'Tellico River', text: 'A favorite trout stream that runs right through the national forest.' },
    ],
    livingHere: 'Cabins, river property and acreage, with a quiet pace and lower prices than the lake markets.',
    goodFor: ['Cabins', 'River property', 'Land and acreage'],
  },
  robbinsville: {
    intro: 'Robbinsville is the Graham County seat, surrounded by national forest, lakes and some of the most scenic roads in the Southeast.',
    highlights: [
      { title: 'Lake Santeetlah', text: 'A lake with most of its shoreline in national forest, so it stays wild and quiet.' },
      { title: 'Joyce Kilmer Memorial Forest', text: 'One of the largest stands of old-growth forest in the East.' },
      { title: 'Skyway, Dragon and Fontana', text: 'The east end of the Cherohala Skyway, the Tail of the Dragon on US 129, and Fontana Lake are all nearby.' },
    ],
    livingHere: 'Remote mountain homes, lake-view houses and cabins. Expect longer drives for big shopping, and check road and winter access carefully.',
    goodFor: ['Lake-view homes', 'Cabins', 'Remote mountain living'],
  },
  marble: {
    intro: 'Marble is a quiet valley community between Murphy and Andrews, along the Valley River.',
    highlights: [
      { title: 'Between two towns', text: 'About twelve minutes to Murphy and a little less to Andrews.' },
      { title: 'Valley River', text: 'Open bottomland and pasture along the river.' },
      { title: 'Room to spread out', text: 'Bigger lots and small farms are common here.' },
    ],
    livingHere: 'Mostly homes on acreage and small farms, plus building lots. Good for buyers who want space but not a long drive.',
    goodFor: ['Land and acreage', 'Small farms', 'Full-time living'],
  },
};

export const REFERRAL: Record<Exclude<StateKey, 'NC'>, string> = {
  GA: 'Matt is licensed in North Carolina. For a home in Georgia, he will connect you with a Georgia agent he trusts and stay in touch along the way.',
  TN: 'Matt is licensed in North Carolina. For a home in Tennessee, he will connect you with a Tennessee agent he trusts and stay in touch along the way.',
};
