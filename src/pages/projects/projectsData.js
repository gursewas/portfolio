/*
 * Portfolio content: JMA Civil projects first, then City of Roseville projects.
 *
 * Sources: "Website JMA" and "Roseville Public Works Project Summaries". Keep
 * entries factual; do not add metrics, dates or outcomes the sources do not state.
 *
 * Fields
 *   discipline    shown in the detail meta line
 *   summary       one-sentence card description and detail subtitle
 *   overview      project description (paragraphs)
 *   scope         the overall project's engineering scope
 *   contributions my own role, as { title, text } items
 *   components    optional sub-projects, as { title, text, figure? }
 *   notes         optional extra sections, as { label, text }
 *   expertise     optional technical expertise list
 *   agency, firm, roles, consultants, software, status, duration, phase, value
 *                 the project page's information row (shown only when present)
 *   figures       authentic drawings/maps for the scope section, as
 *                 { src, width, height, alt, caption, credit }
 *   gallery       authentic project photos (same shape); omit when none exist
 *   hero          illustrative linework from drawings.jsx, used on the project page.
 *                 Give a project `image: { src, alt }` to show a photo there instead.
 *   cardImage     the Portfolio grid photo (4:3), in public/projects/<file>-{640,1200}.webp.
 *                 kind "location": the project's street, not the project itself.
 *                 kind "representative": similar infrastructure elsewhere.
 *                 None of these shows the project. `credit` holds the attribution
 *                 the CC BY / CC BY-SA licenses require; it is not shown yet.
 */

export const PROJECTS = [
  // ── JMA Civil (2024–2025) ─────────────────────────────────────────────
  {
    slug: "ace-ripon-passenger-platform",
    title: "Ripon Passenger Platform",
    discipline: "Transportation",
    summary: "A new passenger rail station within the Union Pacific Railroad corridor in Ripon.",
    location: "Ripon, CA",
    firm: "JMA Civil",
    agency: "San Joaquin Regional Rail Commission",
    hero: { kind: "grading", seed: 31 },
    cardImage: {
      file: "ace-ripon",
      alt: "Plan of the Ripon Station site showing the platform beside the proposed track, the pedestrian overcrossing to South Industrial Avenue, the Main Street overcrossing and State Route 99",
      kind: "plan",
      place: "Ripon Station, environmental-phase preliminary plan (2018)",
      credit: {
        title: "ACE Extension Lathrop to Ceres/Merced EIR, Appendix C-7, sheet TT-D1018-LC",
        author: "San Joaquin Regional Rail Commission",
        license: "Public agency environmental document",
        source: "https://d2j5fyfnufxt9o.cloudfront.net/wp-content/uploads/Appendix-C-7-Prelim-Engineering-Plans.pdf",
      },
    },
    overview: [
      "A new passenger rail station located within the City of Ripon: a 975-foot platform, about one mile of track improvements, pedestrian access and the civil infrastructure that supports them.",
      "The design had to integrate the new railroad infrastructure with adjacent industrial properties, the existing roadway network, at-grade crossings and stormwater systems.",
    ],
    scope: [
      "Civil site planning and industrial site grading",
      "Earthwork balancing and quantity estimates",
      "Railroad alignments, profiles and turnout geometry",
      "Access road redesign and at-grade crossings",
      "Hydrologic analysis and peak discharge",
      "Storm drain network design and pipe sizing",
      "Detention basin design",
      "Plans, profiles, cross-sections and hydrology report",
    ],
    figures: [
      {
        src: "/projects/docs/ace-ripon-station-plan.webp",
        width: 2400,
        height: 688,
        alt: "Plan sheet of the Union Pacific corridor through Ripon, showing the Ripon Station platform limits, the pedestrian overcrossing to South Industrial Avenue, the Main Street overcrossing, proposed track and right-of-way",
        caption: "Environmental-phase preliminary plan of the station site, prepared before final design (2018).",
        credit: "SJRRC / AECOM, ACE Extension EIR",
      },
    ],
    contributions: [
      {
        title: "Site plan, grading and earthwork",
        text: "I developed the civil site plan and grading for both the railroad corridor and the adjoining industrial property: finished grade elevations, slope configurations, cut-and-fill calculations and earthwork optimization, fitting the platform and track to existing properties, roadway elevations and site conditions.",
      },
      {
        title: "Railroad and roadway geometry",
        text: "Developed the horizontal and vertical railroad alignments, track profiles and turnout geometry, and redesigned the access roads and at-grade crossings, with roadway profiles, cross slopes and pavement transitions that maintain connectivity with existing infrastructure.",
      },
      {
        title: "Drainage and detention",
        text: "Designed an integrated stormwater collection, conveyance and detention system serving the corridor and the industrial property, including the storm drain network, pipe sizing, drainage patterns and detention storage requirements.",
      },
      {
        title: "Hydrology report",
        text: "Authored the hydrology report and supporting calculations: watershed delineation, drainage area mapping, runoff analysis, peak discharge and detention basin capacity. These established the technical basis for the stormwater design.",
      },
      {
        title: "Design deliverables",
        text: "Prepared the site, grading and drainage plans, railroad and roadway profiles, cross-sections and construction details through the preliminary, 30% and 60% milestones.",
      },
    ],
    expertise: [
      "Industrial site development",
      "Surface modeling",
      "Grading and drainage design",
      "Earthwork analysis and balancing",
      "Railroad geometric design",
      "Roadway geometric design",
      "At-grade crossing design",
      "Hydrologic and hydraulic analysis",
      "Storm drain network design",
      "Detention basin design",
      "Technical report preparation",
    ],
    roles: ["Design engineer"],
    phase: "Preliminary, 30% and 60% design",
  },
  {
    slug: "port-of-stockton-rail-expansion",
    title: "Port of Stockton",
    discipline: "Site Development",
    summary: "Long Lead Double Track and McCloy Rail Classification Yard at the Port of Stockton.",
    location: "Stockton, CA",
    agency: "Port of Stockton",
    firm: "JMA Civil",
    hero: { kind: "site", seed: 32 },
    cardImage: {
      file: "port-stockton",
      alt: "Aerial view of the McCloy Avenue rail corridor on Rough and Ready Island at the Port of Stockton, with yard tracks between warehouses",
      kind: "location",
      place: "McCloy Avenue rail corridor, Port of Stockton (aerial)",
      credit: {
        title: "NAIP Plus orthoimagery, Port of Stockton",
        author: "USGS / USDA, The National Map",
        license: "Public domain",
        source: "https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPPlus/ImageServer",
      },
    },
    overview: [
      "The Long Lead Double Track (LLDT) and McCloy Rail Classification Yard projects expand freight rail infrastructure at the Port of Stockton to accommodate increased freight capacity and future industrial development.",
      "Integrating the proposed rail infrastructure within an active industrial landscape required the regrading of adjacent industrial sites to accommodate new track elevations and connections. The design involved coordinating site grading, roadway geometry, at-grade crossings, and stormwater infrastructure to maintain industrial access, establish effective drainage patterns, and achieve seamless tie-ins to existing infrastructure.",
    ],
    scope: [
      "Large-scale industrial site grading",
      "Civil 3D surface modeling",
      "Earthwork balancing and quantity estimates",
      "Railroad alignments, profiles and turnout geometry",
      "Access road and at-grade crossing redesign",
      "Hydrologic analysis and peak discharge",
      "Storm drain network design",
      "Detention basin design",
    ],
    figures: [
      {
        src: "/projects/docs/port-stockton-lldt-layout.webp",
        width: 1800,
        height: 1100,
        alt: "Layout of the Long Lead Double Track over an aerial of the Port's East Complex, from the BNSF Stockton Subdivision past the 700 Yard and through the Port Yard to proposed double-track bridges over the San Joaquin River",
        caption: "Long Lead Double Track layout through the East Complex.",
        credit: "Port of Stockton, TCEP project report (2021)",
      },
      {
        src: "/projects/docs/port-stockton-mccloy-plan-profile.webp",
        width: 2257,
        height: 1484,
        alt: "McCloy Yard plan and profile sheet: four new tracks between Fyffe Street and McCloy Avenue, turnouts and curve data, a 4,300-foot underdrain, the limit of grading and the Track C profile",
        caption: "McCloy Yard plan and profile at 15% design (2021).",
        credit: "JMA Civil for the Port of Stockton",
      },
      {
        src: "/projects/docs/port-stockton-mccloy-sections.webp",
        width: 2229,
        height: 1467,
        alt: "McCloy Yard typical sections: four tracks on an underdrain and three tracks with a ditch, with 48:1 cross slopes, 2:1 side slopes, walkways and utility relocations",
        caption: "McCloy Yard typical sections at 15% design: underdrain and ditch options (2021).",
        credit: "JMA Civil for the Port of Stockton",
      },
    ],
    contributions: [
      {
        title: "Yard grading and earthwork",
        text: "I developed the grading for both projects. The work extended beyond the railroad corridor into the surrounding industrial properties, where existing yards had to be extensively regraded to suit the proposed track geometry and elevations. Working from Civil 3D surface models, I set finished grades and slopes, ran cut-and-fill calculations and optimized earthwork quantities.",
      },
      {
        title: "Railroad and roadway geometry",
        text: "Developed the horizontal and vertical railroad alignments, track profiles and turnout geometry, and redesigned access roads and at-grade crossings so vehicles keep moving through the industrial facilities.",
      },
      {
        title: "Drainage and hydrology",
        text: "Designed an interconnected stormwater collection and conveyance network with detention, and authored the hydrology report and calculations: watershed delineation, runoff analysis, peak discharge and detention basin capacity.",
      },
      {
        title: "Design deliverables",
        text: "Prepared site, grading and drainage plans, railroad and roadway profiles, cross-sections and construction details, balancing rail operations, site access, earthwork efficiency and stormwater management.",
      },
    ],
    expertise: [
      "Industrial site development",
      "Surface modeling",
      "Grading and drainage design",
      "Earthwork analysis and balancing",
      "Railroad geometric design",
      "Roadway geometric design",
      "At-grade crossing design",
      "Hydrologic analysis",
      "Detention basin design",
      "Technical report preparation",
    ],
    roles: ["Design engineer"],
    software: ["Civil 3D"],
  },
  {
    slug: "embarcadero-west-rail-safety",
    title: "Embarcadero West Safety and Access Improvement",
    discipline: "Roadway Design",
    summary: "Roadway, crossing, accessibility and stormwater improvements along Oakland's waterfront.",
    location: "Oakland, CA",
    agency: "City of Oakland",
    firm: "JMA Civil",
    hero: { kind: "street", seed: 33 },
    cardImage: {
      file: "embarcadero-west",
      alt: "Concept rendering of the Broadway crossing at Embarcadero West, looking toward Jack London Square",
      kind: "rendering",
      place: "Broadway at Embarcadero West, Oakland",
      credit: {
        title: "Broadway crossing concept rendering",
        author: "JMA Civil",
      },
    },
    overview: [
      "The Embarcadero West Rail Safety and Access Improvements project takes a Complete Streets approach to approximately one mile of Oakland’s waterfront, enhancing connectivity between West Oakland, Jack London Square, and the Port of Oakland while supporting economic development and revitalization along the Jack London Square waterfront.",
      "The project integrates roadway design, improvements to eight at-grade railroad crossings, pedestrian accessibility, multimodal facilities, stormwater design, and an alternative overweight truck route. These improvements balance pedestrian and bicycle mobility, industrial access, and active railroad operations within a constrained urban corridor, creating a safer, more accessible, and better-connected waterfront environment.",
    ],
    scope: [
      "Roadway geometry, profiles and cross slopes",
      "Overweight truck route improvements",
      "Eight at-grade railroad crossings",
      "Roadway, sidewalk and driveway grading",
      "ADA curb ramps and accessible routes",
      "Stormwater conveyance, curb and gutter",
      "Low-impact development treatment",
      "Multiuse trail and bicycle facilities",
    ],
    figures: [
      {
        src: "/projects/docs/embarcadero-west-corridor-map.webp",
        width: 2000,
        height: 889,
        alt: "Corridor map: the overweight corridor from the Port of Oakland to Market Street, and the rail safety and access segment along Embarcadero West with crossings from Market Street to Oak Street",
        caption: "Project corridor: the overweight truck route and the eight crossings from Market Street to Oak Street.",
        credit: "City of Oakland",
      },
      {
        src: "/projects/docs/embarcadero-west-oak-street-plan.webp",
        width: 3000,
        height: 1500,
        alt: "Phase 1 site plan for Oak Street and Embarcadero West, showing new crossing gates, a traffic signal, ADA curb ramps, a two-way cycle track, medians, lighting and street trees",
        caption: "Phase 1 site plan, Oak Street improvements (2026).",
        credit: "City of Oakland / Parsons",
      },
      {
        src: "/projects/docs/embarcadero-west-broadway-rendering.webp",
        width: 1172,
        height: 708,
        alt: "Concept rendering of the Broadway crossing at Embarcadero West, looking toward Jack London Square, with pavers, bollards, crossing gates and bike lanes",
        caption: "Concept rendering of the Broadway crossing.",
        credit: "JMA Civil",
      },
    ],
    contributions: [
      {
        title: "Roadway design",
        text: "As a senior project engineer, I worked as a design engineer under the direction of the registered civil engineer. I developed horizontal and vertical roadway geometry, profiles, cross slopes, pavement transitions and industrial access improvements, coordinating roadway elevations with the railroad, the at-grade crossings and adjacent properties.",
      },
      {
        title: "Accessibility",
        text: "Contributed to the grading and design of ADA-compliant curb ramps, sidewalks, driveway transitions and accessible pedestrian routes within the geometric constraints of the existing streets.",
      },
      {
        title: "Stormwater and water quality",
        text: "Contributed to the stormwater conveyance and low-impact development systems, integrating drainage and water quality treatment into the civil improvements.",
      },
      {
        title: "Design deliverables",
        text: "Developed coordinated civil plans, profiles, cross-sections and details that bring together roadway geometry, crossing improvements, grading, accessibility and stormwater management.",
      },
    ],
    expertise: [
      "Roadway geometric design",
      "Urban site development",
      "Grading and drainage design",
      "At-grade crossing design",
      "ADA compliance",
      "Low-impact development",
      "Water quality design",
      "Multimodal infrastructure",
    ],
    roles: ["Senior project engineer", "Design engineer"],
  },
  {
    slug: "california-high-speed-rail-cp4",
    title: "California High-Speed Rail",
    discipline: "Utility Relocation",
    summary: "Utility relocation design and as-built infrastructure assessment in Construction Package 4.",
    location: "Wasco and Shafter, CA",
    agency: "California High-Speed Rail Authority",
    firm: "JMA Civil",
    hero: { kind: "utility", seed: 34 },
    cardImage: {
      file: "chsr-cp4",
      alt: "Aerial view of the completed Wasco Viaduct carrying the high-speed rail guideway over the BNSF tracks south of Wasco",
      kind: "location",
      place: "Wasco Viaduct, Construction Package 4",
      credit: {
        title: "CAHSR Wasco Viaduct",
        author: "California High-Speed Rail Authority",
        license: "Public domain",
        source: "https://commons.wikimedia.org/wiki/File:CAHSR_Wasco_Viaduct.jpg",
      },
    },
    overview: [
      "Two assignments within Construction Package 4 of the California High-Speed Rail project, near Wasco and Shafter.",
      "The first relocated existing AT&T and PG&E overhead lines underground to make way for the high-speed rail alignment while limiting schedule impacts from pending utility owner coordination. The second checked as-built documentation for corridor access roads, fencing, gates and walkways against GIS records of existing infrastructure.",
    ],
    scope: [
      "Overhead-to-underground utility conversion",
      "Horizontal and vertical utility alignments",
      "Utility plan and profile drawings",
      "As-built drawing review",
      "Spatial assessment in ArcGIS",
      "Dimensional discrepancy evaluation",
      "Technical exhibits",
    ],
    contributions: [
      {
        title: "Utility relocation design",
        text: "I independently developed the utility relocation designs to keep deliverables moving while third-party coordination was pending: horizontal and vertical alignments, underground configurations, and plan and profile drawings in Civil 3D. After senior engineering review, the packages went to AT&T and PG&E for technical review and confirmation.",
      },
      {
        title: "Infrastructure assessment",
        text: "Compared as-built drawings with ArcGIS data from the supervising civil engineer to verify installation status and dimensional conformity, identifying infrastructure shown as built that had not been constructed and recorded dimensions that differed from existing conditions.",
      },
      {
        title: "Technical exhibits",
        text: "Prepared engineering exhibits documenting these findings for submission to the California High-Speed Rail Authority.",
      },
    ],
    expertise: [
      "Civil 3D",
      "ArcGIS",
      "Utility undergrounding",
      "Alignment design",
      "Plan and profile development",
      "Third-party utility coordination",
      "As-built verification",
      "Spatial data analysis",
    ],
    gallery: [
      {
        src: "/projects/docs/chsr-wasco-viaduct-construction.webp",
        width: 1600,
        height: 1066,
        alt: "The Wasco Viaduct under construction, with precast girders, a crawler crane, a concrete pump and a staging yard",
        caption: "The Wasco Viaduct under construction in Construction Package 4.",
        credit: "California High-Speed Rail Authority",
      },
      {
        src: "/projects/docs/chsr-wasco-viaduct-2024.webp",
        width: 1600,
        height: 960,
        alt: "The completed Wasco Viaduct crossing over the BNSF tracks, looking north toward Wasco",
        caption: "The completed viaduct over the BNSF line, looking north toward Wasco (2024).",
        credit: "California High-Speed Rail Authority",
      },
    ],
    roles: ["Senior Project Engineer"],
    software: ["Civil 3D", "ArcGIS"],
  },
  {
    slug: "sjjpa-capital-program",
    title: "SJJPA Capital Infrastructure Program",
    discipline: "Capital Project Delivery",
    summary: "Owner’s representation on three intercity passenger rail capital projects.",
    location: "Northern and Central California",
    agency: "San Joaquin Joint Powers Authority",
    firm: "JMA Civil",
    hero: { kind: "site", seed: 35 },
    cardImage: {
      file: "sjjpa",
      alt: "Amtrak San Joaquins train at the Stockton San Joaquin Street station platforms beside the historic depot",
      kind: "location",
      place: "San Joaquin Street station, Stockton",
      credit: {
        title: "San Joaquins leaving San Joaquin Street station, November 2024",
        author: "Pi.1415926535",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source: "https://commons.wikimedia.org/wiki/File:San_Joaquins_leaving_San_Joaquin_Street_station,_November_2024.JPG",
      },
    },
    overview: [
      "Owner’s representation and project engineering oversight for the San Joaquin Joint Powers Authority on three capital projects that expand the capacity and reliability of California’s intercity passenger rail network.",
      "Together they cover passenger station development, railroad capacity expansion, civil site improvements and operational infrastructure.",
    ],
    scope: [
      "Owner-side project engineering",
      "Construction progress and milestone monitoring",
      "Invoice and progress payment review",
      "Construction schedule evaluation",
      "Contract administration",
      "Technical review of engineering submittals",
      "Stakeholder coordination",
    ],
    contributions: [
      {
        title: "Owner’s representative",
        text: "I represented the Authority across projects with a combined estimated value of about $36.64 million, supporting its oversight of expenditures, schedule performance, contractual deliverables and technical requirements.",
      },
      {
        title: "Project engineering and cost control",
        text: "For CP Lake to West Escalon and the San Joaquin Street Layover, I handled owner-side project engineering: invoice and progress payment reviews, construction schedule assessments, contract administration and monitoring of project progress.",
      },
      {
        title: "Technical review",
        text: "For Oakley Station, my role was limited to technical review of engineering submittals and project documentation.",
      },
    ],
    components: [
      {
        title: "Oakley Station Platform · $8.28 million",
        text: "A new passenger station with a 700-foot platform, a 300-space parking facility, landscaping, pedestrian access, transit connections and supporting civil infrastructure.",
        figure: {
          src: "/projects/docs/sjjpa-oakley-rendering.webp",
          width: 866,
          height: 463,
          alt: "Aerial rendering of the future Oakley station platform with canopies and lighting along the BNSF mainline, with landscaping, a roadway and a parking lot in the foreground",
          caption: "Rendering of the Oakley station platform and parking.",
          credit: "San Joaquin Joint Powers Authority",
        },
      },
      {
        title: "CP Lake to West Escalon · $21.36 million",
        text: "3.8 miles of additional mainline track, creating about 23 miles of continuous double track, with modifications to six at-grade crossings, nine culvert extensions, grading, drainage and signaling.",
      },
      {
        title: "San Joaquin Street Layover and Station · $7 million",
        text: "Layover infrastructure for expanded service between Stockton and Sacramento, including track, paving, fencing, lighting, security and civil facilities.",
      },
    ],
    expertise: [
      "Capital infrastructure delivery",
      "Owner’s representation",
      "Construction management",
      "Contract administration",
      "Cost control",
      "Schedule management",
      "Technical engineering review",
      "Progress payment review",
    ],
    roles: ["Owner’s representative"],
    value: "$36.64 million (combined)",
  },
  // ── City of Roseville (2020–2024) ─────────────────────────────────────
  {
    slug: "atlantic-vernon-traffic-improvements",
    title: "Atlantic/Vernon Street Traffic Improvements",
    discipline: "Transportation",
    summary:
      "Traffic calming on the Atlantic/Vernon S-curve to reduce collisions and improve pedestrian and bicycle access.",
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
      "Traffic-calming improvements on the S-curve between Lincoln and Yosemite streets, aimed at reducing collisions and improving pedestrian and bicycle access. The construction estimate was $1 million.",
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
        text: "I collaborated with Bennett Engineering to develop the plans, specifications and estimates (PS&E).",
      },
      {
        title: "Design development and review",
        text: "Contributed to design development and reviewed the consultant’s design submittals through completion of design.",
      },
    ],
    roles: ["Design and consultant coordination"],
    consultants: ["Bennett Engineering"],
    figures: [
      {
        src: "/projects/docs/atlantic-vernon-plan.webp",
        width: 1109,
        height: 620,
        alt: "Project plan over an aerial photo of the Atlantic/Vernon S-curve between Lincoln and Yosemite streets, with a legend for bike lane median, landscaped median, crosswalks and the Folsom access lane",
        caption: "Project plan: bike lane median, landscaped medians, crosswalks and the Folsom access lane.",
        credit: "City of Roseville",
      },
      {
        src: "/projects/docs/atlantic-vernon-area-map.webp",
        width: 1200,
        height: 654,
        alt: "Map of the project area along Atlantic and Vernon streets, with Jefferson, Folsom and Walnut intersections highlighted",
        caption: "Project limits, Lincoln Street to Yosemite Street.",
        credit: "City of Roseville",
      },
    ],
  },
  {
    slug: "blue-oaks-boulevard-widening",
    title: "Blue Oaks Boulevard Roadway and Bridge Widening",
    discipline: "Transportation",
    summary: "Phase 1 pavement and drainage rehabilitation to prepare the corridor for widening.",
    location: "Roseville, CA",
    agency: "City of Roseville",
    hero: { kind: "grading", seed: 26 },
    cardImage: {
      file: "blue-oaks",
      alt: "Aerial view of Blue Oaks Boulevard at Foothills Boulevard and its bridge over Industrial Avenue and the railroad in Roseville",
      kind: "location",
      place: "Blue Oaks Blvd. at Foothills Blvd., Roseville (aerial)",
      credit: {
        title: "NAIP Plus orthoimagery, Blue Oaks Blvd.",
        author: "USGS / USDA, The National Map",
        license: "Public domain",
        source: "https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPPlus/ImageServer",
      },
    },
    overview: [
      "Phase 1 rehabilitated and resurfaced Blue Oaks Boulevard ahead of the corridor widening, which is intended to add capacity and relieve a regional traffic bottleneck.",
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
        text: "I independently prepared the complete Phase 1 PS&E package in Civil 3D.",
      },
      {
        title: "Construction management",
        text: "As project and resident engineer, oversaw construction through final acceptance, including contractor coordination, inspections, progress payments, change orders and quality control.",
      },
    ],
    notes: [
      {
        label: "Future phase",
        text: "Phase 2 is planned to add a westbound travel lane and a parallel bridge over Industrial Avenue and the railroad. The estimated $30 million budget covers the full widening program, not Phase 1.",
        figure: {
          src: "/projects/docs/blue-oaks-bridge-section.webp",
          width: 800,
          height: 318,
          alt: "Typical section of the proposed parallel bridges, with lane, bike lane, multi-use path and sidewalk widths",
          caption: "Proposed bridge typical section for the widening program.",
          credit: "Mark Thomas",
        },
      },
    ],
    roles: ["Design engineer", "Project engineer", "Resident engineer"],
    software: ["Civil 3D"],
    phase: "Phase 1",
  },
  {
    slug: "soundwall-rehabilitation-beautification",
    title: "Soundwall Rehabilitation and Beautification",
    discipline: "Infrastructure Rehabilitation",
    summary:
      "Structural rehabilitation and aesthetic improvements for City-owned soundwalls citywide.",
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
      "A citywide program to repair City-owned soundwalls and improve their appearance within the limits of each neighborhood’s Covenants, Conditions & Restrictions (CC&Rs) and Architectural Design Guidelines.",
    ],
    scope: [
      "Structural rehabilitation of City-owned soundwalls",
      "Aesthetic improvements consistent with CC&Rs and Architectural Design Guidelines",
    ],
    contributions: [
      {
        title: "Structural rehabilitation",
        text: "I conducted the soundwall condition assessments, coordinated repair requirements with the City structural engineer and prepared the rehabilitation plans.",
      },
      {
        title: "Beautification",
        text: "Worked with Mark Thomas on the beautification report, design alternatives, implementation cost estimates and feasibility report.",
      },
      {
        title: "GIS and asset management",
        text: "Built the GIS database and public interactive map that track soundwall condition and maintenance responsibility.",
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
        caption: "Citywide soundwall inventory by maintenance responsibility: CFD/LLD maintained, City-owned and private (2026).",
        credit: "City of Roseville",
      },
    ],
    software: ["GIS"],
    status: "In design",
  },
  {
    slug: "cirby-creek-bank-repair",
    title: "Cirby Creek Bank Repair",
    discipline: "Water Resources",
    summary: "Bank repair to address erosion and stabilize the channel bank along Cirby Creek.",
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
      "Repair of an eroding creek bank along Cirby Creek to restore bank stability.",
    ],
    scope: ["Erosion repair along the creek bank", "Bank stabilization"],
    contributions: [
      {
        title: "Design review",
        text: "I reviewed the 30%, 60% and 90% design submittals for technical adequacy, constructability, conformance with City engineering standards and environmental requirements.",
      },
      {
        title: "Project administration",
        text: "Monitored progress and administered progress payments.",
      },
    ],
    roles: ["Design review", "Project administration"],
  },
  {
    slug: "royer-park-ada-improvements",
    title: "Royer Park ADA Improvement",
    discipline: "Site Civil",
    summary:
      "ADA upgrades to curb ramps, walkways and pedestrian routes throughout Royer Park.",
    location: "Roseville, CA",
    agency: "City of Roseville",
    hero: { kind: "park", seed: 24 },
    cardImage: {
      file: "royer-park",
      alt: "Steel truss pedestrian bridge and plaza at Royer Park in Roseville, with people walking and cycling",
      kind: "location",
      place: "Royer Park, Roseville",
      credit: {
        title: "Royer Park bridge and plaza (photo supplied by the site owner)",
      },
    },
    overview: [
      "The project upgraded infrastructure throughout Royer Park to meet ADA requirements and improve pedestrian access and connectivity.",
    ],
    scope: [
      "New ADA-compliant curb ramps and walkways",
      "Regrading of pedestrian routes",
      "Relocation of existing irrigation lines",
    ],
    contributions: [
      {
        title: "Survey and design",
        text: "I performed the preconstruction survey and independently prepared the Civil 3D design plans, specifications and engineer’s estimate.",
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
    title: "Roseville Drainage Improvement",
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
      "Drainage improvements on several Roseville streets to improve surface runoff conveyance and reduce localized flooding.",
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
        text: "I managed the project through design, bidding and construction.",
      },
      {
        title: "Design",
        text: "Developed the grading and drainage design and PS&E in Civil 3D, and oversaw the grading survey.",
      },
      {
        title: "Construction management",
        text: "Handled bidding, contractor coordination, inspections, progress payments and final acceptance.",
      },
    ],
    roles: ["Project manager"],
    software: ["Civil 3D"],
    duration: "2021–2023",
  },
];
