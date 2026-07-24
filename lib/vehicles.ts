export type Vehicle = {
  id: string
  name: string
  designation: string
  category: 'Main Battle Tank' | 'Light Tank' | 'Armored Carrier' | 'Artillery' | 'Fighting Vehicle'
  image: string
  price: string
  status: 'Available' | 'Reserved' | 'Pre-Order'
  year: number
  summary: string
  specs: {
    weight: string
    crew: string
    armament: string
    engine: string
    topSpeed: string
    range: string
  }
}

export const vehicles: Vehicle[] = [
  {
    id: 'vanguard-m1',
    name: 'Vanguard MK-IX',
    designation: 'MBT-119',
    category: 'Main Battle Tank',
    image: '/images/mbt-vanguard.png',
    price: '$8.4M',
    status: 'Available',
    year: 2024,
    summary:
      'Flagship main battle platform with composite reactive armor and a fully stabilized 120mm smoothbore cannon.',
    specs: {
      weight: '62 t',
      crew: '4',
      armament: '120mm smoothbore',
      engine: '1,500 hp turbine',
      topSpeed: '68 km/h',
      range: '480 km',
    },
  },
  {
    id: 'titan-heavy',
    name: 'Titan Heavy',
    designation: 'HAT-204',
    category: 'Main Battle Tank',
    image: '/images/heavy-tank-titan.png',
    price: '$11.2M',
    status: 'Pre-Order',
    year: 2025,
    summary:
      'Heavy assault tank engineered for frontline dominance with layered gunmetal armor and a 130mm main gun.',
    specs: {
      weight: '74 t',
      crew: '4',
      armament: '130mm cannon',
      engine: '1,800 hp diesel',
      topSpeed: '58 km/h',
      range: '420 km',
    },
  },
  {
    id: 'scout-recon',
    name: 'Scout Recon',
    designation: 'LT-077',
    category: 'Light Tank',
    image: '/images/light-tank-scout.png',
    price: '$4.9M',
    status: 'Available',
    year: 2023,
    summary:
      'Agile reconnaissance tank built for speed and situational awareness across arid and open terrain.',
    specs: {
      weight: '28 t',
      crew: '3',
      armament: '105mm rifled',
      engine: '720 hp diesel',
      topSpeed: '92 km/h',
      range: '600 km',
    },
  },
  {
    id: 'thunder-spg',
    name: 'Thunder SPG',
    designation: 'SPH-155',
    category: 'Artillery',
    image: '/images/howitzer-thunder.png',
    price: '$6.7M',
    status: 'Available',
    year: 2024,
    summary:
      'Self-propelled howitzer delivering long-range precision fires with an automated loading system.',
    specs: {
      weight: '45 t',
      crew: '5',
      armament: '155mm/52 howitzer',
      engine: '1,000 hp diesel',
      topSpeed: '66 km/h',
      range: '520 km',
    },
  },
  {
    id: 'raptor-ifv',
    name: 'Raptor IFV',
    designation: 'IFV-091',
    category: 'Fighting Vehicle',
    image: '/images/ifv-raptor.png',
    price: '$3.8M',
    status: 'Reserved',
    year: 2024,
    summary:
      'Tracked infantry fighting vehicle pairing troop transport with a stabilized autocannon turret.',
    specs: {
      weight: '34 t',
      crew: '3 + 7',
      armament: '35mm autocannon',
      engine: '800 hp diesel',
      topSpeed: '70 km/h',
      range: '550 km',
    },
  },
  {
    id: 'sentinel-apc',
    name: 'Sentinel APC',
    designation: 'APC-060',
    category: 'Armored Carrier',
    image: '/images/apc-sentinel.png',
    price: '$2.4M',
    status: 'Available',
    year: 2023,
    summary:
      'Eight-wheel armored personnel carrier with mine-resistant hull and modular mission fitouts.',
    specs: {
      weight: '24 t',
      crew: '2 + 10',
      armament: '12.7mm RWS',
      engine: '600 hp diesel',
      topSpeed: '105 km/h',
      range: '800 km',
    },
  },
]

export const categories = [
  'All',
  'Main Battle Tank',
  'Light Tank',
  'Artillery',
  'Fighting Vehicle',
  'Armored Carrier',
] as const
