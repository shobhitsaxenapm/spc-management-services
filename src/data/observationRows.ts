import { RowInfo } from './srsRows';

export const observationRows: Record<string, RowInfo> = {
  O1: {
    title: 'Observation · About Page · 1. Our Story (Randstad Reference)',
    before: 'Plain 3-column story block next to Key Facts without visual journey milestones or snapshot strip.',
    after: 'Restructured with a Randstad "Our History"-inspired chronological journey timeline (2004 → Expansion → ISO 9001:2015 → Today) alongside the verbatim 5-paragraph SPC story and Key Facts panel.',
  },
  O2: {
    title: 'Observation · About Page · 2. What We Do (Randstad Reference)',
    before: 'Simple 6 icon + text items in a flat grid.',
    after: 'Structured Randstad About-style capability showcase cards with numbered indicators, clear category framing, and direct jump links into Solutions.',
  },
  O3: {
    title: 'Observation · About Page · 3. Why SPC? (Randstad Reference)',
    before: 'Basic 4 white cards with uniform styling.',
    after: 'Randstad-inspired differentiator pillars with top accent framing, highlight metrics (22+ Years, Pan-India, Tech-Enabled, Client-First), and clean visual hierarchy.',
  },
  O4: {
    title: 'Observation · About Page · 4. Testimonials (ADP Reference)',
    before: 'No testimonials section existed on the About page.',
    after: 'Added a new ADP India (in.adp.com)-inspired Client Testimonials & Stories section with sector filter tabs (All, Corporate, Government, Development & Public Health), challenge/outcome spotlight, and quote cards.',
    note: 'Sample placeholder quotes shown for layout review until SPC supplies client-approved testimonials.',
  },
  O5: {
    title: 'Observation · About Page · 5. Client List (Randstad Reference)',
    before: 'Static 4 marquee tiles + flat 4×4 client grid without sector filtering.',
    after: 'Randstad-inspired Client Portfolio with interactive sector filter tabs (All, Corporate & Industrial, Government & Public Sector, Social Impact) and clean structured client tiles.',
    note: 'Uses existing client list grouped by sector; ready for SPC final sector-wise client roster.',
  },
  O6: {
    title: 'Observation · Solutions Page · Sectors & Services (BCG Reference)',
    before: 'Solutions page only showed 6 Service cards; no dedicated Sectors section existed.',
    after: 'Added a BCG About Overview-inspired Sectors & Services switcher and full interactive Sectors deep-dive (1. Government Sector, 2. Public Health, 3. Corporate, 4. Development Sector) using verbatim copy from the observation sheet.',
  },
  O7: {
    title: 'Observation · Lifecycle Sync (Home 8-step vs Solutions 6-step)',
    before: 'Home showed 8 steps (Plan → Recruit → Deploy → Manage → Payments → Comply → Report → Improve) while Solutions filtered to 6 steps (dropping Plan and Improve).',
    after: 'Synced Solutions hero lifecycle diagram to display all 8 steps matching the Home page.',
  },
  O8: {
    title: 'Observation · Home Page · Sector Expertise Redirect',
    before: 'All 3 Sector Expertise cards and "Explore our Sector Expertise" on the Home page redirected to the About (Company) page.',
    after: 'Redirected all 3 cards (Corporate & Industrial → Corporate, Government & Public Sector → Government, Social Impact → Development Sector) and the Explore link to Solutions → Sectors section.',
  },
  O9: {
    title: 'Observation · Home Page · More Photos for Government & Social Impact',
    before: 'Corporate & Industrial rotated 4 photos, while Government & Public Sector and Social Impact only had 1 static photo each.',
    after: 'Added 3 more photos each to Government & Public Sector (4 total) and Social Impact (4 total) with matching 3-second auto-rotation, hover cycling, and indicator dots.',
  },
  O10: {
    title: 'Observation · Solutions Page · Images Next to Services Content',
    before: 'The 6 Service cards on Solutions showed icons and text only with no photography.',
    after: 'Added bespoke editorial photography beside/within each of the 6 Service cards (and modal headers) on the Solutions page.',
  },
  O11: {
    title: 'Observation · Interactive Flow Charts with Fade-In Animation',
    before: 'Static lifecycle strip and approach steps without staggered fade-in or step-by-step interactivity.',
    after: 'Added staggered viewport fade-in animations and interactive step inspection across the Workforce Lifecycle strip, How We Work flow, and Sector Approach timelines.',
  },
};
