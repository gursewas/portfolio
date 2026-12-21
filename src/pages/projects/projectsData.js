/*
 * Portfolio content: public works projects in Roseville, California.
 *
 * Source: "Roseville Public Works Project Summaries". Keep entries factual;
 * do not add metrics, dates or outcomes the source does not state.
 *
 * Fields
 *   discipline    shown on the card and in the detail meta line
 *   summary       one-sentence card description and detail subtitle
 *   overview      project description (paragraphs)
 *   scope         the overall project's engineering scope
 *   contributions my own role, as { title, text } items
 *   notes         optional extra sections, as { label, text }
 *   agency, roles, consultants, software, status, duration, phase, value
 *                 the project page's information row (shown only when present)
 *   figures       authentic drawings/maps for the scope section, as
 *                 { src, width, height, alt, caption, credit, href }
 *   gallery       authentic project photos (same shape); omit when none exist
 *   sources       public references
 *   hero          illustrative linework from drawings.jsx, used on the project page.
 *                 Give a project `image: { src, alt }` to show a photo there instead.
 *   cardImage     the Portfolio grid photo, in public/projects/<file>-{640,1200}.webp.
 *                 kind "location": the project's street, not the project itself.
 *                 kind "representative": similar infrastructure elsewhere.
 *                 None of these shows the project. `credit` holds the attribution
 *                 the CC BY / CC BY-SA licenses require; it is not shown yet.
 */

export const PROJECTS = [
  {
    slug: "atlantic-vernon-traffic-improvements",
    title: "Atlantic/Vernon Street Traffic Improvements",
    discipline: "Transportation",
    summary:
      "Traffic-calming improvements along an S-curve to reduce collision risk and improve pedestrian and bicycle access.",
    location: "Roseville, CA",
    agency: "City of Roseville",
    hero: { kind: "street", seed: 21 },
    cardImage: {
      file: "atlantic-vernon",
      alt: "Vernon Street gateway arch and landscaped median in downtown Roseville",
      kind: "location",
      place: "Vernon Street, Roseville",
      credit: {
        title: "Vernon Street Arch In Downtown Roseville Ca.",
        author: "Noah_Loverbear",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source: "https://commons.wikimedia.org/wiki/File:Vernon_Street_Arch_In_Downtown_Roseville_Ca._-_panoramio.jpg",
      },
    },
    overview: [
      "Traffic-calming improvements along the S-curve between Lincoln and Yosemite streets, designed to reduce collision risk and improve pedestrian and bicycle access.",
      "The City estimated construction at $1 million, including approximately $487,000 in state highway safety grant funding.",
    ],
    scope: [
      "Lane reductions",
      "Raised landscaped medians",
      "Illuminated pedestrian crossing",
      "ADA curb ramps",
      "Green bike lanes",
      "Selected left-turn restrictions",
    ],
    contributions: [
      {
        title: "Consultant coordination",
        text: "Collaborated with Bennett Engineering to develop the plans, specifications and estimates (PS&E).",
      },
      {
        title: "Design development and review",
        text: "Contributed to design development and consultant design review through completion of the design phase.",
      },
    ],
    roles: ["Design and consultant coordination"],
    consultants: ["Bennett Engineering"],
    value: "$1M construction estimate",
    figures: [
      {
        src: "/projects/docs/atlantic-vernon-plan.webp",
        width: 1109,
        height: 620,
        alt: "Project plan over an aerial photo of the Atlantic/Vernon S-curve between Lincoln and Yosemite streets, with a legend for bike lane median, landscaped median, crosswalks and the Folsom access lane",
        caption: "Project plan: bike lane median, landscaped medians, crosswalks and the Folsom access lane along the S-curve.",
        credit: "City of Roseville",
        href: "https://www.roseville.ca.gov/public_works/current_projects/atlantic_vernon_street_traffic_improvements.php",
      },
      {
        src: "/projects/docs/atlantic-vernon-area-map.webp",
        width: 1200,
        height: 654,
        alt: "Map of the project area along Atlantic and Vernon streets, with Jefferson, Folsom and Walnut intersections highlighted",
        caption: "Project area along the Vernon/Atlantic S-curve between Lincoln and Yosemite streets.",
        credit: "City of Roseville",
        href: "https://www.roseville.ca.gov/public_works/current_projects/atlantic_vernon_street_traffic_improvements.php",
      },
    ],
    sources: [
      {
        label: "City project page",
        href: "https://www.roseville.ca.gov/public_works/current_projects/atlantic_vernon_street_traffic_improvements.php",
      },
      { label: "June 30 reopening notice", href: "https://www.roseville.ca.gov/articles/827.php" },
    ],
  },
  {
    slug: "soundwall-rehabilitation-beautification",
    title: "Soundwall Rehabilitation and Beautification Project",
    discipline: "Infrastructure Rehabilitation",
    summary:
      "A citywide program to structurally rehabilitate City-owned soundwalls and develop aesthetic improvement designs.",
    location: "Roseville, CA",
    agency: "City of Roseville",
    hero: { kind: "site", seed: 22 },
    cardImage: {
      file: "soundwall",
      alt: "Concrete soundwall along a residential street",
      kind: "representative",
      credit: {
        title: "I-95 Noise Wall Pelham Manor",
        author: "Transpoman",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source: "https://commons.wikimedia.org/wiki/File:I-95_Noise_Wall_Pelham_Manor.jpg",
      },
    },
    overview: [
      "A citywide program to structurally rehabilitate City-owned soundwalls and develop aesthetic improvement designs consistent with applicable Covenants, Conditions & Restrictions (CC&Rs) and Architectural Design Guidelines.",
      "The project remains in design.",
    ],
    scope: [
      "Structural rehabilitation of City-owned soundwalls",
      "Aesthetic improvement designs consistent with CC&Rs and Architectural Design Guidelines",
    ],
    contributions: [
      {
        title: "Structural rehabilitation",
        text: "Personally conducted soundwall condition assessments, coordinated structural repair requirements with the City structural engineer and prepared rehabilitation plans.",
      },
      {
        title: "Beautification",
        text: "Collaborated with Mark Thomas to develop a beautification report, design alternatives, implementation cost estimates and a feasibility report.",
      },
      {
        title: "GIS and asset management",
        text: "Developed the GIS database and interactive map that document soundwall condition and maintenance responsibility. The map is publicly available on the City website.",
      },
    ],
    roles: ["Design engineer", "Project engineer"],
    consultants: ["Mark Thomas"],
    figures: [
      {
        src: "/projects/docs/soundwall-map.webp",
        width: 800,
        height: 530,
        alt: "Citywide map of Roseville sound walls, color-coded as City of Roseville CFD/LLD maintained, City of Roseville, or private",
        caption: "Roseville sound walls by maintenance responsibility: City CFD/LLD maintained, City-owned and private (2026).",
        credit: "City of Roseville",
        href: "https://www.roseville.ca.gov/public_works/street_maintenance/sound_walls_sidewalks.php",
      },
    ],
    software: ["GIS"],
    status: "In design",
    sources: [
      { label: "City soundwall map", href: "https://www.roseville.ca.gov/public_works/street_maintenance/sound_walls_sidewalks.php" },
      {
        label: "GIS soundwall layer",
        href: "https://ags.roseville.ca.us/arcgis/rest/services/PublicServices/AccessRestrictionInfrastructure/FeatureServer/0",
      },
    ],
  },
  {
    slug: "cirby-creek-bank-repair",
    title: "Cirby Creek Bank Repair Project",
    discipline: "Water Resources",
    summary: "Creek bank repair to address erosion and improve bank stability along Cirby Creek.",
    location: "Roseville, CA",
    agency: "City of Roseville",
    hero: { kind: "floodplain", seed: 23 },
    cardImage: {
      file: "cirby-creek",
      alt: "Rock riprap placed along a repaired waterside bank",
      kind: "representative",
      credit: {
        title: "Corps completes Yolo Bypass levee repairs",
        author: "U.S. Army Corps of Engineers, Sacramento District",
        license: "Public domain",
        source: "https://commons.wikimedia.org/wiki/File:Corps_completes_Yolo_Bypass_levee_repairs_(6792076725).jpg",
      },
    },
    overview: [
      "A creek bank repair project to address erosion and improve bank stability along Cirby Creek.",
      "The California Water Boards record identifies the City-owned project site (Place ID 879148).",
    ],
    scope: ["Erosion repair along the creek bank", "Bank stability improvements"],
    contributions: [
      {
        title: "Design review",
        text: "Reviewed the 30%, 60% and 90% design submittals for technical adequacy, constructability, City engineering standards and environmental requirements.",
      },
      {
        title: "Project administration",
        text: "Monitored project progress and administered progress payments.",
      },
    ],
    roles: ["Design review", "Project administration"],
    sources: [
      {
        label: "California Water Boards site record",
        href: "https://ciwqs.waterboards.ca.gov/ciwqs/readOnly/CiwqsReportServlet?placeID=879148&reportName=facilityAtAGlance",
      },
      { label: "Bid listing", href: "https://bidbanana.com/contract/a7XxmWPUPPUoPDgaccJY" },
    ],
  },
  {
    slug: "royer-park-ada-improvements",
    title: "Royer Park ADA Improvement Project",
    discipline: "Site Civil",
    summary:
      "Accessibility upgrades throughout Royer Park to meet ADA requirements and improve pedestrian access and connectivity.",
    location: "Roseville, CA",
    agency: "City of Roseville",
    hero: { kind: "park", seed: 24 },
    cardImage: {
      file: "royer-park",
      alt: "Concrete sidewalk ramp with tactile paving at a curb",
      kind: "representative",
      credit: {
        title: "Long gradual sidewalk ramp to tactile paving and curb cut",
        author: "Ezekielf",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source: "https://commons.wikimedia.org/wiki/File:Long_gradual_sidewalk_ramp_to_tactile_paving_and_curb_cut_in_Colchester_VT.jpg",
      },
    },
    overview: [
      "Upgraded infrastructure throughout Royer Park to meet Americans with Disabilities Act (ADA) accessibility requirements and improve pedestrian access and connectivity.",
    ],
    scope: [
      "New ADA-compliant curb ramps and walkways",
      "Regrading of pedestrian routes",
      "Relocation of existing irrigation lines",
    ],
    contributions: [
      {
        title: "Survey and design",
        text: "Personally performed preconstruction surveying and independently prepared the design plans in Civil 3D, the specifications and the engineer’s cost estimate.",
      },
      {
        title: "Construction management",
        text: "Managed bidding and construction through completion, including contractor coordination, inspections and progress payments.",
      },
    ],
    roles: ["Design", "Construction management"],
    software: ["Civil 3D"],
  },
  {
    slug: "roseville-drainage-improvements",
    title: "Roseville Drainage Improvement Project",
    discipline: "Stormwater",
    summary:
      "Drainage infrastructure and street grading improvements to improve runoff conveyance and roadway drainage and reduce localized flooding.",
    location: "Roseville, CA",
    agency: "City of Roseville",
    hero: { kind: "utility", seed: 25 },
    cardImage: {
      file: "drainage",
      alt: "Crew lowering a concrete storm drain pipe into a trench beside a line of installed pipe",
      kind: "representative",
      credit: {
        title: "A new drainage line in south Sacramento",
        author: "U.S. Army Corps of Engineers, Sacramento District (Todd Plain)",
        license: "Public domain",
        source: "https://commons.wikimedia.org/wiki/File:A_new_drainage_line_in_south_Sacramento_(6997140996).jpg",
      },
    },
    overview: [
      "Municipal drainage improvements along various Roseville streets to improve surface runoff conveyance, stormwater infrastructure and roadway drainage, and to reduce localized flooding.",
    ],
    scope: [
      "Street regrading",
      "Storm drain infrastructure upgrades",
      "Curb and gutter improvements",
      "Storm drain inlet upgrades",
    ],
    contributions: [
      {
        title: "Project management",
        text: "Managed the project from 2021 to 2023.",
      },
      {
        title: "Design",
        text: "Developed the grading and drainage designs and PS&E in Civil 3D, and oversaw surveying for grading.",
      },
      {
        title: "Construction management",
        text: "Managed bidding, contractor coordination, construction inspections, progress payments and final acceptance.",
      },
    ],
    roles: ["Project manager"],
    software: ["Civil 3D"],
    duration: "2021–2023",
  },
  {
    slug: "blue-oaks-boulevard-widening",
    title: "Blue Oaks Boulevard Roadway and Bridge Widening",
    discipline: "Transportation",
    summary: "Phase 1 rehabilitated and resurfaced the roadway to prepare the corridor for future widening.",
    location: "Roseville, CA",
    agency: "City of Roseville",
    hero: { kind: "grading", seed: 26 },
    cardImage: {
      file: "blue-oaks",
      alt: "Blue Oaks Boulevard in Roseville, photographed in 2012",
      kind: "location",
      place: "Blue Oaks Blvd., Roseville, 2012",
      credit: {
        title: "Roseville CA: Blue Oaks Blvd.",
        author: "UncleVinny",
        license: "CC BY 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
        source: "https://commons.wikimedia.org/wiki/File:Roseville_CA,_Blue_Oaks_Blvd._-_panoramio.jpg",
      },
    },
    overview: [
      "Phase 1 rehabilitated and resurfaced the roadway to prepare the corridor for future widening.",
      "The broader widening program is intended to increase capacity and relieve a regional traffic bottleneck.",
    ],
    scope: [
      "Pavement rehabilitation",
      "Drainage infrastructure upgrades",
      "Striping improvements",
      "Traffic detection loop upgrades",
    ],
    contributions: [
      {
        title: "Design",
        text: "As design engineer, independently prepared the complete Phase 1 PS&E package in Civil 3D.",
      },
      {
        title: "Construction management",
        text: "As project engineer and resident engineer, oversaw construction through final acceptance, including contractor coordination, inspections, progress payments, change orders and quality control.",
      },
    ],
    notes: [
      {
        label: "Future phase",
        text: "Phase 2 plans an additional westbound travel lane and a parallel bridge span over Industrial Avenue and the railroad corridor. The City’s estimated $30 million budget relates to the broader widening program, not Phase 1 alone.",
        figure: {
          src: "/projects/docs/blue-oaks-bridge-section.webp",
          width: 800,
          height: 318,
          alt: "Typical section of the proposed parallel bridges, with lane, bike lane, multi-use path and sidewalk widths",
          caption: "Bridge typical section published with the design consultant announcement for the widening program.",
          credit: "Mark Thomas",
          href: "https://www.markthomas.com/news-updates/mark-thomas-selected-for-blue-oaks-boulevard-roadway-bridge-widening-project-in-roseville/",
        },
      },
    ],
    roles: ["Design engineer", "Project engineer", "Resident engineer"],
    software: ["Civil 3D"],
    phase: "Phase 1",
    sources: [
      {
        label: "City widening project page",
        href: "https://www.roseville.ca.gov/public_works/current_projects/blue_oaks_boulevard_roadway_bridge_widening.php",
      },
      {
        label: "Design consultant announcement",
        href: "https://www.markthomas.com/news-updates/mark-thomas-selected-for-blue-oaks-boulevard-roadway-bridge-widening-project-in-roseville/",
      },
    ],
  },
];
