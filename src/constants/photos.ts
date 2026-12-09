/**
 * Stock photography (Unsplash licence, free for commercial use), chosen to sit
 * on SPL's dark, orange-accented design. Arrays follow the order of the matching
 * constants: SERVICES, ORACLE_SOLUTIONS, INDUSTRIES, CASE_STUDIES, PROPEL_PHASES.
 */
export type Photo = { src: string; alt: string }

export const HERO_PHOTOS = {
  workshop: { src: "/images/hero/workshop.webp", alt: "Consultants leading a whiteboard workshop with a client team" },
  boardroom: { src: "/images/hero/boardroom.webp", alt: "Project team around a table with laptops during a planning session" },
  stickyNotes: { src: "/images/hero/sticky-notes.webp", alt: "Hands arranging sticky notes during a strategy session" },
  team: { src: "/images/hero/team-collaboration.webp", alt: "Colleagues collaborating in a warm, modern office" },
} as const satisfies Record<string, Photo>

export const SERVICE_PHOTOS: readonly Photo[] = [
  { src: "/images/services/oracle-consulting.webp", alt: "Analytics dashboard on a laptop in a dark room" },
  { src: "/images/services/digital-transformation.webp", alt: "Aerial view of a city grid with a glowing circuit at its centre" },
  { src: "/images/services/engineering-infrastructure.webp", alt: "Server racks with network cabling in a data centre" },
  { src: "/images/services/business-transformation.webp", alt: "Team discussing strategy in a meeting room" },
  { src: "/images/services/managed-services.webp", alt: "Engineer monitoring systems across multiple screens" },
  { src: "/images/services/data-analytics.webp", alt: "Performance dashboard with charts and key metrics" },
  { src: "/images/services/salesforce.webp", alt: "Cloud platform rendered as a glowing server on a dark surface" },
  { src: "/images/services/staff-augmentation.webp", alt: "Team of specialists working together on laptops" },
]

export const ORACLE_PHOTOS: readonly Photo[] = [
  { src: "/images/oracle/ppm.webp", alt: "Kanban board with colourful project cards" },
  { src: "/images/oracle/epm.webp", alt: "Financial performance charts on a monitor" },
  { src: "/images/oracle/cpq.webp", alt: "Sales team reviewing a quote on a laptop" },
  { src: "/images/oracle/subscription.webp", alt: "Laptop showing recurring revenue analytics" },
]

export const ORACLE_STORY_PHOTO: Photo = {
  src: "/images/oracle/consultant-workspace.webp",
  alt: "Consultant working at a keyboard beside a cloud dashboard",
}

export const INDUSTRY_PHOTOS: readonly Photo[] = [
  { src: "/images/industries/pharmaceuticals-scan.webp", alt: "Clinician reviewing a patient scan on a tablet" },
  { src: "/images/industries/financial-services.webp", alt: "Candlestick chart on a dark trading screen" },
  { src: "/images/industries/manufacturing-automation.webp", alt: "Operator running an automated production cell from a control screen" },
  { src: "/images/industries/energy-operations.webp", alt: "Operations centre wall of monitoring screens with an analyst at the desk" },
  { src: "/images/industries/information-technology.webp", alt: "Source code on a dark monitor" },
  { src: "/images/industries/retail-pos.webp", alt: "Retail associate at a tablet point-of-sale checkout" },
  { src: "/images/industries/professional-analytics.webp", alt: "Analyst reviewing performance charts on a laptop" },
  { src: "/images/industries/leisure-booking.webp", alt: "Travel booking app on a phone beside a camera and notebook" },
]

export const CASE_STUDY_PHOTOS: readonly Photo[] = [
  { src: "/images/case-studies/scm-inventory.webp", alt: "Technician checking supply chain stock on a rugged tablet" },
  { src: "/images/case-studies/order-dashboard.webp", alt: "Hands working through an order management spreadsheet on a laptop" },
  { src: "/images/case-studies/wms-inventory.webp", alt: "Warehouse associate scanning shelf inventory on a tablet" },
  { src: "/images/case-studies/erp-integration.webp", alt: "Diagram of integrated systems connected to a central platform" },
]

export const PROPEL_PHOTOS: readonly Photo[] = [
  { src: "/images/propel/assessment.webp", alt: "Consultants reviewing current-state findings on a screen" },
  { src: "/images/propel/planning.webp", alt: "Two colleagues sketching a project plan on a whiteboard" },
  { src: "/images/propel/configuration.webp", alt: "Developers configuring a system at their monitors" },
  { src: "/images/propel/training.webp", alt: "Facilitator training a room of users" },
  { src: "/images/propel/data-migration-nodes.webp", alt: "Connected data nodes linked by glowing lines" },
  { src: "/images/propel/testing-code.webp", alt: "Source code files open in an editor during testing" },
  { src: "/images/propel/go-live-cloud.webp", alt: "Cloud platform rising out of a dark ring, ready for go-live" },
  { src: "/images/propel/improvement.webp", alt: "Growth chart on a dark analytics screen" },
]
