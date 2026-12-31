/* ==========================================================================
   FIVE STAR ENGINEERING (5S) — Extensible Gallery Data
   ==========================================================================
   HOW TO ADD NEW PHOTOS LATER (Gallery me nayi tasveerein add karne ka tariqa):
   1. Copy your new photo into: assets/images/gallery/
   2. Add a new entry at the top or bottom of GALLERY_ITEMS below:
      {
        src: "assets/images/gallery/my-new-project.jpg",
        category: "cnc", // Choose from GALLERY_CATEGORIES ids below
        title: "My New Project Title",
        desc: "Short description of the work"
      },
   3. Save this file and push to GitHub — the gallery updates automatically!
   ========================================================================== */

const GALLERY_CATEGORIES = [
  { id: "all", label: "All Projects" },
  { id: "cnc", label: "CNC & Laser" },
  { id: "doors", label: "Doors" },
  { id: "structure", label: "MS Structure & Stairs" },
  { id: "tanks-boilers", label: "Tanks, Boilers & Towers" },
  { id: "solar-shades", label: "Solar & Parking Shades" },
  { id: "trolleys", label: "Transfer Trolleys" },
  { id: "windows", label: "Windows & Grills" },
  { id: "wooden", label: "Wooden Works" },
  { id: "machinery", label: "Machining & Parts" }
];

const GALLERY_ITEMS = [
  // --- CNC & Laser Cutting ---
  { src: "assets/images/gallery/hsg-cnc-laser-machine.jpg", category: "cnc", title: "HSG CNC Laser Cutting Machine", desc: "High-precision industrial CNC fiber laser cutting system" },
  { src: "assets/images/gallery/cnc-gate-panel.jpg", category: "cnc", title: "CNC Laser Stair Railing", desc: "Custom ornamental laser-cut curved staircase railing" },
  { src: "assets/images/gallery/cnc-railing-1.jpg", category: "cnc", title: "CNC Ceiling & Entrance Screen", desc: "Architectural laser-cut ceiling canopy and decorative side screen" },
  { src: "assets/images/gallery/cnc-stairs-trio.jpg", category: "cnc", title: "Modern CNC Staircase Designs", desc: "Interior & exterior laser-cut staircase balustrades" },

  // --- Doors & Gates ---
  { src: "assets/images/gallery/cnc-gate-maroon.jpg", category: "doors", title: "Louvered Grey & Maroon Steel Doors", desc: "Modern angled-louver grey metal door and maroon geometric steel door" },
  { src: "assets/images/gallery/cnc-work-frame-2.jpg", category: "doors", title: "Modern Geometric Steel Door", desc: "Custom fabricated maroon steel door with stainless steel accent strips" },
  { src: "assets/images/gallery/window-grill-1.jpg", category: "doors", title: "Heavy Security Mesh Door", desc: "Reinforced MS safety mesh door with decorative top arch" },
  { src: "assets/images/gallery/cnc-ceiling-gate.jpg", category: "doors", title: "Decorative CNC Gate Door", desc: "Intricate geometric & floral laser-cut gold and black entrance gate" },
  { src: "assets/images/gallery/cnc-gate-grey.jpg", category: "doors", title: "Double-Leaf CNC Accent Gate", desc: "Wide residential/commercial double-leaf gate with CNC laser inserts" },
  { src: "assets/images/gallery/cnc-work-frame-1.jpg", category: "doors", title: "Industrial Main Gate", desc: "Heavy-duty dual-tone fabricated industrial facility gate" },
  { src: "assets/images/gallery/cnc-gate-green.jpg", category: "doors", title: "On-Site Gate Frame Fabrication", desc: "Heavy steel gate frame assembly and welding by our team" },
  { src: "assets/images/gallery/cnc-gate-red-wide.jpg", category: "doors", title: "Workshop Gate Frame Fabrication", desc: "Precision layout and welding of custom steel gate frame" },

  // --- MS Structure, Piping & Stairs ---
  { src: "assets/images/gallery/metal-multiple-pipe.jpg", category: "structure", title: "Metal Multiple Piping Network", desc: "Industrial stainless/MS multi-line process piping" },
  { src: "assets/images/gallery/ms-structure-truss.jpg", category: "structure", title: "MS Steel Frame Structure", desc: "Multi-bay heavy mild steel industrial building frame" },
  { src: "assets/images/gallery/ms-structure-wide.jpg", category: "structure", title: "Wide-Span MS Warehouse Truss", desc: "Large-scale curved & pitched steel roof truss structure" },
  { src: "assets/images/gallery/iron-stairs-spiral.jpg", category: "structure", title: "Spiral Iron Staircase", desc: "Compact custom-welded spiral steel staircase" },
  { src: "assets/images/gallery/iron-stairs-modern.jpg", category: "structure", title: "Modern Stringer Iron Stairs", desc: "Architectural zig-zag MS stringer staircase" },
  { src: "assets/images/gallery/iron-stairs-folded.jpg", category: "structure", title: "Folded Plate Steel Staircase", desc: "Heavy-gauge folded steel staircase fabrication" },

  // --- Tanks, Boilers & Cooling Towers ---
  { src: "assets/images/gallery/tank-horizontal.jpg", category: "tanks-boilers", title: "Horizontal Metal Water Storage Tank", desc: "Heavy-duty cylindrical steel storage tank on saddles" },
  { src: "assets/images/gallery/tank-vertical.jpg", category: "tanks-boilers", title: "Vertical Metal Water Storage Tank", desc: "Elevated industrial vertical storage tank with ladder" },
  { src: "assets/images/gallery/boiler-shell.jpg", category: "tanks-boilers", title: "Industrial Boiler Shell", desc: "Heavy pressure vessel and industrial boiler fabrication" },
  { src: "assets/images/gallery/boiler-piping.jpg", category: "tanks-boilers", title: "Boiler Heat Exchanger & Piping", desc: "Custom bent manifold and boiler tube assembly" },
  { src: "assets/images/gallery/cooling-tower-frp.jpg", category: "tanks-boilers", title: "FRP Cooling Tower Units", desc: "Fiber Reinforcement Plastic induced-draft cooling towers" },
  { src: "assets/images/gallery/cooling-tower-plant.jpg", category: "tanks-boilers", title: "Industrial Cooling Tower Plant", desc: "Complete cooling tower installation with steel access platform" },

  // --- Solar Structures & Parking Shades ---
  { src: "assets/images/gallery/solar-structure-1.jpg", category: "solar-shades", title: "Elevated Solar Mounting Structure", desc: "Heavy-duty galvanized steel solar canopy frame" },
  { src: "assets/images/gallery/solar-structure-2.jpg", category: "solar-shades", title: "Commercial Solar Array Structure", desc: "Long-span tilted solar panel mounting rack" },
  { src: "assets/images/gallery/solar-structure-3.jpg", category: "solar-shades", title: "Rooftop Solar Support Frame", desc: "Concrete-anchored steel solar structure" },
  { src: "assets/images/gallery/solar-structure-4.jpg", category: "solar-shades", title: "Multi-Row Solar Truss", desc: "Elevated industrial rooftop solar mounting" },
  { src: "assets/images/gallery/solar-structure-5.jpg", category: "solar-shades", title: "Ground-Mounted Solar Frame", desc: "Precision-aligned steel solar ground mount" },
  { src: "assets/images/gallery/solar-structure-6.jpg", category: "solar-shades", title: "Residential Solar Shed Structure", desc: "Dual-purpose rooftop solar & shade structure" },
  { src: "assets/images/gallery/parking-shade-1.jpg", category: "solar-shades", title: "Green Curved Parking Shade", desc: "Arched steel frame with UV-resistant polycarbonate sheet" },
  { src: "assets/images/gallery/parking-shade-2.jpg", category: "solar-shades", title: "CNC Patterned Courtyard Shade", desc: "Large-span steel pergola with decorative shadow pattern" },
  { src: "assets/images/gallery/parking-shade-3.jpg", category: "solar-shades", title: "On-Site Shade Installation", desc: "Five Star Engineering team installing steel roof frame" },
  { src: "assets/images/gallery/parking-shade-4.jpg", category: "solar-shades", title: "Dual-Tone Car Parking Shade", desc: "Green & white striped arched polycarbonate canopy" },
  { src: "assets/images/gallery/parking-shade-5.jpg", category: "solar-shades", title: "Blue Arched Parking Canopy", desc: "Weatherproof commercial vehicle parking shade" },
  { src: "assets/images/gallery/parking-shade-6.jpg", category: "solar-shades", title: "Curved Driveway Shade", desc: "Custom curved steel truss & dark polycarbonate roof" },
  { src: "assets/images/gallery/parking-shade-7.jpg", category: "solar-shades", title: "Bronze Flat-Slope Patio Shade", desc: "Modern architectural bronze polycarbonate awning" },
  { src: "assets/images/gallery/parking-shade-8.jpg", category: "solar-shades", title: "Boundary Wall Security Shade", desc: "Extended arched steel & mesh walkway canopy" },
  { src: "assets/images/gallery/parking-shade-9.jpg", category: "solar-shades", title: "Cantilever Carport Shade", desc: "Heavy-duty curved MS column carport structure" },
  { src: "assets/images/gallery/parking-shade-10.jpg", category: "solar-shades", title: "Industrial Walkway Canopy", desc: "Long-span patterned walkway & parking shade" },
  { src: "assets/images/gallery/parking-shade-11.jpg", category: "solar-shades", title: "Modern Twin-Bay Carport", desc: "Sleek black steel cantilevered parking shade" },

  // --- Material Transfer Trolleys ---
  { src: "assets/images/gallery/trolley-1.jpg", category: "trolleys", title: "Blue Wire-Mesh Transfer Trolley", desc: "4-wheel heavy-duty warehouse material cart" },
  { src: "assets/images/gallery/trolley-2.jpg", category: "trolleys", title: "Industrial Fleet of Trolleys", desc: "Batch-fabricated powder-coated material transfer trolleys" },
  { src: "assets/images/gallery/trolley-3.jpg", category: "trolleys", title: "Lockable Cage Trolley", desc: "Double-door security mesh trolley for industrial parts" },
  { src: "assets/images/gallery/trolley-4.jpg", category: "trolleys", title: "Tall Security Cage Cart", desc: "Full-height enclosed wire-mesh transfer trolley" },
  { src: "assets/images/gallery/trolley-5.jpg", category: "trolleys", title: "Heavy-Duty Mesh Platform Cart", desc: "Reinforced MS frame with swivel casters" },
  { src: "assets/images/gallery/trolley-6.jpg", category: "trolleys", title: "Low-Profile Utility Trolley", desc: "Open-top mesh basket cart with push handle" },
  { src: "assets/images/gallery/trolley-7.jpg", category: "trolleys", title: "Factory Floor Transfer Cart", desc: "Custom fabricated blue industrial mesh trolley" },
  { src: "assets/images/gallery/trolley-8.jpg", category: "trolleys", title: "Deep-Basket Material Trolley", desc: "High-capacity welded wire-mesh trolley" },
  { src: "assets/images/gallery/trolley-9.jpg", category: "trolleys", title: "Multi-Shelf Cage Trolley", desc: "Enclosed warehouse distribution trolley" },

  // --- Windows & Safety Grills ---
  { src: "assets/images/gallery/window-grill-2.jpg", category: "windows", title: "Matte Black Geometric Grill", desc: "Tall contemporary powder-coated steel grill frame" },
  { src: "assets/images/gallery/window-grill-3.jpg", category: "windows", title: "Stainless Steel Window Grill", desc: "Brushed SS tubular horizontal security window grill" },
  { src: "assets/images/gallery/window-grill-4.jpg", category: "windows", title: "Geometric Maze Window Grill", desc: "Custom grey contemporary steel window grill" },
  { src: "assets/images/gallery/window-grill-5.jpg", category: "windows", title: "Minimalist Linear Window Grill", desc: "Modern horizontal & vertical square-bar security grill" },
  { src: "assets/images/gallery/window-door-grill.jpg", category: "windows", title: "Wave-Pattern SS Window Grill", desc: "Curved stainless steel vertical bar window grill" },
  { src: "assets/images/gallery/window-balcony-grills.jpg", category: "windows", title: "Ornamental Balcony Railings", desc: "Collection of custom MS & gold-accent balcony grills" },
  { src: "assets/images/gallery/window-grill-collage.jpg", category: "windows", title: "Custom Window Grill Designs", desc: "Variety of residential & commercial safety grills" },

  // --- Wooden Works ---
  { src: "assets/images/gallery/wooden-work-1.jpg", category: "wooden", title: "Wooden Slatted Ceiling", desc: "Warm timber ceiling slats with circular LED rings" },
  { src: "assets/images/gallery/wooden-work-2.jpg", category: "wooden", title: "Cove-Lit Interior Hallway", desc: "Modern recessed lighting & wood-accented walls" },
  { src: "assets/images/gallery/wooden-work-3.jpg", category: "wooden", title: "Office Workstations & Cabinets", desc: "Modular corporate desks and overhead storage" },
  { src: "assets/images/gallery/wooden-work-4.jpg", category: "wooden", title: "Backlit Octagonal Vanity Mirrors", desc: "Custom wood-suspended LED vanity mirrors" },
  { src: "assets/images/gallery/wooden-work-5.jpg", category: "wooden", title: "Coffered Dark Wood Ceiling & Doors", desc: "Executive classic-modern paneled doors and ceiling" },
  { src: "assets/images/gallery/wooden-work-6.jpg", category: "wooden", title: "3D Woven Acoustic Wall Panel", desc: "Textured geometric wall cladding with top cove light" },
  { src: "assets/images/gallery/wooden-work-7.jpg", category: "wooden", title: "Executive Lounge & Pantry", desc: "Turnkey commercial interior wood & marble finish" },
  { src: "assets/images/gallery/wooden-work-8.jpg", category: "wooden", title: "Modern Living & Media Wall", desc: "Floor-to-ceiling wooden shelving and TV console" },
  { src: "assets/images/gallery/wooden-work-9.jpg", category: "wooden", title: "Linear Timber Ceiling", desc: "Precision-spaced wooden ceiling battens" },
  { src: "assets/images/gallery/wooden-work-10.jpg", category: "wooden", title: "Vertical LED Accent Wall", desc: "Dark walnut slats with integrated warm downlights" },
  { src: "assets/images/gallery/wooden-work-11.jpg", category: "wooden", title: "Backlit Ribbed Wood Wall", desc: "Architectural vertical timber ribs with warm glow" },
  { src: "assets/images/gallery/wooden-work-12.jpg", category: "wooden", title: "3D Illuminated Wood Blocks", desc: "Multi-depth oak block feature wall" },
  { src: "assets/images/gallery/wooden-work-13.jpg", category: "wooden", title: "Geometric Staircase Screen", desc: "Modern metal & wood partition screen" },
  { src: "assets/images/gallery/wooden-work-14.jpg", category: "wooden", title: "Modular Wall Cladding", desc: "Contemporary backlit wooden grid wall" },
  { src: "assets/images/gallery/wooden-work-15.jpg", category: "wooden", title: "Angular 3D Wood Feature Wall", desc: "Custom polygonal wood panels with LED backlighting" },
  { src: "assets/images/gallery/wooden-work-16.jpg", category: "wooden", title: "Slatted Room Divider & Console", desc: "Floating display boxes on vertical timber slats" },
  { src: "assets/images/gallery/wooden-work-17.jpg", category: "wooden", title: "Hexagonal Wood Wall Art", desc: "Illuminated hexagonal wooden wall relief" },
  { src: "assets/images/gallery/wooden-work-18.jpg", category: "wooden", title: "Executive CEO Office Suite", desc: "Complete wooden paneling, shelving, and executive desk" },

  // --- Machining & Hardware Parts ---
  { src: "assets/images/gallery/machining-hardware-parts.jpg", category: "machinery", title: "Industrial Machining & Hardware", desc: "Gears, shafts, springs, blades, SS drums, and precision fasteners" }
];
