/**
 * Site content. Project entries describe what is actually visible in each
 * photograph; they are captions, not client names.
 */

export const COMPANY = {
  name: "Caleo Construction",
  legalName: "Caleo Construction Ltd.",
  tagline: "A Reputation Is Built.",
  founded: 2014,
  owners: "Ryan and Morgan Mckenzie",
  email: "caleoconstruction@outlook.com",
  region: "Nicola Valley and surrounding areas",
  base: "Merritt, British Columbia",
  baseShort: "Merritt, BC",
  facebook: "https://www.facebook.com/caleoconstruction",
} as const

export type Service = {
  n: string
  title: string
  body: string
  scope: string[]
}

export const SERVICES: Service[] = [
  {
    n: "01",
    title: "Custom homes",
    body: "Ground-up residential builds, from the first survey stake to the day you get the keys. Timber-framed great rooms, full-height glazing, and the finishing carpentry that makes them hold up.",
    scope: ["Site prep & foundations", "Framing & envelope", "Interior finishing", "Landscape & hardscape"],
  },
  {
    n: "02",
    title: "Additions",
    body: "Extra square footage that reads as though it was always there. Structure, roofline, and cladding tied back into the existing house so the seam disappears.",
    scope: ["Second storeys", "Suites & shops", "Decks & covered outdoor rooms", "Structural tie-ins"],
  },
  {
    n: "03",
    title: "Renovations",
    body: "Whole-home and room-by-room improvement work. Kitchens, baths, stair halls, and envelope upgrades, sequenced so the house stays liveable as long as possible.",
    scope: ["Kitchens & baths", "Interior reconfiguration", "Windows & exterior", "Finishing carpentry"],
  },
  {
    n: "04",
    title: "Project management",
    body: "One number to call for the whole job. Trades, inspections, materials, and the schedule they all hang off — coordinated by the people who are on the site anyway.",
    scope: ["Trade coordination", "Permits & inspections", "Budget tracking", "Schedule management"],
  },
]

export type Stage = {
  id: string
  n: string
  label: string
  title: string
  body: string
  photo: string
  alt: string
  marks: string[]
}

/** The four stages the scroll-scrubbed build scene moves through. */
export const STAGES: Stage[] = [
  {
    id: "ground",
    n: "01",
    label: "Ground",
    title: "Survey, excavate, pour.",
    body: "Layout goes in before anything else does. Footings, foundation walls, drainage, and backfill — the part nobody sees and every later stage depends on.",
    photo: "/assets/framing-valley.webp",
    alt: "Poured concrete foundation walls with the first stud walls going up, a valley and mountain ridge behind the site",
    marks: ["Survey & layout", "Excavation", "Footings & walls", "Perimeter drainage"],
  },
  {
    id: "frame",
    n: "02",
    label: "Frame",
    title: "Stand the structure.",
    body: "Floor systems, walls, and the roof structure — including the exposed timber trusses that end up carrying the room. Then it gets wrapped, roofed, and made weather-tight.",
    photo: "/assets/cedar-soffit.webp",
    alt: "A covered deck with a cedar-clad soffit and ceiling, black-framed sliding doors, and a lake view past the railing",
    marks: ["Floor & wall framing", "Roof structure", "Sheathing & wrap", "Windows & doors"],
  },
  {
    id: "systems",
    n: "03",
    label: "Systems",
    title: "Everything inside the walls.",
    body: "Mechanical, electrical, and plumbing rough-ins get coordinated before insulation and drywall close them in. Stairs and interior structure go in at the same time.",
    photo: "/assets/stair-shiplap.webp",
    alt: "An open stair hall finished in white shiplap with black steel picket railings and a timber post",
    marks: ["Mechanical & electrical", "Plumbing rough-in", "Insulation", "Drywall & stairs"],
  },
  {
    id: "finish",
    n: "04",
    label: "Finish",
    title: "The part you live in.",
    body: "Millwork, tile, flooring, and trim, then the deficiency walk before handover. This is where a build either earns the reputation or doesn't.",
    photo: "/assets/oak-living.webp",
    alt: "A finished living room with hardwood floors, a fireplace, beige seating, and soft natural light",
    marks: ["Millwork & trim", "Tile & flooring", "Fixtures", "Deficiency walk"],
  },
]

export type Project = {
  id: string
  title: string
  kind: string
  place: string
  photo: string
  card: string
  alt: string
  note: string
  ratio: string
}

export const PROJECTS: Project[] = [
  // --- Nicola Valley custom home ---
  {
    id: "dusk-elevation",
    title: "Dusk Front Elevation",
    kind: "Custom home",
    place: "Nicola Valley",
    photo: "/assets/dusk-elevation.webp",
    card: "/assets/dusk-elevation-card.webp",
    alt: "A finished single-storey home at dusk with warm interior light, stone pathway, layered landscaping, and a covered front entry",
    note: "Stone pathway and layered planting lead to a covered entry, with the house lit from inside against the evening sky.",
    ratio: "4 / 3",
  },
  {
    id: "front-drive",
    title: "Landscaped Entry Drive",
    kind: "Custom home",
    place: "Nicola Valley",
    photo: "/assets/front-drive.webp",
    card: "/assets/front-drive-card.webp",
    alt: "The front elevation of a finished home with a paved driveway, stone pathway, layered landscaping, and a covered porch",
    note: "Driveway, stone walk, and planting beds finished to the porch, with the garage and main entry sharing one elevation.",
    ratio: "4 / 3",
  },
  {
    id: "hearth-media",
    title: "Fireplace Media Wall",
    kind: "Custom home",
    place: "Nicola Valley",
    photo: "/assets/hearth-media.webp",
    card: "/assets/hearth-media-card.webp",
    alt: "A living room with a floor-to-ceiling fireplace and media wall, beige sectional, hardwood floors, and pendant lighting",
    note: "Fireplace and media stack run floor to ceiling, with hardwood floors and pendant lighting over the seating.",
    ratio: "3 / 4",
  },
  {
    id: "oak-living",
    title: "Oak Floor Living Room",
    kind: "Custom home",
    place: "Nicola Valley",
    photo: "/assets/oak-living.webp",
    card: "/assets/oak-living-card.webp",
    alt: "A living room with a beige sofa, wood coffee table, fireplace, hardwood floors, and soft natural light",
    note: "Open living room finished in hardwood, with a low coffee table and fireplace as the room's anchor.",
    ratio: "4 / 3",
  },
  {
    id: "chandelier-dining",
    title: "Chandelier Dining",
    kind: "Custom home",
    place: "Nicola Valley",
    photo: "/assets/chandelier-dining.webp",
    card: "/assets/chandelier-dining-card.webp",
    alt: "An open dining and living space with a multi-arm chandelier over a wood table, fireplace beyond, and hardwood floors",
    note: "Dining and living held in one volume, with a chandelier over the table and the fireplace closing the far wall.",
    ratio: "3 / 4",
  },
  {
    id: "white-island",
    title: "White Island Kitchen",
    kind: "Custom home",
    place: "Nicola Valley",
    photo: "/assets/white-island.webp",
    card: "/assets/white-island-card.webp",
    alt: "A white kitchen with a large island, three stools, pendant lights, hardwood floors, and soft daylight from the windows",
    note: "White cabinetry and a full island with seating, lit by pendants and daylight from the flanking windows.",
    ratio: "4 / 3",
  },
  {
    id: "gallery-kitchen",
    title: "Gallery White Kitchen",
    kind: "Custom home",
    place: "Nicola Valley",
    photo: "/assets/gallery-kitchen.webp",
    card: "/assets/gallery-kitchen-card.webp",
    alt: "A white kitchen with an island, pendant lights, hardwood floors, and a clear view through to the living room beyond",
    note: "Island and perimeter cabinets finished white, with the living room kept open through the end of the run.",
    ratio: "3 / 4",
  },
  {
    id: "beam-kitchen",
    title: "Timber Beam Kitchen",
    kind: "Custom home",
    place: "Nicola Valley",
    photo: "/assets/beam-kitchen.webp",
    card: "/assets/beam-kitchen-card.webp",
    alt: "A kitchen with dark cabinetry, a white island with stools, exposed timber ceiling beams, and pendant lighting",
    note: "Dark perimeter cabinets against exposed timber beams, with a white island and pendants centred on the room.",
    ratio: "4 / 3",
  },
  // --- Okanagan lakeshore custom home ---
  {
    id: "great-room",
    title: "Polished Concrete Great Room",
    kind: "Custom home",
    place: "Okanagan lakeshore",
    photo: "/assets/great-room.webp",
    card: "/assets/great-room-card.webp",
    alt: "A double-height great room with polished concrete floors, exposed beams over a shiplap ceiling, a full-height tiled fireplace, and sliding glass onto the lake",
    note: "Open-riser stair with a mixed white-oak and blackened steel rail, run against a full-height tile hearth wall.",
    ratio: "4 / 3",
  },
  {
    id: "glass-gable",
    title: "Cathedral Glass Gable",
    kind: "Custom home",
    place: "Okanagan lakeshore",
    photo: "/assets/glass-gable.webp",
    card: "/assets/glass-gable-card.webp",
    alt: "A cathedral ceiling with dark exposed timber trusses above a full gable wall of black-framed glass looking out over a lake to dry hills",
    note: "A full gable of black-framed glazing carried on exposed timber trusses, with the ridge beam left proud of the ceiling.",
    ratio: "3 / 4",
  },
  {
    id: "exterior-firepit",
    title: "Terraced Lakeview Exterior",
    kind: "Custom home",
    place: "Okanagan lakeshore",
    photo: "/assets/exterior-firepit.webp",
    card: "/assets/exterior-firepit-card.webp",
    alt: "The exterior of a two-storey home with stepped shed rooflines, stained timber posts, cable-rail balconies, and a circular paver patio with a stone fire pit",
    note: "Stepped shed rooflines, stained timber posts, and cable rail, landing on a circular paver patio and fire pit.",
    ratio: "4 / 3",
  },
  {
    id: "hearth-lake",
    title: "Lakeside Hearth",
    kind: "Custom home",
    place: "Okanagan lakeshore",
    photo: "/assets/hearth-lake.webp",
    card: "/assets/hearth-lake-card.webp",
    alt: "A vaulted living room with a light brick fireplace, dark exposed beams, white shiplap ceiling, and angled glazing framing a lake view",
    note: "Light brick hearth stack run to the vault, with angled glazing cut to follow the roof pitch.",
    ratio: "3 / 4",
  },
  {
    id: "cedar-soffit",
    title: "Cedar Soffit Deck",
    kind: "Custom home",
    place: "Okanagan lakeshore",
    photo: "/assets/cedar-soffit.webp",
    card: "/assets/cedar-soffit-card.webp",
    alt: "A covered deck with a random-plank cedar soffit and cedar-clad wall, a black ceiling fan, and black-framed sliding doors onto a dining room",
    note: "Random-plank western red cedar run across the soffit and returned down the wall, under a black-trimmed roofline.",
    ratio: "3 / 4",
  },
  {
    id: "stair-shiplap",
    title: "Shiplap Stair Hall",
    kind: "Custom home",
    place: "Okanagan lakeshore",
    photo: "/assets/stair-shiplap.webp",
    card: "/assets/stair-shiplap-card.webp",
    alt: "A stair hall finished floor to ceiling in white shiplap, with black steel picket railings and a rough-sawn timber post",
    note: "Shiplap carried up the full stair well, with black steel pickets and a rough-sawn timber post left exposed.",
    ratio: "3 / 4",
  },
  {
    id: "framing-valley",
    title: "Valley Framing",
    kind: "In progress",
    place: "Nicola Valley",
    photo: "/assets/framing-valley.webp",
    card: "/assets/framing-valley-card.webp",
    alt: "Poured concrete foundation walls with the first interior stud walls being framed, looking out over green fields to a forested ridge",
    note: "Foundation walls poured and stripped, with interior partitions going up on the main floor deck.",
    ratio: "3 / 2",
  },
]
