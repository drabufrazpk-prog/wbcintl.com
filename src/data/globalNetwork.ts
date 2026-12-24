export type GlobalRegion =
  | 'North America & Caribbean'
  | 'Europe'
  | 'Asia & Middle East'
  | 'Africa'
  | 'South America'
  | 'Oceania';

export interface UsStateEntry {
  state: string;
  cities: string[];
}

export interface CountryEntry {
  code: string;
  name: string;
  region: GlobalRegion;
  hub?: boolean;
  cities: string[];
}

export interface CityRecord {
  serial: number;
  region: GlobalRegion;
  country: string;
  countryCode: string;
  state?: string;
  city: string;
  hub?: boolean;
}

/**
 * MASTER DATABASE — SINGLE SOURCE OF TRUTH
 * Section 1: United States — 50 U.S. States × 5 Famous Business Cities = 250 Business Cities
 */
export const US_STATES_AND_CITIES: UsStateEntry[] = [
  { state: 'Alabama', cities: ['Birmingham', 'Montgomery', 'Mobile', 'Huntsville', 'Tuscaloosa'] },
  { state: 'Alaska', cities: ['Anchorage', 'Fairbanks', 'Juneau', 'Wasilla', 'Sitka'] },
  { state: 'Arizona', cities: ['Phoenix', 'Tucson', 'Mesa', 'Chandler', 'Scottsdale'] },
  { state: 'Arkansas', cities: ['Little Rock', 'Fayetteville', 'Fort Smith', 'Springdale', 'Jonesboro'] },
  { state: 'California', cities: ['Los Angeles', 'San Diego', 'San Jose', 'San Francisco', 'Sacramento'] },
  { state: 'Colorado', cities: ['Denver', 'Colorado Springs', 'Aurora', 'Fort Collins', 'Boulder'] },
  { state: 'Connecticut', cities: ['Bridgeport', 'New Haven', 'Stamford', 'Hartford', 'Waterbury'] },
  { state: 'Delaware', cities: ['Wilmington', 'Dover', 'Newark', 'Middletown', 'Smyrna'] },
  { state: 'Florida', cities: ['Jacksonville', 'Miami', 'Tampa', 'Orlando', 'Tallahassee'] },
  { state: 'Georgia', cities: ['Atlanta', 'Augusta', 'Columbus', 'Savannah', 'Athens'] },
  { state: 'Hawaii', cities: ['Honolulu', 'Hilo', 'Kailua', 'Kaneohe', 'Kapolei'] },
  { state: 'Idaho', cities: ['Boise', 'Meridian', 'Nampa', 'Idaho Falls', 'Pocatello'] },
  { state: 'Illinois', cities: ['Chicago', 'Aurora', 'Naperville', 'Joliet', 'Rockford'] },
  { state: 'Indiana', cities: ['Indianapolis', 'Fort Wayne', 'Evansville', 'South Bend', 'Carmel'] },
  { state: 'Iowa', cities: ['Des Moines', 'Cedar Rapids', 'Davenport', 'Sioux City', 'Iowa City'] },
  { state: 'Kansas', cities: ['Wichita', 'Overland Park', 'Kansas City', 'Topeka', 'Olathe'] },
  { state: 'Kentucky', cities: ['Louisville', 'Lexington', 'Bowling Green', 'Owensboro', 'Covington'] },
  { state: 'Louisiana', cities: ['New Orleans', 'Baton Rouge', 'Shreveport', 'Lafayette', 'Lake Charles'] },
  { state: 'Maine', cities: ['Portland', 'Lewiston', 'Bangor', 'South Portland', 'Auburn'] },
  { state: 'Maryland', cities: ['Baltimore', 'Frederick', 'Gaithersburg', 'Rockville', 'Annapolis'] },
  { state: 'Massachusetts', cities: ['Boston', 'Worcester', 'Springfield', 'Cambridge', 'Lowell'] },
  { state: 'Michigan', cities: ['Detroit', 'Grand Rapids', 'Warren', 'Ann Arbor', 'Lansing'] },
  { state: 'Minnesota', cities: ['Minneapolis', 'Saint Paul', 'Rochester', 'Duluth', 'Bloomington'] },
  { state: 'Mississippi', cities: ['Jackson', 'Gulfport', 'Southaven', 'Hattiesburg', 'Biloxi'] },
  { state: 'Missouri', cities: ['Kansas City', 'St. Louis', 'Springfield', 'Columbia', 'Independence'] },
  { state: 'Montana', cities: ['Billings', 'Missoula', 'Great Falls', 'Bozeman', 'Butte'] },
  { state: 'Nebraska', cities: ['Omaha', 'Lincoln', 'Bellevue', 'Grand Island', 'Kearney'] },
  { state: 'Nevada', cities: ['Las Vegas', 'Henderson', 'Reno', 'North Las Vegas', 'Sparks'] },
  { state: 'New Hampshire', cities: ['Manchester', 'Nashua', 'Concord', 'Dover', 'Rochester'] },
  { state: 'New Jersey', cities: ['Newark', 'Jersey City', 'Paterson', 'Elizabeth', 'Trenton'] },
  { state: 'New Mexico', cities: ['Albuquerque', 'Las Cruces', 'Rio Rancho', 'Santa Fe', 'Roswell'] },
  { state: 'New York', cities: ['New York City', 'Buffalo', 'Rochester', 'Yonkers', 'Syracuse'] },
  { state: 'North Carolina', cities: ['Charlotte', 'Raleigh', 'Greensboro', 'Durham', 'Winston-Salem'] },
  { state: 'North Dakota', cities: ['Fargo', 'Bismarck', 'Grand Forks', 'Minot', 'West Fargo'] },
  { state: 'Ohio', cities: ['Columbus', 'Cleveland', 'Cincinnati', 'Toledo', 'Akron'] },
  { state: 'Oklahoma', cities: ['Oklahoma City', 'Tulsa', 'Norman', 'Broken Arrow', 'Edmond'] },
  { state: 'Oregon', cities: ['Portland', 'Salem', 'Eugene', 'Gresham', 'Hillsboro'] },
  { state: 'Pennsylvania', cities: ['Philadelphia', 'Pittsburgh', 'Allentown', 'Erie', 'Reading'] },
  { state: 'Rhode Island', cities: ['Providence', 'Warwick', 'Cranston', 'Pawtucket', 'East Providence'] },
  { state: 'South Carolina', cities: ['Charleston', 'Columbia', 'North Charleston', 'Mount Pleasant', 'Rock Hill'] },
  { state: 'South Dakota', cities: ['Sioux Falls', 'Rapid City', 'Aberdeen', 'Brookings', 'Watertown'] },
  { state: 'Tennessee', cities: ['Nashville', 'Memphis', 'Knoxville', 'Chattanooga', 'Clarksville'] },
  { state: 'Texas', cities: ['Houston', 'San Antonio', 'Dallas', 'Austin', 'Fort Worth'] },
  { state: 'Utah', cities: ['Salt Lake City', 'West Valley City', 'Provo', 'West Jordan', 'Orem'] },
  { state: 'Vermont', cities: ['Burlington', 'South Burlington', 'Rutland', 'Barre', 'Montpelier'] },
  { state: 'Virginia', cities: ['Virginia Beach', 'Chesapeake', 'Norfolk', 'Richmond', 'Arlington'] },
  { state: 'Washington', cities: ['Seattle', 'Spokane', 'Tacoma', 'Vancouver', 'Bellevue'] },
  { state: 'West Virginia', cities: ['Charleston', 'Huntington', 'Morgantown', 'Parkersburg', 'Wheeling'] },
  { state: 'Wisconsin', cities: ['Milwaukee', 'Madison', 'Green Bay', 'Kenosha', 'Racine'] },
  { state: 'Wyoming', cities: ['Cheyenne', 'Casper', 'Laramie', 'Gillette', 'Rock Springs'] },
];

export const USA_250_CITIES: string[] = US_STATES_AND_CITIES.flatMap((entry) => entry.cities);

/**
 * MASTER DATABASE — 100 COUNTRIES & 1,094 FAMOUS BUSINESS CITIES
 * Single source of truth across Home Page, Global Network, Forms, Physical Expo,
 * Virtual Expo, Global Marketplace, International Conferences & Directory.
 *
 * Breakdown:
 * - United States (50 States): 1 country, 250 business cities
 * - Europe: 35 countries, 316 business cities
 * - Asia & Middle East: 29 countries, 265 business cities
 * - Africa: 7 countries, 54 business cities
 * - North America & Caribbean (excluding USA): 10 countries, 74 business cities
 * - South America: 15 countries, 106 business cities
 * - Oceania: 3 countries, 29 business cities
 */
export const GLOBAL_COUNTRIES: CountryEntry[] = [
  // Section 1: United States (50 States, 250 Business Cities)
  {
    code: 'US',
    name: 'United States',
    region: 'North America & Caribbean',
    hub: true,
    cities: USA_250_CITIES,
  },

  // Section 2: Europe – 35 Countries (316 Business Cities)
  {
    code: 'GB',
    name: 'United Kingdom',
    region: 'Europe',
    cities: [
      'London', 'Manchester', 'Birmingham', 'Leeds', 'Glasgow', 'Edinburgh', 'Bristol', 'Liverpool',
      'Sheffield', 'Cambridge', 'Oxford', 'Cardiff', 'Belfast', 'Newcastle', 'Nottingham',
      'Southampton', 'Aberdeen', 'Reading', 'Milton Keynes', 'Coventry',
    ],
  },
  {
    code: 'CH',
    name: 'Switzerland',
    region: 'Europe',
    cities: [
      'Zurich', 'Geneva', 'Basel', 'Bern', 'Lausanne', 'Lucerne', 'Lugano', 'Zug',
      'Winterthur', 'St. Gallen',
    ],
  },
  {
    code: 'DE',
    name: 'Germany',
    region: 'Europe',
    hub: true,
    cities: [
      'Frankfurt', 'Munich', 'Berlin', 'Hamburg', 'Dusseldorf', 'Stuttgart', 'Cologne', 'Hannover',
      'Nuremberg', 'Leipzig', 'Bremen', 'Dresden', 'Essen', 'Dortmund', 'Bonn', 'Mannheim',
      'Karlsruhe', 'Augsburg', 'Wiesbaden', 'Mainz',
    ],
  },
  {
    code: 'NL',
    name: 'Netherlands',
    region: 'Europe',
    hub: true,
    cities: [
      'Amsterdam', 'Rotterdam', 'The Hague', 'Utrecht', 'Eindhoven', 'Tilburg', 'Groningen',
      'Almere', 'Breda', 'Nijmegen', 'Arnhem', 'Haarlem',
    ],
  },
  {
    code: 'DK',
    name: 'Denmark',
    region: 'Europe',
    cities: ['Copenhagen', 'Aarhus', 'Odense', 'Aalborg', 'Esbjerg', 'Randers', 'Kolding', 'Vejle'],
  },
  {
    code: 'SE',
    name: 'Sweden',
    region: 'Europe',
    cities: [
      'Stockholm', 'Gothenburg', 'Malmo', 'Uppsala', 'Vasteras', 'Orebro', 'Linkoping',
      'Helsingborg', 'Jonkoping', 'Norrkoping',
    ],
  },
  {
    code: 'NO',
    name: 'Norway',
    region: 'Europe',
    cities: [
      'Oslo', 'Bergen', 'Stavanger', 'Trondheim', 'Drammen', 'Fredrikstad', 'Kristiansand', 'Tromso',
    ],
  },
  {
    code: 'FI',
    name: 'Finland',
    region: 'Europe',
    cities: ['Helsinki', 'Espoo', 'Tampere', 'Vantaa', 'Oulu', 'Turku', 'Jyvaskyla', 'Lahti'],
  },
  {
    code: 'IE',
    name: 'Ireland',
    region: 'Europe',
    cities: ['Dublin', 'Cork', 'Limerick', 'Galway', 'Waterford', 'Kilkenny', 'Swords', 'Drogheda'],
  },
  {
    code: 'FR',
    name: 'France',
    region: 'Europe',
    cities: [
      'Paris', 'Lyon', 'Marseille', 'Toulouse', 'Nice', 'Nantes', 'Strasbourg', 'Montpellier',
      'Bordeaux', 'Lille', 'Rennes', 'Reims', 'Saint-Etienne', 'Toulon', 'Grenoble', 'Dijon',
      'Angers', 'Nimes',
    ],
  },
  {
    code: 'AT',
    name: 'Austria',
    region: 'Europe',
    cities: ['Vienna', 'Graz', 'Linz', 'Salzburg', 'Innsbruck', 'Klagenfurt', 'Villach', 'Wels'],
  },
  {
    code: 'BE',
    name: 'Belgium',
    region: 'Europe',
    cities: [
      'Brussels', 'Antwerp', 'Ghent', 'Charleroi', 'Liege', 'Bruges', 'Namur', 'Leuven', 'Mechelen',
    ],
  },
  {
    code: 'ES',
    name: 'Spain',
    region: 'Europe',
    cities: [
      'Madrid', 'Barcelona', 'Valencia', 'Seville', 'Zaragoza', 'Malaga', 'Murcia',
      'Palma de Mallorca', 'Bilbao', 'Alicante', 'Cordoba', 'Valladolid', 'Vigo', 'Gijon',
    ],
  },
  {
    code: 'EE',
    name: 'Estonia',
    region: 'Europe',
    cities: ['Tallinn', 'Tartu', 'Narva', 'Parnu', 'Kohtla-Jarve'],
  },
  {
    code: 'IT',
    name: 'Italy',
    region: 'Europe',
    cities: [
      'Milan', 'Rome', 'Turin', 'Naples', 'Bologna', 'Florence', 'Genoa', 'Palermo', 'Venice',
      'Verona', 'Bari', 'Padua', 'Trieste', 'Brescia', 'Parma', 'Modena',
    ],
  },
  {
    code: 'PL',
    name: 'Poland',
    region: 'Europe',
    cities: [
      'Warsaw', 'Krakow', 'Wroclaw', 'Lodz', 'Poznan', 'Gdansk', 'Szczecin', 'Katowice',
      'Lublin', 'Bydgoszcz', 'Bialystok', 'Gdynia',
    ],
  },
  {
    code: 'CZ',
    name: 'Czech Republic',
    region: 'Europe',
    cities: [
      'Prague', 'Brno', 'Ostrava', 'Plzen', 'Liberec', 'Olomouc', 'Ceske Budejovice',
      'Hradec Kralove',
    ],
  },
  {
    code: 'PT',
    name: 'Portugal',
    region: 'Europe',
    cities: ['Lisbon', 'Porto', 'Braga', 'Coimbra', 'Faro', 'Aveiro', 'Funchal', 'Setubal'],
  },
  {
    code: 'GR',
    name: 'Greece',
    region: 'Europe',
    cities: ['Athens', 'Thessaloniki', 'Patras', 'Heraklion', 'Larissa', 'Volos', 'Rhodes', 'Ioannina'],
  },
  {
    code: 'RO',
    name: 'Romania',
    region: 'Europe',
    cities: [
      'Bucharest', 'Cluj-Napoca', 'Timisoara', 'Iasi', 'Constanta', 'Craiova', 'Brasov',
      'Galati', 'Ploiesti', 'Oradea',
    ],
  },
  {
    code: 'HU',
    name: 'Hungary',
    region: 'Europe',
    cities: [
      'Budapest', 'Debrecen', 'Szeged', 'Miskolc', 'Pecs', 'Gyor', 'Nyiregyhaza', 'Kecskemet',
    ],
  },
  {
    code: 'HR',
    name: 'Croatia',
    region: 'Europe',
    cities: ['Zagreb', 'Split', 'Rijeka', 'Osijek', 'Zadar', 'Pula', 'Dubrovnik'],
  },
  {
    code: 'RS',
    name: 'Serbia',
    region: 'Europe',
    cities: ['Belgrade', 'Novi Sad', 'Nis', 'Kragujevac', 'Subotica', 'Zrenjanin'],
  },
  {
    code: 'BG',
    name: 'Bulgaria',
    region: 'Europe',
    cities: ['Sofia', 'Plovdiv', 'Varna', 'Burgas', 'Ruse', 'Stara Zagora'],
  },
  {
    code: 'RU',
    name: 'Russia',
    region: 'Europe',
    cities: [
      'Moscow', 'Saint Petersburg', 'Novosibirsk', 'Yekaterinburg', 'Kazan', 'Nizhny Novgorod',
      'Chelyabinsk', 'Samara', 'Omsk', 'Rostov-on-Don', 'Ufa', 'Krasnoyarsk', 'Perm',
      'Voronezh', 'Volgograd', 'Krasnodar',
    ],
  },
  {
    code: 'CY',
    name: 'Cyprus',
    region: 'Europe',
    cities: ['Nicosia', 'Limassol', 'Larnaca', 'Paphos', 'Famagusta'],
  },
  {
    code: 'LU',
    name: 'Luxembourg',
    region: 'Europe',
    cities: ['Luxembourg City', 'Esch-sur-Alzette', 'Differdange', 'Dudelange', 'Ettelbruck'],
  },
  {
    code: 'SK',
    name: 'Slovakia',
    region: 'Europe',
    cities: ['Bratislava', 'Kosice', 'Presov', 'Zilina', 'Banska Bystrica', 'Nitra', 'Trnava'],
  },
  {
    code: 'LT',
    name: 'Lithuania',
    region: 'Europe',
    cities: ['Vilnius', 'Kaunas', 'Klaipeda', 'Siauliai', 'Panevezys'],
  },
  {
    code: 'AL',
    name: 'Albania',
    region: 'Europe',
    cities: ['Tirana', 'Durres', 'Vlore', 'Shkoder', 'Fier', 'Korce'],
  },
  {
    code: 'LV',
    name: 'Latvia',
    region: 'Europe',
    cities: ['Riga', 'Daugavpils', 'Liepaja', 'Jelgava', 'Jurmala'],
  },
  {
    code: 'ME',
    name: 'Montenegro',
    region: 'Europe',
    cities: ['Podgorica', 'Niksic', 'Budva', 'Bar', 'Kotor'],
  },
  {
    code: 'BA',
    name: 'Bosnia and Herzegovina',
    region: 'Europe',
    cities: ['Sarajevo', 'Banja Luka', 'Tuzla', 'Zenica', 'Mostar'],
  },
  {
    code: 'MT',
    name: 'Malta',
    region: 'Europe',
    cities: ['Valletta', 'Sliema', "St. Julian's", 'Birkirkara', 'Mosta'],
  },
  {
    code: 'SI',
    name: 'Slovenia',
    region: 'Europe',
    cities: ['Ljubljana', 'Maribor', 'Celje', 'Kranj', 'Koper'],
  },

  // Section 3: Asia & Middle East – 29 Countries (265 Business Cities)
  {
    code: 'PK',
    name: 'Pakistan',
    region: 'Asia & Middle East',
    hub: true,
    cities: [
      'Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar', 'Quetta',
      'Sialkot', 'Gujranwala', 'Hyderabad', 'Bahawalpur', 'Sargodha', 'Sukkur', 'Abbottabad',
      'Gwadar', 'Mardan', 'Sahiwal', 'Gujrat', 'Jhelum',
    ],
  },
  {
    code: 'MY',
    name: 'Malaysia',
    region: 'Asia & Middle East',
    hub: true,
    cities: [
      'Kuala Lumpur', 'George Town (Penang)', 'Johor Bahru', 'Shah Alam', 'Petaling Jaya',
      'Subang Jaya', 'Ipoh', 'Kuching', 'Kota Kinabalu', 'Malacca City', 'Putrajaya', 'Cyberjaya',
    ],
  },
  {
    code: 'AE',
    name: 'United Arab Emirates',
    region: 'Asia & Middle East',
    cities: [
      'Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Ras Al Khaimah', 'Fujairah', 'Umm Al Quwain',
      'Al Ain',
    ],
  },
  {
    code: 'SA',
    name: 'Saudi Arabia',
    region: 'Asia & Middle East',
    cities: [
      'Riyadh', 'Jeddah', 'Dammam', 'Khobar', 'Mecca', 'Medina', 'Jubail', 'Yanbu',
      'Tabuk', 'Abha', 'Dhahran', 'Taif',
    ],
  },
  {
    code: 'QA',
    name: 'Qatar',
    region: 'Asia & Middle East',
    cities: ['Doha', 'Al Wakrah', 'Al Khor', 'Lusail', 'Dukhan', 'Mesaieed'],
  },
  {
    code: 'KW',
    name: 'Kuwait',
    region: 'Asia & Middle East',
    cities: ['Kuwait City', 'Hawalli', 'Salmiya', 'Al Ahmadi', 'Al Farwaniyah', 'Al Jahra'],
  },
  {
    code: 'BH',
    name: 'Bahrain',
    region: 'Asia & Middle East',
    cities: ['Manama', 'Riffa', 'Muharraq', 'Isa Town', 'Hamad Town', 'Sitra'],
  },
  {
    code: 'OM',
    name: 'Oman',
    region: 'Asia & Middle East',
    cities: ['Muscat', 'Sohar', 'Salalah', 'Nizwa', 'Sur', 'Duqm'],
  },
  {
    code: 'JO',
    name: 'Jordan',
    region: 'Asia & Middle East',
    cities: ['Amman', 'Zarqa', 'Irbid', 'Aqaba', 'Russeifa', 'Salt'],
  },
  {
    code: 'SG',
    name: 'Singapore',
    region: 'Asia & Middle East',
    cities: [
      'Singapore (Central Business District)', 'Jurong East', 'Tampines', 'Woodlands',
      'Changi Business Park',
    ],
  },
  {
    code: 'CN',
    name: 'China',
    region: 'Asia & Middle East',
    cities: [
      'Shanghai', 'Beijing', 'Shenzhen', 'Guangzhou', 'Hangzhou', 'Chengdu', 'Chongqing', 'Wuhan',
      'Tianjin', 'Nanjing', 'Suzhou', "Xi'an", 'Qingdao', 'Dalian', 'Xiamen', 'Ningbo',
      'Zhengzhou', 'Changsha', 'Foshan', 'Dongguan', 'Hefei', 'Fuzhou', 'Harbin', 'Jinan', 'Kunming',
    ],
  },
  {
    code: 'JP',
    name: 'Japan',
    region: 'Asia & Middle East',
    cities: [
      'Tokyo', 'Osaka', 'Yokohama', 'Nagoya', 'Fukuoka', 'Sapporo', 'Kobe', 'Kyoto',
      'Kawasaki', 'Saitama', 'Hiroshima', 'Sendai', 'Chiba', 'Kitakyushu', 'Naha',
    ],
  },
  {
    code: 'KR',
    name: 'South Korea',
    region: 'Asia & Middle East',
    cities: [
      'Seoul', 'Busan', 'Incheon', 'Daegu', 'Daejeon', 'Gwangju', 'Ulsan', 'Suwon',
      'Pangyo', 'Sejong', 'Changwon', 'Goyang',
    ],
  },
  {
    code: 'HK',
    name: 'Hong Kong',
    region: 'Asia & Middle East',
    cities: [
      'Central', 'Kowloon', 'Tsim Sha Tsui', 'Wan Chai', 'Causeway Bay', 'Kwun Tong', 'Sha Tin',
    ],
  },
  {
    code: 'TW',
    name: 'Taiwan',
    region: 'Asia & Middle East',
    cities: [
      'Taipei', 'New Taipei', 'Taichung', 'Kaohsiung', 'Tainan', 'Hsinchu', 'Taoyuan', 'Keelung',
    ],
  },
  {
    code: 'ID',
    name: 'Indonesia',
    region: 'Asia & Middle East',
    cities: [
      'Jakarta', 'Surabaya', 'Bandung', 'Medan', 'Semarang', 'Makassar', 'Palembang', 'Batam',
      'Tangerang', 'Bekasi', 'Depok', 'Yogyakarta', 'Denpasar', 'Balikpapan',
    ],
  },
  {
    code: 'TH',
    name: 'Thailand',
    region: 'Asia & Middle East',
    cities: [
      'Bangkok', 'Chiang Mai', 'Phuket', 'Pattaya', 'Hat Yai', 'Khon Kaen', 'Nakhon Ratchasima',
      'Chonburi', 'Rayong', 'Nonthaburi',
    ],
  },
  {
    code: 'VN',
    name: 'Vietnam',
    region: 'Asia & Middle East',
    cities: [
      'Ho Chi Minh City', 'Hanoi', 'Da Nang', 'Hai Phong', 'Can Tho', 'Binh Duong', 'Dong Nai',
      'Nha Trang', 'Vung Tau', 'Hue',
    ],
  },
  {
    code: 'PH',
    name: 'Philippines',
    region: 'Asia & Middle East',
    cities: [
      'Manila', 'Makati', 'Quezon City', 'Cebu City', 'Davao City', 'Taguig (BGC)', 'Pasig',
      'Iloilo City', 'Cagayan de Oro', 'Angeles City', 'Clark',
    ],
  },
  {
    code: 'BD',
    name: 'Bangladesh',
    region: 'Asia & Middle East',
    cities: [
      'Dhaka', 'Chattogram', 'Narayanganj', 'Gazipur', 'Sylhet', 'Khulna', 'Rajshahi',
      'Cumilla', 'Mymensingh', "Cox's Bazar",
    ],
  },
  {
    code: 'LK',
    name: 'Sri Lanka',
    region: 'Asia & Middle East',
    cities: [
      'Colombo', 'Kandy', 'Galle', 'Negombo', 'Jaffna', 'Sri Jayawardenepura Kotte',
      'Kurunegala', 'Hambantota',
    ],
  },
  {
    code: 'NP',
    name: 'Nepal',
    region: 'Asia & Middle East',
    cities: [
      'Kathmandu', 'Lalitpur', 'Pokhara', 'Biratnagar', 'Birgunj', 'Bharatpur', 'Butwal', 'Dharan',
    ],
  },
  {
    code: 'MV',
    name: 'Maldives',
    region: 'Asia & Middle East',
    cities: ['Male', 'Hulhumale', 'Addu City', 'Fuvahmulah', 'Kulhudhuffushi'],
  },
  {
    code: 'KH',
    name: 'Cambodia',
    region: 'Asia & Middle East',
    cities: ['Phnom Penh', 'Siem Reap', 'Sihanoukville', 'Battambang', 'Poipet', 'Kampong Cham'],
  },
  {
    code: 'LA',
    name: 'Laos',
    region: 'Asia & Middle East',
    cities: ['Vientiane', 'Luang Prabang', 'Pakse', 'Savannakhet', 'Thakhek'],
  },
  {
    code: 'BN',
    name: 'Brunei',
    region: 'Asia & Middle East',
    cities: ['Bandar Seri Begawan', 'Kuala Belait', 'Seria', 'Tutong', 'Bangar'],
  },
  {
    code: 'KZ',
    name: 'Kazakhstan',
    region: 'Asia & Middle East',
    cities: ['Almaty', 'Astana', 'Shymkent', 'Atyrau', 'Aktau', 'Karaganda', 'Aktobe'],
  },
  {
    code: 'UZ',
    name: 'Uzbekistan',
    region: 'Asia & Middle East',
    cities: ['Tashkent', 'Samarkand', 'Bukhara', 'Namangan', 'Andijan', 'Fergana', 'Navoiy'],
  },
  {
    code: 'KG',
    name: 'Kyrgyzstan',
    region: 'Asia & Middle East',
    cities: ['Bishkek', 'Osh', 'Jalal-Abad', 'Karakol', 'Tokmok'],
  },

  // Section 4: Africa – 7 Countries (54 Business Cities)
  {
    code: 'ZA',
    name: 'South Africa',
    region: 'Africa',
    hub: true,
    cities: [
      'Johannesburg', 'Cape Town', 'Durban', 'Pretoria', 'Port Elizabeth (Gqeberha)',
      'Bloemfontein', 'East London', 'Sandton', 'Centurion', 'Polokwane',
    ],
  },
  {
    code: 'EG',
    name: 'Egypt',
    region: 'Africa',
    cities: [
      'Cairo', 'Alexandria', 'Giza', 'New Administrative Capital', 'Sharm El Sheikh', 'Port Said',
      'Suez', 'Mansoura', 'Tanta', 'Hurghada',
    ],
  },
  {
    code: 'MA',
    name: 'Morocco',
    region: 'Africa',
    cities: ['Casablanca', 'Rabat', 'Tangier', 'Marrakesh', 'Fez', 'Agadir', 'Meknes', 'Oujda'],
  },
  {
    code: 'UG',
    name: 'Uganda',
    region: 'Africa',
    cities: ['Kampala', 'Entebbe', 'Jinja', 'Mbarara', 'Gulu', 'Mbale'],
  },
  {
    code: 'KE',
    name: 'Kenya',
    region: 'Africa',
    cities: ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret', 'Thika', 'Naivasha'],
  },
  {
    code: 'TZ',
    name: 'Tanzania',
    region: 'Africa',
    cities: ['Dar es Salaam', 'Dodoma', 'Arusha', 'Mwanza', 'Zanzibar City', 'Mbeya', 'Tanga'],
  },
  {
    code: 'ZM',
    name: 'Zambia',
    region: 'Africa',
    cities: ['Lusaka', 'Ndola', 'Kitwe', 'Livingstone', 'Kabwe', 'Chingola'],
  },

  // Section 5: North America & Caribbean – 10 Countries (74 Business Cities)
  {
    code: 'CA',
    name: 'Canada',
    region: 'North America & Caribbean',
    cities: [
      'Toronto', 'Vancouver', 'Montreal', 'Calgary', 'Ottawa', 'Edmonton', 'Winnipeg',
      'Quebec City', 'Hamilton', 'Kitchener-Waterloo', 'Halifax', 'Mississauga', 'Brampton',
      'Victoria', 'Saskatoon',
    ],
  },
  {
    code: 'MX',
    name: 'Mexico',
    region: 'North America & Caribbean',
    cities: [
      'Mexico City', 'Monterrey', 'Guadalajara', 'Tijuana', 'Puebla', 'Queretaro', 'Leon',
      'Merida', 'Cancun', 'Juarez', 'San Luis Potosi', 'Aguascalientes', 'Toluca', 'Chihuahua',
    ],
  },
  {
    code: 'CR',
    name: 'Costa Rica',
    region: 'North America & Caribbean',
    cities: ['San Jose', 'Alajuela', 'Heredia', 'Cartago', 'Liberia', 'Puntarenas'],
  },
  {
    code: 'PA',
    name: 'Panama',
    region: 'North America & Caribbean',
    cities: ['Panama City', 'Colon', 'David', 'Santiago', 'Chitre', 'Balboa'],
  },
  {
    code: 'GT',
    name: 'Guatemala',
    region: 'North America & Caribbean',
    cities: ['Guatemala City', 'Quetzaltenango', 'Antigua Guatemala', 'Escuintla', 'Mixco', 'Villa Nueva'],
  },
  {
    code: 'HN',
    name: 'Honduras',
    region: 'North America & Caribbean',
    cities: ['Tegucigalpa', 'San Pedro Sula', 'La Ceiba', 'Choloma', 'El Progreso'],
  },
  {
    code: 'SV',
    name: 'El Salvador',
    region: 'North America & Caribbean',
    cities: ['San Salvador', 'Santa Ana', 'San Miguel', 'Santa Tecla', 'Soyapango'],
  },
  {
    code: 'NI',
    name: 'Nicaragua',
    region: 'North America & Caribbean',
    cities: ['Managua', 'Leon', 'Granada', 'Masaya', 'Esteli'],
  },
  {
    code: 'DO',
    name: 'Dominican Republic',
    region: 'North America & Caribbean',
    cities: [
      'Santo Domingo', 'Santiago de los Caballeros', 'Punta Cana', 'La Romana',
      'San Pedro de Macoris', 'Puerto Plata',
    ],
  },
  {
    code: 'JM',
    name: 'Jamaica',
    region: 'North America & Caribbean',
    cities: ['Kingston', 'Montego Bay', 'Portmore', 'Spanish Town', 'Ocho Rios', 'Mandeville'],
  },

  // Section 6: South America – 15 Countries (106 Business Cities)
  {
    code: 'BR',
    name: 'Brazil',
    region: 'South America',
    cities: [
      'Sao Paulo', 'Rio de Janeiro', 'Brasilia', 'Belo Horizonte', 'Curitiba', 'Porto Alegre',
      'Salvador', 'Recife', 'Fortaleza', 'Campinas', 'Manaus', 'Goiania', 'Florianopolis',
      'Vitoria', 'Belem',
    ],
  },
  {
    code: 'AR',
    name: 'Argentina',
    region: 'South America',
    cities: [
      'Buenos Aires', 'Cordoba', 'Rosario', 'Mendoza', 'La Plata', 'Tucuman',
      'Mar del Plata', 'Salta', 'Santa Fe', 'Neuquen',
    ],
  },
  {
    code: 'CL',
    name: 'Chile',
    region: 'South America',
    cities: [
      'Santiago', 'Valparaiso', 'Vina del Mar', 'Concepcion', 'Antofagasta', 'La Serena',
      'Temuco', 'Puerto Montt',
    ],
  },
  {
    code: 'CO',
    name: 'Colombia',
    region: 'South America',
    cities: [
      'Bogota', 'Medellin', 'Cali', 'Barranquilla', 'Cartagena', 'Bucaramanga', 'Pereira',
      'Manizales', 'Santa Marta',
    ],
  },
  {
    code: 'PE',
    name: 'Peru',
    region: 'South America',
    cities: ['Lima', 'Arequipa', 'Trujillo', 'Cusco', 'Chiclayo', 'Piura', 'Callao', 'Iquitos'],
  },
  {
    code: 'UY',
    name: 'Uruguay',
    region: 'South America',
    cities: ['Montevideo', 'Punta del Este', 'Salto', 'Ciudad de la Costa', 'Maldonado', 'Paysandu'],
  },
  {
    code: 'PY',
    name: 'Paraguay',
    region: 'South America',
    cities: ['Asuncion', 'Ciudad del Este', 'Encarnacion', 'San Lorenzo', 'Luque'],
  },
  {
    code: 'EC',
    name: 'Ecuador',
    region: 'South America',
    cities: ['Guayaquil', 'Quito', 'Cuenca', 'Manta', 'Santo Domingo', 'Machala', 'Ambato'],
  },
  {
    code: 'BO',
    name: 'Bolivia',
    region: 'South America',
    cities: ['Santa Cruz de la Sierra', 'La Paz', 'Cochabamba', 'El Alto', 'Sucre', 'Tarija'],
  },
  {
    code: 'VE',
    name: 'Venezuela',
    region: 'South America',
    cities: ['Caracas', 'Maracaibo', 'Valencia', 'Barquisimeto', 'Maracay', 'Puerto La Cruz'],
  },
  {
    code: 'GY',
    name: 'Guyana',
    region: 'South America',
    cities: ['Georgetown', 'Linden', 'New Amsterdam', 'Anna Regina', 'Bartica'],
  },
  {
    code: 'SR',
    name: 'Suriname',
    region: 'South America',
    cities: ['Paramaribo', 'Lelydorp', 'Nieuw Nickerie', 'Moengo', 'Albina'],
  },
  {
    code: 'TT',
    name: 'Trinidad and Tobago',
    region: 'South America',
    cities: ['Port of Spain', 'San Fernando', 'Chaguanas', 'Arima', 'Point Lisas', 'Scarborough'],
  },
  {
    code: 'BS',
    name: 'Bahamas',
    region: 'South America',
    cities: ['Nassau', 'Freeport', 'Marsh Harbour', 'George Town', 'Alice Town'],
  },
  {
    code: 'BB',
    name: 'Barbados',
    region: 'South America',
    cities: ['Bridgetown', 'Speightstown', 'Oistins', 'Holetown', 'Bathsheba'],
  },

  // Section 7: Oceania – 3 Countries (29 Business Cities)
  {
    code: 'AU',
    name: 'Australia',
    region: 'Oceania',
    cities: [
      'Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide', 'Canberra', 'Gold Coast',
      'Newcastle', 'Hobart', 'Darwin', 'Geelong', 'Wollongong', 'Townsville', 'Cairns',
    ],
  },
  {
    code: 'NZ',
    name: 'New Zealand',
    region: 'Oceania',
    cities: [
      'Auckland', 'Wellington', 'Christchurch', 'Hamilton', 'Tauranga', 'Dunedin',
      'Palmerston North', 'Napier-Hastings', 'Queenstown',
    ],
  },
  {
    code: 'FJ',
    name: 'Fiji',
    region: 'Oceania',
    cities: ['Suva', 'Nadi', 'Lautoka', 'Labasa', 'Nausori', 'Sigatoka'],
  },
];

// Flat list of all 1,094 cities with exact country-to-city (and US state-to-city) relationships
export const GLOBAL_CITIES: CityRecord[] = (() => {
  const list: CityRecord[] = [];
  let serial = 1;
  for (const country of GLOBAL_COUNTRIES) {
    if (country.code === 'US') {
      for (const stateEntry of US_STATES_AND_CITIES) {
        for (const city of stateEntry.cities) {
          list.push({
            serial: serial++,
            region: country.region,
            country: country.name,
            countryCode: country.code,
            state: stateEntry.state,
            city,
            hub: country.hub,
          });
        }
      }
    } else {
      for (const city of country.cities) {
        list.push({
          serial: serial++,
          region: country.region,
          country: country.name,
          countryCode: country.code,
          city,
          hub: country.hub,
        });
      }
    }
  }
  return list;
})();

export const TOTAL_COUNTRIES = GLOBAL_COUNTRIES.length;
export const TOTAL_CITIES = GLOBAL_CITIES.length;

export const GLOBAL_REGIONS: ('All' | GlobalRegion)[] = [
  'All',
  'North America & Caribbean',
  'Europe',
  'Asia & Middle East',
  'Africa',
  'South America',
  'Oceania',
];

export const GLOBAL_COUNTRY_NAMES: string[] = GLOBAL_COUNTRIES.map((c) => c.name);

export function getCountryByCode(code: string): CountryEntry | undefined {
  const normalized = code.trim().toUpperCase();
  return GLOBAL_COUNTRIES.find((c) => c.code === normalized);
}

export function getCountryByName(name: string): CountryEntry | undefined {
  const normalized = name.trim().toLowerCase();
  return GLOBAL_COUNTRIES.find((c) => c.name.toLowerCase() === normalized);
}

export function getCitiesForUsState(stateName: string): string[] {
  const normalized = stateName.trim().toLowerCase();
  return US_STATES_AND_CITIES.find((s) => s.state.toLowerCase() === normalized)?.cities ?? [];
}

/**
 * Returns only the business cities belonging to the selected country (name or ISO code).
 * For United States, pass an optional stateName to return only that state's 5 business cities.
 */
export function getCitiesForCountry(countryNameOrCode: string, stateName?: string): string[] {
  if (!countryNameOrCode || countryNameOrCode === 'all' || countryNameOrCode === 'ALL') {
    return [];
  }
  const country =
    getCountryByCode(countryNameOrCode) ?? getCountryByName(countryNameOrCode);
  if (!country) return [];
  if (country.code === 'US') {
    if (stateName && stateName !== 'all' && stateName !== 'ALL') {
      return getCitiesForUsState(stateName);
    }
    return Array.from(new Set(USA_250_CITIES));
  }
  return country.cities;
}

/**
 * Returns exact Master Database countries grouped by region for Physical Expo,
 * Virtual Expo, Conferences, and global directories.
 */
export function getCountriesByRegion(region: GlobalRegion): CountryEntry[] {
  return GLOBAL_COUNTRIES.filter((c) => c.region === region);
}

/**
 * All 50 U.S. States grouped into 5 regional franchise territories (consistent with Master Database).
 */
export const USA_FRANCHISE_REGIONS = [
  {
    number: '01',
    name: 'Northeast Region',
    states: ['Maine', 'New Hampshire', 'Vermont', 'Massachusetts', 'Rhode Island', 'Connecticut', 'New York', 'New Jersey', 'Pennsylvania', 'Delaware'],
  },
  {
    number: '02',
    name: 'Southeast Region',
    states: ['Maryland', 'Virginia', 'West Virginia', 'North Carolina', 'South Carolina', 'Georgia', 'Florida', 'Alabama', 'Mississippi', 'Tennessee'],
  },
  {
    number: '03',
    name: 'Midwest Region',
    states: ['Ohio', 'Indiana', 'Illinois', 'Michigan', 'Wisconsin', 'Minnesota', 'Iowa', 'Missouri', 'Kentucky', 'Arkansas'],
  },
  {
    number: '04',
    name: 'Great Plains & Mountain Region',
    states: ['North Dakota', 'South Dakota', 'Nebraska', 'Kansas', 'Oklahoma', 'Texas', 'Colorado', 'Wyoming', 'Montana', 'Idaho'],
  },
  {
    number: '05',
    name: 'Pacific & Southwest Region',
    states: ['Utah', 'Arizona', 'New Mexico', 'Nevada', 'California', 'Oregon', 'Washington', 'Alaska', 'Hawaii', 'Louisiana'],
  },
];
