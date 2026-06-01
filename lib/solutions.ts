export type Solution = {
  slug: string;
  title: string;
  description: string;
  descriptionSq: string;
  externalUrl: string;
  image: string;
  accent: string;
  summary: string;
  highlights: string[];
  sections: {
    title: string;
    text: string;
  }[];
  applications: {
    title: string;
    text: string;
  }[];
  resources: string[];
  caseStudies: string[];
  gallery: string[];
};

export const solutions: Solution[] = [
  {
    slug: "aquatherm-blue",
    title: "Aquatherm blue",
    description:
      "A superior alternative to steel, stainless steel and inferior plastics, aquatherm blue is a long-lasting option for heating and cooling, compressed air and industrial piping systems.",
    descriptionSq:
      "Nje alternative superiore ndaj celikut, inoksit dhe plastikave inferiore, aquatherm blue eshte nje zgjidhje afatgjate per ngrohje, ftohje, ajer te kompresuar dhe sisteme industriale tubacionesh.",
    externalUrl: "https://aquatherm.com/products/blue-ppr-pipe",
    image:
      "https://aquatherm.com/wp-content/uploads/2019/01/AQT-SDR-9-black-horiz-2.jpg",
    accent: "from-sky-500 to-emerald-400",
    summary:
      "A polypropylene pressure piping system for air conditioning, heating, refrigeration and plant engineering. It is designed as a long-life alternative to steel, stainless steel and lower-grade plastics in commercial and industrial mechanical systems.",
    highlights: [
      "Corrosion-free and scale-resistant performance",
      "Permanent heat-fusion connections without solder, glue or solvents",
      "50+ year anticipated service life when properly applied",
      "Up to 70% lighter than similarly sized steel pipe",
      "Fully recyclable and can contribute to LEED goals",
      "Faser-composite technology reduces linear expansion by 75%",
      "Available in sizes from 1/2 inch to 24 inches",
      "Approvals include NSF 14, ICC, ASTM F 2389, IAPMO, UMC, IMC and CSA B137.11",
    ],
    sections: [
      {
        title: "Advantages",
        text: "aquatherm blue is hydrophobic, so it does not corrode or scale over time. The system uses heat fusion to create permanent, leak-resistant joints, helping maintain flow performance and reducing failure points associated with mechanical or chemical joining methods.",
      },
      {
        title: "Design approach",
        text: "The pipe is engineered around SDR ratings, where wall thickness is a ratio of outside diameter. This lets designers select the correct SDR for pressure, temperature and application needs without relying on traditional schedule-based sizing logic.",
      },
      {
        title: "Installation",
        text: "Heat fusion returns the connection area to a molten state so the polypropylene chains join as the connection cools. Common fusion methods include socket fusion, sidewall outlet fusion, butt fusion and electrofusion.",
      },
      {
        title: "Longevity and warranty",
        text: "The product is backed by decades of German polymer engineering and an extensive manufacturer warranty. Its long service life, low weight and corrosion resistance make it well suited to mechanical rooms, high-rise buildings, schools, data centers, hospitals, hotels and industrial plants.",
      },
    ],
    applications: [
      {
        title: "Heating distribution",
        text: "Multi-layer faser-composite pipe helps reduce expansion while resisting corrosion in residential, commercial and industrial heating systems.",
      },
      {
        title: "Cooling and condenser water",
        text: "Natural insulation value and corrosion resistance help reduce condensation issues and support open-loop condenser water environments.",
      },
      {
        title: "Industrial applications",
        text: "Chemical resistance makes the system suitable for transporting aggressive media in process and manufacturing environments.",
      },
      {
        title: "Radiant and geothermal systems",
        text: "Fusion connections, low pressure drops and bury-ready pipe options support radiant heating, snow-melt and geothermal applications.",
      },
    ],
    resources: [
      "Design and planning guide",
      "CAD and Revit files",
      "Installer manual",
      "Training resources",
      "Tool provider guidance",
    ],
    caseStudies: [
      "NOVVA Data Center and Headquarters",
      "TierPoint Data Center",
      "Lawrence Livermore National Laboratory",
      "Old Dominion University Central Utility Plant",
      "Berry Global injection-molding facility",
    ],
    gallery: [
      "https://aquatherm.com/wp-content/uploads/2019/01/AQT-SDR-9-black-horiz-2.jpg",
      "https://aquatherm.com/wp-content/themes/Aquatherm/img/design-with-blue-1.jpg",
      "https://aquatherm.com/wp-content/themes/Aquatherm/img/design-with-blue-2.jpg",
      "https://aquatherm.com/wp-content/themes/Aquatherm/img/fusion-process-image.png",
    ],
  },
  {
    slug: "aquatherm-services",
    title: "Aquatherm services",
    description:
      "Boost profits and simplify projects with aquatherm pipe fabrication services. Every prefabrication is a catalog part item that's built to spec for easy on-site installation.",
    descriptionSq:
      "Rritni fitimin dhe thjeshtoni projektet me sherbimet e prefabrikimit te tubacioneve aquatherm. Cdo prefabrikim ndertohet sipas specifikimit per instalim te lehte ne kantier.",
    externalUrl: "https://aquatherm.com/products/aquatherm-services",
    image: "https://aquatherm.com/wp-content/uploads/2018/10/Prefabrication-1.jpg",
    accent: "from-emerald-500 to-lime-300",
    summary:
      "Pipe fabrication and design support that turns modeled drawings into built-to-spec spools, elbows, manifolds and custom prefabrications for faster, cleaner installation on site.",
    highlights: [
      "Designed and modeled drawing sets",
      "Detailed spools, large elbows and complex manifolds",
      "Custom prefabrications made to specification",
      "Fusion-welded connections made by experienced teams",
      "Prefabricated assemblies that are light enough to ship and install efficiently",
      "Potential material and labor savings on projects",
    ],
    sections: [
      {
        title: "Fabrication design",
        text: "Aquatherm services help contractors save time and reduce installation costs by making the fabrication team an extension of the project team. Drawings are designed and modeled before fabrication, then approved assemblies are produced with modern fusion-welding equipment.",
      },
      {
        title: "Built for jobsite speed",
        text: "Prefabricated PP-R and PP-RCT assemblies are lighter than comparable metal systems and more durable than many plastics. That combination can simplify shipping, staging and installation while reducing repetitive work in the field.",
      },
      {
        title: "Connection quality",
        text: "Because the prefabricated assemblies use heat-fused joints, the connection is intended to be as strong and long-lasting as the pipe itself.",
      },
      {
        title: "Project value",
        text: "The service is positioned for teams that need to protect schedules, reduce labor pressure and make installation more predictable across complex mechanical scopes.",
      },
      {
        title: "What Aquatherm builds",
        text: "The service covers detailed pipe spools, large elbows, complex manifolds and custom prefabrications. Approved drawings are translated into fabricated assemblies using modern fusion-welding equipment.",
      },
    ],
    applications: [
      {
        title: "Heating and cooling systems",
        text: "Natural insulation and corrosion-free piping make PP-R and PP-RCT suitable for buildings ranging from commercial properties to residences.",
      },
      {
        title: "Industrial piping systems",
        text: "Chemical resistance and material performance support a wide range of industrial process applications.",
      },
      {
        title: "Fire protection applications",
        text: "Aquatherm positions its fire protection systems for applications where reliability and peace of mind are critical.",
      },
    ],
    resources: [
      "Fabrication design coordination",
      "Modeled drawing review",
      "Custom spool and manifold fabrication",
      "Project consultation",
      "Case study support",
    ],
    caseStudies: [
      "Creating Cool Castles for King Data",
      "Old Dominion's New Central Utility Plant Reigns as a Fast-Track Masterpiece",
      "PP-R Pipe, Prototype Fusion Machine Leave Nothing to Chance at Spectacular New Hotel and Casino",
    ],
    gallery: [
      "https://aquatherm.com/wp-content/uploads/2018/10/Prefabrication-1.jpg",
      "https://aquatherm.com/wp-content/uploads/2018/10/DSC_0097Thumbnail.jpg",
      "https://aquatherm.com/wp-content/uploads/2020/05/20190919_100716_web.jpg",
      "https://aquatherm.com/wp-content/uploads/2020/04/IMG_9043_web.jpg",
    ],
  },
  {
    slug: "ppr-fittings-parts",
    title: "PP-R and PP-RCT Pipe, Fittings & Parts",
    description:
      "Explore the complete range of PP-R and PP-RCT pipe systems, fittings and accessories.",
    descriptionSq:
      "Eksploroni gamen e plote te sistemeve PP-R dhe PP-RCT, rakorderive dhe aksesoreve.",
    externalUrl: "https://aquatherm.com/products/ppr-fittings-parts",
    image:
      "https://aquatherm.com/wp-content/uploads/2018/10/FittingsandPartsFeatured.jpg",
    accent: "from-zinc-900 to-emerald-500",
    summary:
      "A robust catalog of PP-R and PP-RCT pipe, fittings, transitions and specialty parts for designing and installing complete heat-fused polypropylene piping systems.",
    highlights: [
      "Complete polypropylene pipe, fittings and parts catalog",
      "Designed for heat-fusion joining",
      "Fusion joints can be stronger than the pipe when properly executed",
      "Specialty parts for integrating with other systems",
      "Brass and steel threaded transitions",
      "Flange adapters, PEX adapters and copper stub outs",
    ],
    sections: [
      {
        title: "Pipe, fittings and parts",
        text: "Aquatherm's PP-R and PP-RCT ecosystem includes the pipe, fittings and accessories needed to design and install complete systems. The parts catalog supports both core network layouts and specialty transitions.",
      },
      {
        title: "Heat-fusion system",
        text: "The system is designed around heat fusion. When the fusion process is correctly performed, the resulting joint provides a durable connection without relying on mechanical gaskets, glues or solder.",
      },
      {
        title: "System integration",
        text: "Transitions such as brass threaded fittings, steel threaded fittings, flange adapters, PEX adapters and copper stub outs help connect Aquatherm systems to other piping materials and equipment.",
      },
      {
        title: "Installation support",
        text: "The official product page points users toward parts guides and installation equipment, making this category a natural hub for catalog browsing, product selection and field preparation.",
      },
    ],
    applications: [
      {
        title: "Heating and cooling systems",
        text: "PP-R and PP-RCT piping is corrosion-free and naturally insulating, making it useful across commercial and residential heating and cooling networks.",
      },
      {
        title: "Industrial piping systems",
        text: "The product family offers chemical resistance and other material advantages for industrial use cases.",
      },
      {
        title: "Fire protection applications",
        text: "Aquatherm presents its systems as a reliable option for fire protection scopes where asset and life safety are central concerns.",
      },
    ],
    resources: [
      "Parts guide",
      "Installation equipment",
      "Application guidance",
      "Case studies",
      "Contact and support",
    ],
    caseStudies: [
      "When Seeing Red Is a Good Thing",
      "Commercial real estate executive selects PP-R pipe for bay front home",
    ],
    gallery: [
      "https://aquatherm.com/wp-content/uploads/2018/10/FittingsandPartsFeatured.jpg",
      "https://aquatherm.com/wp-content/uploads/2018/10/DSC_0097Thumbnail.jpg",
      "https://aquatherm.com/wp-content/uploads/2018/10/McElroy_Red_Pipe2_large.jpg",
      "https://aquatherm.com/wp-content/uploads/2018/10/newport_beach1-jpeg-1.jpg",
    ],
  },
];

export function getSolution(slug: string) {
  return solutions.find((solution) => solution.slug === slug);
}
