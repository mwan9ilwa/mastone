import type {
  About,
  Brand,
  Company,
  HeroSlide,
  Industry,
  ProductCategory,
  Service,
  ShowcaseItem,
  SiteContent,
  Testimonial,
} from "./schema";

const company: Company = {
  name: "Mastone Investments Ltd",
  tagline: "Must be one, must to be number one",
  phone: "+260 979 106 666",
  secondaryPhone: "+260 972 249 991",
  whatsapp: "260979106666",
  email: "mastoneinvestmentltd@gmail.com",
  facebook: "Mastone Investment Ltd",
  facebookUrl: "https://www.facebook.com/profile.php?id=61563650946243",
  mapUrl: "https://maps.app.goo.gl/55tMjaUgdmNadWfS8",
  mapLocation: "-15.313664923088071, 28.232506509793637",
  address: ["Plot No. 24603, along 7070 Road", "Chibombo District, Lusaka, Zambia"],
};

const heroSlides: HeroSlide[] = [
  {
    eyebrow: "Official SUNWARD Supplier",
    title: ["Machines Built", "To Move Mountains"],
    text: "High-performance loaders, excavators and drill rigs for construction and mining across Zambia — backed by genuine parts and expert support.",
    image: "/images/hero-loader.png",
    kind: "photo",
  },
  {
    eyebrow: "Established 2025 · Lusaka, Zambia",
    title: ["Your Partner In", "Equipment & Power"],
    text: "An integrated provider of machinery, power systems, commercial vehicles and after-sales service designed to keep your operations moving.",
    image: "/images/sunward-facility.png",
    kind: "photo",
  },
  {
    eyebrow: "YTO Tractors",
    title: ["Power The", "Harvest Season"],
    text: "Rugged, fuel-efficient YTO tractors from 60 to 300 hp — engineered for African soils and long working days.",
    image: "/images/products/tractor-elp3004.png",
    secondaryImage: "/images/products/tractor-ex1054.png",
    kind: "product",
    backdropWord: "Agriculture",
  },
  {
    eyebrow: "WEICHAI Diesel Generators",
    title: ["Power That", "Never Stops"],
    text: "Diesel generator sets from 41 kVA to 1,250 kVA, plus WEICHAI and SINOTRUK HOWO trucks to keep your business moving.",
    image: "/images/products/genset-weichai.png",
    secondaryImage: "/images/products/howo-truck.png",
    kind: "product",
    backdropWord: "Power",
  },
];

/** Shorthand for spec tables: [label, value] pairs. */
const specs = (...rows: [string, string][]) => rows.map(([label, value]) => ({ label, value }));

const productCategories: ProductCategory[] = [
  {
    id: "mining-construction",
    slug: "mining-and-construction-equipment",
    label: "Mining & Construction Equipment",
    blurb: "SUNWARD hydraulic excavators (21 to 94 tonnes), wheel loaders, mini loaders and surface rock drilling rigs for construction, quarrying and mining across Zambia.",
    seoTitle: "SUNWARD Excavators, Loaders & Drill Rigs in Zambia",
    overview:
      "Mastone Investments is an authorized supplier of **SUNWARD** heavy machinery in Zambia, serving contractors, quarries and mines in Lusaka, Chibombo, the Copperbelt and nationwide.\n\nFrom 21-tonne construction excavators to 94-tonne mining excavators, 5-tonne wheel loaders and surface DTH rock drilling rigs, every machine is supported with commissioning guidance, genuine spare parts, premium engine oils and scheduled maintenance.",
    faqs: [
      {
        question: "Do you supply SUNWARD spare parts and maintenance in Zambia?",
        answer:
          "Yes. Mastone Investments supplies genuine SUNWARD spare parts, filters, engine oils and ongoing technical support and maintenance for machines operating across Zambia.",
      },
      {
        question: "Which mining and construction sites do you deliver to?",
        answer:
          "From our Chibombo yard near Lusaka, we arrange delivery and technical handover for sites in Lusaka, Central Province, the Copperbelt, North-Western Province and across Zambia.",
      },
      {
        question: "How do I choose the right SUNWARD excavator or loader size?",
        answer:
          "Message our sales engineers on WhatsApp or call us with your material type, target daily output and site conditions, and we will recommend the best-matched model and quotation.",
      },
    ],
    products: [
      {
        name: "SWE210",
        slug: "sunward-swe210",
        models: "Hydraulic excavator",
        image: "/images/products/excavator.png",
        brand: "SUNWARD",
        seoTitle: "SUNWARD SWE210 21-Tonne Excavator in Zambia",
        seoDescription:
          "SUNWARD SWE210 21.8-tonne hydraulic excavator for sale in Zambia: 1 m³ bucket, Isuzu 6BG1 engine (113.2 kW). Genuine SUNWARD parts & support from Mastone.",
        overview:
          "The **SUNWARD SWE210** is a versatile 21.8-tonne hydraulic excavator engineered for everyday civil construction, road building, trenching, drainage and general earthworks across Zambia. Equipped with a **1 m³ bucket** and a proven **Isuzu 6BG1** direct-injection diesel engine delivering **113.2 kW at 2,100 rpm**, it offers dependable digging force and straightforward servicing on both urban Lusaka sites and remote provincial projects.\n\nIts GB II direct-injection fuel system makes the SWE210 well suited to local operating conditions where fuel quality and uptime matter. Contractors value the 21-tonne class for balancing low transport weight on standard low-beds with high daily production for foundation excavation, borrow-pit loading and pipe laying.\n\nAs an authorized SUNWARD supplier based in Chibombo near Lusaka, **Mastone Investments** supports every SWE210 with technical commissioning, genuine SUNWARD spare parts, filters, premium engine oils and scheduled maintenance nationwide.",
        specs: specs(
          ["Operating weight", "21,800 kg"],
          ["Bucket capacity", "1 m³"],
          ["Engine", "Isuzu 6BG1"],
          ["Rated power", "113.2 kW @ 2100 rpm"],
          ["Emission", "GB II (direct injection)"]
        ),
        faqs: [
          {
            question: "What projects is the SUNWARD SWE210 best suited for in Zambia?",
            answer:
              "At 21,800 kg with a 1 m³ bucket, the SWE210 is ideal for road construction, building foundations, utility trenching, municipal drainage and medium-scale earthmoving.",
          },
          {
            question: "Does Mastone supply spare parts for the SWE210 and its Isuzu 6BG1 engine?",
            answer:
              "Yes. Mastone Investments supplies genuine SUNWARD wear parts, hydraulic components, filters, engine oils and technical servicing across Zambia.",
          },
        ],
      },
      {
        name: "SWE375F",
        slug: "sunward-swe375f",
        models: "Hydraulic excavator",
        image: "/images/products/excavator.png",
        brand: "SUNWARD",
        seoTitle: "SUNWARD SWE375F 37.5t Excavator in Zambia",
        seoDescription:
          "SUNWARD SWE375F 37.5-tonne hydraulic excavator for sale in Zambia: 1.8 m³ bucket, Isuzu 6HK1 common-rail engine (212 kW). Supplied with parts by Mastone.",
        overview:
          "Built for heavy civil engineering, bulk earthmoving and quarry loading, the **SUNWARD SWE375F** pairs a **37,500 kg** operating weight with a **1.8 m³ bucket** for rapid truck-loading cycles. Power comes from an **Isuzu 6HK1** GB III common-rail engine producing **212 kW at 2,000 rpm**, giving operators smooth hydraulic response and efficient fuel consumption during long shifts.\n\nFor Zambian contractors upgrading from 20-tonne excavators to handle highway corridors, dam walls, aggregate quarries or overburden stripping, the SWE375F delivers significantly higher hourly tonnage while maintaining stable undercarriage traction in tough ground.\n\nSupplied through **Mastone Investments** in Lusaka/Chibombo, every SUNWARD SWE375F is backed by genuine spare parts sourcing, high-grade lubricants, operator guidance and responsive after-sales maintenance across Zambia.",
        specs: specs(
          ["Operating weight", "37,500 kg"],
          ["Bucket capacity", "1.8 m³"],
          ["Engine", "Isuzu 6HK1"],
          ["Rated power", "212 kW @ 2000 rpm"],
          ["Emission", "GB III (common rail injection)"]
        ),
        faqs: [
          {
            question: "How does the SWE375F compare to the SWE385F Standard?",
            answer:
              "Both sit in the 37.5-tonne, 1.8 m³ class. The SWE375F runs an Isuzu 6HK1 GB III common-rail engine (212 kW), whereas the SWE385F uses a Cummins 6LTAA8.9 direct-injection engine (241 kW).",
          },
          {
            question: "Can you deliver the SWE375F to sites outside Lusaka?",
            answer:
              "Yes. We arrange delivery and technical handover for contractors and quarries in Lusaka, Central Province, the Copperbelt and nationwide.",
          },
        ],
      },
      {
        name: "SWE385F Standard",
        slug: "sunward-swe385f-standard",
        models: "Hydraulic excavator",
        image: "/images/products/excavator.png",
        brand: "SUNWARD",
        seoTitle: "SUNWARD SWE385F 37.5t Cummins Excavator Zambia",
        seoDescription:
          "SUNWARD SWE385F Standard excavator for sale in Zambia: 37,500 kg, 1.8 m³ bucket, Cummins 6LTAA8.9 direct-injection engine (241 kW). Get a quote from Mastone.",
        overview:
          "The **SUNWARD SWE385F Standard** combines a **37,500 kg** structural frame and **1.8 m³ bucket** with a high-output **Cummins 6LTAA8.9** diesel engine rated at **241 kW at 2,000 rpm**. Designed for demanding civil works, quarry extraction and bulk loading, its GB II direct-injection fuel system is prized across Africa for durability and straightforward field maintenance.\n\nWith extra engine reserve compared to standard 37-tonne machines, the SWE385F Standard sustains fast swing and boom speeds when loading heavy tipper trucks in dense laterite, gravel and blasted rock across Lusaka, Central Province and the Copperbelt.\n\n**Mastone Investments** supplies the SUNWARD SWE385F Standard with genuine SUNWARD spare parts, lubricants and ongoing technical support from our Chibombo base, helping contractors minimise downtime throughout multi-year projects.",
        specs: specs(
          ["Operating weight", "37,500 kg"],
          ["Bucket capacity", "1.8 m³"],
          ["Engine", "Cummins 6LTAA8.9"],
          ["Rated power", "241 kW @ 2000 rpm"],
          ["Emission", "GB II (direct injection)"]
        ),
        faqs: [
          {
            question: "Why choose the Cummins-powered SWE385F Standard?",
            answer:
              "Its Cummins 6LTAA8.9 GB II direct-injection engine delivers 241 kW with simplified fuel-system servicing, making it a strong choice for remote sites across Zambia.",
          },
          {
            question: "How do I request a quotation for the SWE385F Standard?",
            answer:
              "Click the WhatsApp or phone button on this page to request current pricing, delivery lead times and configuration details from our sales team.",
          },
        ],
      },
      {
        name: "SWE385F Africa Mining",
        slug: "sunward-swe385f-africa-mining",
        models: "Mining excavator",
        image: "/images/products/excavator.png",
        brand: "SUNWARD",
        enquiryPhone: "+260 972 249 991",
        seoTitle: "SUNWARD SWE385F Africa Mining Excavator Zambia",
        seoDescription:
          "SUNWARD SWE385F Africa Mining 38.5t excavator for sale in Zambia: 1.8 m³ bucket, Cummins 6LTAA8.9 (241 kW). Built for mines & quarries; supplied by Mastone.",
        overview:
          "Purpose-configured for tough African mining and quarry conditions, the **SUNWARD SWE385F Africa Mining** steps up to a **38,500 kg** operating weight with reinforced mining structures while retaining the high-torque **Cummins 6LTAA8.9** direct-injection engine (**241 kW at 2,000 rpm**) and a **1.8 m³ bucket**.\n\nIdeal for copper, manganese, limestone and aggregate operations on the Copperbelt, North-Western Province and Lusaka quarry belt, this Africa Mining edition is built to handle continuous rock digging, breaker work and abrasive overburden with reliable cooling and rugged fuel tolerance.\n\n**Mastone Investments** supplies the SWE385F Africa Mining with dedicated mining enquiry support, genuine SUNWARD parts, premium engine oils and field maintenance assistance so your pit stays productive shift after shift.",
        specs: specs(
          ["Operating weight", "38,500 kg"],
          ["Bucket capacity", "1.8 m³"],
          ["Engine", "Cummins 6LTAA8.9"],
          ["Rated power", "241 kW @ 2000 rpm"],
          ["Emission", "GB II (direct injection)"]
        ),
        faqs: [
          {
            question: "What is the difference between SWE385F Standard and Africa Mining?",
            answer:
              "The Africa Mining specification increases operating weight to 38,500 kg for heavier-duty structural reinforcement suited to abrasive rock, quarrying and mining shifts.",
          },
          {
            question: "Do you support mining sites on the Copperbelt and North-Western Province?",
            answer:
              "Yes. Contact our mining equipment line directly for pricing, site delivery, spare parts stocking and maintenance support across Zambia's mining regions.",
          },
        ],
      },
      {
        name: "SWE600F",
        slug: "sunward-swe600f",
        models: "Large hydraulic excavator",
        image: "/images/products/excavator.png",
        brand: "SUNWARD",
        seoTitle: "SUNWARD SWE600F 53-Tonne Excavator in Zambia",
        seoDescription:
          "SUNWARD SWE600F 52.8-tonne large excavator for sale in Zambia: 3.2 m³ bucket, Isuzu GH-6WG1 engine (348 kW). Heavy mining & quarry support from Mastone.",
        overview:
          "The **SUNWARD SWE600F** is a high-production **52,800 kg** hydraulic excavator engineered for large quarries, open-pit mining and major bulk-earthmoving contracts in Zambia. Driven by an **Isuzu GH-6WG1** GB III common-rail engine delivering **348 kW at 1,800 rpm** and paired with a **3.2 m³ bucket**, it fills heavy haul trucks in fewer passes to drive down cost per tonne.\n\nDesigned for sustained high-output loading in hard rock and heavy overburden, the SWE600F offers strong breakout force, responsive swing torque and operator comfort for extended multi-shift schedules.\n\nThrough **Mastone Investments**, an authorized SUNWARD supplier in Zambia, buyers receive technical sizing guidance, genuine SUNWARD spare parts supply, lubricants and long-term after-sales service from commissioning onwards.",
        specs: specs(
          ["Operating weight", "52,800 kg"],
          ["Bucket capacity", "3.2 m³"],
          ["Engine", "Isuzu GH-6WG1"],
          ["Rated power", "348 kW @ 1800 rpm"],
          ["Emission", "GB III (common rail injection)"]
        ),
        faqs: [
          {
            question: "What haul trucks pair well with the SUNWARD SWE600F?",
            answer:
              "With a 3.2 m³ bucket and 52.8-tonne operating weight, the SWE600F efficiently loads heavy mining tippers and rigid or articulated dump trucks in quarry and pit operations.",
          },
          {
            question: "Can Mastone assist with commissioning and parts planning?",
            answer:
              "Yes. Our technical team helps plan initial service kits, genuine spare parts and scheduled maintenance to maximise availability on site.",
          },
        ],
      },
      {
        name: "SWE950E-3H",
        slug: "sunward-swe950e-3h",
        models: "Mining excavator",
        image: "/images/products/excavator.png",
        brand: "SUNWARD",
        enquiryPhone: "+260 972 249 991",
        seoTitle: "SUNWARD SWE950E-3H 94t Mining Excavator Zambia",
        seoDescription:
          "SUNWARD SWE950E-3H 93.8-tonne mining excavator for sale in Zambia: 6.5 m³ bucket, Volvo Penta TAD1643VE-B (565 kW). Enquire with Mastone Investments.",
        overview:
          "At **93,800 kg** with a massive **6.5 m³ bucket**, the **SUNWARD SWE950E-3H** is Mastone's flagship production excavator for large-scale open-pit mining and major quarry benches in Zambia. Powered by a **Volvo Penta TAD1643VE-B** GB III common-rail diesel engine producing **565 kW at 1,900 rpm**, it delivers the digging force and cycle speed needed for high-tonnage ore and waste loading.\n\nBuilt for demanding 24/7 mine schedules on the Copperbelt and in North-Western Province, the SWE950E-3H pairs heavy-duty mining structures with reliable power transmission to keep wide-body haul fleets moving continuously.\n\n**Mastone Investments** works closely with mining houses and contractors from specification through handover, providing genuine SUNWARD spare parts planning, premium engine oils and ongoing technical after-sales support.",
        specs: specs(
          ["Operating weight", "93,800 kg"],
          ["Bucket capacity", "6.5 m³"],
          ["Engine", "Volvo Penta TAD1643VE-B"],
          ["Rated power", "565 kW @ 1900 rpm"],
          ["Emission", "GB III (common rail injection)"]
        ),
        faqs: [
          {
            question: "What engine powers the SUNWARD SWE950E-3H?",
            answer:
              "It is powered by a Volvo Penta TAD1643VE-B diesel engine rated at 565 kW at 1,900 rpm, paired with a 6.5 m³ mining bucket.",
          },
          {
            question: "How do we request technical specifications and pricing for mining fleets?",
            answer:
              "Reach our mining equipment specialists directly via the WhatsApp or phone buttons on this page for full technical data sheets, delivery schedules and fleet quotes.",
          },
        ],
      },
      {
        name: "SL52W",
        slug: "sunward-sl52w",
        models: "Wheel loader",
        image: "/images/products/loader-sl52w.png",
        brand: "SUNWARD",
        seoTitle: "SUNWARD SL52W 5-Tonne Wheel Loader in Zambia",
        seoDescription:
          "SUNWARD SL52W wheel loader for sale in Zambia: 5,000 kg load capacity, 3 m³ bucket, Weichai WD10G220E21 engine (162 kW). Supplied with parts by Mastone.",
        overview:
          "The **SUNWARD SL52W** is a workhorse 5-tonne wheel loader built for aggregate stockpiles, concrete batching plants, sand quarries, construction yards and mining material handling in Zambia. Weighing **16,800 ± 300 kg**, it combines a **5,000 kg rated load capacity** and **3 m³ bucket** with a proven **Weichai WD10G220E21** direct-injection diesel engine delivering **162 kW at 2,200 rpm**.\n\nBecause both SUNWARD and WEICHAI are core partner brands supported directly by **Mastone Investments**, owners benefit from straightforward maintenance and reliable local access to genuine spare parts, filters and heavy-duty engine oils.\n\nFrom loading tipper trucks along Lusaka's construction corridors to feeding crushers on the Copperbelt, the SL52W offers fast cycle times, strong breakout force and dependable uptime.",
        specs: specs(
          ["Operating weight", "16,800 ± 300 kg"],
          ["Rated load capacity", "5,000 kg"],
          ["Bucket capacity", "3 m³"],
          ["Engine", "Weichai WD10G220E21"],
          ["Rated power", "162 kW @ 2200 rpm"],
          ["Emission", "GB II (direct injection)"]
        ),
        faqs: [
          {
            question: "What is the bucket and lifting capacity of the SUNWARD SL52W?",
            answer:
              "The SL52W has a 3 m³ bucket, a 5,000 kg rated load capacity and an operating weight of 16,800 ± 300 kg, powered by a 162 kW Weichai engine.",
          },
          {
            question: "Are Weichai engine parts and SUNWARD loader parts available through Mastone?",
            answer:
              "Yes. Mastone Investments is an authorized supplier for both SUNWARD and WEICHAI in Zambia, offering genuine parts, lubricants and technical support.",
          },
        ],
      },
      {
        name: "SWDE152B",
        slug: "sunward-swde152b",
        models: "Surface rock drilling rig",
        image: "/images/products/rock-drill.png",
        brand: "SUNWARD",
        enquiryPhone: "+260 972 249 991",
        seoTitle: "SUNWARD SWDE152B Rock Drilling Rig in Zambia",
        seoDescription:
          "SUNWARD SWDE152B surface DTH rock drilling rig for sale in Zambia: 138–165 mm holes up to 36 m depth, Cummins 264 kW engine. Enquire with Mastone.",
        overview:
          "The **SUNWARD SWDE152B** is an integrated surface down-the-hole (DTH) rock drilling rig built for quarry blast-hole drilling, open-pit mining benches and major rock-cut civil works across Zambia. At **22,500 kg**, it is powered by a **Cummins QSL8.9-C360-30** engine rated at **264 kW at 2,100 rpm** with GB II direct injection.\n\nCapable of drilling **138 to 165 mm** blast holes down to a **maximum depth of 36 m (6 × 6 m)** using **5″ or 6″ DTH hammers** and **102 mm drill tubes**, the SWDE152B delivers clean, accurate bench patterns with strong tramming stability on uneven quarry terrain.\n\n**Mastone Investments** supports quarry and mining operators across Lusaka, Central Province, the Copperbelt and nationwide with technical commissioning, genuine SUNWARD spare parts, lubricants and responsive after-sales care.",
        specs: specs(
          ["Operating weight", "22,500 kg"],
          ["Engine", "Cummins QSL8.9-C360-30"],
          ["Rated power", "264 kW @ 2100 rpm"],
          ["Emission", "GB II (direct injection)"],
          ["Hole diameter", "138 – 165 mm"],
          ["DTH hammer", "5″, 6″"],
          ["Drill tube diameter", "102 mm"],
          ["Max hole depth", "36 m (6 × 6 m)"]
        ),
        faqs: [
          {
            question: "What blast-hole sizes and depths can the SUNWARD SWDE152B drill?",
            answer:
              "It drills 138–165 mm diameter holes down to a maximum depth of 36 metres (6 × 6 m) using 5″ or 6″ DTH hammers and 102 mm drill tubes.",
          },
          {
            question: "Does Mastone provide commissioning and spare parts for drilling rigs?",
            answer:
              "Yes. Our technical team supports commissioning, operator guidance, genuine spare parts sourcing and maintenance for quarry and mining sites across Zambia.",
          },
        ],
      },
      {
        name: "Mini Loader",
        slug: "sunward-mini-loader",
        models: "Skid steer series",
        image: "/images/products/mini-loader.png",
        brand: "SUNWARD",
        seoTitle: "SUNWARD Skid Steer Mini Loader in Zambia",
        seoDescription:
          "SUNWARD skid steer mini loaders for sale in Zambia. Compact, agile loaders for construction sites, warehouses, farms and road maintenance. Get a quote.",
        overview:
          "The **SUNWARD Mini Loader** skid-steer series brings compact agility to tight urban building sites, road-patching crews, warehouses, poultry and livestock farms, and landscaping projects across Zambia. Where full-sized wheel loaders cannot manoeuvre, a skid-steer loader turns within its own footprint to load aggregates, clear debris and handle palletised materials efficiently.\n\nDesigned for easy attachment changes and low daily fuel consumption, SUNWARD skid-steer loaders help Zambian contractors and agricultural businesses replace slow manual handling with fast, reliable mechanisation.\n\n**Mastone Investments** supplies SUNWARD mini loaders with technical advice on model sizing and attachments, plus genuine spare parts, engine oils and after-sales maintenance from our Chibombo/Lusaka base.",
        specs: [],
        faqs: [
          {
            question: "Where are SUNWARD skid-steer mini loaders most useful?",
            answer:
              "They excel in confined construction sites, commercial yards, road maintenance, warehouses and farm operations where full-sized loaders cannot manoeuvre.",
          },
          {
            question: "How can I get specifications and pricing for available mini loader models?",
            answer:
              "Message our sales team on WhatsApp or call us with your lifting capacity and attachment needs, and we will share full model brochures and pricing.",
          },
        ],
      },
    ],
  },
  {
    id: "agriculture",
    slug: "agriculture",
    label: "Agriculture",
    blurb: "YTO (Dongfanghong) tractors for every farm size, with YTO spare parts and after-sales service.",
    seoTitle: "YTO Tractors for Sale in Zambia (60–300 HP)",
    overview:
      "Mastone Investments is an authorized supplier of **YTO (Dongfanghong)** 4WD tractors in Zambia — from compact 60 hp utility tractors to heavy-duty 300 hp models built for commercial estates.\n\nWhether you farm in Central Province, Lusaka, Mkushi, Mazabuka or Southern Province, our team helps match tractor horsepower to your implements and backs every unit with genuine YTO spare parts, lubricants and after-sales servicing.",
    faqs: [
      {
        question: "What horsepower range of YTO tractors do you supply in Zambia?",
        answer:
          "We supply YTO 4WD tractors ranging from 60 hp compact utility models up to 300 hp heavy-duty tractors suited to large-scale ploughing, planting and haulage.",
      },
      {
        question: "Are YTO spare parts and servicing available locally?",
        answer:
          "Yes. We supply genuine YTO spare parts, premium engine oils and scheduled maintenance support to keep your tractors working throughout the planting and harvest seasons.",
      },
      {
        question: "How can I get current YTO tractor pricing in Zambia?",
        answer:
          "Contact our sales team on WhatsApp or by phone with the tractor model or horsepower you need for current pricing, stock availability and delivery options.",
      },
    ],
    products: [
      {
        name: "ELP3004",
        slug: "yto-elp3004",
        models: "Heavy-duty 4WD tractor",
        image: "/images/products/tractor-elp3004.png",
        brand: "YTO",
        seoTitle: "YTO ELP3004 300 HP 4WD Tractor in Zambia",
        seoDescription:
          "YTO ELP3004 heavy-duty 4WD tractor for sale in Zambia: 40F+40R gears, 540/1000 rpm PTO, built for large commercial farms. Authorized YTO supplier Mastone.",
        overview:
          "The **YTO ELP3004** is a flagship heavy-duty 4WD tractor built for Zambia's largest commercial farms and agricultural estates across Mkushi, Mazabuka, Chisamba, Chibombo and Central Province. Equipped with a versatile **40F + 40R** gear range, **540 / 1,000 rpm** power take-off and rated engine speed of **2,200 rpm**, it handles wide multi-row planters, heavy subsoilers, large disc harrows and high-capacity grain carts with ease.\n\nWith a substantial **5,935 × 2,760 × 3,350 mm** footprint, the ELP3004 puts power to the ground reliably across tough dry-season land preparation and tight planting windows where covering maximum hectares per day directly protects yield.\n\nAs an authorized **YTO** supplier in Zambia, **Mastone Investments** backs the ELP3004 with commissioning support, genuine YTO spare parts, premium engine oils and responsive after-sales servicing.",
        specs: specs(
          ["Power take-off", "540 / 1000 rpm"],
          ["Gears", "40F + 40R"],
          ["Engine speed", "2200 rpm"],
          ["Dimensions", "5935 × 2760 × 3350 mm"]
        ),
        faqs: [
          {
            question: "What farm size is the YTO ELP3004 designed for?",
            answer:
              "The ELP3004 is designed for large commercial estates and agricultural contractors running heavy primary tillage, deep ripping and wide multi-row planting implements.",
          },
          {
            question: "Does Mastone supply genuine YTO spare parts for the ELP3004?",
            answer:
              "Yes. As an authorized YTO supplier in Zambia, we provide genuine YTO parts, lubricants and technical maintenance support.",
          },
        ],
      },
      {
        name: "ELX 2404",
        slug: "yto-elx-2404",
        models: "Heavy-duty 4WD tractor",
        image: "/images/products/tractor-elp3004.png",
        brand: "YTO",
        seoTitle: "YTO ELX 2404 Heavy-Duty 4WD Tractor Zambia",
        seoDescription:
          "YTO ELX 2404 4WD tractor for sale in Zambia: YTO 6-cylinder turbocharged diesel, 540/1000 PTO, 12F/4R (opt 24F/8R). Genuine YTO parts from Mastone.",
        overview:
          "Engineered for high-output commercial farming in Zambia, the **YTO ELX 2404** pairs a **YTO 6-cylinder turbocharged diesel engine** with full **4WD** traction, a **12F / 4R** transmission (with optional **24F / 8R**), and dual-speed **540 / 1,000 rpm PTO**. Its **5,430 × 2,750 × 3,130 mm** chassis provides the wheelbase stability needed for heavy mounted and trailed implements.\n\nIdeal for maize, soya, wheat and commercial seed-farming blocks in Central, Lusaka and Southern Provinces, the ELX 2404 delivers strong draft force for deep ploughing, discing and heavy land preparation ahead of the rains.\n\n**Mastone Investments** is an authorized YTO supplier serving farmers nationwide from Chibombo/Lusaka, backing every ELX 2404 with genuine YTO spare parts, high-grade lubricants and scheduled after-sales maintenance.",
        specs: specs(
          ["Power take-off", "540 / 1000 rpm"],
          ["Engine", "YTO 6-cylinder air-cooled turbocharged diesel"],
          ["Drive", "4WD"],
          ["Gears", "12F / 4R (optional 24F / 8R)"],
          ["Transmission", "12 + 4 gear shift"],
          ["Dimensions", "5430 × 2750 × 3130 mm"]
        ),
        faqs: [
          {
            question: "Is the YTO ELX 2404 suitable for heavy commercial tillage?",
            answer:
              "Yes. Its 6-cylinder turbocharged YTO diesel engine, 4WD traction and 540/1000 rpm PTO make it well suited for heavy ploughing, subsoiling and large planters.",
          },
          {
            question: "Can I arrange delivery to farms outside Lusaka?",
            answer:
              "Yes. We arrange delivery and handover to commercial farms across Central Province, Mkushi, Southern Province, Copperbelt and nationwide.",
          },
        ],
      },
      {
        name: "E1954",
        slug: "yto-e1954",
        models: "4WD tractor",
        image: "/images/products/tractor-e1954.png",
        brand: "YTO",
        seoTitle: "YTO E1954 4WD Tractor for Sale in Zambia",
        seoDescription:
          "YTO E1954 4WD tractor for sale in Zambia: SC8D215G2 diesel engine, double rear tyres, electro-hydraulic PTO, A/C cab. Authorized YTO supplier Mastone.",
        overview:
          "The **YTO E1954** is a high-traction 4WD commercial tractor built for long planting and tillage days in Zambian heat and dust. Powered by an **SC8D215G2 diesel engine**, it comes equipped with **double rear tyres (16.9-28 / 20.8-38)** for lower soil compaction and superior pulling grip, an **electro-hydraulic PTO clutch** with **540 / 1,000 rpm** output, and a streamlined **air-conditioned cab**.\n\nThose features make the E1954 a popular workhorse for medium-to-large commercial farms running heavy disc harrows, precision planters, boom sprayers and haulage trailers across Central and Southern Zambia.\n\nSupplied by **Mastone Investments**, an authorized YTO supplier in Zambia, the E1954 is backed by genuine YTO parts, lubricants and technical after-sales support to keep your fleet moving during peak farming windows.",
        specs: specs(
          ["Diesel engine", "SC8D215G2"],
          ["PTO clutch", "Electro-hydraulic control"],
          ["Tyre size", "16.9-28 / 20.8-38 (double rear tyres)"],
          ["PTO output speed", "540 / 1000 rpm"],
          ["Cab", "Air-conditioned, streamlined"]
        ),
        faqs: [
          {
            question: "Why do double rear tyres help on the YTO E1954?",
            answer:
              "Double rear tyres increase ground contact for stronger traction during heavy tillage while spreading tractor weight to reduce soil compaction.",
          },
          {
            question: "Does the YTO E1954 come with an air-conditioned cab?",
            answer:
              "Yes. The E1954 features a streamlined, air-conditioned cab designed for operator comfort during long shifts in dusty or hot field conditions.",
          },
        ],
      },
      {
        name: "EX1754",
        slug: "yto-ex1754",
        models: "4WD tractor",
        image: "/images/products/tractor-e1954.png",
        brand: "YTO",
        seoTitle: "YTO EX1754 4WD Tractor for Sale in Zambia",
        seoDescription:
          "YTO EX1754 4WD tractor for sale in Zambia: YTO 6-cylinder engine, 18F+6R transmission, 540/1000 PTO, enclosed A/C cab. Genuine YTO support from Mastone.",
        overview:
          "Combining strong 6-cylinder pulling power with fine speed selection, the **YTO EX1754** features a **YTO 6-cylinder** diesel engine, **4WD** drive, an **18F + 6R transmission**, dual-speed **540 / 1,000 rpm PTO**, and an **enclosed air-conditioned cab**. The 18 forward gears allow operators to dial in optimal ground speed for ripping, discing, planting, fertilising and road transport.\n\nWell matched to emergent commercial farms and established estates in Lusaka, Chibombo, Mkushi, Kabwe and Mazabuka, the EX1754 balances high daily acreage output with comfortable all-day operation.\n\nAs an authorized **YTO** supplier in Zambia, **Mastone Investments** provides technical selection guidance, genuine YTO spare parts, engine oils and after-sales maintenance for every EX1754 we deliver.",
        specs: specs(
          ["Power take-off", "540 / 1000 rpm"],
          ["Engine", "YTO 6-cylinder"],
          ["Drive", "4WD"],
          ["Cab", "Enclosed, air-conditioned"],
          ["Transmission", "18F + 6R"]
        ),
        faqs: [
          {
            question: "What transmission does the YTO EX1754 use?",
            answer:
              "The EX1754 is fitted with an 18F + 6R transmission, giving operators a wide spread of field and transport speeds alongside 540 / 1,000 rpm PTO.",
          },
          {
            question: "How can I check YTO EX1754 price and availability in Zambia?",
            answer:
              "Message our team on WhatsApp or call us for current pricing, stock status and delivery options anywhere in Zambia.",
          },
        ],
      },
      {
        name: "EX1304",
        slug: "yto-ex1304",
        models: "4WD tractor",
        image: "/images/products/tractor-e1954.png",
        brand: "YTO",
        seoTitle: "YTO EX1304 130 HP 4WD Tractor in Zambia",
        seoDescription:
          "YTO EX1304 130 hp (95.6 kW) 4WD tractor for sale in Zambia: YTO 6-cylinder engine, 12+4 gear shift, 540/1000 PTO. Authorized YTO supplier Mastone.",
        overview:
          "Delivering **95.6 kW (130 hp)** from a smooth **YTO 6-cylinder** diesel engine, the **YTO EX1304** hits the sweet spot for Zambian medium-to-large farms needing serious primary tillage power without the fuel cost of a 200+ hp tractor. It features **4WD** drive, a dependable **12 + 4 gear shift** transmission and **540 / 1,000 rpm PTO**.\n\nAcross Lusaka, Central, Southern and Eastern Provinces, the 130 hp 4WD class easily powers 4- to 5-furrow ploughs, heavy offset disc harrows, 6-row planters, silage choppers and farm haulage trailers.\n\n**Mastone Investments** supplies the YTO EX1304 as an authorized YTO dealer in Zambia, backed by genuine YTO spare parts, filters, premium engine oils and reliable mechanical after-sales support.",
        specs: specs(
          ["Power take-off", "540 / 1000 rpm"],
          ["Engine", "YTO 6-cylinder"],
          ["Drive", "4WD"],
          ["Engine power", "95.6 kW (130 hp)"],
          ["Transmission", "12 + 4 gear shift"]
        ),
        faqs: [
          {
            question: "What implements match the 130 hp YTO EX1304?",
            answer:
              "With 95.6 kW (130 hp) and 4WD, the EX1304 comfortably handles multi-furrow disc and mouldboard ploughs, heavy harrows, planters, sprayers and trailers.",
          },
          {
            question: "Are genuine YTO EX1304 parts stocked locally?",
            answer:
              "Yes. Mastone Investments supplies genuine YTO spare parts, lubricants and servicing support across Zambia.",
          },
        ],
      },
      {
        name: "EX1054",
        slug: "yto-ex1054",
        models: "Utility 4WD tractor",
        image: "/images/products/tractor-ex1054.png",
        brand: "YTO",
        seoTitle: "YTO EX1054 Utility 4WD Tractor in Zambia",
        seoDescription:
          "YTO EX1054 utility 4WD tractor for sale in Zambia: LR4V5-23 diesel engine, 12F+4R gears, independent double-action clutch, 540/1000 PTO. Ask Mastone.",
        overview:
          "The **YTO EX1054** is a rugged all-round utility 4WD tractor tailored for emergent and commercial farms across Zambia. Driven by an **LR4V5-23 diesel engine** with a **12F + 4R transmission**, **independent double-action clutch**, and **540 / 1,000 rpm PTO**, it handles ploughing, ridging, planting, slashing, spraying and transport duties efficiently.\n\nMeasuring **4,450 × 1,905 × 2,755 mm**, the EX1054 offers nimble manoeuvrability in smaller blocks and livestock yards while still providing the 4WD traction needed in heavy clay and wet-season soils.\n\nSupplied by **Mastone Investments** — an authorized YTO supplier in Zambia — every YTO EX1054 comes backed by genuine YTO spare parts, premium engine oils and dependable technical after-sales service.",
        specs: specs(
          ["Power take-off", "540 / 1000 rpm"],
          ["Engine", "LR4V5-23 diesel"],
          ["Drive", "4WD"],
          ["Clutch", "Independent, double action"],
          ["Transmission", "12F + 4R"],
          ["Dimensions", "4450 × 1905 × 2755 mm"]
        ),
        faqs: [
          {
            question: "What farm tasks suit the YTO EX1054 best?",
            answer:
              "The EX1054 is an all-purpose utility 4WD tractor well suited to ploughing, discing, planting, boom spraying, mowing and farm transport.",
          },
          {
            question: "Does the EX1054 have an independent PTO clutch?",
            answer:
              "Yes. It features an independent double-action clutch with 540 / 1,000 rpm PTO output for smooth implement engagement.",
          },
        ],
      },
      {
        name: "NLX 954",
        slug: "yto-nlx-954",
        models: "Utility 4WD tractor",
        image: "/images/products/tractor-ex1054.png",
        brand: "YTO",
        seoTitle: "YTO NLX 954 Utility 4WD Tractor in Zambia",
        seoDescription:
          "YTO NLX 954 utility 4WD tractor for sale in Zambia with 540/1000 rpm PTO. Built for ploughing, planting and haulage; genuine YTO parts from Mastone.",
        overview:
          "The **YTO NLX 954** is a dependable utility 4WD tractor designed for Zambian smallholder cooperatives, emergent commercial growers and mixed crop-livestock farms. Equipped with **4WD** traction and **540 / 1,000 rpm** PTO output, it adapts smoothly across land preparation, disc harrowing, planting, crop spraying and trailer haulage.\n\nPopular for its balance of pulling capability, fuel economy and easy mechanical servicing, the NLX 954 helps farmers mechanise key field operations without over-investing in oversized machinery.\n\nAs an authorized **YTO** supplier in Zambia, **Mastone Investments** offers guidance on matching the NLX 954 to your implements along with genuine YTO spare parts, lubricants and ongoing after-sales support from our Chibombo/Lusaka base.",
        specs: specs(
          ["Power take-off", "540 / 1000 rpm"],
          ["Engine", "YTO 6-cylinder air-cooled turbocharged diesel"],
          ["Drive", "4WD"],
          ["Gears", "12F / 4R (optional 24F / 8R)"],
          ["Transmission", "12 + 4 gear shift"],
          ["Dimensions", "5430 × 2750 × 3130 mm"]
        ),
        faqs: [
          {
            question: "Who is the YTO NLX 954 best suited for?",
            answer:
              "The NLX 954 suits emergent commercial farms, cooperatives and mixed farms looking for a capable utility 4WD tractor for tillage, planting and transport.",
          },
          {
            question: "Can Mastone confirm full specifications and current pricing?",
            answer:
              "Yes. Message our team on WhatsApp or call us for the latest specification sheet, stock availability and quotation in Zambia.",
          },
        ],
      },
      {
        name: "EX 854",
        slug: "yto-ex-854",
        models: "Utility tractor",
        image: "/images/products/tractor-ex1054.png",
        brand: "YTO",
        seoTitle: "YTO EX 854 Utility Tractor for Sale in Zambia",
        seoDescription:
          "YTO EX 854 utility tractor for sale in Zambia with 540/1000 rpm PTO. Reliable, fuel-efficient farming tractor backed by YTO parts & service at Mastone.",
        overview:
          "Built for dependable everyday farm work across Zambia, the **YTO EX 854** is a versatile utility tractor well suited to smallholder estates, horticulture, maize and soya production, and livestock operations. With **540 / 1,000 rpm** PTO compatibility, it runs common local implements including disc ploughs, harrows, planters, slashers, water bowsers and farm trailers.\n\nFarmers value YTO's straightforward engineering and fuel-conscious diesel performance during long planting and harvesting seasons, especially where uptime and parts availability are critical.\n\n**Mastone Investments** supplies the YTO EX 854 as an authorized YTO dealer in Zambia, providing full technical handover, genuine YTO spare parts, premium engine oils and ongoing servicing support.",
        specs: specs(
          ["Power take-off", "540 / 1000 rpm"],
          ["Gears", "40F + 40R"],
          ["Engine speed", "2200 rpm"],
          ["Dimensions", "5935 × 2760 × 3350 mm"]
        ),
        faqs: [
          {
            question: "What farming work suits the YTO EX 854?",
            answer:
              "The EX 854 is well suited for general field preparation, planting, slashing, spraying and haulage on small-to-medium farms across Zambia.",
          },
          {
            question: "Are YTO EX 854 spare parts and oils available from Mastone?",
            answer:
              "Yes. We supply genuine YTO spare parts, filters, premium engine oils and maintenance support across Zambia.",
          },
        ],
      },
      {
        name: "EM604",
        slug: "yto-em604",
        models: "Compact tractor",
        image: "/images/products/tractor-ex1054.png",
        brand: "YTO",
        seoTitle: "YTO EM604 Compact Tractor for Sale in Zambia",
        seoDescription:
          "YTO EM604 compact tractor for sale in Zambia with 540/1000 rpm PTO. Agile, economical 60 hp-class tractor for small farms & orchards. Enquire at Mastone.",
        overview:
          "The **YTO EM604** is a nimble, fuel-efficient compact tractor built for smallholder farms, market gardens, orchards, poultry farms and light contracting across Zambia. With **540 / 1,000 rpm** PTO output and a compact footprint, it navigates tighter plots, greenhouses and farm yards while handling light ploughing, rotavating, mowing, spraying and trailer transport.\n\nFor growers stepping up into their first new tractor — or larger farms adding a dedicated utility unit for daily yard and spraying tasks — the EM604 keeps operating and maintenance costs low.\n\nAs an authorized **YTO** supplier in Zambia, **Mastone Investments** supports the EM604 with genuine YTO spare parts, lubricants and responsive after-sales service nationwide.",
        specs: specs(
          ["Diesel engine", "SC8D215G2"],
          ["PTO clutch", "Electro-hydraulic control"],
          ["Tyre size", "16.9-28 / 20.8-38 (double rear tyres)"],
          ["PTO output speed", "540 / 1000 rpm"]
        ),
        faqs: [
          {
            question: "Is the YTO EM604 good for smallholder and horticultural farms?",
            answer:
              "Yes. Its compact size, low fuel consumption and 540 / 1,000 rpm PTO make it ideal for small-to-medium plots, orchards, vegetable farms and general yard duties.",
          },
          {
            question: "How do I get a quote and brochure for the YTO EM604?",
            answer:
              "Contact our sales team on WhatsApp or by phone for current Zambia pricing, exact technical specifications and delivery details.",
          },
        ],
      },
    ],
  },
  {
    id: "vehicles",
    slug: "commercial-vehicles",
    label: "Commercial Vehicles",
    blurb: "WEICHAI Landking light trucks and SINOTRUK HOWO heavy trucks.",
    seoTitle: "WEICHAI & SINOTRUK HOWO Trucks in Zambia",
    overview:
      "We supply commercial haulage and distribution vehicles built for Zambian roads and work sites, including **WEICHAI Landking** light, containerised and refrigerated trucks alongside **SINOTRUK HOWO** heavy tipper trucks.\n\nEvery vehicle is supported with spare parts sourcing, lubricants and fleet maintenance advice from our team in Lusaka and Chibombo.",
    faqs: [
      {
        question: "What types of commercial trucks do you supply?",
        answer:
          "We supply WEICHAI Landking light trucks, containerised box trucks and refrigerated trucks for urban and regional logistics, as well as SINOTRUK HOWO heavy tipper trucks for construction and mining haulage.",
      },
      {
        question: "Can you supply spare parts and engine oils for commercial fleets?",
        answer:
          "Yes. Mastone Investments supplies spare parts, premium engine oils and maintenance support to help keep your fleet operating reliably.",
      },
    ],
    products: [
      {
        name: "Containerised Truck",
        slug: "weichai-containerised-truck",
        models: "WEICHAI Landking",
        image: "/images/products/container-truck.png",
        brand: "WEICHAI",
        seoTitle: "WEICHAI Landking Containerised Truck in Zambia",
        seoDescription:
          "WEICHAI Landking containerised box truck for sale in Zambia. Secure, weather-protected cargo transport for FMCG, retail & logistics. Enquire at Mastone.",
        overview:
          "The **WEICHAI Landking Containerised Truck** gives distributors, wholesalers, retailers and courier fleets in Zambia secure, enclosed cargo protection against dust, rain and transit tampering. Powered by proven WEICHAI engineering, it is built for daily urban deliveries in Lusaka and regional inter-town runs along the Great North and Great East corridors.\n\nWith an enclosed box body that keeps packaged goods, electronics, hardware and FMCG stock clean and dry in both dry-season dust and heavy rains, the Landking Containerised Truck helps commercial operators improve delivery reliability and fleet presentation.\n\nAs an authorized **WEICHAI** supplier in Zambia, **Mastone Investments** backs Landking trucks with genuine WEICHAI spare parts, premium engine oils and ongoing technical maintenance support.",
        specs: [],
        faqs: [
          {
            question: "What cargo is the WEICHAI Landking Containerised Truck best suited for?",
            answer:
              "It is ideal for FMCG distribution, wholesale retail deliveries, hardware, pharmaceuticals and parcel logistics requiring lockable, weatherproof cargo space.",
          },
          {
            question: "Does Mastone supply WEICHAI spare parts and servicing in Zambia?",
            answer:
              "Yes. As an authorized WEICHAI supplier, we provide genuine WEICHAI parts, engine oils and after-sales maintenance support.",
          },
        ],
      },
      {
        name: "Light Truck",
        slug: "weichai-light-truck",
        models: "WEICHAI Landking",
        image: "/images/products/light-truck.png",
        brand: "WEICHAI",
        seoTitle: "WEICHAI Landking Light Truck for Sale in Zambia",
        seoDescription:
          "WEICHAI Landking light commercial truck for sale in Zambia. Durable dropside cargo truck for hardware, farm produce & city deliveries. Ask Mastone.",
        overview:
          "Designed for agile commercial transport across Zambia, the **WEICHAI Landking Light Truck** is a practical open-deck dropside workhorse for building-material merchants, farms, workshops and urban delivery businesses. Its compact turning circle navigates busy Lusaka trading areas and rural access roads while carrying palletised stock, bagged cement, agricultural inputs and produce.\n\nBacked by **WEICHAI** powertrain reliability, the Landking Light Truck focuses on low daily running costs, straightforward driver ergonomics and durable chassis construction suited to local road surfaces.\n\n**Mastone Investments** — an authorized WEICHAI supplier in Zambia — supports single-unit buyers and commercial fleets alike with genuine spare parts, high-grade lubricants and scheduled servicing.",
        specs: [],
        faqs: [
          {
            question: "What businesses typically use the WEICHAI Landking Light Truck?",
            answer:
              "Hardware suppliers, contractors, agricultural traders, wholesalers and municipal service teams use Landking light trucks for flexible daily cargo haulage.",
          },
          {
            question: "How can I request payload configurations and pricing?",
            answer:
              "Contact our sales team on WhatsApp or by phone for current configurations, payload specifications and quotations in Zambia.",
          },
        ],
      },
      {
        name: "Refrigerated Truck",
        slug: "weichai-refrigerated-truck",
        models: "WEICHAI Landking",
        image: "/images/products/refrigerated-truck.png",
        brand: "WEICHAI",
        seoTitle: "WEICHAI Landking Refrigerated Truck in Zambia",
        seoDescription:
          "WEICHAI Landking refrigerated truck for sale in Zambia. Reliable cold-chain transport for meat, dairy, fresh produce & pharma. Supplied by Mastone.",
        overview:
          "The **WEICHAI Landking Refrigerated Truck** is engineered for Zambia's growing cold-chain sector — moving fresh meat, poultry, dairy, horticultural produce, beverages and temperature-sensitive medical supplies reliably from farm or warehouse to market. Built on the durable WEICHAI Landking commercial platform, it pairs an insulated cargo box and refrigeration unit with dependable diesel performance.\n\nConsistent temperature control reduces spoilage losses on both Lusaka urban distribution routes and longer provincial runs to the Copperbelt, Livingstone and Central Province.\n\nAs an authorized **WEICHAI** supplier in Zambia, **Mastone Investments** supports refrigerated truck buyers with configuration advice, genuine WEICHAI spare parts, premium engine oils and after-sales technical care.",
        specs: [],
        faqs: [
          {
            question: "What industries use the WEICHAI Landking Refrigerated Truck?",
            answer:
              "It serves meat and poultry processors, dairy distributors, fresh produce exporters, supermarkets, catering suppliers and pharmaceutical cold-chain logistics.",
          },
          {
            question: "Can Mastone help specify chiller vs. freezer setups?",
            answer:
              "Yes. Share your cargo temperature requirements and route distances on WhatsApp or by phone and our team will advise on available specifications and quotes.",
          },
        ],
      },
      {
        name: "HOWO Tipper Truck",
        slug: "sinotruk-howo-tipper-truck",
        models: "SINOTRUK HOWO",
        image: "/images/products/howo-truck.png",
        brand: "SINOTRUK",
        seoTitle: "SINOTRUK HOWO Tipper Truck for Sale in Zambia",
        seoDescription:
          "SINOTRUK HOWO heavy tipper truck for sale in Zambia. Proven dump truck for construction, quarries and mining haulage. Request a quote from Mastone.",
        overview:
          "The **SINOTRUK HOWO Tipper Truck** is one of Zambia's most widely trusted heavy dump trucks for road construction, aggregate quarries, earthmoving contracts and mining haulage. Built with a reinforced tipper body, heavy-duty suspension and strong gradeability, it handles sand, crushed stone, laterite and mined ore reliably across demanding haul roads.\n\nContractors across Lusaka, Chibombo, Central Province and the Copperbelt favour HOWO tippers for their straightforward mechanics, high load productivity and proven track record on African job sites.\n\n**Mastone Investments** supplies SINOTRUK HOWO tipper trucks alongside matching SUNWARD excavators and wheel loaders, supported by spare parts sourcing, premium engine oils and practical fleet maintenance guidance.",
        specs: [],
        faqs: [
          {
            question: "What applications suit the SINOTRUK HOWO Tipper Truck in Zambia?",
            answer:
              "It is built for hauling crushed stone, sand, gravel, earthworks spoil and mining materials for civil contractors, quarries and haulage fleets.",
          },
          {
            question: "Can I get a combined quote for a HOWO tipper with an excavator or loader?",
            answer:
              "Yes. Message our team on WhatsApp or call us to discuss fleet packages combining HOWO tippers with SUNWARD excavators or wheel loaders.",
          },
        ],
      },
    ],
  },
  {
    id: "power",
    slug: "power-generation",
    label: "Power Generation",
    enquiryPhone: "+260 972 249 991",
    blurb: "WEICHAI diesel generator sets from 41 kVA to 1,250 kVA.",
    seoTitle: "WEICHAI Diesel Generators in Zambia (41–1250 kVA)",
    overview:
      "Mastone Investments is an authorized supplier of **WEICHAI** diesel generator sets in Zambia, providing prime and standby power from **41 kVA to 1,250 kVA** for commercial buildings, factories, mines, farms and institutions.\n\nChoose between low-noise silent canopy models, weatherproof enclosures and open-frame gensets — backed by sizing guidance, genuine WEICHAI spare parts, engine oils and scheduled servicing.",
    faqs: [
      {
        question: "What generator capacities are available in Zambia?",
        answer:
          "We supply WEICHAI diesel generator sets from 41 kVA up to 1,250 kVA in open-frame, silent canopy and weatherproof enclosure configurations.",
      },
      {
        question: "Can you help size the right kVA generator for my facility?",
        answer:
          "Yes. Share your electrical load or equipment list with our team on WhatsApp or by phone and we will help size the right prime or standby generator set.",
      },
    ],
    products: [
      {
        name: "Silent Generator Set",
        slug: "weichai-silent-generator-set",
        models: "Canopy type · low-noise enclosure",
        image: "/images/products/genset-silent.png",
        brand: "WEICHAI",
        seoTitle: "WEICHAI Silent Diesel Generator in Zambia",
        seoDescription:
          "WEICHAI silent canopy diesel generator sets for sale in Zambia (41–1,250 kVA). Low-noise backup & prime power for offices, lodges, clinics and estates.",
        overview:
          "Built for dependable standby and prime power without disruptive engine noise, the **WEICHAI Silent Generator Set** pairs a fuel-efficient WEICHAI diesel engine with an acoustic, lockable canopy enclosure. Available across the **41 kVA to 1,250 kVA** range, it keeps offices, lodges, hotels, clinics, schools, retail centres and residential compounds running smoothly through load-shedding and grid outages in Zambia.\n\nThe acoustic canopy dampens operating sound while protecting internal components from dust and rain, with wide service doors for routine oil and filter changes.\n\nAs an authorized **WEICHAI** supplier in Zambia, **Mastone Investments** helps you size the right kVA capacity and supports every generator set with genuine WEICHAI spare parts, filters, premium engine oils and scheduled servicing.",
        specs: [],
        faqs: [
          {
            question: "Where should I choose a silent canopy generator over an open-frame genset?",
            answer:
              "Choose a silent canopy unit for outdoor installations or noise-sensitive environments such as offices, hotels, lodges, clinics, schools, supermarkets and residential estates.",
          },
          {
            question: "Does Mastone provide kVA sizing advice and WEICHAI spare parts?",
            answer:
              "Yes. Share your facility load with our power team for kVA sizing and quotations, backed by genuine WEICHAI parts, lubricants and maintenance across Zambia.",
          },
        ],
      },
      {
        name: "Open Generator Set",
        slug: "weichai-open-generator-set",
        models: "Open frame · 41 – 1,250 kVA",
        image: "/images/products/genset-open.png",
        brand: "WEICHAI",
        seoTitle: "WEICHAI Open Diesel Generator (41–1250 kVA)",
        seoDescription:
          "WEICHAI open-frame diesel generator sets from 41 to 1,250 kVA for sale in Zambia. Easy-service prime & standby power for plant rooms, factories & farms.",
        overview:
          "The **WEICHAI Open Generator Set** delivers heavy-duty prime and standby power from **41 kVA to 1,250 kVA** on a rugged open skid frame engineered for dedicated generator plant rooms, factories, milling plants, irrigation pump stations, workshops and mining sites across Zambia.\n\nWithout an external acoustic canopy, an open-frame genset offers lower upfront cost, rapid heat dissipation in hot climates and unrestricted 360-degree access for technicians carrying out inspections and scheduled servicing.\n\nSupplied by **Mastone Investments** — an authorized WEICHAI supplier in Zambia — every open generator set is backed by technical load-sizing assistance, genuine WEICHAI spare parts, engine oils and reliable after-sales maintenance.",
        specs: [],
        faqs: [
          {
            question: "When is an open-frame WEICHAI generator the best choice?",
            answer:
              "Open-frame units are ideal when you already have a covered, ventilated generator room or plant house and want maximum service access at a lower capital cost.",
          },
          {
            question: "What kVA ratings can Mastone supply in open-frame format?",
            answer:
              "We supply WEICHAI open-frame diesel generators spanning 41 kVA to 1,250 kVA for commercial, agricultural and industrial sites across Zambia.",
          },
        ],
      },
      {
        name: "Soundproof Genset",
        slug: "weichai-soundproof-genset",
        models: "Weatherproof enclosure",
        image: "/images/products/genset-weichai.png",
        brand: "WEICHAI",
        seoTitle: "WEICHAI Weatherproof Soundproof Genset Zambia",
        seoDescription:
          "WEICHAI soundproof weatherproof diesel gensets for sale in Zambia. Outdoor-ready backup & prime power with genuine WEICHAI parts and support from Mastone.",
        overview:
          "Engineered for exposed outdoor sites, the **WEICHAI Soundproof Genset** combines acoustic insulation with a heavy-duty **weatherproof enclosure** that shields engine, alternator and control gear from Zambian rainy-season downpours, intense sun and site dust. Available in capacities across our **41 kVA to 1,250 kVA** lineup, it installs directly on a concrete plinth without needing a separate plant building.\n\nIdeal for telecom towers, commercial complexes, filling stations, farms, mines and construction camps, its enclosed design cuts noise levels while keeping components secure and serviceable.\n\nAs an authorized **WEICHAI** supplier in Zambia, **Mastone Investments** delivers load-sizing guidance, genuine WEICHAI spare parts, premium engine oils and ongoing servicing support nationwide.",
        specs: [],
        faqs: [
          {
            question: "Can the WEICHAI Soundproof Genset be installed outdoors without a generator room?",
            answer:
              "Yes. Its weatherproof, soundproof enclosure is built for outdoor installation on a level concrete pad, protecting the generator from rain and dust.",
          },
          {
            question: "How do I get a price for a specific kVA soundproof generator?",
            answer:
              "Contact our power generation line on WhatsApp or by phone with your required kVA (or load list) and location in Zambia for a tailored quotation.",
          },
        ],
      },
    ],
  },
];

const brands: Brand[] = [
  { name: "SUNWARD", logo: "/images/brands/sunward.png" },
  { name: "WEICHAI", logo: "/images/brands/weichai.png" },
  { name: "SINOTRUK", logo: "/images/brands/sinotruk.png" },
  { name: "YTO", logo: "/images/brands/yto.png" },
  { name: "SHACMAN", logo: "/images/brands/shacman.png" },
  { name: "Cummins", logo: "/images/brands/cummins.png" },
];

const about: About = {
  paragraphs: [
    "Established in 2025, **Mastone Investments Ltd.** is a leading integrated equipment and power solutions provider based in Zambia, delivering high-quality machinery, power systems, commercial vehicles and after-sales support to customers across multiple industries.",
    "We proudly supply SUNWARD machinery — a globally recognised brand serving the heavy-duty equipment industry since 1999. Through strong partnerships and professional technical support, we provide reliable, efficient and innovative solutions tailored to the demands of the African market.",
  ],
  points: [
    "Construction, mining & farming equipment",
    "Generators & premium engine oils",
    "Genuine spare parts supply",
    "Maintenance & technical support",
  ],
  stats: [
    { value: 2025, label: "Established in Zambia", format: false },
    { value: 6, suffix: "+", label: "Global partner brands", format: true },
    { value: 25, suffix: "+", label: "Years of SUNWARD engineering", format: true },
    { value: 1250, suffix: " kVA", label: "Max generator capacity", format: true },
  ],
};

const services: Service[] = [
  { icon: "Truck", title: "Equipment Supply", text: "Construction, mining and farming machinery, commercial vehicles and power systems from trusted global brands." },
  { icon: "Headset", title: "Technical Support", text: "Professional guidance on selection, commissioning and operation from engineers who know the machines." },
  { icon: "Wrench", title: "Maintenance", text: "Scheduled servicing and repairs that maximise uptime and extend the working life of your fleet." },
  { icon: "Package", title: "Spare Parts Supply", text: "Reliable access to genuine spare parts to keep your equipment running at peak performance." },
  { icon: "Droplet", title: "Premium Engine Oils", text: "High-grade lubricants that protect engines working in demanding African conditions." },
  { icon: "ShieldCheck", title: "After-Sales Service", text: "Long-term partnership and responsive after-sales care designed to keep your operations moving." },
];

const industries: Industry[] = [
  { icon: "Building2", title: "Construction", text: "Loaders, excavators and mini loaders for roads, buildings and infrastructure.", image: "/images/products/excavator.png" },
  { icon: "Pickaxe", title: "Mining", text: "Heavy excavators and rock drill rigs for surface mining and quarrying.", image: "/images/products/rock-drill.png" },
  { icon: "Sprout", title: "Agriculture", text: "YTO tractors from 60 to 300 hp for smallholder and commercial farms.", image: "/images/products/tractor-ex1054.png" },
  { icon: "Truck", title: "Logistics", text: "Light, refrigerated, containerised and HOWO heavy trucks for every load.", image: "/images/products/howo-truck.png" },
  { icon: "Zap", title: "Power & Energy", text: "Diesel generator sets from 41 kVA to 1,250 kVA for prime and standby power.", image: "/images/products/genset-weichai.png" },
  { icon: "Factory", title: "Industry", text: "Equipment, lubricants and after-sales support for plants and workshops.", image: "/images/products/loader-sl52w.png" },
];

const testimonials: Testimonial[] = [];
const showcase: ShowcaseItem[] = [];

/** The content the site shipped with; used for any section that hasn't been saved from the dashboard yet. */
export const defaultContent: SiteContent = {
  company,
  heroSlides,
  productCategories,
  brands,
  about,
  services,
  industries,
  testimonials,
  showcase,
};
