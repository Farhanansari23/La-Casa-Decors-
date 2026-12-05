// Product catalogue, from the La Casa Decors product sheet (collected 5 December 2026).
// Known errors on the current site are corrected here; see `notes` for what still needs the owner.

export type Room = "Living Room" | "Bedroom";

export type ProductType =
  | "Sofa"
  | "Couch"
  | "Armchair"
  | "Side Table"
  | "Tea Table"
  | "Bed"
  | "Mattress"
  | "Pillow"
  | "Wardrobe"
  | "Chest"
  | "Ottoman"
  | "Vanity";

export type Product = {
  slug: string;
  name: string;
  type: ProductType;
  room: Room;
  priceFrom: number;
  priceTo: number;
  was?: number;
  seats?: string;
  dimensions?: string;
  materials?: string;
  options?: string;
  leadTime?: string;
  summary: string;
  featured?: boolean;
  /** Open questions for the owner. Not shown to customers. */
  notes?: string;
};

const MADE_TO_ORDER = "Made to order in 7 to 10 days after confirmation";
const BED_MATERIALS =
  "18 mm compressed wooden board; branded foam; premium Indian upholstery";
const BED_OPTIONS = "Queen or King; hydraulic lift storage; custom fabric and colour";

export const products: Product[] = [
  // Sofas
  { slug: "luxury-mellow", name: "Luxury Mellow", type: "Sofa", room: "Living Room", priceFrom: 56000, priceTo: 56000, seats: "2", dimensions: "L 5 ft; B 31 in; H 30 in; seat height 16 in", materials: "Cotton velvet upholstery; premium hardwood frame; Sisau (sheesham) legs; 4 in seat cushion of fibre blend and high-density foam; premium fibre back cushions", options: "2-seater", summary: "Modern 2-seater with a simple refined design and a deep, supportive cushioned seat." },
  { slug: "living-sofa", name: "Living Sofa", type: "Sofa", room: "Living Room", priceFrom: 90000, priceTo: 90000, seats: "6", dimensions: "L 9.6 x 5.10 ft; B 36 in; H 34 in; seat 24 x 22 in; seat height 17 in; cushion 4 in", materials: "Premium hardwood; Sisau legs; Molfino fabric; fibre and HD foam seat; premium fibre back", options: "Colour: grey or yellow", summary: "Modern 6-seater with hardwood construction and Sisau legs, a soft supportive seat and fibre back cushions." },
  { slug: "royal-sofa", name: "Royal Sofa", type: "Sofa", room: "Living Room", priceFrom: 118000, priceTo: 118000, seats: "6", dimensions: "8.5 x 6 ft; depth 34 in; H 34 in; seat 24 x 22 in; seat height 17 in", materials: "Premium Indian fabric; solid Sisau legs", summary: "Six-seater with deep plush back cushions and a built-in thigh rest, blending traditional and modern." },
  { slug: "bubble-sectional-sofa", name: "Bubble Sectional Sofa", type: "Sofa", room: "Living Room", priceFrom: 125000, priceTo: 125000, seats: "6", dimensions: "10.6 x 5.6 ft; seat height 15 in", materials: "High-density cushions", summary: "Six-seat modern sectional with a curved organic shape and deep plush cushions." },
  { slug: "crescent-curve-sofa", name: "Crescent Curve Sofa", type: "Sofa", room: "Living Room", priceFrom: 125000, priceTo: 125000, dimensions: "8 x 6 ft; seat height 15 in", materials: "Premium Indian fabric or PU leather; gold-finished legs", options: "Upholstery: premium Indian fabric or PU leather; custom size, fabric and colour", leadTime: `${MADE_TO_ORDER}; price may change after customisation`, summary: "Curved cushioned sofa with a soft sculptural shape and gold-finished legs.", featured: true },
  { slug: "bella-sofa", name: "Bella Sofa", type: "Sofa", room: "Living Room", priceFrom: 132000, priceTo: 132000, seats: "5", dimensions: "9 x 4.5 ft; seat height 15 to 16 in", materials: "Bouclé", summary: "Five-seat sculptural sofa with two deep seats and a curved section for contemporary interiors.", notes: "Current site description says velvet; tags say bouclé. Confirm fabric." },
  { slug: "chesterfield-sofa", name: "Chesterfield Sofa", type: "Sofa", room: "Living Room", priceFrom: 132000, priceTo: 132000, seats: "6", dimensions: "9.4 ft L x 5.10 ft W x 34 in H; seat 24 x 22 in; seat height 18 in; cushion 4 in", materials: "Premium hardwood frame; Sisau legs; suede; fibre and HD foam seat; premium fibre back", options: "Fabric: suede", summary: "Large 6-seat suede Chesterfield that pairs classic styling with modern comfort, for big families and formal sitting rooms." },
  { slug: "luxe-corner-sofa", name: "Luxe Corner Sofa", type: "Sofa", room: "Living Room", priceFrom: 132000, priceTo: 132000, dimensions: "L 8.3 x 6 ft; B 32 in; H 34 in; seat 28 x 24 in; seat height 17 in", materials: "Velvet; high-quality fibre fill", options: "Fabric: velvet", summary: "Corner sofa in floral-patterned velvet with plush armrests, two extra back cushions and a 4 in fibre-filled seat.", notes: "Site text calls it a two-seater although the size is an L-shaped corner sofa. Confirm seats." },
  { slug: "francesca-modern-living-sofa", name: "Francesca Modern Living Sofa", type: "Sofa", room: "Living Room", priceFrom: 145000, priceTo: 145000, seats: "6", dimensions: "9 ft L x 5.10 ft W; depth 32 in; H 34 in; seat 24 x 22 in; seat height 17 in", materials: "Premium Sherpa upholstery; solid hardwood frame; high-density foam cushions", summary: "Modular 6-seater in soft, warm Sherpa, made for family gatherings and minimalist rooms.", featured: true },
  { slug: "ruby-curve-sofa", name: "Ruby Curve Sofa", type: "Sofa", room: "Living Room", priceFrom: 148000, priceTo: 148000, dimensions: "9.5 x 7 ft; seat height 15 to 16 in", options: "Custom size, fabric and colour", leadTime: MADE_TO_ORDER, summary: "Curved contemporary sectional with deep seating and a sculptural wraparound backrest." },
  { slug: "milano-luxe-sofa", name: "Milano Luxe Sofa", type: "Sofa", room: "Living Room", priceFrom: 154000, priceTo: 154000, seats: "7", dimensions: "9.6 x 7 ft; seat height 15 in", materials: "Premium bouclé", summary: "Large 7-seat sofa in plush bouclé with bold designer legs, for big rooms and open-plan living." },

  // Couches
  { slug: "bumble-couch", name: "Bumble Couch", type: "Couch", room: "Living Room", priceFrom: 54000, priceTo: 54000, seats: "2", dimensions: "L 5 ft; B 34 in; H 40 in; seat 24 x 24 in; seat height 18 in; cushion 4 in", materials: "Premium hardwood; Sisau legs; velvet; fibre and HD foam seat; fibre back", options: "Fabric: velvet", summary: "Versatile 2-seat velvet couch on a hardwood frame with Sisau legs." },
  { slug: "butterfly-studio", name: "Butterfly Studio", type: "Couch", room: "Living Room", priceFrom: 54000, priceTo: 76000, seats: "2 or 3", dimensions: "L 5 ft; B 34 in; H 40 in; seat 24 x 24 in; seat height 18 in; foam 4 in", materials: "Velvet; hardwood frame; Sisau legs; fibre and HD foam seat; premium fibre back", options: "Seats: 2 or 3; fabric: velvet", summary: "Modern velvet sofa on a hardwood frame with sturdy legs and plump fibre and foam cushions." },
  { slug: "chaise-lounge", name: "Chaise Lounge", type: "Couch", room: "Living Room", priceFrom: 54000, priceTo: 54000, seats: "2", dimensions: "60 in L x 28 in B x 30 in H; seat 22 x 42 in; seat height 16 in", materials: "Hardwood frame; high-density foam and soft fibre cushion; Molfino fabric", options: "Colour: green or pink; fabric: Molfino", summary: "Two-seat chaise for semi-reclined seating in bedrooms, living rooms or reading nooks." },
  { slug: "mid-century", name: "Mid Century", type: "Couch", room: "Living Room", priceFrom: 54000, priceTo: 54000, seats: "2", dimensions: "L 4.2 ft; B 28 in; H 39 in; seat 22 x 50 in; seat height 17 in; cushion 4 in", materials: "Velvet; premium hardwood; Sisau legs; fibre and HD foam seat; premium fibre back", options: "Fabric: velvet", summary: "Refined 2-seat velvet couch on a hardwood frame with Sisau legs." },
  { slug: "mid-century-luna", name: "Mid Century Luna", type: "Couch", room: "Living Room", priceFrom: 54000, priceTo: 54000, seats: "2", dimensions: "L 5 ft; B 34 in; H 34 in; seat 24 x 24 in; seat height 17 in", materials: "Hardwood frame; velvet; high-density foam seat; premium fibre back cushions", options: "Fabric: velvet in neutral tones", summary: "Compact mid-century 2-seater in velvet with tapered legs." },
  { slug: "oslo-lounge", name: "Oslo Lounge", type: "Couch", room: "Living Room", priceFrom: 54000, priceTo: 54000, seats: "2", dimensions: "L 5.2 ft; B 34 in; H 38 in; seat 24 x 24 in; seat height 18 in; cushion 4 in", materials: "Fine-grain hardwood; Sisau legs; cotton velvet; fibre and dense foam seat; premium fibre back", options: "Fabric: cotton velvet", summary: "Contemporary 2-seater in cotton velvet on a fine-grain hardwood frame." },
  { slug: "petal-studio", name: "Petal Studio", type: "Couch", room: "Living Room", priceFrom: 54000, priceTo: 54000, seats: "2", dimensions: "L 4.8 ft; B 34 in; H 34 in; seat 24 x 24 in; seat height 17 in", materials: "Hardwood frame; cotton velvet", options: "Colour: blue or yellow; fabric: cotton velvet", summary: "Two-seater with tapered legs and a minimal tufted backrest." },
  { slug: "quilt-couch", name: "Quilt Couch", type: "Couch", room: "Living Room", priceFrom: 54000, priceTo: 54000, seats: "2", dimensions: "L 5.5 ft; B 34 in; H 34 in; seat 24 x 24 in; seat height 17 in", materials: "Hardwood frame; cotton upholstery", options: "Fabric: cotton in neutral colours", summary: "Contemporary 2-seater with a minimal tufted backrest, tapered legs and plush cushions." },
  { slug: "quilton-premium", name: "Quilton Premium", type: "Couch", room: "Living Room", priceFrom: 54000, priceTo: 54000, seats: "2", dimensions: "L 5 ft; B 30 in; H 28 in; seat 24 x 48 in; seat height 12 in", materials: "Premium cotton; 4 in foam and fibre seat cushions", options: "Fabric: premium cotton", summary: "Low, legless 2-seater inspired by the Chesterfield, with soft armrests and deep cushions." },
  { slug: "studio-ralph", name: "Studio Ralph", type: "Couch", room: "Living Room", priceFrom: 54000, priceTo: 54000, dimensions: "L 5 ft; B 3 ft; H 3 ft; seat 24 x 24 in; seat height 17 in; cushion 4 in", materials: "Velvet; Sisau legs; hardwood; fibre blend and HD foam seat; fibre back", options: "Colour: black or blue", summary: "Contemporary velvet couch with Sisau legs and a sleek hardwood frame." },
  { slug: "studio-stanley", name: "Studio Stanley", type: "Couch", room: "Living Room", priceFrom: 54000, priceTo: 54000, seats: "2", dimensions: "L 5 ft; B 34 in; H 34 in; seat 24 x 24 in; seat height 19 in; cushion 4 in", materials: "Premium hardwood; Sisau legs; suede; fibre and HD foam seat; premium fibre back", options: "Fabric: suede", summary: "Two-seat suede sofa on a hardwood frame with Sisau legs." },
  { slug: "chesterfield-couch", name: "Chesterfield Couch", type: "Couch", room: "Living Room", priceFrom: 56000, priceTo: 78000, seats: "2 or 3", dimensions: "L 5 ft; B 3 ft; H 3 ft; seat 24 x 22 in; seat height 18 in; cushion 4 in", materials: "Premium hardwood; Sisau legs; velvet; fibre blend and HD foam seat; premium fibre back", options: "Seats: 2 or 3; colour: blue or brown; fabric: velvet", leadTime: MADE_TO_ORDER, summary: "Velvet Chesterfield couch on a hardwood frame with Sisau legs and plush cushions.", featured: true },
  { slug: "classic-alfredo", name: "Classic Alfredo", type: "Couch", room: "Living Room", priceFrom: 56000, priceTo: 76000, seats: "2 or 3", dimensions: "L 4.10 ft; B 34 in; H 34 in; seat 24 x 24 in; seat height 17 in; cushion 4 in", materials: "Poly-cotton; hardwood frame; Sisau legs; HD foam and fibre seat; premium fibre back", options: "Seats: 2 or 3; colour: black or grey", summary: "Compact couch with a hardwood frame and Sisau legs." },
  { slug: "dexter-couch", name: "Dexter Couch", type: "Couch", room: "Living Room", priceFrom: 56000, priceTo: 56000, seats: "2", dimensions: "L 5.8 ft", materials: "Premium Indian upholstery or PU leather", options: "Custom size, fabric and colour", leadTime: MADE_TO_ORDER, summary: "Deeply cushioned couch with a high back and rolled arms." },
  { slug: "macy-couch", name: "Macy Couch", type: "Couch", room: "Living Room", priceFrom: 56000, priceTo: 56000, seats: "2", dimensions: "L 5 ft; seat height 15 in", materials: "Premium Indian upholstery or PU leather", options: "Custom size, colour and upholstery", leadTime: MADE_TO_ORDER, summary: "Two-seater with rolled arms, tufted back cushions and slim tapered legs." },
  { slug: "nordic-cuddler", name: "Nordic Cuddler", type: "Couch", room: "Living Room", priceFrom: 56000, priceTo: 56000, seats: "2", dimensions: "L 5.5 ft; B 34 in; H 32 in; seat 24 x 24 in; seat height 18 in", materials: "Cotton", options: "Colour: blue or sky blue", summary: "Two-seat couch with two back cushions and a relaxed shape." },
  { slug: "standford-couch", name: "Standford Couch", type: "Couch", room: "Living Room", priceFrom: 56000, priceTo: 56000, seats: "2", dimensions: "L 5.5 ft; seat height 14 in", materials: "Premium Indian fabric or PU leather; tapered steel legs", options: "Custom size, colour and upholstery", leadTime: MADE_TO_ORDER, summary: "Low-profile 2-seater with rounded armrests and tapered steel legs." },
  { slug: "studio-alfredo", name: "Studio Alfredo", type: "Couch", room: "Living Room", priceFrom: 56000, priceTo: 78000, seats: "2 or 3", dimensions: "L 6.5 ft; B 3 ft; H 3 ft; seat 24 in deep x 22 in wide; seat height 17 in; foam 4 in", materials: "Solid hardwood frame; Sisau legs; HD foam wrapped in fibre; fibre back cushions; velvet", options: "Seats: 2 or 3; fabric: velvet; customisable", leadTime: "Fast delivery within Kathmandu Valley", summary: "Minimalist couch with a hardwood frame and Sisau legs, a thick foam seat and fibre back.", featured: true },
  { slug: "bumble-curve-couch", name: "Bumble Curve Couch", type: "Couch", room: "Living Room", priceFrom: 76000, priceTo: 76000, seats: "3", dimensions: "6 x 3 ft; seat height 14 to 16 in", materials: "Bouclé; premium-grade cushioning", summary: "Curved, sculptural 3-seat bouclé sofa that suits small and large rooms.", notes: "Site lists both 14 in and 16 in seat height. Confirm." },
  { slug: "madame-couch", name: "Madame Couch", type: "Couch", room: "Living Room", priceFrom: 76000, priceTo: 76000, summary: "Ask in the showroom for sizes and fabrics.", notes: "No description or size on the current site." },
  { slug: "majestic-couch", name: "Majestic Couch", type: "Couch", room: "Living Room", priceFrom: 76000, priceTo: 76000, seats: "3", dimensions: "L 7.6 ft; B 32 in; H 32 in; seat 24 x 26 in; seat height 15 in; cushion 4 in", materials: "Premium hardwood frame; Sisau legs; suede; fibre and HD foam seat; premium fibre back", options: "Fabric: suede", summary: "Three-seat suede sofa with a hardwood frame and Sisau legs." },
  { slug: "mellow-couch", name: "Mellow Couch", type: "Couch", room: "Living Room", priceFrom: 76000, priceTo: 76000, seats: "3", dimensions: "6 x 3 ft; seat height 16 in", materials: "Premium bouclé", summary: "Three-seater in bouclé with a curved backrest and a clean, minimal look." },
  { slug: "bob-the-couch", name: "Bob the Couch", type: "Couch", room: "Living Room", priceFrom: 78000, priceTo: 78000, seats: "2", dimensions: "6 x 3 ft; seat height 14 in", materials: "Bouclé", summary: "Compact 2-seater in bouclé with sleek legs, for apartments and small lounges." },

  // Armchairs
  { slug: "jasper-accent-chair", name: "Jasper Accent Chair", type: "Armchair", room: "Living Room", priceFrom: 38000, priceTo: 38000, seats: "1", dimensions: "L 3 ft; B 34 in; H 32 in; seat 22 x 24 in; seat height 15 in", summary: "Single-seat accent chair with clean lines and a cosy seat." },
  { slug: "wingback-armchair", name: "Wingback Armchair", type: "Armchair", room: "Living Room", priceFrom: 38000, priceTo: 38000, seats: "1", dimensions: "Overall 48 in L x 34 in B x 40 in H; seat 23 in L x 26 in B x 19 in H", materials: "Velvet", options: "Fabric: velvet", summary: "High-back wingback armchair in velvet with curved arms." },
  { slug: "snuggle-chair", name: "Snuggle Chair", type: "Armchair", room: "Living Room", priceFrom: 46000, priceTo: 46000, seats: "1", dimensions: "3 x 3 ft", materials: "Bouclé", summary: "Plush oversized bouclé chair for lounging and reading, on a compact footprint.", featured: true },

  // Side tables
  { slug: "c-shaped-side-table", name: "C-Shaped Side Table", type: "Side Table", room: "Living Room", priceFrom: 22000, priceTo: 22000, dimensions: "Top 24 x 18 in; H 18 in", materials: "Golden metal frame; epoxy resin top", options: "Colour: black or white", summary: "C-shaped table with a curved golden frame and glossy epoxy top that slides over a sofa arm.", notes: "Site dropdown also offers Clear. Align options." },
  { slug: "y-shaped-side-table", name: "Y-Shaped Side Table", type: "Side Table", room: "Living Room", priceFrom: 22000, priceTo: 22000, was: 25000, dimensions: "Top 24 x 18 in; H 18 in", materials: "Epoxy resin top; Y-shaped metal frame", summary: "Round epoxy-top side table on a Y-shaped metal frame, for small spaces and bedrooms.", notes: "Round top listed as 24 x 18 in. Give the real diameter." },
  { slug: "double-decker-round-metal-side-table", name: "Double-Decker Round Metal Side Table", type: "Side Table", room: "Living Room", priceFrom: 28000, priceTo: 28000, dimensions: "43 x 57 x 43 cm", materials: "Metal frame with gold epoxy coating", summary: "Round two-tier side table with a gold-coated metal frame for storage and display." },
  { slug: "console-table", name: "Console Table", type: "Side Table", room: "Living Room", priceFrom: 35000, priceTo: 35000, was: 40000, dimensions: "Top 48 x 10 in; H 30 in", materials: "Epoxy resin top", summary: "Epoxy console with a glossy resin top and minimal frame for entryways and hallways." },
  { slug: "nesting-table", name: "Nesting Table", type: "Side Table", room: "Living Room", priceFrom: 36000, priceTo: 36000, dimensions: "Tops 24 in and 18 in; H 18 in", materials: "Epoxy resin tops; golden metal legs", summary: "Two-piece round nesting set with glossy epoxy tops and golden legs." },

  // Tea tables
  { slug: "c-j-x-table", name: "C-J-X Table", type: "Tea Table", room: "Living Room", priceFrom: 23000, priceTo: 23000, dimensions: "Diameter 16 in; H 19.7 in", materials: "High-gloss epoxy resin top; metal pin legs", options: "Custom top finishes on request", summary: "Compact round epoxy table on a crisscross pin-leg base; the top can be tinted or patterned." },
  { slug: "pin-table", name: "Pin Table", type: "Tea Table", room: "Living Room", priceFrom: 24000, priceTo: 24000, dimensions: "Top 24 x 18 in; H 18 in", materials: "Epoxy resin top; metal base", summary: "Handmade round table with a colourful epoxy top on a metal base." },
  { slug: "round-epoxy-table", name: "Round Epoxy Table", type: "Tea Table", room: "Living Room", priceFrom: 30000, priceTo: 30000, dimensions: "Top 24 x 18 in; H 18 in", materials: "Epoxy resin top; golden metal frame", summary: "Round accent table with a glossy resin top and golden metal frame." },
  { slug: "diamond-table", name: "Diamond Table", type: "Tea Table", room: "Living Room", priceFrom: 32000, priceTo: 32000, dimensions: "Top 24 x 18 in; H 18 in", materials: "Golden metal frame; epoxy resin top", summary: "Side or coffee table with a gold metal frame and glossy epoxy top." },
  { slug: "modern-oval-double-decker-coffee-table", name: "Oval Double-Decker Coffee Table", type: "Tea Table", room: "Living Room", priceFrom: 42000, priceTo: 48000, dimensions: "Top 48 x 20 in; H 17 in", materials: "Epoxy resin top", options: "Colour: brown, light grey, white or clear", summary: "Two-tier oval coffee table with a glossy epoxy top." },

  // Beds
  { slug: "benito-tufted-bed", name: "Benito Tufted Bed", type: "Bed", room: "Bedroom", priceFrom: 78000, priceTo: 86000, dimensions: "Base height 15 in; headboard 52 in", materials: BED_MATERIALS, options: BED_OPTIONS, leadTime: MADE_TO_ORDER, summary: "Upholstered bed with a tall headboard and horizontal channel tufting." },
  { slug: "chesterfield-tufted-bed", name: "Chesterfield Tufted Bed", type: "Bed", room: "Bedroom", priceFrom: 78000, priceTo: 86000, dimensions: "Base height 15 in; headboard 50 in", materials: BED_MATERIALS, options: "Queen or King; custom fabric and colour", leadTime: `${MADE_TO_ORDER}; price may change after customisation`, summary: "Classic bed with a deep-button tufted headboard and upholstered frame.", featured: true },
  { slug: "eva-tufted-bed", name: "Eva Tufted Bed", type: "Bed", room: "Bedroom", priceFrom: 78000, priceTo: 86000, dimensions: "Base height 13 in; headboard 42 in", materials: BED_MATERIALS, options: BED_OPTIONS, leadTime: MADE_TO_ORDER, summary: "Upholstered bed with a gently curved headboard and a minimal look." },
  { slug: "jade-tufted-bed", name: "Jade Tufted Bed", type: "Bed", room: "Bedroom", priceFrom: 78000, priceTo: 86000, dimensions: "Base height 15 in; headboard 48 in", materials: BED_MATERIALS, options: BED_OPTIONS, leadTime: MADE_TO_ORDER, summary: "Tufted bed with a softly arched headboard, vertical panels and a padded frame." },
  { slug: "nuri-tufted-bed", name: "Nuri Tufted Bed", type: "Bed", room: "Bedroom", priceFrom: 78000, priceTo: 86000, dimensions: "Base height 15 in; headboard 50 in", materials: BED_MATERIALS, options: BED_OPTIONS, leadTime: MADE_TO_ORDER, summary: "Bed with a raised geometric headboard and horizontal panel detailing." },
  { slug: "queen-tufted-bed", name: "Queen Tufted Bed", type: "Bed", room: "Bedroom", priceFrom: 78000, priceTo: 86000, dimensions: "Headboard 52 in; base 12 in; front face 18 in", materials: "Premium velvet upholstery", options: "Queen or King", summary: "Statement bed with a deep-tufted 52 in headboard in premium velvet." },
  { slug: "runway-tufted-bed-series-1", name: "Runway Tufted Bed, Series 1", type: "Bed", room: "Bedroom", priceFrom: 78000, priceTo: 86000, dimensions: "Base height 15 in; headboard 50 in", materials: BED_MATERIALS, options: BED_OPTIONS, leadTime: MADE_TO_ORDER, summary: "Slim bed with vertical channel tufting, rounded corners and a fully upholstered base." },
  { slug: "alex-tufted-bed", name: "Alex Tufted Bed", type: "Bed", room: "Bedroom", priceFrom: 82000, priceTo: 90000, dimensions: "Base height 15 in; headboard 50 in", materials: BED_MATERIALS, options: BED_OPTIONS, leadTime: MADE_TO_ORDER, summary: "Upholstered bed with a curved wingback headboard and deep button tufting." },
  { slug: "amal-tufted-bed", name: "Amal Tufted Bed", type: "Bed", room: "Bedroom", priceFrom: 82000, priceTo: 90000, dimensions: "Base height 15 in; headboard 50 in", materials: BED_MATERIALS, options: BED_OPTIONS, leadTime: MADE_TO_ORDER, summary: "Tufted bed with a structured headboard and a polished look." },
  { slug: "runway-tufted-bed-series-2", name: "Runway Tufted Bed, Series 2", type: "Bed", room: "Bedroom", priceFrom: 82000, priceTo: 90000, dimensions: "Base height 15 in; headboard 50 in", materials: BED_MATERIALS, options: BED_OPTIONS, leadTime: MADE_TO_ORDER, summary: "Channel-tufted bed with a fully upholstered frame and a raised headboard." },
  { slug: "luna-tufted-bed", name: "Luna Tufted Bed", type: "Bed", room: "Bedroom", priceFrom: 84000, priceTo: 92000, dimensions: "Base height 15 in; headboard 52 in", materials: BED_MATERIALS, options: BED_OPTIONS, leadTime: MADE_TO_ORDER, summary: "Tufted bed with a rounded headboard and seamless upholstery.", featured: true },
  { slug: "norah-tufted-bed", name: "Norah Tufted Bed", type: "Bed", room: "Bedroom", priceFrom: 84000, priceTo: 92000, dimensions: "Base height 15 in; headboard 50 in", materials: BED_MATERIALS, options: BED_OPTIONS, leadTime: MADE_TO_ORDER, summary: "Tufted bed with a curved headboard and vertical channel detailing." },
  { slug: "nube-tufted-bed", name: "Nube Tufted Bed", type: "Bed", room: "Bedroom", priceFrom: 84000, priceTo: 92000, dimensions: "Base height 15 in; headboard 50 in", materials: BED_MATERIALS, options: BED_OPTIONS, leadTime: MADE_TO_ORDER, summary: "Rounded, heavily padded bed with a vertical tufted headboard." },
  { slug: "oscar-tufted-bed", name: "Oscar Tufted Bed", type: "Bed", room: "Bedroom", priceFrom: 84000, priceTo: 92000, dimensions: "Base height 15 in; headboard 48 in", materials: BED_MATERIALS, options: BED_OPTIONS, leadTime: MADE_TO_ORDER, summary: "Upholstered bed whose curved headboard flows into a padded frame." },

  // Mattresses and pillows
  { slug: "shapesense-orthopedic-classic-memory", name: "ShapeSense Orthopedic Memory Mattress", type: "Mattress", room: "Bedroom", priceFrom: 43700, priceTo: 47900, dimensions: "Queen 78 x 60 in; King 78 x 72 in; 6 or 8 in thick", materials: "Memory foam; high-density foam layers; breathable fabric cover", options: "Size: Queen or King; thickness: 6 or 8 in", summary: "Memory-foam mattress for spinal support and pressure relief." },
  { slug: "ergotech-ecolatex-classic-mattress", name: "ErgoTech EcoLatex Mattress", type: "Mattress", room: "Bedroom", priceFrom: 55600, priceTo: 57200, dimensions: "Queen 78 x 60 in; King 78 x 72 in; 6 or 8 in thick", materials: "EcoLatex foam; natural latex; HD support foam base", options: "Size: Queen or King; thickness: 6 or 8 in", summary: "Breathable latex mattress from partner brand Wakefit, for spinal support and pressure relief.", notes: "Third-party brand (Wakefit). Confirm it should stay." },
  { slug: "microfiber-pillow", name: "Microfiber Pillow", type: "Pillow", room: "Bedroom", priceFrom: 1450, priceTo: 1450, materials: "500 GSM microfibre fill", summary: "Light, medium-soft hypoallergenic pillow for every sleep position.", notes: "No size on the current site." },
  { slug: "premium-microfiber-pillow", name: "Premium Microfiber Pillow", type: "Pillow", room: "Bedroom", priceFrom: 1750, priceTo: 1750, materials: "1000 GSM microfibre fill; down-proof stitching", summary: "Medium-firm breathable pillow for neck support, good for hot sleepers.", notes: "No size on the current site." },
  { slug: "memory-foam-pillow", name: "Memory Foam Pillow", type: "Pillow", room: "Bedroom", priceFrom: 4800, priceTo: 4800, materials: "HD memory foam; cooling gel; washable cover", summary: "Orthopaedic memory-foam pillow with cooling gel and a removable, washable cover.", featured: true, notes: "No size on the current site." },

  // Storage and other bedroom pieces
  { slug: "3-door-wardrobe", name: "3 Door Wardrobe", type: "Wardrobe", room: "Bedroom", priceFrom: 78000, priceTo: 78000, dimensions: "W 5 ft x H 6 ft", materials: "Premium laminate; premium hinges", summary: "Three-door laminated wardrobe with compartments and hanging space." },
  { slug: "mirror-wardrobe", name: "Mirror Wardrobe", type: "Wardrobe", room: "Bedroom", priceFrom: 78000, priceTo: 78000, dimensions: "W 5 ft x H 6 ft", materials: "Premium laminate; full-length mirror", summary: "Laminated wardrobe with a full-length mirror that makes a small bedroom feel larger." },
  { slug: "4-door-wardrobe", name: "4 Door Wardrobe", type: "Wardrobe", room: "Bedroom", priceFrom: 93000, priceTo: 93000, dimensions: "W 6 ft x H 6 ft", materials: "Premium laminate; quality hinges and hardware", summary: "Four-door laminated wardrobe with compartments, shelves and hanging space." },
  { slug: "chest-drawers", name: "Chest of Drawers", type: "Chest", room: "Bedroom", priceFrom: 36000, priceTo: 36000, dimensions: "H 30 in x W 36 in x D 14 in", materials: "Laminated finish", options: "Colour: beige, brown or white", summary: "Laminated chest of drawers with smooth-glide runners." },
  { slug: "living-accent-ottoman", name: "Accent Ottoman", type: "Ottoman", room: "Bedroom", priceFrom: 54000, priceTo: 54000, dimensions: "72 cm", summary: "Upholstered accent ottoman for the foot of the bed.", notes: "Only a size of 72 cm on the current site. Add details." },
  { slug: "vanity-table", name: "Vanity Table With Mirror", type: "Vanity", room: "Bedroom", priceFrom: 38000, priceTo: 38000, was: 40000, dimensions: "140 x 38 x 115 cm", summary: "Bedroom vanity with a built-in mirror and drawers." },
];

export const productTypes: { room: Room; types: ProductType[] }[] = [
  { room: "Living Room", types: ["Sofa", "Couch", "Armchair", "Side Table", "Tea Table"] },
  { room: "Bedroom", types: ["Bed", "Mattress", "Pillow", "Wardrobe", "Chest", "Ottoman", "Vanity"] },
];

export const typePlural: Record<ProductType, string> = {
  Sofa: "Sofas",
  Couch: "Couches",
  Armchair: "Armchairs",
  "Side Table": "Side tables",
  "Tea Table": "Coffee tables",
  Bed: "Beds",
  Mattress: "Mattresses",
  Pillow: "Pillows",
  Wardrobe: "Wardrobes",
  Chest: "Chests",
  Ottoman: "Ottomans",
  Vanity: "Vanities",
};

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function formatNpr(n: number) {
  return `Rs ${n.toLocaleString("en-IN")}`;
}

export function priceLabel(p: Product) {
  return p.priceFrom === p.priceTo
    ? formatNpr(p.priceFrom)
    : `${formatNpr(p.priceFrom)} to ${formatNpr(p.priceTo)}`;
}
