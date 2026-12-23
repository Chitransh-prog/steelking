import type {
  Category,
  CompanyInfo,
  CustomPage,
  FAQItem,
  HeroContent,
  NavTab,
  OrderInquiry,
  Product,
  SeoConfig,
  StoreData,
} from "./types";
import { slugify } from "./utils";

interface SeedItem {
  name: string;
  price: number;
  compareAtPrice?: number;
  unit: string;
  minOrderQty: number;
  grade: string;
  standard: string;
  hsnCode: string;
  gstRate: number;
  featured?: boolean;
  applications: string[];
  extraSpecs?: { label: string; value: string }[];
  image?: string;
}

interface SeedCategoryDef {
  id: string;
  name: string;
  shortName: string;
  description: string;
  aeoSummary: string;
  image: string;
  darkImage: string;
  featuredInStrip: boolean;
  standardRef: string;
  items: SeedItem[];
}

const CATEGORY_DEFS: SeedCategoryDef[] = [
  {
    id: "tmt-bars",
    name: "TMT Reinforcement Bars",
    shortName: "TMT & Rebars",
    description:
      "Earthquake-resistant thermo-mechanically treated (TMT) reinforcement bars in Fe-500D, Fe-550D, and Corrosion Resistant Steel (CRS) grades for high-rise, bridge, and residential RCC structures.",
    aeoSummary:
      "Steel King supplies IS 1786 certified Fe-500D, Fe-550D, CRS, and factory Cut & Bend TMT reinforcement bars from 8mm to 32mm diameter, priced per metric tonne (MT) with mill test certificates (MTC) and pan-India dispatch.",
    image: "/images/prod-tmt.jpg",
    darkImage: "/images/cat-tmt.jpg",
    featuredInStrip: true,
    standardRef: "IS 1786:2008",
    items: [
      {
        name: "TMT Bars",
        price: 56500,
        compareAtPrice: 59800,
        unit: "MT",
        minOrderQty: 1,
        grade: "Fe-550D",
        standard: "IS 1786:2008",
        hsnCode: "72142090",
        gstRate: 18,
        featured: true,
        applications: ["High-rise RCC", "Foundations", "Flyovers", "Industrial Slabs"],
        extraSpecs: [
          { label: "Diameter Range", value: "8mm – 32mm" },
          { label: "Standard Length", value: "12 m" },
          { label: "Yield Strength", value: "550 N/mm² (min)" },
          { label: "Elongation", value: "14.5% (min)" },
        ],
      },
      {
        name: "CRS TMT Bars",
        price: 60200,
        compareAtPrice: 63500,
        unit: "MT",
        minOrderQty: 1,
        grade: "Fe-500D CRS",
        standard: "IS 1786:2008",
        hsnCode: "72142090",
        gstRate: 18,
        applications: ["Coastal Structures", "Marine Jetties", "Bridges", "High-Humidity Zones"],
        extraSpecs: [
          { label: "Diameter Range", value: "8mm – 32mm" },
          { label: "Corrosion Elements", value: "Cu + Cr + P alloyed" },
          { label: "Standard Length", value: "12 m" },
        ],
      },
      {
        name: "Cut & Bend Bars",
        price: 61800,
        unit: "MT",
        minOrderQty: 2,
        grade: "Fe-550D",
        standard: "IS 2502 / IS 1786",
        hsnCode: "72142090",
        gstRate: 18,
        applications: ["Fast-Track Projects", "Metro Piers", "Precast Yards", "Zero-Wastage Sites"],
        extraSpecs: [
          { label: "Fabrication", value: "CNC BBS-based" },
          { label: "Wastage Reduction", value: "Up to 8%" },
        ],
      },
    ],
  },
  {
    id: "ms-angles",
    name: "MS Angles",
    shortName: "MS Angles",
    description:
      "Hot-rolled mild steel Equal and Unequal L-angles manufactured to IS 2062 E250/E350 specifications for transmission towers, trusses, bracing, and industrial sheds.",
    aeoSummary:
      "Steel King stocks IS 2062 certified MS Equal Angles (25×25mm to 200×200mm) and Unequal Angles in 6m and 12m lengths for structural fabrication, towers, and brackets.",
    image: "/images/prod-beam.jpg",
    darkImage: "/images/cat-structural.jpg",
    featuredInStrip: false,
    standardRef: "IS 2062 / IS 808",
    items: [
      {
        name: "Equal Angles",
        price: 57200,
        compareAtPrice: 60000,
        unit: "MT",
        minOrderQty: 1,
        grade: "E250 / E350",
        standard: "IS 2062:2011",
        hsnCode: "72162100",
        gstRate: 18,
        applications: ["Transmission Towers", "Roof Trusses", "Bracing", "Frames"],
        extraSpecs: [
          { label: "Sizes", value: "25×25×3mm to 200×200×25mm" },
          { label: "Standard Length", value: "6 m / 12 m" },
        ],
      },
      {
        name: "Unequal Angles",
        price: 59400,
        unit: "MT",
        minOrderQty: 1,
        grade: "E250A / E250BR",
        standard: "IS 2062:2011",
        hsnCode: "72162100",
        gstRate: 18,
        applications: ["PEB Framing", "Shipbuilding", "Heavy Racking", "Bridge Walkways"],
        extraSpecs: [
          { label: "Sizes", value: "45×30×5mm to 200×150×18mm" },
          { label: "Standard Length", value: "6 m / 12 m" },
        ],
      },
    ],
  },
  {
    id: "ms-channels",
    name: "MS Channels",
    shortName: "MS Channels",
    description:
      "Structural mild steel channels including ISMC, ISLC, C-Channels, and U-Channels engineered for load-bearing beams, purlins, truck chassis, and factory mezzanines.",
    aeoSummary:
      "Steel King supplies ISMC, ISLC, C, and U mild steel channels conforming to IS 808 and IS 2062 in sections from 75×40mm up to 400×100mm for heavy structural framing.",
    image: "/images/prod-beam.jpg",
    darkImage: "/images/cat-structural.jpg",
    featuredInStrip: false,
    standardRef: "IS 808 / IS 2062",
    items: [
      {
        name: "ISMC Channels",
        price: 58400,
        compareAtPrice: 61500,
        unit: "MT",
        minOrderQty: 1,
        grade: "E250A",
        standard: "IS 808 / IS 2062",
        hsnCode: "72163100",
        gstRate: 18,
        featured: true,
        applications: ["Factory Mezzanines", "Purlins", "Chassis Frames", "Columns"],
        extraSpecs: [{ label: "Section Range", value: "ISMC 75 to ISMC 400" }],
      },
      {
        name: "ISLC Channels",
        price: 59200,
        unit: "MT",
        minOrderQty: 1,
        grade: "E250A",
        standard: "IS 808 / IS 2062",
        hsnCode: "72163100",
        gstRate: 18,
        applications: ["Light Steel Frames", "PEB Side Girts", "Conveyor Supports"],
        extraSpecs: [{ label: "Section Range", value: "ISLC 75 to ISLC 400" }],
      },
      {
        name: "C Channels",
        price: 60500,
        unit: "MT",
        minOrderQty: 1,
        grade: "E250 / HR",
        standard: "IS 811 / IS 2062",
        hsnCode: "72163100",
        gstRate: 18,
        applications: ["Roof Purlins", "Solar Structures", "Wall Framing"],
      },
      {
        name: "U Channels",
        price: 59800,
        unit: "MT",
        minOrderQty: 1,
        grade: "E250",
        standard: "IS 2062:2011",
        hsnCode: "72163100",
        gstRate: 18,
        applications: ["Door Frames", "Equipment Rails", "Edge Protection"],
      },
    ],
  },
  {
    id: "beams-structural",
    name: "Beams & Structural Steel",
    shortName: "Structural Steel",
    description:
      "Heavy structural steel sections—ISMB, ISHB, ISWB, I-Beams, H-Beams, Universal Beams, and Universal Columns—for industrial warehouses, power plants, bridges, and skyscrapers.",
    aeoSummary:
      "Steel King delivers ISMB, ISHB, ISWB, I-Beams, H-Beams, Universal Beams (UB), and Universal Columns (UC) conforming to IS 2062 E250/E350 and BS 4 with full MTC traceability.",
    image: "/images/prod-beam.jpg",
    darkImage: "/images/cat-structural.jpg",
    featuredInStrip: true,
    standardRef: "IS 2062 / IS 808",
    items: [
      {
        name: "ISMB Beams",
        price: 58900,
        compareAtPrice: 62400,
        unit: "MT",
        minOrderQty: 1,
        grade: "E250A / E350",
        standard: "IS 808 / IS 2062",
        hsnCode: "72163200",
        gstRate: 18,
        featured: true,
        applications: ["Industrial Sheds", "Crane Girders", "Bridges", "High-Rise Cores"],
        extraSpecs: [{ label: "Section Range", value: "ISMB 100 to ISMB 600" }],
      },
      {
        name: "ISHB Beams",
        price: 62500,
        unit: "MT",
        minOrderQty: 1,
        grade: "E250 / E350",
        standard: "IS 808 / IS 2062",
        hsnCode: "72163300",
        gstRate: 18,
        applications: ["Heavy Load Columns", "Power Plants", "Multi-Storey Towers"],
        extraSpecs: [{ label: "Section Range", value: "ISHB 150 to ISHB 450" }],
      },
      {
        name: "ISWB Beams",
        price: 63200,
        unit: "MT",
        minOrderQty: 1,
        grade: "E250 / E350",
        standard: "IS 808 / IS 2062",
        hsnCode: "72163300",
        gstRate: 18,
        applications: ["Wide-Flange Spans", "Petrochemical Racks", "Heavy Platforms"],
      },
      {
        name: "I Beams",
        price: 59000,
        unit: "MT",
        minOrderQty: 1,
        grade: "E250",
        standard: "IS 2062:2011",
        hsnCode: "72163200",
        gstRate: 18,
        applications: ["Floor Joists", "Lintels", "Warehouse Rafters"],
      },
      {
        name: "H Beams",
        price: 64500,
        unit: "MT",
        minOrderQty: 1,
        grade: "E350 / S355",
        standard: "IS 2062 / ASTM A992",
        hsnCode: "72163300",
        gstRate: 18,
        applications: ["Composite Columns", "Long-Span Bridges", "Metro Viaducts"],
      },
      {
        name: "Universal Beams",
        price: 65800,
        unit: "MT",
        minOrderQty: 2,
        grade: "E350 / S355JR",
        standard: "BS 4 / EN 10025",
        hsnCode: "72163300",
        gstRate: 18,
        applications: ["PEB Mega-Spans", "Airport Hangars", "Commercial Towers"],
      },
      {
        name: "Universal Columns",
        price: 66900,
        unit: "MT",
        minOrderQty: 2,
        grade: "E350 / S355JR",
        standard: "BS 4 / EN 10025",
        hsnCode: "72163300",
        gstRate: 18,
        applications: ["Vertical Load Cores", "Heavy Piling", "Industrial Portals"],
      },
    ],
  },
  {
    id: "ms-bars-rods-flats",
    name: "MS Bars, Rods & Flats",
    shortName: "Bars & Flats",
    description:
      "Hot-rolled and cold-drawn mild steel round bars, square bars, flat bars, bright bars, hexagonal bars, and rectangular bars for general fabrication and machining.",
    aeoSummary:
      "Steel King supplies MS Round, Square, Flat, Bright, Hexagonal, and Rectangular bars in EN8/EN1A/IS 2062 grades for engineering workshops, grills, fasteners, and machine components.",
    image: "/images/prod-tmt.jpg",
    darkImage: "/images/cat-tmt.jpg",
    featuredInStrip: false,
    standardRef: "IS 2062 / IS 1570",
    items: [
      { name: "MS Round Bars", price: 54800, unit: "MT", minOrderQty: 1, grade: "E250 / EN8", standard: "IS 2062:2011", hsnCode: "72149990", gstRate: 18, applications: ["Shafts", "Anchor Bolts", "Gates & Grills", "Machining"] },
      { name: "MS Square Bars", price: 55600, unit: "MT", minOrderQty: 1, grade: "E250", standard: "IS 2062:2011", hsnCode: "72149990", gstRate: 18, applications: ["Railings", "Forging", "Industrial Grating"] },
      { name: "MS Flat Bars", price: 55200, unit: "MT", minOrderQty: 1, grade: "E250", standard: "IS 2062:2011", hsnCode: "72149190", gstRate: 18, applications: ["Earthing Strips", "Base Plates", "Brackets", "Truck Bodies"] },
      { name: "MS Bright Bars", price: 68500, unit: "MT", minOrderQty: 0.5, grade: "EN1A / EN8", standard: "IS 9550", hsnCode: "72155090", gstRate: 18, applications: ["CNC Machining", "Auto Components", "Precision Shafts"] },
      { name: "MS Hexagonal Bars", price: 69900, unit: "MT", minOrderQty: 0.5, grade: "EN1A / C45", standard: "IS 9550", hsnCode: "72155090", gstRate: 18, applications: ["Nuts & Bolts", "Couplings", "Hydraulic Fittings"] },
      { name: "MS Rectangular Bars", price: 57400, unit: "MT", minOrderQty: 1, grade: "E250", standard: "IS 2062:2011", hsnCode: "72149190", gstRate: 18, applications: ["Base Strips", "Die Sets", "Heavy Brackets"] },
    ],
  },
  {
    id: "ms-plates-sheets",
    name: "MS Plates & Sheets",
    shortName: "Plates & Sheets",
    description:
      "Precision hot-rolled (HR), cold-rolled (CR/CRCA), chequered, plain, galvanised, perforated, and corrugated mild steel plates and sheets in standard and custom cut-to-length sizes.",
    aeoSummary:
      "Steel King distributes HR Plates (5mm–100mm), HR/CR/CRCA Sheets, Anti-Skid Chequered Plates, GI, Perforated, and Corrugated sheets conforming to IS 2062, IS 1079, and IS 513.",
    image: "/images/prod-sheets.jpg",
    darkImage: "/images/cat-structural.jpg",
    featuredInStrip: false,
    standardRef: "IS 2062 / IS 513",
    items: [
      { name: "HR Plates", price: 59500, compareAtPrice: 63000, unit: "MT", minOrderQty: 1, grade: "E250 / E350", standard: "IS 2062:2011", hsnCode: "72085110", gstRate: 18, featured: true, applications: ["Base Plates", "Storage Tanks", "Boilers", "Shipbuilding"] },
      { name: "HR Sheets", price: 60400, unit: "MT", minOrderQty: 1, grade: "HRPO / E250", standard: "IS 1079", hsnCode: "72083990", gstRate: 18, applications: ["Ducting", "Panels", "Automotive Frames"] },
      { name: "CR Sheets", price: 66200, unit: "MT", minOrderQty: 1, grade: "D / DD", standard: "IS 513:2016", hsnCode: "72092690", gstRate: 18, applications: ["Electrical Cabinets", "Furniture", "Precision Stamping"] },
      { name: "CRCA Sheets", price: 67800, unit: "MT", minOrderQty: 1, grade: "EDD / Deep Draw", standard: "IS 513:2016", hsnCode: "72092690", gstRate: 18, applications: ["Appliances", "Auto Body Panels", "Control Panels"] },
      { name: "Chequered Plates", price: 63400, unit: "MT", minOrderQty: 1, grade: "E250 Tear-Drop", standard: "IS 3502", hsnCode: "72085110", gstRate: 18, applications: ["Stair Treads", "Industrial Walkways", "Truck Floors"] },
      { name: "MS Plain Plates", price: 58800, unit: "MT", minOrderQty: 1, grade: "E250A", standard: "IS 2062:2011", hsnCode: "72085210", gstRate: 18, applications: ["Gusset Plates", "Machine Beds", "Fabrication"] },
      { name: "Galvanised Sheets", price: 73500, unit: "MT", minOrderQty: 1, grade: "GP 120–275 GSM", standard: "IS 277", hsnCode: "72104900", gstRate: 18, applications: ["HVAC Ducts", "Cable Trays", "Silos"] },
      { name: "Perforated Sheets", price: 79000, unit: "MT", minOrderQty: 0.5, grade: "MS / GI", standard: "IS 2062 / Custom", hsnCode: "72089000", gstRate: 18, applications: ["Acoustic Panels", "Screens", "Facades", "Filters"] },
      { name: "Corrugated Sheets", price: 74200, unit: "MT", minOrderQty: 1, grade: "GI Corrugated", standard: "IS 277", hsnCode: "72104100", gstRate: 18, applications: ["Industrial Roofing", "Site Fencing", "Godowns"] },
    ],
  },
  {
    id: "pipes-hollow-sections",
    name: "Pipes & Hollow Sections",
    shortName: "Pipes & Tubes",
    description:
      "ERW, Seamless, GI, Round, Square (SHS), Rectangular (RHS), and Circular Hollow Section (CHS) steel pipes for plumbing, fire-fighting, scaffolding, and PEB structures.",
    aeoSummary:
      "Steel King supplies IS 1239, IS 3589, IS 4923, and ASTM A106 steel pipes including MS Round, Square, Rectangular, GI, ERW, Seamless, SHS, RHS, and CHS sections.",
    image: "/images/prod-pipes.jpg",
    darkImage: "/images/cat-pipes.jpg",
    featuredInStrip: true,
    standardRef: "IS 1239 / IS 4923",
    items: [
      { name: "MS Round Pipes", price: 61500, unit: "MT", minOrderQty: 1, grade: "YST 210 / 240", standard: "IS 1239 / IS 1161", hsnCode: "73063090", gstRate: 18, applications: ["Structural Trusses", "Handrails", "Water Lines"] },
      { name: "MS Square Pipes", price: 62800, unit: "MT", minOrderQty: 1, grade: "YST 240 / 310", standard: "IS 4923", hsnCode: "73066100", gstRate: 18, applications: ["Shed Columns", "Frames", "Fencing", "Furniture"] },
      { name: "MS Rectangular Pipes", price: 63200, unit: "MT", minOrderQty: 1, grade: "YST 240 / 310", standard: "IS 4923", hsnCode: "73066100", gstRate: 18, applications: ["Purlins", "Racking", "Modular Structures"] },
      { name: "GI Pipes", price: 78500, unit: "MT", minOrderQty: 1, grade: "Light / Med / Heavy", standard: "IS 1239 Part 1", hsnCode: "73063010", gstRate: 18, applications: ["Potable Water", "Fire Sprinklers", "Irrigation"] },
      { name: "ERW Pipes", price: 63900, unit: "MT", minOrderQty: 1, grade: "IS 3589 / Gr B", standard: "IS 3589 / API 5L", hsnCode: "73063090", gstRate: 18, applications: ["Oil & Gas", "Pipeline Conveyance", "Piling"] },
      { name: "Seamless Pipes", price: 96500, unit: "MT", minOrderQty: 0.5, grade: "ASTM A106 Gr B", standard: "ASTM A106 / API 5L", hsnCode: "73041910", gstRate: 18, applications: ["High-Pressure Steam", "Refineries", "Boilers"] },
      { name: "SHS Pipes", price: 64200, unit: "MT", minOrderQty: 1, grade: "YST 310", standard: "IS 4923", hsnCode: "73066100", gstRate: 18, applications: ["PEB Columns", "Airport Terminals", "Space Frames"] },
      { name: "RHS Pipes", price: 64800, unit: "MT", minOrderQty: 1, grade: "YST 310", standard: "IS 4923", hsnCode: "73066100", gstRate: 18, applications: ["Canopies", "Stadiums", "Industrial Trusses"] },
      { name: "CHS Pipes", price: 63600, unit: "MT", minOrderQty: 1, grade: "YST 310", standard: "IS 1161", hsnCode: "73063090", gstRate: 18, applications: ["Tubular Bridges", "Towers", "Architectural Steel"] },
    ],
  },
  {
    id: "gi-roofing",
    name: "GI & Roofing Products",
    shortName: "GI & Roofing",
    description:
      "Weatherproof galvanised (GI/GP), PPGI, PPGL, colour-coated roofing sheets, structural decking sheets, ridge caps, and custom flashings for industrial and residential roofs.",
    aeoSummary:
      "Steel King provides GI, GP, PPGI, PPGL colour-coated sheets, trapezoidal profile roofing, structural decking sheets, ridge caps, and flashings in 0.35mm–1.20mm thickness.",
    image: "/images/prod-roofing.jpg",
    darkImage: "/images/cat-pipes.jpg",
    featuredInStrip: false,
    standardRef: "IS 277 / IS 14246",
    items: [
      { name: "GI Sheets", price: 73800, unit: "MT", minOrderQty: 1, grade: "Z120–Z275", standard: "IS 277", hsnCode: "72104900", gstRate: 18, applications: ["HVAC Ducting", "Cladding", "Electrical Boxes"] },
      { name: "GP Sheets", price: 72900, unit: "MT", minOrderQty: 1, grade: "GP Commercial", standard: "IS 277", hsnCode: "72104900", gstRate: 18, applications: ["Cold Rooms", "Trunks", "Agricultural Bins"] },
      { name: "PPGI Sheets", price: 86500, unit: "MT", minOrderQty: 1, grade: "240–550 MPa", standard: "IS 14246", hsnCode: "72107000", gstRate: 18, applications: ["Factory Sheds", "Facade Cladding", "Cleanrooms"] },
      { name: "PPGL Sheets", price: 89800, unit: "MT", minOrderQty: 1, grade: "AZ150 Aluzinc", standard: "IS 15965", hsnCode: "72107000", gstRate: 18, applications: ["Coastal Roofs", "Logistic Parks", "Solar Roofs"] },
      { name: "Colour Coated Roofing Sheets", price: 68, unit: "sq.ft", minOrderQty: 200, grade: "0.50mm 550 MPa", standard: "IS 14246", hsnCode: "72107000", gstRate: 18, applications: ["Warehouses", "Parking Sheds", "Commercial Roofs"] },
      { name: "Corrugated Roofing Sheets", price: 62, unit: "sq.ft", minOrderQty: 200, grade: "0.45mm GI/PPGI", standard: "IS 277", hsnCode: "72104100", gstRate: 18, applications: ["Farm Sheds", "Residential Extensions", "Fencing"] },
      { name: "Profile Sheets", price: 65, unit: "sq.ft", minOrderQty: 200, grade: "Trapezoidal 0.50mm", standard: "IS 14246", hsnCode: "72107000", gstRate: 18, applications: ["PEB Walls & Roofs", "Industrial Complexes"] },
      { name: "Decking Sheets", price: 118, unit: "sq.ft", minOrderQty: 250, grade: "0.80–1.20mm GI", standard: "IS 277 / ASTM A653", hsnCode: "72104900", gstRate: 18, applications: ["Composite Floor Slabs", "Mezzanine Decks", "High-Rises"] },
      { name: "Ridge Caps", price: 245, unit: "meter", minOrderQty: 20, grade: "0.50mm PPGI/PPGL", standard: "IS 14246", hsnCode: "72107000", gstRate: 18, applications: ["Roof Apex Sealing", "Weatherproofing"] },
      { name: "Flashings", price: 210, unit: "meter", minOrderQty: 20, grade: "0.50mm Custom Bent", standard: "IS 14246", hsnCode: "72107000", gstRate: 18, applications: ["Gable Trims", "Corner Joints", "Drip Edges"] },
    ],
  },
  {
    id: "stainless-steel",
    name: "Stainless Steel Products",
    shortName: "Stainless Steel",
    description:
      "Corrosion-proof SS 304, SS 304L, SS 316, SS 316L, and SS 202 sheets, plates, coils, pipes, bars, angles, channels, and sanitary/industrial fittings.",
    aeoSummary:
      "Steel King supplies certified SS 304, SS 316L, and SS 202 sheets, plates, coils, pipes, bars, angles, channels, and butt-weld fittings for pharma, food, chemical, and architectural projects.",
    image: "/images/prod-pipes.jpg",
    darkImage: "/images/cat-pipes.jpg",
    featuredInStrip: false,
    standardRef: "ASTM A240 / A312",
    items: [
      { name: "SS Sheets", price: 235, unit: "kg", minOrderQty: 50, grade: "SS 304 / 2B / No.4", standard: "ASTM A240", hsnCode: "72193390", gstRate: 18, applications: ["Kitchen Equipment", "Elevators", "Pharma"] },
      { name: "SS Plates", price: 258, unit: "kg", minOrderQty: 50, grade: "SS 304 / 316L", standard: "ASTM A240", hsnCode: "72192290", gstRate: 18, applications: ["Pressure Vessels", "Chemical Tanks", "Flanges"] },
      { name: "SS Coils", price: 228, unit: "kg", minOrderQty: 100, grade: "SS 304 / 202", standard: "ASTM A240", hsnCode: "72193490", gstRate: 18, applications: ["Slitting", "Cladding", "Pipe Mills"] },
      { name: "SS Round Pipes", price: 265, unit: "kg", minOrderQty: 50, grade: "SS 304 / 316 Seamless", standard: "ASTM A312", hsnCode: "73044100", gstRate: 18, applications: ["Process Lines", "Dairy", "Railings"] },
      { name: "SS Square Pipes", price: 252, unit: "kg", minOrderQty: 50, grade: "SS 304 Matt/Mirror", standard: "ASTM A554", hsnCode: "73064000", gstRate: 18, applications: ["Architectural Grills", "Frames", "Handrails"] },
      { name: "SS Rectangular Pipes", price: 256, unit: "kg", minOrderQty: 50, grade: "SS 304", standard: "ASTM A554", hsnCode: "73064000", gstRate: 18, applications: ["Balustrades", "Signage Frames", "Furniture"] },
      { name: "SS Round Bars", price: 245, unit: "kg", minOrderQty: 50, grade: "SS 304 / 316", standard: "ASTM A276", hsnCode: "72222091", gstRate: 18, applications: ["Valves", "Pump Shafts", "Fasteners"] },
      { name: "SS Flat Bars", price: 248, unit: "kg", minOrderQty: 50, grade: "SS 304 / 316", standard: "ASTM A276", hsnCode: "72223091", gstRate: 18, applications: ["Food Plant Supports", "Architectural Trims"] },
      { name: "SS Angles", price: 255, unit: "kg", minOrderQty: 50, grade: "SS 304L", standard: "ASTM A276", hsnCode: "72224010", gstRate: 18, applications: ["Corrosion-Free Racks", "Coastal Frames"] },
      { name: "SS Channels", price: 268, unit: "kg", minOrderQty: 50, grade: "SS 304 / 316", standard: "ASTM A276", hsnCode: "72224020", gstRate: 18, applications: ["Chemical Plants", "ETP Structures"] },
      { name: "SS Fittings", price: 420, unit: "piece", minOrderQty: 10, grade: "SS 304 / 316L", standard: "ASTM A403 / ASME B16.9", hsnCode: "73072300", gstRate: 18, applications: ["Elbows", "Tees", "Reducers", "Flanges", "Unions"] },
    ],
  },
  {
    id: "aluminium-products",
    name: "Aluminium Products",
    shortName: "Aluminium",
    description:
      "Lightweight, corrosion-resistant aluminium sheets, plates, coils, chequered plates, extruded sections, angles, channels, round bars, pipes, and precision tubes.",
    aeoSummary:
      "Steel King stocks 1100, 3003, 5052, and 6061/6063 alloy aluminium sheets, plates, coils, chequered plates, extrusions, bars, pipes, and tubes for facades, HVAC, transport, and engineering.",
    image: "/images/prod-roofing.jpg",
    darkImage: "/images/cat-pipes.jpg",
    featuredInStrip: false,
    standardRef: "IS 737 / ASTM B209",
    items: [
      { name: "Aluminium Sheets", price: 295, unit: "kg", minOrderQty: 25, grade: "AA 1100 / 3003", standard: "ASTM B209", hsnCode: "76061190", gstRate: 18, applications: ["Insulation Jacketing", "Signage", "Enclosures"] },
      { name: "Aluminium Plates", price: 325, unit: "kg", minOrderQty: 25, grade: "AA 5052 / 6061-T6", standard: "ASTM B209", hsnCode: "76061200", gstRate: 18, applications: ["Tooling Plates", "Marine Decks", "Aerospace Jigs"] },
      { name: "Aluminium Coils", price: 288, unit: "kg", minOrderQty: 50, grade: "AA 1050 / 3105", standard: "ASTM B209", hsnCode: "76061110", gstRate: 18, applications: ["Thermal Insulation", "Gutters", "Roofing"] },
      { name: "Aluminium Chequered Plates", price: 318, unit: "kg", minOrderQty: 25, grade: "5-Bar 1100 / 3003", standard: "IS 737", hsnCode: "76061190", gstRate: 18, applications: ["Bus Floors", "Cold Storage", "Ramps"] },
      { name: "Aluminium Sections", price: 310, unit: "kg", minOrderQty: 25, grade: "6063-T6", standard: "IS 733", hsnCode: "76042990", gstRate: 18, applications: ["Curtain Walls", "Windows", "Solar Mounts"] },
      { name: "Aluminium Angles", price: 305, unit: "kg", minOrderQty: 25, grade: "6063-T5 / 6061", standard: "IS 733", hsnCode: "76042990", gstRate: 18, applications: ["Edge Trims", "Frames", "Partitions"] },
      { name: "Aluminium Channels", price: 312, unit: "kg", minOrderQty: 25, grade: "6063-T6", standard: "IS 733", hsnCode: "76042990", gstRate: 18, applications: ["Glass Tracks", "Display Systems", "Light Frames"] },
      { name: "Aluminium Round Bars", price: 330, unit: "kg", minOrderQty: 20, grade: "6061-T6 / 6082", standard: "ASTM B211", hsnCode: "76042910", gstRate: 18, applications: ["CNC Parts", "Busbars", "Shafts"] },
      { name: "Aluminium Pipes", price: 320, unit: "kg", minOrderQty: 20, grade: "6061 / 6063", standard: "ASTM B241", hsnCode: "76082000", gstRate: 18, applications: ["Pneumatics", "Scaffolding Towers", "Railings"] },
      { name: "Aluminium Tubes", price: 328, unit: "kg", minOrderQty: 20, grade: "6063-T6 Seamless", standard: "ASTM B210", hsnCode: "76082000", gstRate: 18, applications: ["Heat Exchangers", "Frames", "Lighting"] },
    ],
  },
  {
    id: "welding-consumables",
    name: "Welding & Fabrication Consumables",
    shortName: "Welding & Discs",
    description:
      "AWS/IS certified welding electrodes (E6013, E7018, SS), MIG & flux-cored wires, TIG rods, and industrial abrasive cutting, grinding, and flap discs.",
    aeoSummary:
      "Steel King stocks E6013, E7018, and Stainless Steel welding electrodes, ER70S-6 MIG wire, TIG filler rods, flux-cored wires, and high-speed cutting, grinding, and flap discs.",
    image: "/images/prod-accessories.jpg",
    darkImage: "/images/editorial-banner.jpg",
    featuredInStrip: false,
    standardRef: "AWS A5.1 / IS 814",
    items: [
      { name: "Welding Electrodes", price: 1180, unit: "packet (5 kg)", minOrderQty: 5, grade: "General Purpose", standard: "IS 814", hsnCode: "83111000", gstRate: 18, applications: ["Site Fabrication", "General Repair", "Mild Steel"] },
      { name: "E6013 Electrodes", price: 1120, unit: "packet (5 kg)", minOrderQty: 5, grade: "AWS E6013 Rutile", standard: "AWS A5.1", hsnCode: "83111000", gstRate: 18, applications: ["Sheet Metal", "Gates", "Light Structural"] },
      { name: "E7018 Electrodes", price: 1490, unit: "packet (5 kg)", minOrderQty: 5, grade: "AWS E7018 Low-H2", standard: "AWS A5.1", hsnCode: "83111000", gstRate: 18, applications: ["Bridges", "Pressure Vessels", "Heavy Structural"] },
      { name: "Stainless Steel Electrodes", price: 2450, unit: "packet (2 kg)", minOrderQty: 2, grade: "E308L-16 / E316L", standard: "AWS A5.4", hsnCode: "83111000", gstRate: 18, applications: ["SS Fabrication", "Food Tanks", "Piping"] },
      { name: "MIG Welding Wire", price: 2150, unit: "spool (15 kg)", minOrderQty: 2, grade: "ER70S-6 Copper Coated", standard: "AWS A5.18", hsnCode: "83112000", gstRate: 18, applications: ["Automated Welding", "PEB Workshops", "Auto"] },
      { name: "TIG Welding Rods", price: 1850, unit: "packet (5 kg)", minOrderQty: 2, grade: "ER70S-2 / ER308L", standard: "AWS A5.18 / A5.9", hsnCode: "83113090", gstRate: 18, applications: ["Root Passes", "Sanitary Pipes", "Precision Joints"] },
      { name: "Flux Cored Welding Wire", price: 2680, unit: "spool (15 kg)", minOrderQty: 2, grade: "E71T-1C", standard: "AWS A5.20", hsnCode: "83112000", gstRate: 18, applications: ["Heavy Plate Fabrication", "Shipyards", "Outdoor"] },
      { name: "Cutting Discs", price: 980, unit: "box (50 pcs)", minOrderQty: 2, grade: "4\" / 14\" A60T", standard: "EN 12413", hsnCode: "68042290", gstRate: 18, applications: ["TMT Cutting", "Angle & Pipe Cutting"] },
      { name: "Grinding Discs", price: 1150, unit: "box (25 pcs)", minOrderQty: 2, grade: "4\" / 7\" DC Wheel", standard: "EN 12413", hsnCode: "68042290", gstRate: 18, applications: ["Weld Bead Dressing", "Edge Beveling"] },
      { name: "Flap Discs", price: 1420, unit: "box (20 pcs)", minOrderQty: 2, grade: "Grit 40–120 Zirconia", standard: "EN 13743", hsnCode: "68051090", gstRate: 18, applications: ["Finishing", "Deburring", "SS Polishing"] },
    ],
  },
  {
    id: "hardware-fasteners",
    name: "Industrial Hardware & Fasteners",
    shortName: "Fasteners",
    description:
      "High-tensile (8.8 / 10.9), mild steel, HDG, and stainless steel hex bolts, nuts, washers, foundation bolts, anchor bolts, threaded rods, studs, and roofing screws.",
    aeoSummary:
      "Steel King supplies IS 1364, IS 3757, and ASTM A325 fasteners including hex bolts, nuts, washers, high-tensile bolts, J/L foundation bolts, anchor bolts, stud bolts, self-drilling, and roofing screws.",
    image: "/images/prod-fasteners.jpg",
    darkImage: "/images/cat-structural.jpg",
    featuredInStrip: false,
    standardRef: "IS 1364 / IS 3757",
    items: [
      { name: "Hex Bolts", price: 118, unit: "kg", minOrderQty: 25, grade: "MS 4.6 / HT 8.8", standard: "IS 1364 / DIN 933", hsnCode: "73181500", gstRate: 18, applications: ["Steel Connections", "Machinery", "Flanges"] },
      { name: "Nuts", price: 124, unit: "kg", minOrderQty: 25, grade: "Grade 6 / 8 / 10", standard: "IS 1364 / DIN 934", hsnCode: "73181600", gstRate: 18, applications: ["Bolted Joints", "Structural Assemblies"] },
      { name: "Plain Washers", price: 112, unit: "kg", minOrderQty: 20, grade: "MS / HDG / SS", standard: "IS 2016 / DIN 125", hsnCode: "73182200", gstRate: 18, applications: ["Load Distribution", "PEB Connections"] },
      { name: "Spring Washers", price: 145, unit: "kg", minOrderQty: 10, grade: "Spring Steel EN42J", standard: "IS 3063 / DIN 127", hsnCode: "73182100", gstRate: 18, applications: ["Anti-Vibration Locking", "Rail & Machinery"] },
      { name: "High Tensile Bolts", price: 162, unit: "kg", minOrderQty: 25, grade: "Grade 8.8 / 10.9", standard: "IS 1367 / ISO 4014", hsnCode: "73181500", gstRate: 18, applications: ["PEB Framing", "Heavy Machinery", "Towers"] },
      { name: "Foundation Bolts", price: 135, unit: "kg", minOrderQty: 50, grade: "E250 / EN8 J & L Type", standard: "IS 5624", hsnCode: "73181500", gstRate: 18, applications: ["Base Plates", "Light Poles", "Industrial Columns"] },
      { name: "Anchor Bolts", price: 158, unit: "piece", minOrderQty: 25, grade: "M10–M24 Wedge/Chem", standard: "ASTM F1554", hsnCode: "73181500", gstRate: 18, applications: ["Concrete Anchoring", "Heavy Racks", "Elevators"] },
      { name: "Threaded Rods", price: 128, unit: "kg", minOrderQty: 25, grade: "4.6 / 8.8 / B7", standard: "DIN 975 / ASTM A193", hsnCode: "73181500", gstRate: 18, applications: ["HVAC Hanging", "Cable Trays", "Tie Rods"] },
      { name: "Stud Bolts", price: 185, unit: "kg", minOrderQty: 20, grade: "ASTM A193 B7 / 2H", standard: "ASME B16.5", hsnCode: "73181500", gstRate: 18, applications: ["Oil & Gas Flanges", "High-Pressure Piping"] },
      { name: "Self Drilling Screws", price: 780, unit: "box (500 pcs)", minOrderQty: 2, grade: "Zinc / Ruspert", standard: "DIN 7504", hsnCode: "73181400", gstRate: 18, applications: ["Metal-to-Metal Fixing", "Purlins", "Ducts"] },
      { name: "Roofing Screws", price: 960, unit: "box (500 pcs)", minOrderQty: 2, grade: "EPDM Washer SDS", standard: "AS 3566", hsnCode: "73181400", gstRate: 18, applications: ["PPGI/PPGL Roof Sheets", "Weatherproof Cladding"] },
      { name: "Structural Bolts", price: 192, unit: "kg", minOrderQty: 25, grade: "HSFG 8.8 / 10.9 / A325", standard: "IS 3757 / EN 14399", hsnCode: "73181500", gstRate: 18, applications: ["Bridges", "High-Rise Steel", "Power Plants"] },
    ],
  },
  {
    id: "cement",
    name: "Cement",
    shortName: "Cement",
    description:
      "Fresh mill-dispatched OPC 43, OPC 53, PPC, PSC, White, Rapid Hardening, and Sulphate Resisting Cement in 50 kg bags and bulk tankers for structural and finishing concrete.",
    aeoSummary:
      "Steel King supplies fresh IS-certified OPC 43, OPC 53, PPC, PSC, White, Rapid Hardening, and Sulphate Resisting Cement in 50 kg bags with direct plant-to-site delivery and batch test reports.",
    image: "/images/prod-cement.jpg",
    darkImage: "/images/cat-structural.jpg",
    featuredInStrip: false,
    standardRef: "IS 269 / IS 1489",
    items: [
      { name: "OPC 43 Grade", price: 375, unit: "bag (50 kg)", minOrderQty: 50, grade: "43 MPa", standard: "IS 269:2015", hsnCode: "25232910", gstRate: 28, applications: ["General RCC", "Plastering", "Masonry"] },
      { name: "OPC 53 Grade", price: 395, compareAtPrice: 420, unit: "bag (50 kg)", minOrderQty: 50, grade: "53 MPa High Early", standard: "IS 269:2015", hsnCode: "25232930", gstRate: 28, featured: true, applications: ["High-Rise Columns", "Prestressed Concrete", "Roads"] },
      { name: "PPC Cement", price: 365, unit: "bag (50 kg)", minOrderQty: 50, grade: "Pozzolana Blended", standard: "IS 1489 Part 1", hsnCode: "25232990", gstRate: 28, applications: ["Mass Concrete", "Dams", "Homes", "Durability"] },
      { name: "PSC Cement", price: 370, unit: "bag (50 kg)", minOrderQty: 50, grade: "Portland Slag", standard: "IS 455:2015", hsnCode: "25232990", gstRate: 28, applications: ["Marine Structures", "Foundations", "Sewage Plants"] },
      { name: "White Cement", price: 890, unit: "bag (40 kg)", minOrderQty: 10, grade: "Architectural White", standard: "IS 8042", hsnCode: "25232100", gstRate: 28, applications: ["Terrazzo", "Tile Grout", "Decorative Facades"] },
      { name: "Rapid Hardening Cement", price: 460, unit: "bag (50 kg)", minOrderQty: 25, grade: "Fast Set RHC", standard: "IS 8041", hsnCode: "25232990", gstRate: 28, applications: ["Urgent Road Repairs", "Precast Yards", "Cold Weather"] },
      { name: "Sulphate Resisting Cement", price: 475, unit: "bag (50 kg)", minOrderQty: 25, grade: "SRC Low-C3A", standard: "IS 12330", hsnCode: "25232990", gstRate: 28, applications: ["Coastal Piling", "Sewer Lines", "Alkali Soils"] },
    ],
  },
  {
    id: "sand-aggregates-stone",
    name: "Sand, Aggregates & Stone",
    shortName: "Sand & Aggregates",
    description:
      "Graded river sand, manufactured M-Sand, plaster sand, coarse sand, stone dust, 10mm/20mm/40mm crushed granite aggregates, gitti, boulders, and gravel supplied by dumper/tipper load.",
    aeoSummary:
      "Steel King delivers washed River Sand, IS 383 M-Sand, Plaster Sand, Stone Dust, 10mm/20mm/40mm Aggregates, Crushed Stone, Gitti, Boulder, and Gravel in bulk tippers across site locations.",
    image: "/images/prod-cement.jpg",
    darkImage: "/images/editorial-banner.jpg",
    featuredInStrip: false,
    standardRef: "IS 383:2016",
    items: [
      { name: "River Sand", price: 58, unit: "cu.ft", minOrderQty: 100, grade: "Zone II Washed", standard: "IS 383:2016", hsnCode: "25051019", gstRate: 5, applications: ["RCC Concreting", "Brickwork", "Floor Screed"] },
      { name: "M-Sand", price: 44, unit: "cu.ft", minOrderQty: 100, grade: "Crushed Cubical", standard: "IS 383:2016", hsnCode: "25174900", gstRate: 5, applications: ["RMC Plants", "High-Strength Concrete", "Blocks"] },
      { name: "Plaster Sand", price: 52, unit: "cu.ft", minOrderQty: 100, grade: "Fine Zone III/IV", standard: "IS 1542", hsnCode: "25051019", gstRate: 5, applications: ["Internal Plaster", "External Rendering"] },
      { name: "Coarse Sand", price: 56, unit: "cu.ft", minOrderQty: 100, grade: "Zone I/II", standard: "IS 383:2016", hsnCode: "25051019", gstRate: 5, applications: ["Columns", "Slabs", "Foundation Concrete"] },
      { name: "Stone Dust", price: 32, unit: "cu.ft", minOrderQty: 150, grade: "0–4.75mm", standard: "IS 383:2016", hsnCode: "25171010", gstRate: 5, applications: ["Paver Bedding", "Road Sub-Base", "Backfilling"] },
      { name: "10mm Aggregate", price: 42, unit: "cu.ft", minOrderQty: 100, grade: "Graded Granite", standard: "IS 383:2016", hsnCode: "25171010", gstRate: 5, applications: ["Precast", "Thin Slabs", "Dense Concrete"] },
      { name: "20mm Aggregate", price: 40, unit: "cu.ft", minOrderQty: 100, grade: "Graded Granite", standard: "IS 383:2016", hsnCode: "25171010", gstRate: 5, applications: ["Beams", "Columns", "Slabs", "Foundations"] },
      { name: "40mm Aggregate", price: 38, unit: "cu.ft", minOrderQty: 100, grade: "Coarse Ballast", standard: "IS 383:2016", hsnCode: "25171010", gstRate: 5, applications: ["Road Base", "Mass Footings", "PCC Beds"] },
      { name: "Crushed Stone", price: 39, unit: "cu.ft", minOrderQty: 150, grade: "Angular Basalt/Granite", standard: "MoRTH / IS 383", hsnCode: "25171010", gstRate: 5, applications: ["GSB/WMM Layers", "Drainage Blankets"] },
      { name: "Gitti", price: 37, unit: "cu.ft", minOrderQty: 150, grade: "10mm / 20mm Mix", standard: "IS 383:2016", hsnCode: "25171010", gstRate: 5, applications: ["Local Roads", "Boundary Walls", "Floor Base"] },
      { name: "Boulder", price: 34, unit: "cu.ft", minOrderQty: 200, grade: "150mm–300mm Hard Stone", standard: "IS 1597", hsnCode: "25169090", gstRate: 5, applications: ["Retaining Walls", "Pitching", "Soling"] },
      { name: "Gravel", price: 46, unit: "cu.ft", minOrderQty: 100, grade: "Washed 12–40mm", standard: "IS 383:2016", hsnCode: "25171010", gstRate: 5, applications: ["French Drains", "Landscaping", "Soak Pits"] },
    ],
  },
  {
    id: "construction-accessories",
    name: "Construction Accessories",
    shortName: "Site Accessories",
    description:
      "Complete site consumables and formwork essentials: binding wire, cover blocks, shuttering plates, scaffolding pipes & couplers, adjustable props, water stops, waterproofing, and chemicals.",
    aeoSummary:
      "Steel King supplies annealed & GI binding wire, concrete cover blocks, MS shuttering plates, scaffolding pipes, forged couplers, adjustable telescopic props, base plates, formwork hardware, PVC water stops, waterproofing, and construction chemicals.",
    image: "/images/prod-accessories.jpg",
    darkImage: "/images/editorial-banner.jpg",
    featuredInStrip: false,
    standardRef: "IS 2750 / IS 280",
    items: [
      { name: "Binding Wire", price: 78, unit: "kg", minOrderQty: 25, grade: "18/20 SWG Annealed", standard: "IS 280", hsnCode: "72171010", gstRate: 18, applications: ["Rebar Tying", "Cage Fabrication"] },
      { name: "GI Binding Wire", price: 96, unit: "kg", minOrderQty: 25, grade: "18/20 SWG Galvanised", standard: "IS 280", hsnCode: "72172010", gstRate: 18, applications: ["Coastal RCC", "Fencing", "Precast"] },
      { name: "Cover Blocks", price: 320, unit: "bag (100 pcs)", minOrderQty: 5, grade: "M40 Concrete 20–50mm", standard: "IS 456", hsnCode: "68109990", gstRate: 18, applications: ["Rebar Cover Maintenance", "Columns", "Slabs"] },
      { name: "Shuttering Plates", price: 1450, unit: "piece (3×2 ft)", minOrderQty: 20, grade: "12G / 14G MS Angle Frame", standard: "IS 14687", hsnCode: "73084000", gstRate: 18, applications: ["Slab Centering", "Beams", "Walls"] },
      { name: "Scaffolding Pipes", price: 66000, unit: "MT", minOrderQty: 1, grade: "40 NB 3.2mm ERW", standard: "IS 1161 / IS 2750", hsnCode: "73063090", gstRate: 18, applications: ["Facade Access", "Slab Support", "Staging"] },
      { name: "Scaffolding Couplers", price: 195, unit: "piece", minOrderQty: 50, grade: "Swivel / Fixed Forged", standard: "BS 1139 / EN 74", hsnCode: "73084000", gstRate: 18, applications: ["Tube-and-Coupler Scaffolds", "Tie Bracing"] },
      { name: "Adjustable Props", price: 980, unit: "piece (2m–3.5m)", minOrderQty: 20, grade: "60/48 OD Heavy Duty", standard: "IS 14687", hsnCode: "73084000", gstRate: 18, applications: ["Beam Shoring", "Slab Props", "Formwork"] },
      { name: "Base Plates", price: 240, unit: "piece", minOrderQty: 30, grade: "150×150×6mm / Jack", standard: "BS 1139", hsnCode: "73084000", gstRate: 18, applications: ["Scaffold Bases", "Load Distribution"] },
      { name: "Formwork Accessories", price: 85, unit: "set", minOrderQty: 50, grade: "Tie Rods / Wing Nuts", standard: "IS 14687", hsnCode: "73084000", gstRate: 18, applications: ["Wall Shuttering", "Column Clamps", "Water Bar"] },
      { name: "Bar Chairs", price: 290, unit: "bag (100 pcs)", minOrderQty: 5, grade: "Heavy Duty Plastic/MS", standard: "IS 456", hsnCode: "39269099", gstRate: 18, applications: ["Top Mesh Support", "Raft Slabs"] },
      { name: "PVC Water Stops", price: 280, unit: "meter", minOrderQty: 25, grade: "150–300mm Ribbed", standard: "IS 15058", hsnCode: "39204900", gstRate: 18, applications: ["Basements", "Water Tanks", "Expansion Joints"] },
      { name: "Waterproofing Products", price: 1450, unit: "pail (20 L)", minOrderQty: 5, grade: "Crystalline / Acrylic", standard: "IS 2645", hsnCode: "38244090", gstRate: 18, applications: ["Roofs", "Bathrooms", "Basements", "Terraces"] },
      { name: "Construction Chemicals", price: 1890, unit: "can (20 L)", minOrderQty: 5, grade: "Admixtures / Bonding", standard: "IS 9103", hsnCode: "38244090", gstRate: 18, applications: ["Superplasticizers", "Curing Compounds", "Grouts"] },
      { name: "Drainage Accessories", price: 640, unit: "piece", minOrderQty: 10, grade: "DI / FRP Grates & Traps", standard: "EN 124", hsnCode: "73251000", gstRate: 18, applications: ["Stormwater Channels", "Site Drainage", "Parking"] },
    ],
  },
];

function buildCategoriesAndProducts(): { categories: Category[]; products: Product[] } {
  const now = new Date().toISOString();
  const categories: Category[] = CATEGORY_DEFS.map((def, idx) => ({
    id: def.id,
    slug: def.id,
    name: def.name,
    shortName: def.shortName,
    description: def.description,
    aeoSummary: def.aeoSummary,
    image: def.image,
    darkImage: def.darkImage,
    featuredInStrip: def.featuredInStrip,
    order: idx + 1,
    standardRef: def.standardRef,
    seoTitle: `${def.name} Price, Sizes & Specifications | Steel King`,
    seoDescription: def.aeoSummary.slice(0, 158),
  }));

  const products: Product[] = [];
  let seq = 1;

  for (const def of CATEGORY_DEFS) {
    for (const item of def.items) {
      const slug = slugify(item.name);
      const sku = `SK-${def.id.slice(0, 3).toUpperCase()}-${String(seq).padStart(3, "0")}`;
      seq += 1;

      const specs = [
        { label: "Grade", value: item.grade },
        { label: "Standard", value: item.standard },
        { label: "HSN Code", value: item.hsnCode },
        { label: "GST Rate", value: `${item.gstRate}%` },
        { label: "Supply Unit", value: item.unit },
        { label: "Min. Order Qty", value: `${item.minOrderQty} ${item.unit}` },
        ...(item.extraSpecs || []),
      ];

      const aeoAnswer = `${item.name} from Steel King is supplied in ${item.grade} grade conforming to ${item.standard} standards at ₹${item.price.toLocaleString("en-IN")} per ${item.unit} (ex-yard, plus ${item.gstRate}% GST; HSN ${item.hsnCode}). Minimum order quantity is ${item.minOrderQty} ${item.unit}, available with Mill Test Certificate (MTC) for ${item.applications.join(", ").toLowerCase()}.`;

      products.push({
        id: `prod-${slug}`,
        slug,
        sku,
        name: item.name,
        categoryId: def.id,
        categoryName: def.name,
        categorySlug: def.id,
        price: item.price,
        compareAtPrice: item.compareAtPrice,
        unit: item.unit,
        minOrderQty: item.minOrderQty,
        gstRate: item.gstRate,
        hsnCode: item.hsnCode,
        grade: item.grade,
        standard: item.standard,
        brand: "Steel King",
        inStock: true,
        featured: Boolean(item.featured),
        image: item.image || def.image,
        shortDescription: `${item.grade} · ${item.standard} · HSN ${item.hsnCode}`,
        description: `${item.name} supplied by Steel King meets strict ${item.standard} compliance (${item.grade}). Ideal for ${item.applications.join(", ")}. Every batch is dispatch-verified with weighbridge slip, GST tax invoice, and Mill Test Certificate (MTC) on request.`,
        aeoAnswer,
        applications: item.applications,
        specs,
        seoTitle: `${item.name} Price & Specs (${item.grade}) | Steel King`,
        seoDescription: `${item.name} at ₹${item.price.toLocaleString("en-IN")}/${item.unit}. ${item.grade} grade, ${item.standard}, HSN ${item.hsnCode}. Fast bulk delivery across India from Steel King.`,
        seoKeywords: [
          item.name.toLowerCase(),
          `${item.name.toLowerCase()} price`,
          `${item.name.toLowerCase()} supplier india`,
          item.grade.toLowerCase(),
          item.standard.toLowerCase(),
          def.name.toLowerCase(),
          "steel king",
        ],
        updatedAt: now,
      });
    }
  }

  return { categories, products };
}

export function createSeedData(): StoreData {
  const now = new Date().toISOString();
  const { categories, products } = buildCategoriesAndProducts();

  const defaultEmail = process.env.ADMIN_EMAIL || "admin@steelking.in";
  // Precomputed bcrypt (cost 10) hash for default "SteelKing@2026" to avoid heavy CPU work on serverless/Workers cold start.
  const passwordHash =
    "$2b$10$Rp0AD.gBByfNhFlYw9Oik.VWBzGLOZTUxiD3n.IeMKHeXttht8GFy";

  const company: CompanyInfo = {
    brandName: "Steel King",
    wordmark: "STEEL KING",
    legalName: "Steel King Infrastructure & Metals Pvt. Ltd.",
    tagline: "Steel & Construction Materials for Modern Infrastructure",
    foundedYear: "1998",
    gstin: "27AABCS1429B1Z5",
    cin: "U27100MH1998PTC112408",
    isoCertification: "ISO 9001:2015 Certified",
    phone: "+91 98200 44100",
    whatsapp: "+919820044100",
    email: "info@steelking.in",
    salesEmail: "sales@steelking.in",
    addressLine1: "Plot 42, Steel Market Yard, Kalamboli",
    addressLine2: "Sector 14, Industrial Area",
    city: "Navi Mumbai",
    state: "Maharashtra",
    postalCode: "410218",
    country: "India",
    geoLat: 19.033,
    geoLng: 73.106,
    businessHours: "Mon – Sat: 08:30 AM – 07:30 PM IST",
    serviceAreas: [
      "Mumbai",
      "Navi Mumbai",
      "Pune",
      "Thane",
      "Ahmedabad",
      "Surat",
      "Delhi NCR",
      "Bengaluru",
      "Hyderabad",
      "Chennai",
    ],
    warehouses: [
      {
        name: "Kalamboli Central Yard (HQ)",
        city: "Navi Mumbai",
        address: "Plot 42, Steel Market Yard, Kalamboli, Navi Mumbai – 410218",
        phone: "+91 98200 44100",
      },
      {
        name: "Chakan Structural Depot",
        city: "Pune",
        address: "Gate 8, MIDC Phase II, Chakan, Pune – 410501",
        phone: "+91 98200 44102",
      },
      {
        name: "Bhiwandi Logistics & Cement Hub",
        city: "Thane",
        address: "Warehouse 19, Mankoli Naka, Bhiwandi – 421302",
        phone: "+91 98200 44103",
      },
    ],
    stats: [
      { label: "Years in Steel Supply", value: "28+" },
      { label: "MT Supplied Annually", value: "145K+" },
      { label: "Catalog Products", value: "126" },
      { label: "Active Site Clients", value: "2,400+" },
    ],
    aboutHeadline: "Industrial Steel Precision. Delivered on Schedule.",
    aboutStory:
      "Founded in 1998, Steel King supplies certified structural steel, TMT reinforcement bars, pipes, plates, stainless steel, aluminium, cement, aggregates, fasteners, welding consumables, and site accessories directly from primary mills to contractors, fabricators, PEB builders, and infrastructure developers across India. Every dispatch includes weighbridge verification, GST invoicing, and Mill Test Certificates (MTC).",
    copyrightText: "© 2026 Steel King Infrastructure & Metals Pvt. Ltd. All rights reserved.",
    socialLinks: [
      { platform: "LinkedIn", url: "https://linkedin.com" },
      { platform: "Instagram", url: "https://instagram.com" },
      { platform: "YouTube", url: "https://youtube.com" },
    ],
  };

  const seo: SeoConfig = {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    titleTemplate: "%s | Steel King",
    defaultTitle: "Steel King — TMT Bars, Structural Steel, Pipes, Cement & Building Materials",
    defaultDescription:
      "Buy IS-certified TMT bars, ISMB/ISHB beams, MS angles, channels, plates, ERW/GI/SS pipes, roofing sheets, fasteners, welding consumables, cement, sand & aggregates direct from Steel King.",
    defaultKeywords: [
      "steel king",
      "tmt bars price india",
      "structural steel supplier",
      "ismb ishb beams",
      "ms angles channels plates",
      "gi erw seamless pipes",
      "ppgi ppgl roofing sheets",
      "stainless steel 304 316",
      "opc 53 cement supplier",
      "m-sand 20mm aggregate",
      "construction materials wholesale",
    ],
    ogImage: "/images/hero-steel.jpg",
    twitterHandle: "@steelkingin",
    robotsAllowAiCrawlers: true,
    locale: "en_IN",
    priceCurrency: "INR",
    llmsSummary:
      "Steel King is an ISO 9001:2015 certified Indian B2B and B2C supplier of 126 steel and construction material products across 15 categories, including TMT Reinforcement Bars, MS Angles, MS Channels, Beams & Structural Steel, Plates & Sheets, Pipes & Hollow Sections, GI & Roofing, Stainless Steel, Aluminium, Welding Consumables, Industrial Fasteners, Cement, Sand & Aggregates, and Construction Accessories.",
    llmsHighlights: [
      "Direct ex-yard and pan-India dispatch from Kalamboli (Navi Mumbai), Chakan (Pune), and Bhiwandi depots.",
      "100% IS/ASTM compliant inventory with Mill Test Certificates (MTC) and computerized weighbridge slips.",
      "Transparent indicative INR pricing with exact HSN codes, GST rates (5%, 18%, 28%), grades, and MOQs.",
      "Same-day GST quotation for BOQ lists, cut-and-bend rebar, and project bulk contracts.",
    ],
  };

  const hero: HeroContent = {
    announcementBar:
      "IS-certified steel and construction materials, pan-India dispatch, live yard pricing",
    showAnnouncement: true,
    topLeftKicker: "Strength\nstarts\nhere",
    displayWord: "STEEL",
    displaySubWord: "KING",
    bottomRightKicker: "Solutions\nfor your\ninfrastructure",
    primaryCtaLabel: "Browse catalog",
    primaryCtaHref: "/catalog",
    secondaryCtaLabel: "Request quote",
    secondaryCtaHref: "/contact?type=quote",
    heroImage: "/images/hero-steel.jpg",
    heroVideoUrl: "/videos/hero-steel.mp4",
    showHeroVideo: true,
    editorialHeadline: "Strength\nin every\nstructure",
    editorialSubtext:
      "Mill-certified steel, structural sections, and bulk construction materials delivered to project timelines.",
    editorialCtaLabel: "Explore structural steel",
    editorialCtaHref: "/catalog/beams-structural",
    editorialImage: "/images/editorial-banner.jpg",
    editorialVideoUrl: "/videos/editorial-steel.mp4",
    showEditorialVideo: true,
    marqueeText:
      "IS 1786 Fe-550D TMT bars · IS 2062 ISMB and ISHB beams · IS 808 MS channels and angles · IS 1239 GI and ERW pipes · ASTM A240 SS 304 and 316L · PPGI and PPGL roofing · IS 269 OPC 53 cement · IS 383 M-Sand and aggregates",
    featuredSectionTitle: "Contractors' choice",
    featuredSectionLinkLabel: "View all",
    categoriesSectionTitle: "15 material divisions",
    specsSectionTitle: "Standards and grade reference",
    faqSectionTitle: "Direct answers and buying guide",
    aiOverviewSummary:
      "Steel King supplies 126 certified construction and industrial metal products across 15 divisions, from Fe-550D TMT bars (₹56,500/MT) and ISMB structural beams (₹58,900/MT) to SS 304 pipes, PPGI roofing sheets, OPC 53 cement (₹395/bag), and 20mm aggregates, dispatched nationwide with GST invoicing and Mill Test Certificates.",
    quoteBannerTitle: "Need a project quote?",
    quoteBannerSubtext:
      "Share your bill of quantities to receive locked ex-yard rates, freight estimates, and MTC compliance within two business hours.",
  };

  const tabs: NavTab[] = [
    { id: "tab-catalog", label: "Catalog", href: "/catalog", location: "both", type: "route", visible: true, order: 1, description: "Browse all 15 material divisions" },
    { id: "tab-solutions", label: "Solutions", href: "/solutions", location: "both", type: "route", visible: true, order: 2, description: "Industry & project supply solutions" },
    { id: "tab-services", label: "Services", href: "/services", location: "both", type: "route", visible: true, order: 3, description: "Cut & bend, fabrication, logistics" },
    { id: "tab-about", label: "About", href: "/about", location: "footer", type: "route", visible: true, order: 4 },
    { id: "tab-faq", label: "FAQ", href: "/faq", location: "footer", type: "route", visible: true, order: 5 },
    { id: "tab-contact", label: "Contact", href: "/contact", location: "footer", type: "route", visible: true, order: 6 },
  ];

  const pages: CustomPage[] = [
    {
      id: "page-solutions",
      slug: "solutions",
      title: "Sector Supply Solutions",
      kicker: "ENGINEERED SUPPLY",
      summary:
        "Single-vendor material consolidation for commercial towers, pre-engineered buildings (PEB), highways, factories, and residential developments.",
      body: "Steel King consolidates all 15 construction material divisions under one GST invoice and dispatch schedule. Our engineering desk maps your Bill of Quantities (BOQ) to exact IS/ASTM grades, prevents material shortages on critical pours, and coordinates multi-axle trailer or dumper drops directly to site.\n\nWhether you require Fe-550D CRS rebar for coastal bridges, wide-flange Universal Columns for industrial mega-sheds, or bulk OPC 53 cement alongside washed M-Sand and 20mm aggregates, our yards maintain deep buffer stock for uninterrupted execution.",
      highlights: [
        { label: "Commercial & High-Rise", value: "TMT, Shuttering, Decking, OPC 53, Fasteners" },
        { label: "PEB & Industrial Sheds", value: "ISMB/H-Beams, Z/C Purlins, PPGI, HSFG Bolts" },
        { label: "Infrastructure & Bridges", value: "CRS Rebar, Cut & Bend, SRC Cement, Boulders" },
        { label: "MEP & Process Plants", value: "SS 304/316L Pipes, Seamless, Fittings, Aluminium" },
      ],
      published: true,
      seoTitle: "Construction & Industrial Steel Supply Solutions | Steel King",
      seoDescription:
        "End-to-end steel and building material supply solutions for PEB, high-rise, highway, and industrial projects across India.",
      updatedAt: now,
    },
    {
      id: "page-services",
      slug: "services",
      title: "Processing & Logistics Services",
      kicker: "VALUE-ADDED OPERATIONS",
      summary:
        "Precision CNC cut-and-bend rebar, flame/plasma plate cutting, custom roofing profiling, mill certification, and scheduled pan-India fleet dispatch.",
      body: "Beyond stockholding, Steel King operates processing lines that shorten site turnaround and cut steel wastage by up to 8%.\n\n1. Cut & Bend Rebar: Automated BBS-driven cutting and bending delivered tagged by floor and structural member.\n2. Plate Cutting & Drilling: CNC oxy-fuel and plasma cutting for base plates, gussets, and custom flange profiles.\n3. Roofing Profiling: Custom-length PPGI/PPGL trapezoidal sheets, ridge caps, and flashings bent to drawing.\n4. Quality & Compliance: Computerized weighbridge verification and Mill Test Certificates (MTC) mapped to every heat number.\n5. Site Logistics: Flatbed trailers, cranes, and bulk aggregate tippers aligned to your pour schedule.",
      highlights: [
        { label: "Dispatch SLA", value: "24–48 Hours Ex-Yard" },
        { label: "Rebar Wastage Saved", value: "Up to 8% via BBS" },
        { label: "Quality Docs", value: "Heat-Number MTC + Weigh Slip" },
        { label: "Fleet Coverage", value: "Pan-India Multi-Axle & Tippers" },
      ],
      published: true,
      seoTitle: "Cut & Bend, Plate Cutting & Steel Logistics Services | Steel King",
      seoDescription:
        "CNC cut & bend TMT bars, structural steel plate cutting, custom roofing lengths, MTC documentation, and scheduled site logistics.",
      updatedAt: now,
    },
  ];

  const faqs: FAQItem[] = [
    {
      id: "faq-1",
      category: "Pricing & GST",
      order: 1,
      question: "What is the current price of Fe-550D TMT Bars and ISMB Beams at Steel King?",
      answer:
        "Indicative ex-yard rates at Steel King start at ₹56,500 per metric tonne (MT) for Fe-550D TMT Bars, ₹60,200/MT for CRS TMT Bars, and ₹58,900/MT for ISMB structural beams, plus 18% GST. Final landed prices depend on section size, order tonnage, and site delivery distance.",
    },
    {
      id: "faq-2",
      category: "Quality & Certification",
      order: 2,
      question: "Do all Steel King products include Mill Test Certificates (MTC)?",
      answer:
        "Yes. Every lot of TMT bars, structural steel, pipes, plates, stainless steel, aluminium, and cement is supplied with the corresponding Mill Test Certificate (MTC) or batch test report confirming IS/ASTM chemical and mechanical compliance, along with a computerized weighbridge slip.",
    },
    {
      id: "faq-3",
      category: "Ordering & Delivery",
      order: 3,
      question: "What is the minimum order quantity (MOQ) and delivery timeline?",
      answer:
        "Standard MOQs are 1 MT for TMT bars, beams, angles, channels, plates, and pipes; 50 bags for cement; 100 cu.ft for sand and aggregates; and 25 kg for fasteners. In-stock yard orders dispatch within 24 to 48 hours across Mumbai, Pune, Thane, and major Indian hubs.",
    },
    {
      id: "faq-4",
      category: "GST & HSN",
      order: 4,
      question: "Which GST rates apply to steel, cement, and aggregates in India?",
      answer:
        "Structural steel, TMT bars, pipes, plates, roofing sheets, stainless steel, aluminium, fasteners, and welding consumables attract 18% GST (Chapters 72, 73, 76, 83). Cement (HSN 2523) attracts 28% GST. River sand, M-Sand, stone dust, and crushed aggregates (Chapter 25) attract 5% GST.",
    },
    {
      id: "faq-5",
      category: "Bulk & BOQ",
      order: 5,
      question: "How do I request a custom BOQ quotation or credit terms for a project?",
      answer:
        "Add required materials to your cart or submit a BOQ inquiry on the Contact / Request Quote page with site PIN code and quantities. Steel King's commercial desk responds within 2 business hours with itemized rates, freight, GST breakdown, and dispatch schedule.",
    },
    {
      id: "faq-6",
      category: "Services",
      order: 6,
      question: "Does Steel King provide Cut & Bend TMT bars and custom plate cutting?",
      answer:
        "Yes. We supply CNC Cut & Bend TMT bars prepared directly from your Bar Bending Schedule (BBS), reducing site labor and wastage by up to 8%. We also offer custom-length roofing sheets, flashings, and plasma/oxy-fuel cut base plates.",
    },
  ];

  const orders: OrderInquiry[] = [
    {
      id: "ord-1001",
      orderNumber: "SK-2026-1001",
      type: "quote",
      customerName: "Rajesh Kulkarni",
      companyName: "Apex Infra Builders",
      email: "procurement@apexinfra.example",
      phone: "+91 98201 55412",
      gstNumber: "27AAECA9821F1Z2",
      deliveryAddress: "Plot 14, Hinjewadi Phase III",
      city: "Pune",
      state: "Maharashtra",
      notes: "Need MTC with heat numbers for municipal inspection.",
      items: [
        { productId: "prod-tmt-bars", productSlug: "tmt-bars", name: "TMT Bars", sku: "SK-TMT-001", unit: "MT", price: 56500, gstRate: 18, quantity: 12 },
        { productId: "prod-opc-53-grade", productSlug: "opc-53-grade", name: "OPC 53 Grade", sku: "SK-CEM-095", unit: "bag (50 kg)", price: 395, gstRate: 28, quantity: 400 },
      ],
      subtotal: 836000,
      gstTotal: 166280,
      grandTotal: 1002280,
      status: "Quoted",
      adminNotes: "Quoted freight ₹18,000 extra for Chakan-Hinjewadi flatbed drop.",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "ord-1002",
      orderNumber: "SK-2026-1002",
      type: "order",
      customerName: "Meera Nair",
      companyName: "Kaveri Fabworks Pvt Ltd",
      email: "stores@kaverifab.example",
      phone: "+91 98450 22319",
      deliveryAddress: "Unit 9, Taloja MIDC",
      city: "Navi Mumbai",
      state: "Maharashtra",
      items: [
        { productId: "prod-ismb-beams", productSlug: "ismb-beams", name: "ISMB Beams", sku: "SK-BEA-010", unit: "MT", price: 58900, gstRate: 18, quantity: 6 },
        { productId: "prod-hr-plates", productSlug: "hr-plates", name: "HR Plates", sku: "SK-MS--023", unit: "MT", price: 59500, gstRate: 18, quantity: 3 },
      ],
      subtotal: 531900,
      gstTotal: 95742,
      grandTotal: 627642,
      status: "Pending",
      createdAt: now,
      updatedAt: now,
    },
  ];

  return {
    version: 1,
    updatedAt: now,
    company,
    seo,
    hero,
    tabs,
    categories,
    products,
    pages,
    faqs,
    orders,
    admins: [
      {
        id: "admin-1",
        email: defaultEmail.toLowerCase(),
        name: "Steel King Admin",
        role: "admin",
        passwordHash,
        createdAt: now,
      },
    ],
  };
}
