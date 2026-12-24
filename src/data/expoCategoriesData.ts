export interface ExpoCategory {
  num: string;
  title: string;
  description: string;
}

export const GLOBAL_EXPO_META = {
  title: 'WBC INTERNATIONAL – GLOBAL EXPO',
  subtitle: '50 Global Industry Exhibition Categories',
  tagline:
    'Connecting Global Industries, Manufacturers, Suppliers, Investors & Business Leaders.',
  motto: 'EXHIBIT • CONNECT • INNOVATE • TRADE • INVEST',
} as const;

export const GLOBAL_EXPO_50_CATEGORIES: ExpoCategory[] = [
  {
    num: '01',
    title: 'HEALTH EXPO',
    description:
      'Hospitals, Pharmaceuticals, Surgical Instruments, Medical Equipment, Diagnostics & Healthcare Technology.',
  },
  {
    num: '02',
    title: 'FOOD & BEVERAGE EXPO',
    description:
      'Processed Foods, Rice, Fruits, Vegetables, Beverages, Halal Products & Food Processing.',
  },
  {
    num: '03',
    title: 'BEAUTY & COSMETICS EXPO',
    description:
      'Cosmetics, Skincare, Perfumes, Personal Care, Salon Equipment & Wellness Products.',
  },
  {
    num: '04',
    title: 'TEXTILE & FASHION EXPO',
    description:
      'Garments, Fabrics, Home Textiles, Designer Apparel, Footwear & Leather Goods.',
  },
  {
    num: '05',
    title: 'HOME & LIVING EXPO',
    description:
      'Furniture, Interior Design, Home Décor, Kitchenware, Home Appliances & Smart Home Products.',
  },
  {
    num: '06',
    title: 'JEWELLERY & LUXURY EXPO',
    description:
      'Gold, Silver, Diamonds, Gemstones, Watches, Luxury Accessories & Fine Jewellery.',
  },
  {
    num: '07',
    title: 'SPORTS & FITNESS EXPO',
    description:
      'Gym Equipment, Fitness Machines, Sportswear, Sports Accessories & Fitness Technology.',
  },
  {
    num: '08',
    title: 'BABY & TOYS EXPO',
    description:
      "Baby Products, Educational Toys, Children's Furniture, Games & Learning Equipment.",
  },
  {
    num: '09',
    title: 'MACHINERY & INDUSTRIAL EXPO',
    description:
      'Industrial Machinery, Manufacturing Plants, CNC Machines, Production Lines & Engineering Equipment.',
  },
  {
    num: '10',
    title: 'ROBOTICS & AUTOMATION EXPO',
    description:
      'AI Robotics, Industrial Robots, Smart Manufacturing, Sensors & Automation Systems.',
  },
  {
    num: '11',
    title: 'CONSTRUCTION & BUILDING EXPO',
    description:
      'Construction Machinery, Cement, Steel, Tiles, Glass, Building Materials & Infrastructure Technology.',
  },
  {
    num: '12',
    title: 'ELECTRICAL & ELECTRONICS EXPO',
    description:
      'Generators, Transformers, Cables, Batteries, Electronic Components & Power Equipment.',
  },
  {
    num: '13',
    title: 'AUTOMOTIVE & TRANSPORT EXPO',
    description:
      'Cars, Electric Vehicles, Trucks, Buses, Motorcycles, Auto Parts & Automotive Technology.',
  },
  {
    num: '14',
    title: 'AEROSPACE & AVIATION EXPO',
    description:
      'Aircraft, Aircraft Parts, Aviation Technology, Airport Equipment, Drones & Aerospace Engineering.',
  },
  {
    num: '15',
    title: 'MARINE & SHIPPING EXPO',
    description:
      'Ships, Boats, Shipbuilding, Marine Engines, Port Equipment & Maritime Technology.',
  },
  {
    num: '16',
    title: 'MINING & METALS EXPO',
    description:
      'Mining Machinery, Gold, Copper, Iron Ore, Steel, Aluminium, Minerals & Drilling Equipment.',
  },
  {
    num: '17',
    title: 'PACKAGING & PRINTING EXPO',
    description:
      'Packaging Machinery, Printing Machines, Cartons, Labels, Paper Products & Industrial Packaging.',
  },
  {
    num: '18',
    title: 'PLASTICS, RUBBER & POLYMERS EXPO',
    description:
      'Plastic Raw Materials, Rubber Products, Polymer Technology, Moulds & Plastic Processing Machinery.',
  },
  {
    num: '19',
    title: 'AGRICULTURE & AGRITECH EXPO',
    description:
      'Tractors, Harvesters, Seeds, Fertilizers, Irrigation Systems, Greenhouse Technology & Smart Farming.',
  },
  {
    num: '20',
    title: 'ENERGY & POWER EXPO',
    description:
      'Oil & Gas, Petroleum, Natural Gas, LNG, Power Plants, Generators & Energy Storage.',
  },
  {
    num: '21',
    title: 'SOLAR & RENEWABLE ENERGY EXPO',
    description:
      'Solar Panels, Solar Inverters, Batteries, Wind Turbines, Hydropower & Renewable Energy Systems.',
  },
  {
    num: '22',
    title: 'ENVIRONMENT & GREEN TECHNOLOGY EXPO',
    description:
      'Waste Management, Recycling, Pollution Control, Green Buildings & Environmental Protection.',
  },
  {
    num: '23',
    title: 'WATER TECHNOLOGY EXPO',
    description:
      'Water Treatment Plants, Filtration Systems, Desalination, Water Pumps & Wastewater Technology.',
  },
  {
    num: '24',
    title: 'CHEMICAL & PETROCHEMICAL EXPO',
    description:
      'Industrial Chemicals, Petrochemicals, Polymers, Industrial Gases & Chemical Processing Equipment.',
  },
  {
    num: '25',
    title: 'LIVESTOCK & DAIRY EXPO',
    description:
      'Dairy Farming, Cattle, Livestock Equipment, Poultry Farming, Animal Feed & Milk Processing.',
  },
  {
    num: '26',
    title: 'INFORMATION TECHNOLOGY EXPO',
    description:
      'Software, Web Development, Cloud Computing, IT Solutions, Mobile Applications & Data Centers.',
  },
  {
    num: '27',
    title: 'ARTIFICIAL INTELLIGENCE EXPO',
    description:
      'Artificial Intelligence, Machine Learning, Generative AI, AI Assistants & Intelligent Automation.',
  },
  {
    num: '28',
    title: 'TELECOMMUNICATIONS EXPO',
    description:
      '5G, 6G Research, Fiber Optics, Satellite Communications, Networking Equipment & Telecom Solutions.',
  },
  {
    num: '29',
    title: 'SEMICONDUCTOR & ELECTRONICS EXPO',
    description:
      'Microchips, Semiconductor Manufacturing, Processors, Circuit Boards, Sensors & Chip Technology.',
  },
  {
    num: '30',
    title: 'CYBERSECURITY EXPO',
    description:
      'Cybersecurity Solutions, Data Protection, Network Security, Digital Privacy & Enterprise Security Software.',
  },
  {
    num: '31',
    title: 'SMART CITY & INFRASTRUCTURE EXPO',
    description:
      'Smart Buildings, Smart Roads, Traffic Systems, Urban Planning, Smart Lighting & City Management Technology.',
  },
  {
    num: '32',
    title: 'VR, AR & DIGITAL EXPERIENCE EXPO',
    description:
      'Virtual Reality, Augmented Reality, Mixed Reality, 3D Visualization, Simulation & Digital Twins.',
  },
  {
    num: '33',
    title: 'BIOTECHNOLOGY & SCIENCE EXPO',
    description:
      'Biotechnology, Genetic Research, Laboratory Technology, Bioengineering & Scientific Instruments.',
  },
  {
    num: '34',
    title: 'INTERNATIONAL TRADE & EXPORT EXPO',
    description:
      'Import, Export, Wholesale Trade, Global Sourcing, International Suppliers & Trade Partnerships.',
  },
  {
    num: '35',
    title: 'GLOBAL INVESTMENT EXPO',
    description:
      'Foreign Investment, Joint Ventures, Industrial Projects, Business Partnerships & Investment Opportunities.',
  },
  {
    num: '36',
    title: 'REAL ESTATE & PROPERTY EXPO',
    description:
      'Commercial Properties, Residential Projects, Office Buildings, Hotels, Industrial Land & Property Development.',
  },
  {
    num: '37',
    title: 'BANKING & FINANCIAL TECHNOLOGY EXPO',
    description:
      'Banking Solutions, FinTech, Payment Systems, Digital Banking, Insurance Technology & Financial Software.',
  },
  {
    num: '38',
    title: 'FRANCHISE & STARTUP EXPO',
    description:
      'Franchise Opportunities, Startups, Entrepreneurship, Licensing, Business Models & Startup Investments.',
  },
  {
    num: '39',
    title: 'LOGISTICS & SUPPLY CHAIN EXPO',
    description:
      'Shipment, Courier Services, Cargo, Freight Forwarding, Warehousing, Shipping, Customs Solutions & Supply Chain Technology.',
  },
  {
    num: '40',
    title: 'E-COMMERCE & RETAIL EXPO',
    description:
      'Online Shopping, Global Marketplaces, Retail Technology, POS Systems, Digital Payments & Wholesale Platforms.',
  },
  {
    num: '41',
    title: 'INTERNATIONAL BUSINESS SERVICES EXPO',
    description:
      'Audit, Tax, Law Firms, Global Advisory, Visa & Immigration, Global Mobility, Legal Services, Accounting & Corporate Consultancy.',
  },
  {
    num: '42',
    title: 'EDUCATION & TRAINING EXPO',
    description:
      'Study Abroad, Education & Migration, Visa Consultancy, Universities, Colleges, International Education, Online Learning & Vocational Training.',
  },
  {
    num: '43',
    title: 'TOURISM & HOSPITALITY EXPO',
    description:
      'Visa Consultancy, Immigration Services, Global Mobility, Hotels, Resorts, Tourism Destinations, Travel Agencies, Airlines & Hospitality Services.',
  },
  {
    num: '44',
    title: 'HOTEL & RESTAURANT EXPO',
    description:
      'Commercial Kitchen Equipment, Hotel Furniture, Refrigeration, Restaurant Supplies & Catering Equipment.',
  },
  {
    num: '45',
    title: 'SECURITY & SAFETY EXPO',
    description:
      'Fire Safety, CCTV, Access Control, Workplace Safety, Emergency Systems & Security Technology.',
  },
  {
    num: '46',
    title: 'DEFENCE & AEROSPACE INDUSTRY EXPO',
    description:
      'Aerospace Engineering, Defence Technology, Aviation Systems, Protective Equipment & Radar Technology.',
  },
  {
    num: '47',
    title: 'MEDIA & ENTERTAINMENT EXPO',
    description:
      'Broadcasting, Television, Film Production, Photography, Digital Media & Creative Industries.',
  },
  {
    num: '48',
    title: 'ADVERTISING & DIGITAL MARKETING EXPO',
    description:
      'Branding, Graphic Design, Digital Advertising, Printing, Signage & Social Media Marketing.',
  },
  {
    num: '49',
    title: 'ART, CRAFT & CULTURAL EXPO',
    description:
      'Handicrafts, Traditional Art, Cultural Products, Handmade Goods, Sculpture & Creative Design.',
  },
  {
    num: '50',
    title: 'MARINE FOOD & AQUACULTURE EXPO',
    description:
      'Seafood, Fish Farming, Aquaculture Technology, Fish Processing & Fishing Equipment.',
  },
];
