import { studioProjects } from "../src/studioProjects.js";
import { studioProjectLinksHtml } from "./studio-project-seo.mjs";
import fs from "node:fs";
import path from "node:path";
import { businessContact } from "../src/content.js";
import { hospitalitySections, hospitalityEntry, hospitalityPlanning } from "../src/hospitalityContent.js";
import { routeSeoContent } from "../src/seoContent.js";
import { hotelCases, hotelCaseImages } from "../src/hotelCases.js";
import { commissionEvidenceImage, commissionProof, studioIdentity } from "../src/commissionProof.js";
import { staticProjectFrame } from "./static-frame.mjs";
import { sculptureSeoPages, sculptureFallback, sculptureSchemaNodes } from "./sculpture-seo.mjs";
import { workshopEvidenceImages, getWorkshopEvidence, getWorkshopImage } from "../src/workshopEvidence.js";
import { applicationBriefHref, applicationCategories, applicationUi } from "../src/applicationContent.js";
import { getApplicationMedia } from "../src/applicationMedia.js";
import { applicationSeoPages, applicationCardsHtml, applicationEvidenceHtml, applicationFallback, applicationItemList } from "./application-seo.mjs";
import { workshopGalleryHtml } from "./workshop-seo.mjs";
import { fabricationEvidenceHtml } from "../src/fabricationEvidence.js";
import { workArticleSeoPages, workArticleFallback, workArticleSchema } from "./work-article-seo.mjs";
import { stainlessApprovalBriefHtml } from "../src/stainlessApprovalBrief.js";

const site = "https://weieryangart.com";
const script = "/src/main.jsx";
const today = "2026-09-30";
const ogImage = `${site}/og-image.jpg`;
const imageBase = `${site}/seo-media`;

const evidenceImages = {
  roundaboutDaylight: {
    file: "wave-roundabout-sculpture-daylight.webp",
    width: 1600,
    height: 994,
    alt: "White wave-shaped sculpture across the centre of a roundabout, seen from above in daylight",
    caption: "Follow the high outer crest and the lower opening against the road and buildings. Use the overview to select the approach views your team needs.",
  },
  sculptureProjectMeeting: {
    file: "sculpture-project-meeting.webp",
    width: 1200,
    height: 900,
    alt: "Four people around a table with a laptop during a sculpture project meeting",
    caption: "The WEIERYANG team during a sculpture project meeting.",
  },
  homeLobbyReference: { ...hotelCaseImages[0], caption: hotelCases.en.note },
  homeArrivalReference: { ...hotelCaseImages[2], caption: hotelCases.en.note },
  middleEastLandmarkInstallation: {
    file: "middle-east-stainless-steel-landmark-installation.webp",
    width: 2000,
    height: 1398,
    alt: "Large stainless steel flying-bird landmark sculpture being lifted into position by cranes at a Middle East public plaza",
    caption: "Verified construction-phase record showing crane coordination, segment handling, and site installation for a large Middle East landmark sculpture.",
  },
  largeStructuralAssembly: {
    file: "large-sculpture-structural-assembly.webp",
    width: 2000,
    height: 1219,
    alt: "Large metal landmark sculpture core and segmented wings under construction with temporary access and cranes",
    caption: "Verified work-in-progress record showing the structural core, segmented form, temporary access, and crane coordination.",
  },
  stainlessWingSlatInstallation: {
    file: "stainless-steel-wing-slat-installation.webp",
    width: 2000,
    height: 1290,
    alt: "Parallel stainless steel wing slats being aligned during construction of a large flying-bird landmark sculpture",
    caption: "Verified construction-phase record showing controlled alignment of repeated stainless steel wing members.",
  },
  birdSculpture: {
    file: "hero-plaza-night-v3.webp",
    width: 1672,
    height: 941,
    alt: "WEIERYANG brushed stainless steel flying-bird sculpture study with disciplined parallel wing slats in a modern reflecting plaza",
    caption: "Concept-stage plaza study based on verified construction geometry; shown for form, site integration, finish, reflection, and structural review.",
  },
  studioDesk: {
    file: "studio-material-desk.webp",
    width: 1536,
    height: 1024,
    alt: "Illustrative sculpture material desk study with stone, bronze and drawing references",
    caption: "Atelier study — drawings and finishes at the material desk.",
  },
  conceptSketch: {
    file: "concept-sketch.webp",
    width: 1448,
    height: 1086,
    alt: "Illustrative garden sculpture concept sketch with scale and landscape context",
    caption: "Concept study — sculpture height and viewing distance.",
  },
  materialSamples: {
    file: "material-samples-dark.webp",
    width: 1536,
    height: 1024,
    alt: "Illustrative study of bronze, stainless steel and dark stone finishes",
    caption: "Material & finish study",
  },
  structuralStudy: {
    file: "structural-engineering.webp",
    width: 1122,
    height: 1402,
    alt: "Illustrative engineering-screen study for sculpture structure and segmentation",
    caption: "Structural study — the connection between the base and the sculpture.",
  },
  fabricationWorkshop: {
    file: "fabrication-workshop.webp",
    width: 1122,
    height: 1402,
    alt: "Illustrative sculpture fabrication workshop scene",
    caption: "Workshop study",
  },
  installedProject: {
    file: "installed-project.webp",
    width: 1448,
    height: 1086,
    alt: "Illustrative outdoor sculpture placement study in a landscape",
    caption: "Spatial study — placement and viewing distance.",
  },
  materialSwatchStrip: {
    file: "material-swatch-strip.webp",
    width: 1600,
    height: 711,
    alt: "Sculpture material swatch strip with bronze, stone, stainless, and textured surface samples",
    caption: "Finish study — compare sheen and texture in the intended light.",
  },
  designDevelopment: {
    file: "design-development.webp",
    width: 1122,
    height: 1402,
    alt: "Illustrative design-development study for sculpture scale, form and materials",
    caption: "Illustrative design study, not a verified client approval or manufacturing record.",
  },
  sourceEngineeringAtelier: {
    file: "source-engineering-atelier.webp",
    width: 941,
    height: 1672,
    alt: "Illustrative atelier study for sculpture material review and production planning",
    caption: "Workshop study",
  },
  hotelLobbyWhaleInstallation: {
    file: "hotel-lobby-stainless-steel-whale-installation.webp",
    width: 1600,
    height: 900,
    alt: "Two views of a mirror stainless steel whale sculpture with suspended spheres in a glazed commercial lobby",
    caption: "Commercial-interior reference for sculpture footprint, suspended elements, water-feature edges, daylight, and reflection review.",
  },
  commercialAtriumMirrorSculpture: {
    file: "commercial-atrium-mirror-stainless-steel-sculpture.webp",
    width: 1200,
    height: 1600,
    alt: "Large mirror stainless steel sculpture in a tall commercial interior showing scale and ceiling clearance",
    caption: "Commercial-interior reference for scale, ceiling clearance, occupied envelope, and reflected surroundings.",
  },
  mirrorFinishDetail: {
    file: "mirror-stainless-steel-sculpture-finish-detail.webp",
    width: 1067,
    height: 1600,
    alt: "Mirror polished stainless steel sculpture with bronze toned inset lines during workshop finish review",
    caption: "Workshop finish reference for polish, seam alignment, inset colour, reflection, and protection review.",
  },
  largeWorkshopFabrication: {
    file: "large-sculpture-workshop-fabrication.webp",
    width: 1080,
    height: 1440,
    alt: "Large sculptural form under fabrication with scaffold access and temporary workshop support",
    caption: "Workshop fabrication reference showing production scale, temporary support, access, and surface work.",
  },
  hotelLobbyMirrorFinish: {
    file: "hotel-lobby-mirror-stainless-steel-finish.webp",
    width: 1600,
    height: 900,
    alt: "Two close views of a large mirror-polished stainless steel sculpture in a tall commercial interior",
    caption: "Commercial-interior reference for mirror finish, reflected architecture, viewing angles, and lighting review.",
  },
  mirrorReflectionLighting: {
    file: "mirror-stainless-steel-reflection-lighting.webp",
    width: 1200,
    height: 1600,
    alt: "Front view of mirror polished stainless steel sculpture reflecting ceiling lights and interior architecture",
    caption: "Front finish view for reflection continuity, highlight concentration, and local distortion review.",
  },
  mirrorPanelInlayWorkshop: {
    file: "mirror-stainless-steel-panel-inlay-workshop.webp",
    width: 1067,
    height: 1600,
    alt: "Workshop view of mirror polished stainless steel sculpture with bronze toned panel inlays",
    caption: "Workshop reference for panel polish, seam alignment, inset boundaries, and protection review.",
  },
  mirrorRearFinishInspection: {
    file: "mirror-stainless-steel-rear-finish-inspection.webp",
    width: 1067,
    height: 1600,
    alt: "Rear workshop view of mirror polished stainless steel sculpture with bronze toned inset lines",
    caption: "Rear finish reference for less prominent faces, inlay continuity, and base-transition inspection.",
  },
  hotelArrivalSiteContext: {
    file: "hotel-arrival-sculpture-site-context.webp",
    width: 1600,
    height: 900,
    alt: "Two supplied commercial landscape references showing sculpture against building and plaza scale",
    caption: "Landscape study — the distance from the facade and the paving pattern frame the approach.",
  },
  hotelArrivalPedestrianFlow: {
    file: "hotel-arrival-sculpture-pedestrian-flow.webp",
    width: 1064,
    height: 1600,
    alt: "Commercial plaza sculpture viewed within active pedestrian circulation and seating zones",
    caption: "Commercial-plaza reference for pedestrian routes, pause zones, sightlines, and touch-distance review.",
  },
  resortEntranceCanopyReference: {
    file: "resort-entrance-canopy-sculpture-reference.webp",
    width: 1600,
    height: 900,
    alt: "Two supplied landscape canopy sculpture references showing scale planting and construction context",
    caption: "Landscape study — crown diameter, clear height and the planting below.",
  },
  resortCanopyHumanScale: {
    file: "resort-sculpture-canopy-human-scale.webp",
    width: 959,
    height: 1279,
    alt: "Reflective canopy sculpture in a construction setting with workers and access scaffold for scale reference",
    caption: "Construction-setting reference for overall height, occupied envelope, underside, and installation-access review.",
  },
  hotelEngineeringOverview: {
    file: "hotel-engineering-case-overview.webp",
    width: 1600,
    height: 900,
    alt: "Three supplied views of a large mirror stainless steel sculpture inside a commercial atrium",
    caption: "Spatial & Engineering Study — sightlines across the atrium and reflections in the surrounding architecture.",
  },
  hotelEngineeringAtriumScale: {
    file: "hotel-engineering-case-atrium-scale.webp",
    width: 1200,
    height: 1600,
    alt: "Full-height view of a large mirror stainless steel sculpture against skylight walls and lobby floor",
    caption: "Full-height commercial-atrium reference for mass, vertical clearance, guest approach, and floor-interface review.",
  },
  hotelEngineeringReflection: {
    file: "hotel-engineering-case-reflection-detail.webp",
    width: 900,
    height: 1200,
    alt: "Front close view of mirror stainless steel sculpture reflecting atrium walls ceiling lines and visitors",
    caption: "Reflection reference showing ceiling, wall, and visitor images moving across compound mirror-polished geometry.",
  },
  hotelEngineeringCloseView: {
    file: "hotel-engineering-case-close-view.webp",
    width: 1200,
    height: 1600,
    alt: "Close upward view of large mirror stainless steel atrium sculpture showing panels highlights and skylight relationship",
    caption: "Close-view reference for panel boundaries, highlight control, guest proximity, and finish inspection.",
  },
  hotelAtriumPlanningOverview: {
    file: "hotel-atrium-sculpture-planning-overview.webp",
    width: 1600,
    height: 900,
    alt: "Three commercial atrium sculpture references showing artwork across several viewing levels",
    caption: "Commercial-atrium references for multi-level scale, lower-level approach, upper-level views, and building-interface review; project attribution is not asserted.",
  },
  hotelAtriumMultilevelReference: {
    file: "hotel-atrium-sculpture-multilevel-reference.webp",
    width: 1200,
    height: 1600,
    alt: "Colourful large sculpture extending across several levels of a commercial atrium",
    caption: "Commercial-atrium reference for cross-level composition, guest circulation, balustrade relationships, and occupied-envelope review.",
  },
  hotelAtriumUpperLevelView: {
    file: "hotel-atrium-sculpture-upper-level-view.webp",
    width: 1200,
    height: 1600,
    alt: "Commercial atrium sculpture seen beside an upper terrace and roof opening",
    caption: "Upper-level reference for silhouette, roof opening, terrace approach, and balustrade coordination.",
  },
  hotelAtriumBaseClearance: {
    file: "hotel-atrium-sculpture-base-clearance.webp",
    width: 1200,
    height: 1600,
    alt: "Oversized sculptural form beside planting and lower-level guest circulation",
    caption: "Lower-level reference for base treatment, projections, planting, guest proximity, and cleaning access.",
  },
  hotelAtriumCrossLevelSightline: {
    file: "hotel-atrium-sculpture-cross-level-sightline.webp",
    width: 1200,
    height: 1600,
    alt: "Tall commercial atrium artwork viewed across an upper terrace and lower floor",
    caption: "Cross-level reference for section-based sightline, terrace access, and installation-route review.",
  },
};

const routeImageKeys = {
  "": ["homeLobbyReference", "commercialAtriumMirrorSculpture", "homeArrivalReference", "middleEastLandmarkInstallation"],
  commission: ["middleEastLandmarkInstallation", "largeStructuralAssembly", "stainlessWingSlatInstallation"],
  "garden-sculpture": ["conceptSketch", "materialSamples", "installedProject"],
  "public-art": ["middleEastLandmarkInstallation", "largeStructuralAssembly", "stainlessWingSlatInstallation"],
  "resort-sculpture": ["resortEntranceCanopyReference", "resortCanopyHumanScale", "hotelArrivalSiteContext", "materialSamples"],
  "water-feature-sculpture": ["materialSamples", "structuralStudy", "materialSwatchStrip"],
  "bronze-sculpture": ["materialSamples", "materialSwatchStrip", "sourceEngineeringAtelier"],
  "stainless-steel-sculpture": ["middleEastLandmarkInstallation", "stainlessWingSlatInstallation", "materialSamples"],
  "stone-sculpture": ["conceptSketch", "materialSwatchStrip", "materialSamples"],
  "custom-sculpture": ["studioDesk", "conceptSketch", "fabricationWorkshop"],
  projects: ["middleEastLandmarkInstallation", "hotelEngineeringOverview", "largeStructuralAssembly", "stainlessWingSlatInstallation"],
  process: ["designDevelopment", "structuralStudy", "fabricationWorkshop"],
  materials: ["materialSamples", "materialSwatchStrip", "studioDesk"],
  faq: ["studioDesk", "materialSamples", "structuralStudy"],
};

const preservedRoutes = [
  ...studioProjects.map(item => ({ url: site + item.path, lastmod: "2026-12-03", priority: "0.78", images: [item.image] })),
  { url: `${site}/insights/custom-bronze-owl-sculpture-quote/`, lastmod: "2026-11-28", priority: "0.78", images: [{"file": "stainless-steel-wing-slat-installation.webp", "width": 2000, "height": 1290, "alt": "Open slatted wings of a bird landmark seen from below during site assembly", "caption": "This stainless-steel bird is a scale reference for an open-wing pose. Both wingtips extend well beyond the central support."}, {"file": "winged-horse-workshop-feather-profile.webp", "width": 1190, "height": 1600, "alt": "Raised wing of a horse sculpture with overlapping feather shapes in the workshop", "caption": "On this workshop horse, the overlapping rows of feathers read from the side. Mark the part of an owl’s wing that should read from your own viewing position."}] },
  { url: `${site}/insights/limited-edition-sculpture-fabrication/`, lastmod: "2026-11-28", priority: "0.78", images: [{"file": "workshop-painted-portrait-overview.webp", "width": 1200, "height": 1600, "alt": "Painted portrait sculpture with a multicoloured headdress on a workshop stand", "caption": "A full view records the relationship between the headdress, face and shoulders. Use the same camera position when comparing the approved master to a later piece."}, {"file": "workshop-painted-portrait-surface.webp", "width": 1200, "height": 1600, "alt": "Close view of a painted face with a red line and a dotted pattern across the cheek", "caption": "A close view preserves the edge of the red line and the position of the dots. A matching detail belongs in the finish record for a repeat run."}] },
  { url: `${site}/insights/bronze-sculpture-hotel-lobby-patina/`, lastmod: "2026-11-28", priority: "0.78", images: [{"file": "lobby-loop-on-circular-base.webp", "width": 759, "height": 1012, "alt": "Warm-toned open-loop sculpture on a circular base below concentric lobby lights", "caption": "The ceiling lights frame the loop from the entrance. Mark this viewpoint on a lobby plan, then repeat the finish review under the evening scene."}, {"file": "gold-radial-wall-relief-seated-view.webp", "width": 857, "height": 1365, "alt": "Gold-coloured circular relief above a sofa with raised rays around its centre", "caption": "The raised rays catch light that misses the recesses. This interior view illustrates why a shaped sample helps a reviewer see more than a flat colour chip."}] },
  { url: `${site}/insights/cast-bronze-vs-bronze-resin-sculpture/`, lastmod: "2026-11-28", priority: "0.78", images: [{"file": "outdoor-intersecting-rings-plaza.webp", "width": 1059, "height": 1400, "alt": "Gold-coloured intersecting rings on a round base in a sunlit paved plaza", "caption": "These rings show how a metallic finish catches daylight in a plaza. Use the site photo to describe the look you want, then request a written specification for the sculptural body and its coating."}, {"file": "workshop-metal-hands-assembly.webp", "width": 1080, "height": 1439, "alt": "Sculptural hands shown in sections with workshop supports and connecting areas visible", "caption": "This workshop assembly shows the kind of view to request before parts are closed. Ask for a detail specific to the construction offered on your quote."}] },
  { url: `${site}/insights/outdoor-sculpture-fabrication-from-drawings/`, lastmod: "2026-11-25", priority: "0.78", images: [{"file": "outdoor-intersecting-rings-plaza.webp", "width": 1059, "height": 1400, "alt": "Gold-coloured intersecting rings on a round platform in a paved plaza", "caption": "The rings pass in front of one another. Mark their order and depth on a side view so the outline can be read in three dimensions."}, {"file": "reflective-loop-entrance-approach-view.webp", "width": 1600, "height": 1041, "alt": "Reflective loop centred beneath a broad entrance canopy, with water in the foreground", "caption": "The open centre frames the entrance beyond. Mark this approach on the plan so the fabricator can check the outline from the intended position."}] },
  { url: `${site}/insights/hotel-lobby-sculpture-plinth-height/`, lastmod: "2026-11-25", priority: "0.78", images: [{"file": "lobby-loop-on-circular-base.webp", "width": 759, "height": 1012, "alt": "Gold-coloured intersecting loops centred on a circular base below a ring-shaped light", "caption": "The open loop sits above a circular platform. Show both the artwork support and the edge of the larger platform on the lobby plan."}, {"file": "open-ring-sculpture-display-base.webp", "width": 805, "height": 1400, "alt": "Blue circular form with an open centre on a narrow gold-coloured stem and a dark round base", "caption": "The blue ring has its own foot. Measure from the underside of that foot to the centre of the opening before adding a plinth."}] },
  { url: `${site}/insights/large-wall-relief-panel-layout/`, lastmod: "2026-11-25", priority: "0.78", images: [{"file": "gold-radial-wall-relief-seated-view.webp", "width": 857, "height": 1365, "alt": "Gold-coloured circular relief with a raised central face and radial details above seating", "caption": "A raised centre and radiating details give this work a strong focal point. A proposed seam can be marked on a copy of the elevation while the face stays visible."}, {"file": "blue-wall-relief-open-centre.webp", "width": 759, "height": 1012, "alt": "Blue circular wall relief with a central opening and curved ridges, above a console", "caption": "An opening interrupts the blue surface. Put the opening, the full outer circle and the direction of the raised lines on the same elevation."}] },
  { url: `${site}/insights/life-size-horse-deer-sculpture-dimensions/`, lastmod: "2026-11-25", priority: "0.78", images: [{"file": "winged-horse-workshop-three-quarter-pose.webp", "width": 1200, "height": 1600, "alt": "Three-quarter workshop view of a rearing winged horse with two spread wings", "caption": "This WEIERYANG workshop view shows the forelegs lifted and wings spread. The top of a wing and the width across both wings are separate measurements."}, {"file": "deer-pair-outdoor-figurative-silhouette.webp", "width": 1067, "height": 1600, "alt": "Two white deer stand against dark trees, one with an antlered head raised above the other", "caption": "The taller figure’s antlers and the space between the two deer are visible from this side. Record those dimensions independently of each animal’s body scale."}] },
  { url: `${site}/insights/sculpture-pre-shipment-inspection/`, lastmod: "2026-11-24", priority: "0.78", images: [{"file": "winged-horse-workshop-three-quarter-pose.webp", "width": 1200, "height": 1600, "alt": "White winged horse in the workshop, seen from the front at an angle with both wings and raised forelegs visible", "caption": "Use the three-quarter view to compare the spacing of the wings and the position of the forelegs against the drawing."}, {"file": "winged-horse-workshop-feather-profile.webp", "width": 1190, "height": 1600, "alt": "Side view of the same winged horse showing the rows of short feathers beneath the long flight feathers", "caption": "The side view reveals the layers of feathers. Request a separate close-up for any removable joint on your own design."}] },
  { url: `${site}/insights/hotel-lobby-sculpture-viewpoints/`, lastmod: "2026-11-28", priority: "0.78", images: [
  {
    "file": "lobby-loop-on-circular-base.webp",
    "width": 759,
    "height": 1012,
    "alt": "Gold-coloured intersecting loops centred on a circular base below a ring-shaped light",
    "caption": "The open centre aligns with the circular base in this view. Mark the position of the desk or doorway you want visible through the opening."
  },
  {
    "file": "stacked-open-form-lobby-study.webp",
    "width": 832,
    "height": 1248,
    "alt": "Two open, rounded forms stacked above a rectangular base",
    "caption": "The upper and lower openings face different directions. Ask for the reception-side view before choosing which opening faces arriving guests."
  },
  {
    "file": "stacked-solid-form-plinth-study.webp",
    "width": 900,
    "height": 1600,
    "alt": "Stacked solid forms with a dark projecting shelf against a plain wall",
    "caption": "The thin projecting shelf gives this stack a clear side profile. Include its widest outline when reviewing the space beside the piece."
  }
] },
  { url: `${site}/insights/restaurant-wall-relief-lighting/`, lastmod: "2026-11-25", priority: "0.78", images: [
  {
    "file": "blue-circular-wall-relief-dining-view.webp",
    "width": 759,
    "height": 1012,
    "alt": "Blue circular wall piece with a textured face above a narrow console",
    "caption": "The blue face forms one clear circle against the pale wall. In a dining-room mock-up, check how much of the textured centre stays visible beyond the nearest table."
  },
  {
    "file": "gold-radial-wall-relief-seated-view.webp",
    "width": 857,
    "height": 1365,
    "alt": "Gold-coloured circular relief with a raised central face and radial details above seating",
    "caption": "The raised centre and outer rays catch light differently. Photograph a finish sample from the nearest seat and from the host position."
  }
] },
  { url: `${site}/insights/roundabout-sculpture-day-night-review/`, lastmod: "2026-11-18", priority: "0.78", images: [
  evidenceImages.roundaboutDaylight,
  {
    "file": "wave-roundabout-sculpture-dusk.webp",
    "width": 1600,
    "height": 1074,
    "alt": "Elevated dusk view of a wave-shaped landmark surrounded by traffic lanes and illuminated buildings",
    "caption": "At dusk the building lights and sky compete with the outline. Mark which crest or opening should still identify the piece from each approach."
  },
  {
    "file": "wave-roundabout-sculpture-night-detail.webp",
    "width": 900,
    "height": 1600,
    "alt": "Illuminated curved ribs of a wave-shaped landmark viewed obliquely at night",
    "caption": "This closer night view shows individual ribs and bright edges. Ask the lighting and artwork teams to agree which lines are intended to read after dark."
  }
] },
  { url: `${site}/insights/cat-mascot-sculpture-photo-spot/`, lastmod: "2026-11-18", priority: "0.78", images: [
  {
    "file": "orange-cat-mascot-wall-ledge.webp",
    "width": 736,
    "height": 981,
    "alt": "Orange striped cat sculpture stretched along a wall ledge, with its legs hanging over the edge",
    "caption": "The paws break the straight line of the ledge. On your artwork, mark which paw and which part of the tail must stay in frame beside a visitor."
  },
  {
    "file": "orange-cat-mascot-striped-canopy.webp",
    "width": 1200,
    "height": 1600,
    "alt": "Orange cat form on a red-and-white striped canopy, with a raised tail against the trees",
    "caption": "The canopy edge hides part of the body while the raised tail stays distinct. Ask for the camera-height view as well as the sculptor’s eye-level model view."
  }
] },
  { url: `${site}/insights/figurative-vs-abstract-sculpture-commission/`, lastmod: "2026-11-18", priority: "0.78", images: [{"file": "application-illuminated-portrait-workshop.webp", "width": 1200, "height": 1600, "alt": "Workshop portrait with a face beneath a gold-coloured headdress and lights around the shoulders", "caption": "In this WEIERYANG workshop portrait, the face, headdress and raised hand make the subject readable. In a new design brief, circle the features that carry that recognition."}, {"file": "application-gold-abstract-workshop.webp", "width": 1600, "height": 1200, "alt": "Gold-coloured abstract form with looping curves and openings on supports in the workshop", "caption": "In this WEIERYANG workshop photograph, the eye follows a loop and the space inside it. Mark the approach view that should keep an opening visible as a visitor walks past."},
    {"file": "deer-pair-outdoor-figurative-silhouette.webp", "width": 1067, "height": 1600, "alt": "Two white deer stand against dark trees, one with an antlered head raised above the other", "caption": "The antlers and the two head heights make the deer readable from across the lawn. On your reference, mark the gap you want to preserve between two figures."},
    {"file": "spiral-shell-sculpture-relief-detail.webp", "width": 1199, "height": 1600, "alt": "Spiral shell form with open chambers, raised ribs and a stepped outer edge", "caption": "The spiral suggests a shell. Follow one rib toward the centre and mark where its depth matters. This gives the model maker a more precise instruction than a colour reference alone."},
    {"file": "blue-abstract-loop-opening.webp", "width": 1010, "height": 1349, "alt": "Tall blue loop with a narrow top and an asymmetric opening against a plain background", "caption": "The empty space defines this loop as much as its blue surface. Trace the inside edge on the front view and request a second drawing to define its depth."}
  ] },
  { url: `${site}/insights/suspended-sculpture-ceiling-interface-oem-brief/`, lastmod: "2026-11-16", priority: "0.78", images: [{"file": "application-suspended-fish-forms.webp", "width": 1200, "height": 1600, "alt": "Illuminated fish-shaped outlines and visible hanging lines in a WEIERYANG production photograph", "caption": "WEIERYANG production record showing fish-shaped outlines, illuminated edges and visible hanging lines. The support design and electrical specification for a new venue must be reviewed for that site."}] },
  { url: `${site}/insights/outdoor-bronze-sculpture-care-oem-handover/`, lastmod: "2026-11-15", priority: "0.78", images: [{"file": "material-samples-dark.webp", "width": 1536, "height": 1024, "alt": "Illustrative group of material and finish samples for comparing sculpture surfaces", "caption": "Illustrative finish study. Use an approved, identified sample and dated condition photos as the reference for the sculpture you commission."}] },
  { url: `${site}/insights/custom-metal-animal-sculpture-oem-brief/`, lastmod: "2026-11-28", priority: "0.78", images: [{"file": "application-layered-horse-workshop.webp", "width": 1200, "height": 1600, "alt": "Layered horse-form sculpture with horizontal reflective profiles on a base in the WEIERYANG workshop", "caption": "WEIERYANG fabrication record. The gaps between the horizontal profiles help define the horse’s outline."}, {"file": "workshop-metal-whale-overview.webp", "width": 1080, "height": 1439, "alt": "Whale-form metal sculpture with a curved reflective surface in the WEIERYANG workshop", "caption": "WEIERYANG fabrication record showing the whale form and its curved, reflective surfaces."}, {"file": "middle-east-stainless-steel-landmark-installation.webp", "width": 2000, "height": 1398, "alt": "Crane-assisted construction of a flying-bird landmark at a Middle East public site", "caption": "Verified public-site construction record showing the bird-form landmark during crane-assisted assembly."},
    {"file": "winged-horse-workshop-feather-profile.webp", "width": 1190, "height": 1600, "alt": "Winged horse in the workshop, seen side-on with raised forelegs and overlapping rows of feathers", "caption": "From the side, the wing overlaps the body and the feather rows are easy to follow. Mark the feather groups that must remain visible in the model."},
    {"file": "winged-horse-workshop-three-quarter-pose.webp", "width": 1200, "height": 1600, "alt": "Three-quarter workshop view of a rearing winged horse with two spread wings", "caption": "From this angle, the second wing comes into view and the front legs overlap differently. Add this angle to the approval sheet before signing off on the pose."}
  ] },
  { url: `${site}/insights/custom-metal-tree-sculpture-oem-brief/`, lastmod: "2026-11-09", priority: "0.78", images: [{"file": "hotel-arrival-metal-tree-reference.webp", "width": 1200, "height": 1600, "alt": "Gold-toned tree-form sculpture beside paving and a building under construction", "caption": "Authorized tree-form reference showing a branching silhouette beside an arrival space."}, {"file": "factory-curved-metal-components.webp", "width": 1600, "height": 1200, "alt": "Curved metal components arranged on tables in the WEIERYANG workshop", "caption": "WEIERYANG workshop record showing curved components on worktables. Their eventual application is unspecified."}] },
  { url: `${site}/insights/water-feature-sculpture-oem-scope/`, lastmod: "2026-11-09", priority: "0.78", images: [{"file": "hero-plaza-night-v3.webp", "width": 1672, "height": 941, "alt": "Concept study of a reflective metal sculpture and shallow water in a plaza at night", "caption": "Concept-stage plaza illustration for discussing the relationship between sculpture, water and lighting."}, {"file": "factory-curved-metal-components.webp", "width": 1600, "height": 1200, "alt": "Curved metal components arranged on tables in the WEIERYANG workshop", "caption": "WEIERYANG workshop record showing curved components on worktables. Their eventual application is unspecified."}] },
  { url: `${site}/insights/metal-flower-sculpture-oem-brief/`, lastmod: "2026-11-05", priority: "0.78", images: [{"file": "application-petal-form-display.webp", "width": 1200, "height": 1600, "alt": "Silver-coloured petal-form sculpture with visible openings on a black display plinth", "caption": "WEIERYANG production record: overlapping petal-like curves, visible openings and a black plinth."}, {"file": "factory-curved-metal-components.webp", "width": 1600, "height": 1200, "alt": "Curved metal components arranged on tables in the WEIERYANG workshop", "caption": "WEIERYANG workshop record: curved components on worktables. Look at the spacing between the curves and where each part can be handled."}] },
  { url: `${site}/insights/oem-mascot-sculpture-2d-to-3d-brief/`, lastmod: "2026-11-04", priority: "0.78", images: [{"file": "application-illuminated-portrait-workshop.webp", "width": 1200, "height": 1600, "alt": "Gold-coloured decorative portrait with illuminated details inside a workshop", "caption": "WEIERYANG production record: a decorative portrait with visible illuminated details during fabrication."}, {"file": "application-leaf-face-workshop.webp", "width": 1200, "height": 1600, "alt": "Face-form sculpture with leaf-like projections, green detailing and butterflies in a workshop", "caption": "WEIERYANG production record: projecting leaf-like forms, butterfly details and painted areas around a face."}] },
  { url: `${site}/insights/restaurant-retail-sculpture-oem-multi-location/`, lastmod: "2026-11-04", priority: "0.78", images: [{"file": "application-petal-form-display.webp", "width": 1200, "height": 1600, "alt": "Silver-coloured petal-form sculpture on a black plinth against a workshop backdrop", "caption": "WEIERYANG production record: the visible form and plinth can prompt questions about a new display’s footprint and viewing faces."}, {"file": "application-warm-abstract-plinth.webp", "width": 1200, "height": 1600, "alt": "Warm-coloured curved abstract sculpture on a textured rectangular plinth", "caption": "WEIERYANG production record: surface appearance, orientation and the visible plinth relationship. A new location requires its own specification and site review."}] },
  { url: `${site}/insights/sculpture-oem-prototypes-finish-samples-first-piece/`, lastmod: "2026-11-28", priority: "0.78", images: [{"file": "factory-workshop-overview.webp", "width": 1600, "height": 1200, "alt": "WEIERYANG workshop aisle with worktables, sheet stock and equipment", "caption": "WEIERYANG factory record: the workshop and visible work areas. Workshop study — surface development before the final finish review."}] },
  { url: `${site}/insights/custom-metal-wall-sculpture-site-fixing-brief/`, lastmod: "2026-11-04", priority: "0.78", images: [{"file": "factory-sheet-metal-workstation.webp", "width": 1600, "height": 1200, "alt": "Workers and sheet material at metalworking stations inside the WEIERYANG workshop", "caption": "WEIERYANG workshop record: sheet material and workstations."}, {"file": "factory-curved-metal-components.webp", "width": 1600, "height": 1200, "alt": "Curved metal components resting on tables inside the WEIERYANG workshop", "caption": "WEIERYANG workshop record: curved components before their project identity or final application is established here. A wall-mounted commission requires its own design and site review."}] },
  { url: `${site}/insights/large-hotel-atrium-sculpture-planning-guide/`, lastmod: "2026-11-20", priority: "0.91", imageKeys: ["hotelAtriumPlanningOverview", "hotelAtriumMultilevelReference", "hotelAtriumUpperLevelView", "hotelAtriumBaseClearance", "hotelAtriumCrossLevelSightline"] },
  { url: `${site}/projects/hotel-lobby-sculpture-engineering-case/`, lastmod: "2026-09-30", priority: "0.92", imageKeys: ["hotelEngineeringOverview", "hotelEngineeringAtriumScale", "hotelEngineeringReflection", "hotelEngineeringCloseView"] },
  { url: `${site}/custom-outdoor-sculpture-supplier/`, lastmod: "2026-11-28", priority: "0.91", imageKeys: ["roundaboutDaylight", "sculptureProjectMeeting", "middleEastLandmarkInstallation", "largeStructuralAssembly", "stainlessWingSlatInstallation", "materialSamples", "studioDesk"] },
  { url: `${site}/insights/`, lastmod: "2026-11-28", priority: "0.87", imageKeys: ["hotelAtriumPlanningOverview", "hotelEngineeringOverview", "hotelLobbyMirrorFinish", "hotelArrivalSiteContext", "resortEntranceCanopyReference"] },
  { url: `${site}/insights/hotel-lobby-mirror-stainless-steel-sculpture/`, lastmod: "2026-09-30", priority: "0.89", imageKeys: ["hotelLobbyMirrorFinish", "mirrorReflectionLighting", "mirrorPanelInlayWorkshop", "mirrorRearFinishInspection"] },
  { url: `${site}/insights/hotel-lobby-sculpture-renovation-guide/`, lastmod: "2026-09-30", priority: "0.89", imageKeys: ["hotelLobbyWhaleInstallation", "commercialAtriumMirrorSculpture", "mirrorFinishDetail", "largeWorkshopFabrication"] },
  { url: `${site}/insights/large-outdoor-sculpture-cost-guide/`, lastmod: "2026-11-19", priority: "0.9", imageKeys: ["studioDesk", "materialSamples", "structuralStudy", "largeStructuralAssembly", "middleEastLandmarkInstallation", "fabricationWorkshop"] },
  { url: `${site}/insights/304-vs-316l-stainless-steel-outdoor-sculpture/`, lastmod: "2026-09-15", priority: "0.89", imageKeys: ["materialSamples", "stainlessWingSlatInstallation", "largeStructuralAssembly", "middleEastLandmarkInstallation"] },
  { url: `${site}/insights/coastal-stainless-steel-sculpture-maintenance-checklist/`, lastmod: today, priority: "0.88", imageKeys: ["materialSamples", "stainlessWingSlatInstallation", "middleEastLandmarkInstallation", "largeStructuralAssembly", "studioDesk", "structuralStudy"] },
  { url: `${site}/insights/large-outdoor-sculpture-foundation-anchor-checklist/`, lastmod: "2026-09-14", priority: "0.88", imageKeys: ["structuralStudy", "largeStructuralAssembly", "middleEastLandmarkInstallation", "stainlessWingSlatInstallation", "studioDesk", "materialSamples"] },
  { url: `${site}/insights/outdoor-sculpture-quotation-scope-checklist/`, lastmod: "2026-11-19", priority: "0.88", imageKeys: ["studioDesk", "materialSamples", "structuralStudy", "fabricationWorkshop", "largeStructuralAssembly", "middleEastLandmarkInstallation"] },
  { url: `${site}/insights/resort-entrance-sculpture-scale-guide/`, lastmod: "2026-09-27", priority: "0.87", imageKeys: ["resortEntranceCanopyReference", "resortCanopyHumanScale", "materialSamples", "structuralStudy", "middleEastLandmarkInstallation", "installedProject"] },
  { url: `${site}/insights/large-sculpture-export-packing-checklist/`, lastmod: today, priority: "0.87", imageKeys: ["largeStructuralAssembly", "fabricationWorkshop", "structuralStudy", "middleEastLandmarkInstallation", "stainlessWingSlatInstallation"] },
  { url: `${site}/insights/large-stainless-steel-sculpture-fabrication-checklist/`, lastmod: "2026-11-24", priority: "0.88", imageKeys: ["largeStructuralAssembly", "middleEastLandmarkInstallation", "stainlessWingSlatInstallation", "materialSamples", "structuralStudy"] },
  { url: `${site}/insights/water-feature-sculpture-material-checklist/`, lastmod: "2026-11-09", priority: "0.86", imageKeys: ["birdSculpture", "materialSamples", "materialSwatchStrip", "structuralStudy", "studioDesk"] },
  { url: `${site}/insights/overseas-sculpture-installation-checklist/`, lastmod: today, priority: "0.86", imageKeys: ["largeStructuralAssembly", "studioDesk", "materialSamples", "middleEastLandmarkInstallation", "stainlessWingSlatInstallation"] },
  { url: `${site}/insights/hotel-arrival-sculpture-site-brief/`, lastmod: "2026-11-09", priority: "0.86", imageKeys: ["hotelArrivalSiteContext", "hotelArrivalPedestrianFlow", "middleEastLandmarkInstallation", "materialSamples", "stainlessWingSlatInstallation"] },
  { url: `${site}/insights/middle-east-stainless-steel-landmark-sculpture/`, lastmod: "2026-11-14", priority: "0.88", imageKeys: ["middleEastLandmarkInstallation", "largeStructuralAssembly", "stainlessWingSlatInstallation", "birdSculpture"] },
  { url: `${site}/insights/material-led-sculpture-review-2026/`, lastmod: today, priority: "0.8", imageKeys: ["designDevelopment", "materialSamples", "fabricationWorkshop"] },
  { url: `${site}/insights/how-to-commission-custom-outdoor-sculpture/`, lastmod: "2026-07-01", priority: "0.78", imageKeys: ["conceptSketch", "materialSamples"] },
  { url: `${site}/insights/316l-stainless-steel-vs-bronze-vs-stone/`, lastmod: "2026-10-29", priority: "0.78", imageKeys: ["materialSamples", "materialSwatchStrip"] },
  { url: `${site}/insights/landscape-sculpture-quote-brief/`, lastmod: "2026-11-05", priority: "0.78", imageKeys: ["studioDesk", "structuralStudy"] },
  { url: `${site}/insights/custom-outdoor-abstract-sculpture-approval-checklist/`, lastmod: "2026-11-25", priority: "0.78", images: [
    getApplicationMedia("hospitality").find(image => image.id === "goldAbstract"),
    getApplicationMedia("retail").find(image => image.id === "warmAbstract"),
    {"file": "reflective-loop-entrance-approach-view.webp", "width": 1600, "height": 1041, "alt": "Reflective loop centred beneath a broad entrance canopy, with water in the foreground", "caption": "Include the canopy and surrounding space in the first approval view. Mark where a person stands and which architectural opening should frame the sculpture."},
    {"file": "reflective-loop-open-centre-view.webp", "width": 1066, "height": 1600, "alt": "Upright reflective loop with an open centre, seen against a dark building facade", "caption": "The opening reads clearly against this darker background. Trace both its inner and outer edges on the drawing and note the viewpoint used for that decision."},
    {"file": "reflective-loop-surface-pattern-detail.webp", "width": 1067, "height": 1600, "alt": "Close view of a reflective curve beside a band of fine intersecting lines", "caption": "The close-up shows the transition from broad reflections to a fine line pattern. Mark that transition and specify the sample and lighting used to review it."}
  ] },
  { url: `${site}/insights/brass-vs-bronze-sculpture-oem-quote/`, lastmod: "2026-11-28", priority: "0.78", images: [
    getApplicationMedia("hospitality").find(image => image.id === "goldAbstract"),
    getApplicationMedia("retail").find(image => image.id === "warmAbstract"),
  ] },
];

const pages = [
  {
    slug: "",
    file: "index.html",
    title: "Architectural & Custom Metal Sculpture Studio | WEIERYANG",
    description: "Custom sculpture for hotels, public spaces and landscapes. Explore our workshop and site studies, then share a sketch to discuss your commission.",
    type: "WebSite",
    h1: "SCULPTURE FOR ARCHITECTURE.",
    intro: "We design and fabricate custom sculpture for hotels, landscapes and public spaces, from a reflective lobby piece to a landmark seen across a plaza.",
    lastmod: "2026-09-30",
    sections: [
      ["Sculpture routes", ["Garden sculpture for private landscapes and parks", "Public art for civic plazas and cultural districts", "Resort and water feature sculpture for hospitality projects"]],
      ["Material proof", ["Bronze for warmth, patina, and touch", "316L stainless steel for public and coastal exposure", "Stone and hybrid routes for grounded outdoor work"]],
      ["Commission path", ["Site review before style", "Material and scale decision before quotation", "Engineering, fabrication, packing, and installation guidance before delivery"]],
    ],
  },
  {
    slug: "commission",
    file: "commission/index.html",
    title: "Discuss a Custom Sculpture Commission | WEIERYANG",
    description: "Share a sketch or site photo with WEIERYANG. Discuss scale, finish, fabrication and delivery for a hotel, landscape or public art commission.",
    type: "ContactPage",
    h1: "Private sculpture commission brief",
    intro: "Share a sketch or a site photo. Our studio can help define the scale, structure and finish, then prepare a quotation around your site.",
    lastmod: "2026-09-30",
    sections: [
      ["What to prepare", ["Site photos or drawings", "Target height and viewing distance", "Preferred material route", "Destination country and deadline"]],
      ["What WEIERYANG reviews", ["Site condition and approach sequence", "Material exposure and finish samples", "Structure, segmentation, packing, and installation logic"]],
      ["Best-fit inquiries", ["Garden and estate sculpture", "Resort arrival and water feature sculpture", "Permanent public landscape art"]],
    ],
  },
  {
    slug: "garden-sculpture",
    file: "garden-sculpture/index.html",
    title: "Custom Garden Sculpture | WEIERYANG Sculpture Studio",
    description: "Garden sculpture commissions for private landscapes, parks, water gardens, resorts, and estate sites by WEIERYANG.",
    type: "Service",
    h1: "Custom garden sculpture planned from site, planting, water, and scale",
    intro: "Garden sculpture should be judged from approach sequence, planting height, seasonal light, water edges, maintenance access, and viewing distance. WEIERYANG develops garden sculpture as a site-specific commission rather than a catalog object, with material decisions made around outdoor exposure and landscape context.",
    sections: [
      ["Garden uses", ["Private estate gardens", "Park walks and planted courts", "Resort gardens and water edges"]],
      ["Material directions", ["Bronze and stone for grounded warmth", "Brushed stainless steel for controlled reflection", "Corten and granite for weathered landscape edges"]],
      ["Custom process", ["Read photos, drawings, and access routes", "Resolve scale, base, drainage, and finish", "Plan fabrication, packing, export, and installation support"]],
    ],
  },
  {
    slug: "public-art",
    file: "public-art/index.html",
    title: "Public Art Sculpture | WEIERYANG Sculpture Studio",
    description: "Permanent public art and outdoor sculpture commissions with material, engineering, export, and installation proof.",
    type: "Service",
    h1: "Permanent public art with engineering and material proof",
    intro: "Public sculpture needs more than a strong silhouette. For plazas, parks, cultural districts, and municipal landscapes, WEIERYANG treats durability, structure, segmentation, finish control, packing, and installation sequence as part of the visual decision.",
    sections: [
      ["Public settings", ["City parks and civic plazas", "Cultural districts and museum landscapes", "Commercial public realm projects"]],
      ["Technical concerns", ["Wind, touch, weathering, and cleaning", "Internal structure and foundation assumptions", "Export packing and installation access"]],
      ["Review materials", ["Site drawings and photos", "Target dimensions and viewing distance", "Local climate and deadline"]],
    ],
  },
  {
    slug: "resort-sculpture",
    file: "resort-sculpture/index.html",
    title: "Custom Sculpture for U.S. Hotels & Resorts | WEIERYANG",
    description: "Custom hotel lobby, atrium and resort sculpture for U.S. project teams. Review design, samples, fabrication, export packing and local installation scope.",
    type: "Service",
    h1: "Custom resort and hotel sculpture for arrival courts and destination landscapes",
    intro: "WEIERYANG develops custom resort and hotel sculpture for entrance courts, porte-cocheres, water gardens, lobby-adjacent landscapes, villas, and clubs. The scope can include site and scale review, material development, structural coordination, sculpture fabrication, export packing, and overseas installation guidance.",
    lastmod: "2026-09-30",
    usePrimarySocialImage: true,
    keywords: ["custom resort sculpture", "custom hotel sculpture", "hotel entrance sculpture", "resort entrance sculpture", "hospitality sculpture supplier", "hotel landscape sculpture", "outdoor sculpture for hotels", "custom sculpture fabrication"],
    serviceTypes: ["Custom resort sculpture", "Custom hotel sculpture", "Hotel entrance sculpture", "Hospitality landscape sculpture"],
    audience: "Hotel owners, resort developers, architects, landscape designers and hospitality procurement teams",
    sections: [
      ["Hotel and resort locations", ["Hotel entrance sculpture and arrival-court landmarks", "Porte-cochere and lobby-adjacent landscape art", "Water gardens, pool edges and destination landscape sculpture"]],
      ["Design and material decisions", ["Approach distance, facade mass and guest circulation", "Mirror or brushed stainless steel, bronze, stone and hybrid routes", "Lighting, water exposure, touch, cleaning and maintenance access"]],
      ["Fabrication and delivery scope", ["Design development, approved samples and structural coordination", "Workshop fabrication, trial assembly, finish review and export packing", "Overseas installation guidance coordinated with the local project team", "For quotation: site plans, approach photos, target scale, destination and installation date"]],
    ],

  },
  {
    slug: "water-feature-sculpture",
    file: "water-feature-sculpture/index.html",
    title: "Water Feature Sculpture | WEIERYANG Sculpture Studio",
    description: "Water feature sculpture for fountains, reflecting pools, water courts, resorts, and outdoor landscape projects.",
    type: "Service",
    h1: "Water feature sculpture resolved around reflection, splash, and maintenance",
    intro: "Water changes the sculpture decision. The form, base, edge, gap, finish, fastener, and drainage route must work with splash, reflection, cleaning access, lighting, and filtration systems. WEIERYANG reviews water feature sculpture as a material and site problem before style.",
    sections: [
      ["Water settings", ["Reflecting pools", "Fountain courts", "Resort water edges and landscape basins"]],
      ["Key checks", ["Splash radius and drainage", "Reflection, glare, and night lighting", "Cleaning and maintenance access"]],
      ["Useful first brief", ["Pool or fountain drawings", "Water depth and service access", "Preferred metal or stone route"]],
    ],
  },
  {
    slug: "bronze-sculpture",
    file: "bronze-sculpture/index.html",
    title: "Bronze Sculpture | WEIERYANG Sculpture Studio",
    description: "Bronze sculpture and bronze hybrid material routes for gardens, resorts, water features, and outdoor commissions.",
    type: "Service",
    h1: "Bronze sculpture for warmth, patina, and touch",
    intro: "Bronze is strongest when its warmth, edge highlights, surface depth, and long-term patina are controlled for the site. WEIERYANG uses bronze as an architectural material route for gardens, resorts, water features, and public landscapes rather than a generic luxury finish.",
    sections: [
      ["Bronze decisions", ["Patina depth and color direction", "Touchable areas and wear points", "Lighting and viewing distance"]],
      ["Hybrid routes", ["Bronze with black stone", "Bronze with brushed stainless steel", "Bronze details on water feature sculpture"]],
      ["Project evidence", ["Finish samples", "Base and structure review", "Packing and export planning"]],
    ],
  },
  {
    slug: "stainless-steel-sculpture",
    file: "stainless-steel-sculpture/index.html",
    title: "Stainless Steel Sculpture | WEIERYANG Sculpture Studio",
    description: "Stainless steel sculpture with controlled reflection, 316L options, structure planning, and export-ready fabrication.",
    type: "Service",
    h1: "Stainless steel sculpture with grade, reflection, and structure decided early",
    intro: "Stainless steel can look precise or harsh depending on grade, reflection, weld control, and site exposure. WEIERYANG develops stainless steel sculpture for public, coastal, garden, and resort projects with attention to brushed direction, 316L options, segmentation, and export-ready fabrication.",
    sections: [
      ["Best uses", ["Coastal and resort sites", "Permanent public exterior sculpture", "Modern garden and plaza commissions"]],
      ["Technical checks", ["Stainless grade and exposure", "Welds, panels, and internal structure", "Reflection, glare, and surface direction"]],
      ["Related products", ["Outdoor mirror stainless sculpture", "Stainless water feature sculpture", "Animal and abstract stainless forms"]],
    ],
  },
  {
    slug: "stone-sculpture",
    file: "stone-sculpture/index.html",
    title: "Stone Sculpture | WEIERYANG Sculpture Studio",
    description: "Stone sculpture, stone bases, and stone-metal sculpture routes for permanent outdoor landscape projects.",
    type: "Service",
    h1: "Stone sculpture and stone bases with mass, texture, and weathering proof",
    intro: "Stone gives a sculpture weight, grounding, and landscape credibility, but it also changes lifting access, foundation logic, surface texture, drainage, and long-term weathering. WEIERYANG develops stone sculpture and stone-metal combinations for outdoor commissions.",
    sections: [
      ["Stone routes", ["Carved stone sculpture", "Stone bases for bronze or stainless pieces", "Black stone and bronze hybrid sculpture"]],
      ["Site factors", ["Base condition and foundation", "Water exposure and drainage", "Texture, touch, and maintenance"]],
      ["Brief requirements", ["Desired stone tone or texture", "Access for lifting and installation", "Target scale and destination country"]],
    ],
  },
  {
    slug: "custom-sculpture",
    file: "custom-sculpture/index.html",
    title: "Custom Sculpture from Your Drawings | WEIERYANG",
    description: "Custom sculpture from client drawings or original designs by a China-based manufacturer. Review fabrication records and prepare your project brief.",
    type: "Service",
    h1: "Custom sculpture starts with site facts, not a catalog shape",
    intro: "A serious custom sculpture commission starts with site use, viewing distance, climate, material exposure, installation access, and delivery route. WEIERYANG supports architects, landscape designers, hospitality developers, and public art teams who need project-specific sculpture rather than standard product selection.",
    sections: [
      ["Project types", ["Garden and estate commissions", "Public landscape sculpture", "Resort, hotel, and water feature projects"]],
      ["Design inputs", ["Sketches, drawings, CAD, or site photos", "Material and finish direction", "Country, deadline, and installation context"]],
      ["Execution path", ["Concept and material route", "Engineering and workshop proof", "Packing, export, and installation guidance"]],
    ],
  },
  {
    slug: "projects",
    file: "projects/index.html",
    title: "Sculpture Projects for Interiors and Public Spaces | WEIERYANG",
    description: "Explore WEIERYANG sculpture projects for hotels, retail interiors, gardens and public plazas. Compare placement, finishes and fabrication options for your site.",
    type: "CollectionPage",
    h1: "Sculpture engineering cases for hotel interiors and landmark sites",
    intro: "Explore lobby, retail, themed and public sculpture by WEIERYANG, with commissioning notes on scale, surface, placement and installation.",
    lastmod: "2026-09-30",
    keywords: ["sculpture engineering case study", "hotel lobby sculpture project", "hotel sculpture engineering", "large sculpture construction", "stainless steel sculpture installation"],
    sections: [
      ["Hotel interior case", ["Atrium scale and guest sightlines", "Mirror stainless steel finish and lighting", "Base, access, installation and handover interfaces"]],
      ["Landmark construction", ["Segmented wing structure", "Repeated stainless steel members", "Crane-assisted lifting and site alignment"]],
      ["Finishes and fit-out", ["Review the surface in the room lighting", "Set the artwork on the landscape plan", "Coordinate the delivery route and site assembly"]],
    ],
  },
  {
    slug: "process",
    file: "process/index.html",
    title: "Sculpture Fabrication Process & Workshop Records | WEIERYANG",
    description: "Review actual sculpture fabrication records and the process from drawings and material approval to structural development, export packing and overseas guidance.",
    type: "HowTo",
    h1: "A custom sculpture process built to reduce risk before production",
    intro: "WEIERYANG's process begins with site reading and material judgment, then moves through scale testing, engineering review, surface samples, fabrication control, export packing, and installation guidance. The aim is to make the quote feel engineered, not guessed.",
    sections: [
      ["Read", ["Site photos, plans, climate, water, planting, and access", "Viewing distance and pedestrian approach", "Maintenance and installation constraints"]],
      ["Resolve", ["Material route and scale", "Structure, base, segmentation, and finish", "Surface samples and review drawings"]],
      ["Deliver", ["Workshop quality control", "Trial assembly and packing method", "Export documents and installation guidance"]],
    ],
  },
  {
    slug: "materials",
    file: "materials/index.html",
    title: "Sculpture Materials | WEIERYANG Sculpture Studio",
    description: "Sculpture material routes for bronze, stainless steel, stone, corten, patina, reflection, drainage, and outdoor exposure.",
    type: "CollectionPage",
    h1: "Sculpture material decisions for bronze, stainless steel, stone, and hybrids",
    intro: "Materials decide whether a sculpture survives the site with dignity. WEIERYANG reviews bronze, stainless steel, stone, corten, patina, reflection, drainage, touch, and outdoor exposure as project decisions before final decoration.",
    sections: [
      ["Bronze", ["Warmth, patina, and touch", "Garden and water feature routes", "Stone or stainless pairings"]],
      ["Stainless steel", ["316L options for coastal exposure", "Brushed or controlled reflection", "Structure, welds, and public durability"]],
      ["Stone and hybrids", ["Mass, texture, and grounding", "Stone bases and plinths", "Drainage and weathering behavior"]],
    ],
  },
  {
    slug: "faq",
    file: "faq/index.html",
    title: "Custom Sculpture FAQ: Drawings, Quotes & Delivery | WEIERYANG",
    description: "Where WEIERYANG is based, how to commission from drawings, what a sculpture quote needs, and how to confirm fabrication, shipping and installation scope.",
    type: "FAQPage",
    h1: "Sculpture commission FAQ",
    intro: "These questions help overseas buyers understand what makes a custom sculpture quote reliable: drawings, site facts, material route, confidentiality, samples, packing, export, and installation support.",
    sections: [
      ["Before inquiry", ["Prepare site photos or drawings", "Define approximate scale and material direction", "Share country, schedule, and installation context"]],
      ["During review", ["The studio checks site, material, structure, packing, and maintenance", "Confidential drawings can be handled privately", "Material samples can be discussed for serious projects"]],
      ["After quotation", ["Fabrication route and finish control are confirmed", "Packing and export details are planned", "Installation guidance is prepared for local teams"]],
    ],

  },
];

pages.push(...sculptureSeoPages, ...applicationSeoPages, ...workArticleSeoPages);

// The React route, static fallback and structured data share their buyer copy.
// Keep metadata here while avoiding separate FAQ and related-link variants.
for (const page of pages) {
  const content = routeSeoContent[page.slug];
  if (!content) continue;
  Object.assign(page, {
    h1: content.title, intro: content.intro, sections: content.groups,
    faq: content.faq, related: content.related,
  });
}
pages.find(page => page.slug === "resort-sculpture").audience =
  "U.S. hotel owners, resort developers, interior designers, art consultants and hospitality procurement teams";

// Only these app routes changed in this release. Preserved article dates below
// continue to describe their editorial updates, not the date of the build.
const updatedRoutes = new Set([
  "", "commission", "garden-sculpture", "public-art", "resort-sculpture",
  "water-feature-sculpture", "bronze-sculpture", "stainless-steel-sculpture",
  "stone-sculpture", "custom-sculpture", "projects", "process", "materials", "faq",
]);
for (const page of pages) if (updatedRoutes.has(page.slug)) page.lastmod = "2026-10-07";
for (const page of pages) if (["", "commission", "process", "custom-sculpture", "faq"].includes(page.slug)) page.lastmod = "2026-10-08";
for (const page of pages) if (page.slug === "commission") page.lastmod = "2026-10-10";
for (const page of pages) {
  if (["", "sculptures", "resort-sculpture", ...applicationSeoPages.map(item => item.slug)].includes(page.slug)) page.lastmod = "2026-10-22";
  if (page.slug === "sculptures") { page.h1 = applicationUi.en.indexTitle; page.images = [...applicationCategories.map(category => category.gallery[0]), ...page.images].filter((image,index,images) => images.findIndex(item => item.file === image.file) === index); }
  if (page.slug === "resort-sculpture") {
    const category = applicationCategories[0];
    page.application = category;
    page.title = category.metaTitle; page.description = category.metaDescription;
    page.images = [...category.gallery, ...imagesFor(page)].filter((image,index,images) => images.findIndex(item => item.file === image.file) === index);
    page.faq = [...page.faq, ...category.oem.faq];
  }
}
// These pages do not display a FAQ in the React UI.
for (const page of pages.filter(page => ["", "commission"].includes(page.slug))) page.faq = [];

// These edits align image identity with the visible page; other observation dates stay intact.
const schemaIdentityGuideSlugs = new Set([
  "coastal-stainless-steel-sculpture-maintenance-checklist",
  "large-outdoor-sculpture-foundation-anchor-checklist",
  "large-sculpture-export-packing-checklist",
  "material-led-sculpture-review-2026",
  "overseas-sculpture-installation-checklist",
  "resort-entrance-sculpture-scale-guide",
]);
for (const page of pages) {
  if (["public-art", "stainless-steel-sculpture"].includes(page.slug)) page.lastmod = "2026-10-27";
}
for (const page of pages) if (page.slug === "stainless-steel-sculpture") page.lastmod = "2026-11-08";
for (const page of pages) if (applicationBriefHref(`/${page.slug}/`) !== "/commission/") page.lastmod = "2026-11-18";
for (const page of pages) if (page.slug === "") page.lastmod = "2026-10-29";
for (const page of pages) if (page.slug === "process") page.lastmod = "2026-10-30";
for (const page of pages) if (page.slug === "commission") page.lastmod = "2026-11-19";
for (const page of pages) if (["", "process", "custom-sculpture"].includes(page.slug)) page.lastmod = "2026-11-02";
for (const page of pages) if (page.slug === "custom-sculpture") page.lastmod = "2026-11-28";
for (const article of preservedRoutes) {
  if (schemaIdentityGuideSlugs.has(article.url.split("/").filter(Boolean).at(-1))) article.lastmod = "2026-10-27";
}

for (const article of preservedRoutes) if (article.url.endsWith("/overseas-sculpture-installation-checklist/")) article.lastmod = "2026-11-04";

// This guide separates supplied references, illustrations and public-site construction.
// Keep its image discovery metadata aligned without changing shared image descriptions.
const entranceIdentityGuide = preservedRoutes.find(article => article.url.endsWith("/resort-entrance-sculpture-scale-guide/"));
entranceIdentityGuide.lastmod = "2026-10-29";
entranceIdentityGuide.images = entranceIdentityGuide.imageKeys.map(key => {
  const image = evidenceImages[key];
  if (key === "middleEastLandmarkInstallation") return {
    ...image,
    alt: "Verified Middle East public-site flying-bird landmark during crane-assisted construction",
    caption: "Verified construction-phase record from a Middle East public-site landmark: crane access, alignment and site coordination.",
  };
  if (key === "installedProject") return {
    ...image,
    alt: "Illustrative outdoor sculpture placement study showing landscape framing and viewing distance",
    caption: "Illustrative placement study for reviewing landscape framing and viewing distance.",
  };
  return image;
});

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function urlFor(page) {
  return page.slug ? `${site}/${page.slug}/` : `${site}/`;
}

function imageUrl(image) {
  return `${imageBase}/${image.file}`;
}

function imagesFor(page) {
  if (page.images) return page.images;
  const keys = routeImageKeys[page.slug] || routeImageKeys[""];
  const images = keys.map((key) => evidenceImages[key]);
  if (page.slug === "") return [...images, ...getWorkshopEvidence("en").compactImages, getWorkshopImage("whaleSurface")];
  if (page.slug === "commission") return [getWorkshopImage("handsAssembly"), getWorkshopImage("whaleOverview"), ...images];
  if (["process", "custom-sculpture"].includes(page.slug)) {
    const primary = getWorkshopImage(page.slug === "process" ? "handsAssembly" : "whaleOverview");
    return [primary, ...workshopEvidenceImages.filter(image => image.id !== primary.id)];
  }
  if (["public-art", "stainless-steel-sculpture"].includes(page.slug)) {
    // Keep the existing fallback construction gallery and expose the two images
    // actually rendered by SecondaryPage, without changing the React experience.
    return [...images, evidenceImages.structuralStudy, evidenceImages.materialSamples]
      .filter((image, index, all) => all.findIndex(item => item.file === image.file) === index);
  }
  return images;
}

function priorityFor(page) {
  if (!page.slug) return "1.0";
  if (page.slug === "commission") return "0.85";
  if (page.slug === "faq") return "0.84";
  if (page.slug === "materials") return "0.82";
  if (page.slug === "projects") return "0.8";
  return "0.72";
}

function breadcrumb(page) {
  const items = [
    { "@type": "ListItem", position: 1, name: "Home", item: `${site}/` },
  ];
  if (page.application || page.catalogKind === "detail" || page.workArticle) {
    items.push({ "@type": "ListItem", position: 2, name: applicationUi.en.nav, item: `${site}/sculptures/` });
  }
  if (page.catalogKind === "detail" && page.product.applicationId) {
    const category = applicationCategories.find(item => item.id === page.product.applicationId);
    items.push({ "@type":"ListItem", position:items.length+1, name:category.name, item:`${site}${category.path}` });
  }
  if (page.workArticle) {
    const category = applicationCategories.find(item => item.id === page.workArticle.categoryId);
    items.push({ "@type":"ListItem", position:items.length+1, name:category.name, item:`${site}${category.path}` });
  }
  if (page.slug) {
    items.push({ "@type": "ListItem", position: items.length + 1, name: page.h1, item: urlFor(page) });
  }
  return { "@type": "BreadcrumbList", itemListElement: items };
}

function pageSchema(page) {
  // Both normal React and static HTML show these studies. Fallback-only
  // construction photographs do not represent the live secondary-page hero.
  const images = ["public-art", "stainless-steel-sculpture"].includes(page.slug)
    ? [evidenceImages.structuralStudy, evidenceImages.materialSamples]
    : imagesFor(page);
  const imageObjects = images.map((image, index) => ({
    "@type": "ImageObject",
    "@id": `${imageUrl(image)}#image`,
    url: imageUrl(image),
    contentUrl: imageUrl(image),
    width: image.width,
    height: image.height,
    name: image.alt,
    caption: image.caption,
    representativeOfPage: index === 0,
  }));

  const graph = [
    {
      "@type": "Organization",
      "@id": `${site}/#organization`,
      name: "WEIERYANG",
      url: `${site}/`,
      logo: `${site}/weieryang-logo.webp`,
      description: studioIdentity.en.body,
      address: { "@type": "PostalAddress", addressCountry: "CN" },
      email: "tangkelian@weieryang.com",
      telephone: "+86 133 1717 8019",
      areaServed: "Worldwide",
      knowsAbout: [
        "Custom outdoor sculpture",
        "Custom sculpture from client drawings",
        "Stainless steel sculpture fabrication",
        "Structural coordination",
        "Export packing",
        "Overseas installation guidance",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "project inquiries",
        email: "tangkelian@weieryang.com",
        telephone: "+86 133 1717 8019",
        availableLanguage: ["English", "Arabic", "Chinese", "French", "Spanish", "German"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site}/#website`,
      url: `${site}/`,
      name: "WEIERYANG",
      publisher: { "@id": `${site}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": ["WebSite", "Service", "FAQPage", "HowTo"].includes(page.type) ? "WebPage" : page.type,
      "@id": `${urlFor(page)}#page`,
      name: page.title,
      headline: page.h1,
      description: page.description,
      ...(page.catalogKind ? { abstract: page.intro } : {}),
      url: urlFor(page),
      isPartOf: { "@id": `${site}/#website` },
      about: { "@id": `${site}/#organization` },
      image: images.map((image) => imageUrl(image)),
      primaryImageOfPage: { "@id": `${imageUrl(images[0])}#image` },
      inLanguage: "en",
      ...(page.lastmod ? { dateModified: page.lastmod } : {}),
      ...(page.keywords?.length ? { keywords: page.keywords } : {}),
      ...(page.audience
        ? { audience: { "@type": "Audience", audienceType: page.audience } }
        : {}),
    },
    // The homepage has no parent trail; do not invent a second breadcrumb.
    ...(page.slug ? [breadcrumb(page)] : []),
    ...imageObjects,
  ];

  if (page.workArticle) {
    graph[2].mainEntity = { "@id": `${urlFor(page)}#article` };
    graph.push(workArticleSchema(page, site));
  }

  if (page.catalogKind === "index") {
    graph[2].mainEntity = { "@id": `${urlFor(page)}#applications` };
    graph.push(applicationItemList(site), ...sculptureSchemaNodes(page, site));
  }

  if (page.slug === "projects") {
    graph[2].about = {
      "@type": "Thing",
      name: "Large stainless steel flying-bird landmark sculpture",
      description: "A large flying-bird landmark documented during structural assembly and crane-assisted installation at a Middle East public site.",
    };
    graph[2].mainEntity = { "@id": `${urlFor(page)}#construction-record` };
    graph[2].hasPart = [
      ...studioProjects.filter(item => item.kind === "case").map(item => ({ "@id": site + item.path + "#article" })),
      { "@id": `${site}/projects/hotel-lobby-sculpture-engineering-case/#article` },
      { "@id": `${urlFor(page)}#construction-record` },
    ];
    graph.push({
      "@type": "Report",
      "@id": `${urlFor(page)}#construction-record`,
      headline: "Flying-bird landmark sculpture: verified construction record",
      description: "Three verified construction-phase photographs document the structural core, segmented wings, repeated stainless steel members and crane-assisted installation at a Middle East public site.",
      url: urlFor(page),
      mainEntityOfPage: { "@id": `${urlFor(page)}#page` },
      datePublished: "2026-09-14",
      dateModified: page.lastmod,
      author: { "@id": `${site}/#organization` },
      publisher: { "@id": `${site}/#organization` },
      spatialCoverage: { "@type": "Place", name: "Middle East" },
      about: { "@type": "Thing", name: "Large stainless steel flying-bird landmark sculpture" },
      // This report documents the three construction photos. The separate
      // commercial reference remains an image of the surrounding collection page.
      image: [evidenceImages.middleEastLandmarkInstallation, evidenceImages.largeStructuralAssembly, evidenceImages.stainlessWingSlatInstallation]
        .map((image) => ({ "@id": `${imageUrl(image)}#image` })),
      inLanguage: "en",
    });
  }

  if (page.type === "Service") {
    graph[2].mainEntity = { "@id": `${urlFor(page)}#service` };
    graph.push({
      "@type": "Service",
      "@id": `${urlFor(page)}#service`,
      name: page.h1,
      provider: { "@id": `${site}/#organization` },
      areaServed: "Worldwide",
      serviceType: page.serviceTypes || page.h1,
      description: page.description,
      ...(page.disclosure ? { disambiguatingDescription: page.disclosure } : {}),
      ...(page.product ? { category: page.product.category, image: images.map(image => imageUrl(image)) } : {}),
      ...(page.keywords?.length ? { category: page.keywords } : {}),
      ...(page.audience
        ? { audience: { "@type": "Audience", audienceType: page.audience } }
        : {}),
    });
  }

  if (page.type === "HowTo") {
    let stepPosition = 0;
    const steps = page.sections.flatMap(([heading, items]) =>
      items.map((item) => {
        stepPosition += 1;
        return {
          "@type": "HowToStep",
          position: stepPosition,
          name: `${heading}: ${item}`,
          text: item,
        };
      }),
    );
    // The process is a CreativeWork, while page-only properties belong to WebPage.
    graph[2].mainEntity = { "@id": `${urlFor(page)}#howto` };
    graph.push({
      "@type": "HowTo",
      "@id": `${urlFor(page)}#howto`,
      name: page.h1,
      description: page.description,
      mainEntityOfPage: { "@id": `${urlFor(page)}#page` },
      image: images.map((image) => ({ "@id": `${imageUrl(image)}#image` })),
      inLanguage: "en",
      ...(page.lastmod ? { dateModified: page.lastmod } : {}),
      step: steps,
    });
  }

  if (page.faq?.length) {
    if (page.type === "FAQPage") graph[2].mainEntity = { "@id": `${urlFor(page)}#faq` };
    graph.push({
      "@type": "FAQPage",
      "@id": `${urlFor(page)}#faq`,
      mainEntity: page.faq.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    });
  }

  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2);
}

function fallback(page) {
  if (page.workArticle) return workArticleFallback(page, esc);
  if (page.application && page.slug !== "resort-sculpture") return applicationFallback(page, esc);
  if (page.catalogKind) return sculptureFallback(page, esc);
  const images = imagesFor(page);
  const projectGuide = page.slug === "projects"
    ? '<p><a href="/insights/large-hotel-atrium-sculpture-planning-guide/">Plan a large sculpture across a multi-level hotel atrium</a></p><p><a href="/projects/hotel-lobby-sculpture-engineering-case/">Review the hotel lobby sculpture engineering case</a></p><p><a href="/insights/middle-east-stainless-steel-landmark-sculpture/">Read the Middle East landmark construction guide</a></p>'
    : "";
  const stainlessGradeGuide = ["stainless-steel-sculpture", "materials", "water-feature-sculpture"].includes(page.slug)
    ? '<p><a href="/insights/304-vs-316l-stainless-steel-outdoor-sculpture/">Compare 304 vs 316L stainless steel for outdoor sculpture</a></p>'
    : "";
  const hotelRenovationGuide = ["", "resort-sculpture"].includes(page.slug)
    ? '<p><a href="/insights/large-hotel-atrium-sculpture-planning-guide/">Plan a large sculpture across a multi-level hotel atrium</a></p><p><a href="/projects/hotel-lobby-sculpture-engineering-case/">Review the hotel lobby sculpture engineering case</a></p><p><a href="/insights/hotel-lobby-sculpture-renovation-guide/">Read the hotel lobby sculpture renovation coordination guide</a></p><p><a href="/insights/hotel-lobby-mirror-stainless-steel-sculpture/">Specify mirror stainless steel finish for hotel lobby sculpture</a></p>'
    : "";
  const resortPlanningGuides = page.slug === "resort-sculpture"
    ? '<p><a href="/insights/large-hotel-atrium-sculpture-planning-guide/">Plan a large sculpture across a multi-level hotel atrium</a></p><p><a href="/projects/hotel-lobby-sculpture-engineering-case/">Review the hotel lobby sculpture engineering case</a></p><p><a href="/insights/hotel-arrival-sculpture-site-brief/">Prepare the hotel arrival sculpture site brief</a></p><p><a href="/insights/resort-entrance-sculpture-scale-guide/">Review the resort entrance sculpture scale guide</a></p>'
    : "";
  const evidence = ["process", "custom-sculpture"].includes(page.slug) ? workshopGalleryHtml() : page.slug === "" ? `
      ${applicationCardsHtml(esc)}
      <section id="cases"><h2>${esc(hotelCases.en.title)}</h2><p>${esc(hotelCases.en.body)}</p><p>${esc(hotelCases.en.note)}</p>
        ${hotelCases.en.cards.map((card, index) => {
          const image = hotelCaseImages[index];
          return `<article><h3>${esc(card.title)}</h3><p>${esc(card.body)}</p><figure><img src="/seo-media/${esc(image.file)}" alt="${esc(image.alt)}" width="${image.width}" height="${image.height}" loading="lazy" decoding="async" /><figcaption>${esc(hotelCases.en.badge)}</figcaption></figure><ul>${card.checks.map(check => `<li>${esc(check)}</li>`).join("")}</ul><a href="${image.href}">${esc(hotelCases.en.action)}</a></article>`;
        }).join("")}
        <aside><h3>${esc(hotelCases.en.proofTitle)}</h3><p>${esc(hotelCases.en.proofBody)}</p><a href="/projects/#project-evidence-title">${esc(hotelCases.en.proofAction)}</a></aside>
      </section>` : `<section class="seo-evidence-images" aria-label="Workshop records and spatial studies">
        <h2>How to use the project studies</h2>
        <div class="seo-evidence-grid">
          ${images.map((image, index) => `<figure>
            <img src="/seo-media/${esc(image.file)}" alt="${esc(image.alt)}" width="${image.width}" height="${image.height}" loading="${index === 0 ? "eager" : "lazy"}" decoding="async"${index === 0 ? ' fetchpriority="high"' : ""} />
            <figcaption>${esc(image.caption)}</figcaption>
          </figure>`).join("")}
        </div>
      </section>`;

  const sections = page.sections
    .map(([heading, items]) => `
      <section>
        <h2${page.slug === "projects" && heading === "Landmark construction" ? ' id="project-evidence-title"' : ""}>${esc(heading)}</h2>
        <ul>${items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
      </section>`)
    .join("");

  const faq = page.faq?.length
    ? `<section>
        <h2>FAQ</h2>
        ${page.faq.map(([q, a]) => `<article><h3>${esc(q)}</h3><p>${esc(a)}</p></article>`).join("")}
      </section>`
    : "";

  const hotelPlanning = page.slug === "resort-sculpture" ? `${applicationEvidenceHtml(applicationCategories[0], esc)}<section id="${esc(hospitalityPlanning.id)}">
      <h2>${esc(hospitalityPlanning.title)}</h2><p>${esc(hospitalityPlanning.answer)}</p>
      <div class="seo-planning-table"><table>
        <thead><tr>${hospitalityPlanning.columns.map(column => `<th scope="col">${esc(column)}</th>`).join("")}</tr></thead>
        <tbody>${hospitalityPlanning.rows.map(row => `<tr><th scope="row">${esc(row.setting)}</th><td>${esc(row.review)}</td><td>${esc(row.team)}</td><td><a href="${esc(row.guide[1])}">${esc(row.guide[0])}</a></td></tr>`).join("")}</tbody>
      </table></div>
      <h2>${esc(hospitalityPlanning.resourcesTitle)}</h2>
      <nav aria-label="Hotel sculpture buyer guides">${hospitalityPlanning.resources.map(([label, description, href]) => `<p><a href="${esc(href)}">${esc(label)}</a> — ${esc(description)}</p>`).join("")}</nav>
    </section>` : "";

  const proof = commissionProof.en;
  const commissionEvidence = page.slug === "commission" ? `<section class="seo-commission-proof">
      <p>${esc(proof.eyebrow)}</p><h2>${esc(proof.title)}</h2><p>${esc(proof.body)}</p>
      <figure><img src="/seo-media/${esc(commissionEvidenceImage.file)}" alt="${esc(commissionEvidenceImage.alt)}" width="${commissionEvidenceImage.width}" height="${commissionEvidenceImage.height}" loading="lazy" decoding="async" /></figure>
      <p>${esc(proof.scope)}</p><p><a href="/projects/#project-evidence-title">${esc(proof.action)}</a></p>
    </section>` : "";

  return `<main class="seo-fallback" data-seo-fallback="true">
      <nav aria-label="Breadcrumb"><a href="/">Home</a>${page.slug ? ` / <span>${esc(page.h1)}</span>` : ""}</nav>
      <h1>${esc(page.h1)}</h1>
      <p>${esc(page.intro)}</p>
      ${hotelPlanning}
      ${page.slug === "" ? workshopGalleryHtml({ compact: true }) : ""}
      ${page.slug === "process" ? fabricationEvidenceHtml(esc) + "\n      " : ""}${evidence}
      ${sections}${page.slug === "stainless-steel-sculpture" ? "\n      " + stainlessApprovalBriefHtml(esc) : ""}
      ${page.slug === "projects" ? studioProjectLinksHtml(esc) : ""}
      ${projectGuide}
      ${stainlessGradeGuide}
      ${resortPlanningGuides}
      ${hotelRenovationGuide}
      ${page.slug === "" ? `<section><h2>${esc(hospitalityEntry.en.title)}</h2><p>${esc(hospitalityEntry.en.body)}</p><a href="/resort-sculpture/">Explore hotel sculpture</a></section>` : ""}
      ${page.slug === "resort-sculpture" ? hospitalitySections.map(section => `<section id="${section.id}"><h2>${esc(section.title)}</h2><p>${esc(section.body)}</p><ul>${section.items.map(item => `<li>${esc(item)}</li>`).join("")}</ul></section>`).join("") : ""}
      ${page.related?.length ? `<nav aria-label="Related sculpture routes"><h2>Continue the project review</h2>${page.related.map(([label, href]) => `<p><a href="${esc(href)}">${esc(label)}</a></p>`).join("")}</nav>` : ""}
      ${faq}
      ${commissionEvidence}
      <section${page.slug === "commission" ? ' id="project-details"' : ""}>
        <h2>Start a private sculpture brief</h2>
        <p>Share a sketch or a site photo. Our studio can help define the scale, structure and finish, then prepare a quotation around your site.</p>
        ${page.slug === "commission"
          ? `<p><a href="mailto:${esc(businessContact.email)}">Email your project brief to the studio</a><noscript> · ${esc(businessContact.email)}</noscript></p>`
          : `<p><a href="${applicationBriefHref(`/${page.slug}/`)}">Open the commission brief</a></p>`}
      </section>
    </main>`;
}

function fallbackCss() {
  return `<style>
      html.js .seo-static-frame {
        display: none;
      }

      html.js #root {
        opacity: 1;
      }

      .seo-static-frame .wy-top {
        position: sticky;
        top: 0;
        z-index: 10;
        background: #0b0b09;
        border-bottom: 1px solid #34332d;
      }

      .seo-static-frame .wy-top-inner,
      .seo-static-frame .wy-footer-inner {
        width: min(1120px, calc(100% - 40px));
        margin: 0 auto;
        font-family: Arial, "Microsoft YaHei", sans-serif;
      }

      .seo-static-frame .wy-top-inner {
        display: flex;
        flex-wrap: wrap;
        gap: 18px;
        align-items: center;
        padding: 20px 0;
      }

      .seo-static-frame .wy-brand {
        color: #f0eee8;
        font-size: 24px;
        font-weight: 800;
        text-decoration: none;
      }

      .seo-static-frame .wy-nav {
        display: flex;
        flex-wrap: wrap;
        gap: 14px;
        align-items: center;
      }

      .seo-static-frame .wy-nav a,
      .seo-static-frame .wy-footer a {
        display: inline-flex;
        align-items: center;
        min-height: 44px;
        color: #e39a7e;
        line-height: 1.7;
      }

      .seo-static-frame .wy-footer {
        padding: 42px 0;
        border-top: 1px solid #34332d;
      }

      .seo-static-frame .wy-footer-inner {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr));
        gap: 28px;
      }

      .seo-static-frame .wy-footer h2 { font-size: 18px; }
      .seo-static-frame .wy-footer p { color: #b7b3aa; line-height: 1.7; }
      .seo-static-frame .wy-footer a { display: flex; }

      .seo-planning-table { overflow-x: auto; }
      .seo-planning-table table { width: 100%; min-width: 640px; border-collapse: collapse; }
      .seo-planning-table th, .seo-planning-table td { padding: 14px; border: 1px solid #34332d; text-align: left; line-height: 1.7; }
      .seo-commission-proof figure { max-width: 620px; margin: 20px 0; }
      .seo-commission-proof img { display: block; max-width: 100%; height: auto; }
      .seo-catalog-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 28px; }
      .seo-catalog-card { border: 1px solid #34332d; padding: 20px; }
      .seo-catalog-card figure, .seo-catalog-gallery figure { margin: 20px 0; }
      .seo-catalog-card img, .seo-catalog-gallery img { display: block; width: 100%; height: auto; object-fit: contain; }
      .seo-catalog-gallery { max-width: 880px; }

      .seo-fallback {
        width: min(1120px, calc(100% - 40px));
        margin: 0 auto;
        padding: 96px 0 72px;
        color: #f0eee8;
        font-family: Arial, "Microsoft YaHei", sans-serif;
      }

      .seo-fallback nav,
      .seo-fallback p,
      .seo-fallback li,
      .seo-fallback figcaption {
        color: #b7b3aa;
        line-height: 1.7;
      }

      .seo-fallback h1 {
        max-width: 920px;
        margin: 18px 0;
        color: #f0eee8;
        font-family: "Arial Narrow", Impact, sans-serif;
        font-size: clamp(48px, 8vw, 92px);
        font-weight: 400;
        line-height: 0.92;
      }

      .seo-fallback h2 {
        margin-top: 30px;
        color: #f0eee8;
        font-size: 24px;
        line-height: 1.25;
      }

      .seo-fallback section {
        margin-top: 26px;
      }

      .seo-evidence-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 14px;
        margin-top: 14px;
      }

      .seo-evidence-grid figure {
        margin: 0;
        border: 1px solid #34332d;
        background: #11110f;
      }

      .seo-evidence-grid img {
        width: 100%;
        aspect-ratio: 4 / 3;
        object-fit: cover;
      }

      .seo-evidence-grid figcaption {
        padding: 12px;
        font-size: 13px;
        font-weight: 700;
      }

      .seo-fallback a {
        color: #e39a7e;
        font-weight: 800;
      }

      @media (max-width: 760px) {
        .seo-evidence-grid {
          grid-template-columns: 1fr;
        }
      }
    </style>`;
}

function head(page) {
  const canonical = urlFor(page);
  const primaryImage = imagesFor(page)[0];
  const usePrimarySocialImage = page.slug === "projects" || page.usePrimarySocialImage;
  const socialImage = usePrimarySocialImage ? imageUrl(primaryImage) : ogImage;
  const socialImageWidth = usePrimarySocialImage ? primaryImage.width : 1200;
  const socialImageHeight = usePrimarySocialImage ? primaryImage.height : 630;
  const heroPreload = page.slug
    ? ""
    : '<link rel="preload" as="image" href="/seo-media/hero-plaza-night-v3.webp" fetchpriority="high" />';
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <script>document.documentElement.classList.add("js","app-ready")</script>
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta name="description" content="${esc(page.description)}" />
    <meta name="theme-color" content="#0b0b09" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    ${heroPreload}
    <link rel="canonical" href="${canonical}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="WEIERYANG" />
    <meta property="og:title" content="${esc(page.title)}" />
    <meta property="og:description" content="${esc(page.description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${socialImage}" />
    <meta property="og:image:alt" content="${esc(primaryImage.alt)}" />
    <meta property="og:image:width" content="${socialImageWidth}" />
    <meta property="og:image:height" content="${socialImageHeight}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(page.title)}" />
    <meta name="twitter:description" content="${esc(page.description)}" />
    <meta name="twitter:image" content="${socialImage}" />
    <meta name="twitter:image:alt" content="${esc(primaryImage.alt)}" />
    ${fallbackCss()}${page.slug === "commission" ? `
    <style data-project-inquiry-anchor>
      html:has(fieldset#project-details) { scroll-behavior: auto; }
      @media (max-width: 820px) {
        fieldset#project-details { scroll-margin-block-start: clamp(120px, 24vh, 200px); }
      }
    </style>` : ""}
    <script type="application/ld+json">
${pageSchema(page).split("\n").map((line) => `      ${line}`).join("\n")}
    </script>
    <title>${esc(page.title)}</title>
  </head>`;
}

const decemberCopyReview = new Set([
  "/",
  "/bronze-sculpture/",
  "/commission/",
  "/custom-outdoor-sculpture-supplier/",
  "/custom-sculpture/",
  "/faq/",
  "/garden-sculpture/",
  "/insights/",
  "/insights/304-vs-316l-stainless-steel-outdoor-sculpture/",
  "/insights/316l-stainless-steel-vs-bronze-vs-stone/",
  "/insights/brass-vs-bronze-sculpture-oem-quote/",
  "/insights/cast-bronze-vs-bronze-resin-sculpture/",
  "/insights/coastal-stainless-steel-sculpture-maintenance-checklist/",
  "/insights/custom-metal-animal-sculpture-oem-brief/",
  "/insights/custom-metal-tree-sculpture-oem-brief/",
  "/insights/custom-metal-wall-sculpture-site-fixing-brief/",
  "/insights/custom-outdoor-abstract-sculpture-approval-checklist/",
  "/insights/figurative-vs-abstract-sculpture-commission/",
  "/insights/hotel-arrival-sculpture-site-brief/",
  "/insights/hotel-lobby-mirror-stainless-steel-sculpture/",
  "/insights/hotel-lobby-sculpture-renovation-guide/",
  "/insights/how-to-commission-custom-outdoor-sculpture/",
  "/insights/landscape-sculpture-quote-brief/",
  "/insights/large-hotel-atrium-sculpture-planning-guide/",
  "/insights/large-outdoor-sculpture-cost-guide/",
  "/insights/large-outdoor-sculpture-foundation-anchor-checklist/",
  "/insights/large-sculpture-export-packing-checklist/",
  "/insights/large-stainless-steel-sculpture-fabrication-checklist/",
  "/insights/limited-edition-sculpture-fabrication/",
  "/insights/material-led-sculpture-review-2026/",
  "/insights/metal-flower-sculpture-oem-brief/",
  "/insights/middle-east-stainless-steel-landmark-sculpture/",
  "/insights/oem-mascot-sculpture-2d-to-3d-brief/",
  "/insights/outdoor-bronze-sculpture-care-oem-handover/",
  "/insights/outdoor-sculpture-quotation-scope-checklist/",
  "/insights/overseas-sculpture-installation-checklist/",
  "/insights/resort-entrance-sculpture-scale-guide/",
  "/insights/restaurant-retail-sculpture-oem-multi-location/",
  "/insights/sculpture-oem-prototypes-finish-samples-first-piece/",
  "/insights/suspended-sculpture-ceiling-interface-oem-brief/",
  "/insights/water-feature-sculpture-material-checklist/",
  "/insights/water-feature-sculpture-oem-scope/",
  "/landscape-public-art/",
  "/materials/",
  "/privacy/",
  "/process/",
  "/projects/",
  "/projects/gold-abstract-sculpture-fabrication/",
  "/projects/hotel-lobby-sculpture-engineering-case/",
  "/projects/illuminated-portrait-sculpture-fabrication/",
  "/projects/layered-horse-sculpture-fabrication/",
  "/projects/leaf-face-sculpture-fabrication/",
  "/projects/petal-form-sculpture-display/",
  "/projects/reflective-horse-sculpture/",
  "/projects/suspended-fish-art-installation/",
  "/projects/warm-abstract-sculpture-plinth/",
  "/public-art/",
  "/resort-sculpture/",
  "/retail-restaurant-sculpture/",
  "/sculptures/",
  "/sculptures/bird-landmark-sculpture/",
  "/sculptures/mirror-lobby-sculpture/",
  "/sculptures/tree-canopy-sculpture/",
  "/sculptures/vertical-atrium-sculpture/",
  "/stainless-steel-sculpture/",
  "/stone-sculpture/",
  "/themed-art-installations/",
  "/water-feature-sculpture/"
]);
for (const page of pages) {
  if (decemberCopyReview.has(new URL(urlFor(page)).pathname)) page.lastmod = "2026-12-02";
}
for (const entry of preservedRoutes) {
  if (decemberCopyReview.has(new URL(entry.url).pathname)) entry.lastmod = "2026-12-02";
}

const decemberStudioHubs = new Set([
  "/projects/",
  "/insights/",
  "/resort-sculpture/",
  "/retail-restaurant-sculpture/",
  "/themed-art-installations/",
  "/landscape-public-art/",
  "/insights/hotel-lobby-sculpture-plinth-height/",
  "/insights/large-wall-relief-panel-layout/",
  "/insights/cat-mascot-sculpture-photo-spot/",
  "/insights/outdoor-sculpture-fabrication-from-drawings/",
  "/insights/life-size-horse-deer-sculpture-dimensions/"
]);
for (const page of pages) {
  if (decemberStudioHubs.has(new URL(urlFor(page)).pathname)) page.lastmod = "2026-12-03";
}
for (const entry of preservedRoutes) {
  if (decemberStudioHubs.has(new URL(entry.url).pathname)) entry.lastmod = "2026-12-03";
}

for (const page of pages) {
  const target = path.join(process.cwd(), page.file);
  const { header, footer } = staticProjectFrame(new URL(urlFor(page)).pathname);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(
    target,
    `${head(page)}
  <body style="margin:0;background:#0b0b09;color:#f0eee8">
    <div id="root">
      <div class="seo-static-frame">
        ${header}
        ${fallback(page)}
        ${footer}
      </div>
    </div>
    <script type="module" src="${script}"></script>
  </body>
</html>
`.replace(/[\t ]+$/gm, ""),
  );
}

const sitemapEntries = [
  ...pages.map((page) => ({
    url: urlFor(page),
    lastmod: page.lastmod || today,
    priority: priorityFor(page),
  })),
  ...preservedRoutes,
  { url: `${site}/privacy/`, lastmod: "2026-12-02", priority: "0.2" },
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.map((entry) => `  <url>
    <loc>${entry.url}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <priority>${entry.priority}</priority>
  </url>`).join("\n")}
</urlset>
`;

const imageSitemapEntries = [
  ...pages.map((page) => ({
    url: urlFor(page),
    images: imagesFor(page),
  })),
  ...preservedRoutes
    .filter((route) => route.images?.length || route.imageKeys?.length)
    .map((route) => ({
      url: route.url,
      images: route.images || route.imageKeys.map((key) => evidenceImages[key]),
    })),
];

const imageSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${imageSitemapEntries.map((entry) => `  <url>
    <loc>${entry.url}</loc>
${entry.images.map((image) => `    <image:image>
      <image:loc>${imageUrl(image)}</image:loc>
      <image:caption>${esc(image.caption)}</image:caption>
      <image:title>${esc(image.alt)}</image:title>
    </image:image>`).join("\n")}
  </url>`).join("\n")}
</urlset>
`;

const robots = `User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${site}/sitemap.xml
Sitemap: ${site}/image-sitemap.xml
# AI discovery file: ${site}/llms.txt
`;

fs.writeFileSync(path.join(process.cwd(), "public", "sitemap.xml"), sitemap);
fs.writeFileSync(path.join(process.cwd(), "public", "image-sitemap.xml"), imageSitemap);
fs.writeFileSync(path.join(process.cwd(), "public", "robots.txt"), robots);
