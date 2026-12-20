export type PageRoute =
  | 'home'
  | 'about'
  | 'products'
  | 'applications'
  | 'custom-engineering'
  | 'downloads'
  | 'contact';

export type ProductCategory =
  | 'All'
  | 'Precision & Servo'
  | 'Worm & Bevel'
  | 'Extruder & Heavy'
  | 'Actuators & Linear'
  | 'Custom & Spares';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  series: string;
  name: string;
  tagline: string;
  category: Exclude<ProductCategory, 'All'>;
  image: string;
  gallery: { src: string; caption: string }[];
  badge?: string;
  highlights: string[];
  description: string;
  specs: ProductSpec[];
  applications: string[];
  featured?: boolean;
  catalogueSize?: string;
}

export const BRAND = {
  name: 'Toro Transmission',
  shortName: 'Toro',
  legalName: 'Toro Transmission Technologies',
  tagline: 'Gearing Solutions Built for Zero-Compromise Precision',
  phonePrimary: '+91-8141484976',
  phoneSecondary: '+91-9428916549',
  emailPrimary: 'sales@torotransmission.com',
  emailSecondary: 'sales1@torotransmission.com',
  emailUSA: 'sales.usa@torotransmission.com',
  factoryAddress: [
    'Toro Transmission Technologies',
    '52/A2, Jintan Udhyognagar,',
    'Surendranagar 363002, Gujarat, India.',
  ],
  usaAddress: [
    '116 Princeton Arms South II,',
    'East Windsor, New Jersey 08512, US.',
  ],
};

export const HERO_SLIDES = [
  {
    id: 'nwp-series',
    series: 'NWP Series',
    title: 'Low backlash Worm Gearbox',
    subtitle: 'Adjustable dual-lead worm geometry engineered for dynamic servo motor axes, zero drift, and high shock-load capacity.',
    metric: '≤ 1 arcmin',
    metricLabel: 'Adjustable backlash',
    image: './images/pitson/nwp-hero.webp',
    productId: 'nwp-series',
    tag: '01 · Servo Worm',
  },
  {
    id: 'nw-series',
    series: 'NW Series',
    title: 'Worm Geared Motors',
    subtitle: 'Modular aluminum and cast-iron worm reducers engineered for continuous industrial duty, silent operation, and universal mounting.',
    metric: '24 / 7 Duty',
    metricLabel: 'Continuous operation',
    image: './images/pitson/nw-40-63.png',
    productId: 'nw-series',
    tag: '02 · Industrial Drive',
  },
  {
    id: 'ptc-series',
    series: 'PTC Series',
    title: 'Fine Motion Low Backlash Precision Gearbox',
    subtitle: 'Hollow-shaft precision reducers with high tilting rigidity and ultra-low lost motion for robotics, machine tools, and turrets.',
    metric: '≤ 0.1 arcmin',
    metricLabel: 'Ultra-low backlash',
    image: './images/pitson/ptc400-hero.webp',
    productId: 'ptc-series',
    tag: '03 · Zero Backlash',
  },
  {
    id: 'psw-series',
    series: 'PSW Series',
    title: 'Ultra precision Strain wave Gears',
    subtitle: 'Compact high-ratio harmonic reducers and joint actuators built for collaborative robots, defense optics, and medical systems.',
    metric: '160:1',
    metricLabel: 'Single-stage ratio',
    image: './images/pitson/act-robot-joint.png',
    productId: 'psw-harmonic',
    tag: '04 · Strain Wave',
  },
  {
    id: 'custom-gears',
    series: 'Customized Gears',
    title: 'Custom designs',
    subtitle: 'Application-specific gearboxes, reverse engineering, drop-in European replacements, and precision loose gears ground to DIN 4–6.',
    metric: 'DIN 4–6',
    metricLabel: 'Profile-ground accuracy',
    image: './images/pitson/custom-k7.png',
    productId: 'custom-gearboxes',
    tag: '05 · Custom Engineering',
  },
];

export const CORE_PILLARS = [
  {
    index: '01',
    title: 'Our Products',
    subtitle: 'Serving your requirement for Mechanical Transmission',
    description:
      'From zero-backlash strain wave & PTC robotics reducers to servo planetary, NWP worm, bevel, rack & pinion, and extruder gearboxes.',
    cta: 'Know More',
    route: 'products' as PageRoute,
    image: './images/pitson/ptc17.png',
    isStudio: true,
  },
  {
    index: '02',
    title: 'Customized Solutions',
    subtitle: 'Complete customized solution for your application specific requirement.',
    description:
      'Bespoke gearbox engineering, prototyping, reverse engineering, and DIN-grade loose gears tailored to extreme load, speed, and envelope specs.',
    cta: 'Know more',
    route: 'custom-engineering' as PageRoute,
    image: './images/pitson/custom-pxr.png',
    isStudio: true,
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'ptc-series',
    series: 'PTC Series',
    name: 'Fine Motion Low Backlash Precision Gearbox',
    tagline: 'Zero-backlash precision gearbox for robotics & heavy rotary axes',
    category: 'Precision & Servo',
    image: './images/pitson/ptc400-hero.webp',
    badge: 'Flagship',
    featured: true,
    catalogueSize: 'PDF · approx. 14 MB',
    highlights: ['≤ 0.1 arcmin backlash', 'Large hollow bore', 'High tilting moment'],
    description:
      'The PTC Series delivers exceptional torsional stiffness, compact footprint, and ultra-low lost motion for 6-axis robots, CNC indexing tables, antenna positioners, and heavy-duty automation axes. Available with flange, pinion, or solid shaft outputs and optional encoder integration.',
    gallery: [
      { src: './images/pitson/ptc400-hero.webp', caption: 'PTC400 Hollow Cable-Through View' },
      { src: './images/pitson/ptc17.png', caption: 'PTC17 Compact Flange Unit' },
      { src: './images/pitson/ptc400-exploded.jpg', caption: 'Exploded Internal Assembly' },
      { src: './images/pitson/ptc-cutaway.jpg', caption: 'Cross-Section Cutaway' },
      { src: './images/pitson/ptc-output-flange.webp', caption: 'Flange Output Variant' },
      { src: './images/pitson/ptc-output-pinion.webp', caption: 'Pinion Output Variant' },
      { src: './images/pitson/ptc-output-solid-shaft.webp', caption: 'Solid Shaft Variant' },
      { src: './images/pitson/ptc400-encoder.jpg', caption: 'Integrated Encoder Version' },
    ],
    specs: [
      { label: 'Backlash', value: '≤ 0.1 arcmin (Zero-Backlash Class)' },
      { label: 'Output Options', value: 'Flange / Pinion / Solid Shaft / Hollow Bore' },
      { label: 'Mounting', value: 'All Universal Mounting Positions' },
      { label: 'Lubrication', value: 'Lifetime Synthetic Grease Sealed' },
      { label: 'Service Life', value: '20,000+ operating hours' },
    ],
    applications: ['Robotics & Automation', 'Machine Tools', 'Defense & Security', 'Welding Positioners'],
  },
  {
    id: 'psw-harmonic',
    series: 'PSW / SW Series',
    name: 'Ultra Precision Strain Wave (Harmonic) Gearbox',
    tagline: 'Compact, high-ratio harmonic drive with near-zero backlash',
    category: 'Precision & Servo',
    image: './images/pitson/act-robot-joint.png',
    badge: 'Robotics',
    featured: true,
    catalogueSize: 'PDF · approx. 12 MB',
    highlights: ['Single-stage up to 160:1', 'Zero backlash', 'Ultra-lightweight'],
    description:
      'Engineered for maximum torque-to-weight density in robotic joints, defense tracking gimbals, semiconductor wafer handling, and surgical robotics. Delivers repeatable arc-second positioning in a coaxial, ultra-compact housing.',
    gallery: [
      { src: './images/pitson/act-robot-joint.png', caption: 'Strain Wave & Integrated Joint Actuator' },
      { src: './images/pitson/ptc400-hollow-cable.webp', caption: 'Hollow Shaft Cable Routing Architecture' },
    ],
    specs: [
      { label: 'Reduction Ratios', value: '30:1 to 160:1 (single stage)' },
      { label: 'Backlash', value: 'Zero / < 10 arcsec repeatability' },
      { label: 'Configuration', value: 'Component set / Housed unit / Actuator' },
      { label: 'Efficiency', value: 'Up to 85%' },
    ],
    applications: ['Robotics & Automation', 'Medical Technology', 'Aerospace Technology', 'Semiconductor Systems'],
  },
  {
    id: 'psc-series',
    series: 'PSC-V/H-E Series',
    name: 'High Precision Zero-Backlash Gearbox',
    tagline: 'Cycloidal gearbox replacement with patented wear regulation',
    category: 'Precision & Servo',
    image: './images/pitson/psc80.png',
    badge: 'High Torque',
    featured: true,
    catalogueSize: 'PDF · approx. 9 MB',
    highlights: ['300–7,000 Nm torque', '>90% efficiency', '≤ 0.1 arcmin'],
    description:
      'High-precision sub-assembly gearbox series featuring patented wear regulation that maintains constant zero backlash throughout the entire 20,000-hour service life. Direct performance replacement for precision cycloidal reducers with lower breakaway torque.',
    gallery: [
      { src: './images/pitson/psc80.png', caption: 'PSC80 Cutaway & Housed Assembly' },
      { src: './images/pitson/ptc-cutaway.jpg', caption: 'Precision Tooth Mesh Detail' },
    ],
    specs: [
      { label: 'Torque Range', value: '300 – 7,000 Nm' },
      { label: 'Outer Diameter', value: '155 – 405 mm' },
      { label: 'Reduction Ratio', value: '35:1 to 200:1' },
      { label: 'Hollow Shaft Bore', value: '33 – 126 mm' },
      { label: 'Efficiency', value: '> 90%' },
      { label: 'Backlash', value: '< 0.1 arcmin' },
    ],
    applications: ['Machine Tools', 'CNC-VMC-SPM', 'Robotics & Automation', 'Defense & Security'],
  },
  {
    id: 'nwp-series',
    series: 'NWP Series',
    name: 'Adjustable Low-Backlash Servo Worm Gearbox',
    tagline: 'Right-angle low-backlash worm reducer built for servo motors',
    category: 'Worm & Bevel',
    image: './images/pitson/nwp-hero.webp',
    badge: 'Best Seller',
    featured: true,
    catalogueSize: 'PDF · approx. 22 MB',
    highlights: ['Adjustable backlash', 'Dual-lead hardened worm', 'High radial load'],
    description:
      'The NWP Series pairs a hardened and ground dual-lead worm shaft with a high-phosphor bronze wheel, allowing precise axial backlash adjustment without dismantling the gearbox. Ideal for conveyors, packaging, gantries, and CNC tool turrets.',
    gallery: [
      { src: './images/pitson/nwp-hero.webp', caption: 'NWP 90 Servo-Mounted Assembly' },
      { src: './images/pitson/nwp-inside.jpg', caption: 'Precision Internal Architecture' },
      { src: './images/pitson/nwp-worm-wheel.jpg', caption: 'Hardened Worm & Bronze Wheel' },
      { src: './images/pitson/nwp-drive.jpg', caption: 'Servo Drive Integration' },
    ],
    specs: [
      { label: 'Backlash Class', value: '≤ 1 to ≤ 3 arcmin (field adjustable)' },
      { label: 'Input Interface', value: 'Universal Servo Motor Flange' },
      { label: 'Gear Material', value: 'Case-hardened Alloy Steel / Bronze' },
      { label: 'Housing', value: 'Precision CNC Machined Alloy' },
      { label: 'Protection', value: 'IP65 Sealed' },
    ],
    applications: ['Food & Packaging', 'CNC-VMC-SPM', 'Printing & Gantry', 'Welding Automation'],
  },
  {
    id: 'ptl-planetary',
    series: 'PTL / PTS Series',
    name: 'Servo Planetary Gearbox',
    tagline: 'Low-backlash inline planetary reducer for dynamic servo axes',
    category: 'Precision & Servo',
    image: './images/pitson/ptl-planetary.png',
    badge: 'Servo Ready',
    featured: true,
    catalogueSize: 'PDF · approx. 7 MB',
    highlights: ['≤ 3 arcmin backlash', 'Helical planetary teeth', 'High power density'],
    description:
      'Robust inline planetary gearbox engineered for high acceleration, rapid start-stop cycles, and minimal inertia. Compatible with all major servo and BLDC motor flanges with lifetime synthetic lubrication.',
    gallery: [
      { src: './images/pitson/ptl-planetary.png', caption: 'PTL Servo Planetary with BLDC Motor' },
    ],
    specs: [
      { label: 'Backlash', value: '≤ 3 arcmin (1-stage) / ≤ 5 arcmin (2-stage)' },
      { label: 'Ratio Range', value: '3:1 to 100:1' },
      { label: 'Efficiency', value: 'Up to 97% (single stage)' },
      { label: 'Flange Standard', value: 'IEC / Servo Square Flange' },
    ],
    applications: ['AGV & AMR', 'Robotics & Automation', 'Food & Packaging', 'Textile'],
  },
  {
    id: 'phg-hollow',
    series: 'PHG Series',
    name: 'Hollow Rotary Indexing Gearbox',
    tagline: 'Compact hollow rotary platform for precision indexing & turntables',
    category: 'Precision & Servo',
    image: './images/pitson/phg-hollow.png',
    featured: true,
    catalogueSize: 'PDF · approx. 6 MB',
    highlights: ['Wide hollow aperture', 'Cross-roller bearing', 'Direct load mounting'],
    description:
      'Combines a high-rigidity cross-roller bearing with precision helical gearing in a slim rotary stage. Pass pneumatic lines, vacuum tubes, and wiring straight through the center bore.',
    gallery: [
      { src: './images/pitson/phg-hollow.png', caption: 'PHG Hollow Rotary Stage' },
    ],
    specs: [
      { label: 'Bearing Type', value: 'Integrated Cross-Roller Bearing' },
      { label: 'Repeatability', value: '± 15 arcsec' },
      { label: 'Hollow Bore', value: 'Large pass-through aperture' },
      { label: 'Drive Type', value: 'Direct Servo / Stepper Input' },
    ],
    applications: ['Measuring Machines', 'Semiconductor Systems', 'Food & Packaging', 'Pharma'],
  },
  {
    id: 'k1-bevel',
    series: 'K1 Series',
    name: 'Precision Spiral Bevel Gearbox',
    tagline: 'Right-angle lapped spiral bevel gearbox with low noise',
    category: 'Worm & Bevel',
    image: './images/pitson/bevel-k1.png',
    featured: true,
    catalogueSize: 'PDF · approx. 3 MB',
    highlights: ['Spiral ground bevel', 'Multi-shaft outputs', '98% efficiency'],
    description:
      'Precision-ground right-angle spiral bevel gearboxes offering smooth torque transmission, compact cubic housings, and flexible multi-way output shaft arrangements for synchronized industrial axes.',
    gallery: [
      { src: './images/pitson/bevel-k1.png', caption: 'K1 Cubic Right-Angle Bevel Drive' },
    ],
    specs: [
      { label: 'Ratios', value: '1:1, 2:1, 3:1, 4:1, 5:1' },
      { label: 'Efficiency', value: 'Up to 98%' },
      { label: 'Configurations', value: 'Solid / Hollow / Dual-Shaft / T-Type' },
      { label: 'Noise Level', value: 'Low-noise spiral profile' },
    ],
    applications: ['Machine Tools', 'Wood Working Machines', 'Food & Packaging', 'Textile'],
  },
  {
    id: 'nw-series',
    series: 'NW Series',
    name: 'Industrial Worm Gearbox & Geared Motors',
    tagline: 'Compact worm geared motors engineered for reliable daily duty',
    category: 'Worm & Bevel',
    image: './images/pitson/nw-40-63.png',
    featured: true,
    highlights: ['Sizes NW 40 to 150', 'Universal mounting', 'Silent operation'],
    description:
      'Modular worm gearboxes and complete geared motors built for material handling, packaging, conveyors, and process machinery. Available with IEC B5/B14 motor flanges, torque arms, and output flanges.',
    gallery: [
      { src: './images/pitson/nw-40-63.png', caption: 'NW 40–63 Modular Series' },
      { src: './images/pitson/nw-50.png', caption: 'NW 50 Compact Unit' },
      { src: './images/pitson/nw-63-sie.png', caption: 'NW 63 with IEC Motor' },
      { src: './images/pitson/nwh-7175.png', caption: 'NWH 71/75 Heavy Configuration' },
    ],
    specs: [
      { label: 'Center Distances', value: '40 mm – 150 mm' },
      { label: 'Reduction Ratios', value: '5:1 to 100:1 (single), higher (double)' },
      { label: 'Motor Mounting', value: 'IEC B5 / B14 / Solid Input' },
      { label: 'Output Style', value: 'Hollow Shaft / Single & Double Solid' },
    ],
    applications: ['Food & Packaging', 'Textile', 'Wood Working Machines', 'Pharma'],
  },
  {
    id: 'nws-servo-worm',
    series: 'NWS / NW Servo',
    name: 'High-Efficiency Servo Worm Gearbox',
    tagline: 'Economical right-angle servo reducer with compact footprint',
    category: 'Worm & Bevel',
    image: './images/pitson/nwh-7175.png',
    highlights: ['Servo-matched inertia', 'Quiet smooth mesh', 'Drop-in mounting'],
    description:
      'Combines the quiet, self-locking benefits of worm gearing with CNC-finished servo input adapters for cost-effective automated indexing, vertical lifts, and positioning axes.',
    gallery: [
      { src: './images/pitson/nwh-7175.png', caption: 'NWS / NWH Servo Variant' },
      { src: './images/pitson/nw-63-sie.png', caption: 'Motor-Coupled Variant' },
    ],
    specs: [
      { label: 'Input Adapter', value: 'Custom Servo / Stepper Flange' },
      { label: 'Housing', value: 'High-strength die-cast / SG iron' },
      { label: 'Mounting', value: '6-sided tapped mounting faces' },
    ],
    applications: ['Food & Packaging', 'AGV & AMR', 'Pharma', 'Textile'],
  },
  {
    id: 'w-series',
    series: 'W Series',
    name: 'High-Torque Zero-Backlash Precision Gearbox',
    tagline: 'Heavy-duty zero-backlash reducer for high shock & tilt loads',
    category: 'Precision & Servo',
    image: './images/pitson/ptc-output-solid-shaft.webp',
    catalogueSize: 'PDF · Datasheet',
    highlights: ['Zero backlash', 'Extreme torsional rigidity', 'Compact axial depth'],
    description:
      'Built specifically for high-inertia industrial turntables, defense azimuth-elevation drives, and radar tracking pedestals where zero play and immense shock-load tolerance are non-negotiable.',
    gallery: [
      { src: './images/pitson/ptc-output-solid-shaft.webp', caption: 'W Series Solid Output Configuration' },
      { src: './images/pitson/ptc-output-flange.webp', caption: 'Flange Interface Configuration' },
    ],
    specs: [
      { label: 'Backlash', value: 'Zero Backlash Class' },
      { label: 'Application Focus', value: 'Azimuth-Elevation / Radar / Heavy Robots' },
      { label: 'Shock Load Rating', value: 'Up to 5x nominal torque (E-stop)' },
    ],
    applications: ['Defense & Security', 'Aerospace Technology', 'Robotics & Automation'],
  },
  {
    id: 'act-actuator',
    series: 'ACT Series',
    name: 'Rotary Harmonic Actuator for Robot Joints',
    tagline: 'All-in-one integrated actuator for collaborative & industrial robots',
    category: 'Actuators & Linear',
    image: './images/pitson/act-robot-joint.png',
    badge: 'Integrated',
    catalogueSize: 'PDF · Datasheet',
    highlights: ['Motor + Reducer + Encoder', 'Hollow cable bore', 'Plug-and-play'],
    description:
      'Compact robotic joint module uniting a high-torque frameless motor, zero-backlash strain wave reducer, absolute encoder, and cross-roller output bearing inside a precision machined aluminum housing.',
    gallery: [
      { src: './images/pitson/act-robot-joint.png', caption: 'ACT Joint Actuator Family' },
    ],
    specs: [
      { label: 'Architecture', value: 'Integrated Motor + Strain Wave + Bearing' },
      { label: 'Feedback', value: 'Dual Absolute Encoder Option' },
      { label: 'Communication', value: 'CANopen / EtherCAT Ready' },
    ],
    applications: ['Robotics & Automation', 'Medical Technology', 'AGV & AMR', 'Defense & Security'],
  },
  {
    id: 'bldc-motors',
    series: 'AL Series',
    name: 'Brushless DC (BLDC) Motors & Drivers',
    tagline: 'High-efficiency BLDC motors matched to Toro gearboxes',
    category: 'Actuators & Linear',
    image: './images/pitson/bldc-motor.png',
    catalogueSize: 'PDF · approx. 5 MB',
    highlights: ['Compact power density', 'Closed-loop drivers', 'Direct PTL fit'],
    description:
      'Precision-balanced AL Series BLDC motors and matched motor drivers (DRV-BL120 / DRV-BL300) engineered for seamless pairing with Toro planetary and worm reducers.',
    gallery: [
      { src: './images/pitson/bldc-motor.png', caption: 'AL Series BLDC Motors & Matched Drivers' },
    ],
    specs: [
      { label: 'Driver Options', value: 'Closed-Loop & Open-Loop PID' },
      { label: 'Control Modes', value: 'Speed / Torque / RS-232 / External Analog' },
      { label: 'Gearbox Pairing', value: 'Direct mount to PTL / NW / NWP Series' },
    ],
    applications: ['AGV & AMR', 'Medical Technology', 'Pharma', 'Food & Packaging'],
  },
  {
    id: 'rack-pinion',
    series: 'DIN 5 / 6 / 7',
    name: 'Precision Rack & Pinion Linear Drives',
    tagline: 'Hardened & ground helical/spur racks and pinions for long axes',
    category: 'Actuators & Linear',
    image: './images/pitson/spur-rack.png',
    catalogueSize: 'PDF · approx. 6 MB',
    highlights: ['DIN 5, 6, 7 accuracy', 'Continuous joinable lengths', 'Induction hardened'],
    description:
      'High-rigidity precision spur and helical gear racks paired with matched pinions for CNC routers, plasma/laser gantries, heavy machine tools, and linear transfer robots.',
    gallery: [
      { src: './images/pitson/spur-rack.png', caption: 'Precision Spur & Helical Rack & Pinion' },
      { src: './images/pitson/lg-rack-pinion.jpg', caption: 'Industrial Rack Manufacturing' },
    ],
    specs: [
      { label: 'Quality Grades', value: 'DIN 5, DIN 6, DIN 7 (Ground & Milled)' },
      { label: 'Tooth Profiles', value: 'Straight Spur & Helical' },
      { label: 'Heat Treatment', value: 'Case-hardened / Induction hardened teeth' },
    ],
    applications: ['CNC-VMC-SPM', 'Machine Tools', 'Wood Working Machines', 'Robotics & Automation'],
  },
  {
    id: 'single-screw-extruder',
    series: 'SSE Series',
    name: 'Single Screw Extruder Gearbox',
    tagline: 'High-thrust helical gearbox engineered for plastic extrusion lines',
    category: 'Extruder & Heavy',
    image: './images/pitson/custom-120sp.png',
    highlights: ['Integrated thrust bearing', 'Case-hardened helical', 'High thermal rating'],
    description:
      'Heavy-duty single screw extruder drives with oversized axial thrust bearings to absorb extreme back-pressure from polymer extrusion, complete with forced lubrication and cooling coils.',
    gallery: [
      { src: './images/pitson/custom-120sp.png', caption: 'SSE Heavy Extruder Gearbox Unit' },
    ],
    specs: [
      { label: 'Gear Geometry', value: 'Hardened & Profile-Ground Helical' },
      { label: 'Thrust Capacity', value: 'Heavy-duty spherical roller thrust bearing' },
      { label: 'Cooling', value: 'Fan / Oil-water heat exchanger options' },
    ],
    applications: ['Industrial Extrusion', 'Heavy Process Machinery'],
  },
  {
    id: 'counter-twin-screw',
    series: 'CRTSE Series',
    name: 'Counter-Rotating Twin Screw Extruder Gearbox',
    tagline: 'Synchronized dual-output torque splitter for rigid PVC lines',
    category: 'Extruder & Heavy',
    image: './images/pitson/parallel-counter.jpg',
    highlights: ['Balanced dual output', 'Split torque distribution', 'Heavy housing'],
    description:
      'Precision-balanced torque-divider gearboxes built for counter-rotating twin-screw PVC pipe and profile extruders, featuring rigid nodular cast-iron housings and symmetric output shafts.',
    gallery: [
      { src: './images/pitson/parallel-counter.jpg', caption: 'Parallel & Counter-Rotating Twin Screw Architecture' },
    ],
    specs: [
      { label: 'Output Configuration', value: 'Counter-Rotating Dual Shaft' },
      { label: 'Housing', value: 'Stress-relieved cast steel / SG iron' },
      { label: 'Lubrication', value: 'Forced circulation with pressure switch' },
    ],
    applications: ['Industrial Extrusion', 'Heavy Process Machinery'],
  },
  {
    id: 'co-twin-screw',
    series: 'COPTSE Series',
    name: 'Co-Rotating Parallel Twin Screw Extruder Gearbox',
    tagline: 'Ultra-high torque density for compounding & masterbatch plants',
    category: 'Extruder & Heavy',
    image: './images/pitson/custom-chh.png',
    highlights: ['High torque density', 'Symmetric load split', 'Low vibration'],
    description:
      'Designed specifically for high-speed compounding lines requiring exceptional torque transmission across compact center distances with minimal noise and heat rise.',
    gallery: [
      { src: './images/pitson/custom-chh.png', caption: 'High-Torque Co-Rotating Extruder Drive' },
      { src: './images/pitson/parallel-counter.jpg', caption: 'Twin-Screw Drive Assembly' },
    ],
    specs: [
      { label: 'Output Direction', value: 'Co-Rotating Parallel Twin Shaft' },
      { label: 'Gear Standard', value: 'DIN 5–6 Ground Helical Alloy Steel' },
      { label: 'Cooling Options', value: 'External Oil-Cooling Skid Ready' },
    ],
    applications: ['Industrial Extrusion', 'Heavy Process Machinery'],
  },
  {
    id: 'loose-gears',
    series: 'Custom Gears',
    name: 'Loose Gears & Precision Spare Parts',
    tagline: 'Spur, helical, bevel, worm, and internal gears ground to spec',
    category: 'Custom & Spares',
    image: './images/pitson/lg-spares.jpg',
    highlights: ['CNC hobbing & grinding', 'Reverse engineering', 'CMM inspected'],
    description:
      'Complete in-house gear manufacturing facility covering turning, CNC hobbing, shaping, heat treatment, profile grinding, and precision gear metrology for OEM production and urgent plant spares.',
    gallery: [
      { src: './images/pitson/lg-spares.jpg', caption: 'Precision Spare Gear Sets' },
      { src: './images/pitson/lg-hobbing.jpg', caption: 'CNC Gear Hobbing' },
      { src: './images/pitson/lg-helical-hob.jpg', caption: 'Helical Gear Cutting' },
      { src: './images/pitson/lg-grinding.jpg', caption: 'Profile Gear Grinding' },
      { src: './images/pitson/lg-inspection.jpg', caption: 'Quality & Metrology Inspection' },
    ],
    specs: [
      { label: 'Gear Types', value: 'Spur, Helical, Herringbone, Bevel, Worm, Splines' },
      { label: 'Accuracy', value: 'Up to DIN 4–6 Profile Ground' },
      { label: 'Materials', value: '20MnCr5, 18CrNiMo7-6, EN24, Bronze & Stainless' },
    ],
    applications: ['Machine Tools', 'Heavy Process Machinery', 'Industrial Extrusion', 'Defense & Security'],
  },
  {
    id: 'custom-gearboxes',
    series: 'Custom Built',
    name: 'Custom Engineered & Drop-In Gearboxes',
    tagline: 'Bespoke reducers engineered from concept or reverse-engineered',
    category: 'Custom & Spares',
    image: './images/pitson/custom-k7.png',
    badge: 'Bespoke',
    highlights: ['1-off to batch production', 'European drop-in', 'Full CAD & FEA'],
    description:
      'When off-the-shelf drives cannot satisfy your torque, envelope, backlash, or mounting constraints, Toro Transmission engineers a custom gearbox from first principles — or faithfully reverse-engineers obsolete global units.',
    gallery: [
      { src: './images/pitson/custom-k7.png', caption: 'Custom Multi-Stage Drive (K7 Series)' },
      { src: './images/pitson/custom-f7.png', caption: 'Custom Flange-Mount Gearbox (F7)' },
      { src: './images/pitson/custom-pxr.png', caption: 'Special Purpose PXR Reducer' },
      { src: './images/pitson/custom-01.png', caption: 'Bespoke Enclosed Gear Unit' },
      { src: './images/pitson/custom-machined.png', caption: 'Machined Gear Internals' },
      { src: './images/pitson/custom-shop.jpg', caption: 'In-House Assembly Bay' },
    ],
    specs: [
      { label: 'Engineering', value: '3D CAD, Load Analysis, Prototyping' },
      { label: 'Capability', value: 'Power Lock, Holdback & Custom Retrofits' },
      { label: 'Quality', value: 'Full Metrology & QC Documentation' },
    ],
    applications: ['Defense & Security', 'Aerospace Technology', 'Machine Tools', 'Heavy Process Machinery'],
  },
];

export const APPLICATIONS = [
  { name: 'Robotics & Automation', image: './images/pitson/app-robotics.jpg', series: 'PTC · PSW · ACT', desc: '6-axis industrial arms, cobots, SCARA & delta joints requiring zero backlash and high stiffness.' },
  { name: 'Defense & Security', image: './images/pitson/app-antenna.jpg', series: 'PTC · W · PSC', desc: 'Azimuth-elevation radar pedestals, electro-optical trackers, and ruggedized field positioners.' },
  { name: 'Aerospace Technology', image: './images/pitson/app-solar.jpg', series: 'PSW · Custom', desc: 'High torque-to-weight tracking drives, test rigs, and ultra-reliable positioning hardware.' },
  { name: 'Medical Technology', image: './images/pitson/app-medical.jpg', series: 'PSW · ACT · AL', desc: 'Silent, grease-sealed precision actuation for surgical robotics and diagnostic imaging tables.' },
  { name: 'Food & Packaging', image: './images/pitson/app-packaging.jpg', series: 'NWP · NW · PTL', desc: 'Washdown-ready rotary indexing, case packers, labeling lines, and high-speed wrapping axes.' },
  { name: 'AGV & AMR', image: './images/pitson/app-conveyor.jpg', series: 'PTL · AL BLDC', desc: 'Compact low-voltage traction and steering drives maximizing battery runtime and payload.' },
  { name: 'Pharma', image: './images/pitson/app-rotary.jpg', series: 'PHG · NW · PTL', desc: 'Clean, oil-tight indexing platforms for blistering, vial filling, and inspection carousels.' },
  { name: 'Textile', image: './images/pitson/app-printing.jpg', series: 'NWP · K1 · NW', desc: 'Synchronized multi-axis drives maintaining crisp tension and speed accuracy 24/7.' },
  { name: 'Measuring Machines', image: './images/pitson/lg-inspection.jpg', series: 'PHG · PSW', desc: 'Ultra-smooth arc-second rotary axes for CMMs, optical metrology, and inspection rigs.' },
  { name: 'Machine Tools', image: './images/pitson/app-machine-tool.jpg', series: 'PTC · PSC · Rack', desc: 'Heavy rotary trunnions, tool changers, and rigid gantry feed systems.' },
  { name: 'CNC · VMC · SPM', image: './images/pitson/app-turret.jpg', series: 'NWP · PTC · Rack', desc: 'Zero-backlash tool turrets, pallet changers, and special-purpose machining heads.' },
  { name: 'Wood Working Machines', image: './images/pitson/app-gantry.jpg', series: 'K1 · Rack & Pinion', desc: 'High-speed linear gantries, edge banders, and 5-axis CNC router heads.' },
  { name: 'Semiconductor Systems', image: './images/pitson/app-welding.jpg', series: 'PSW · PHG · ACT', desc: 'High-repeatability wafer handling, stage alignment, and cleanroom motion control.' },
];

export const CATALOGUES = [
  { group: 'Complete Range', title: 'All Products Brochure', desc: 'Overview of the complete Toro Transmission range of precision gearboxes in one PDF.', size: 'PDF · approx. 8 MB', image: './images/pitson/ptc400-hero.webp', productId: 'ptc-series' },
  { group: 'Precision & Servo Gearboxes', title: 'PTC Series Zero Backlash Gearbox', desc: 'Zero-backlash precision gearbox for robotics and precision rotary axes.', size: 'PDF · approx. 14 MB', image: './images/pitson/ptc17.png', productId: 'ptc-series' },
  { group: 'Precision & Servo Gearboxes', title: 'Strain Wave (SW) Harmonic Gearbox', desc: 'Compact, high-ratio harmonic drive with near-zero backlash.', size: 'PDF · approx. 12 MB', image: './images/pitson/act-robot-joint.png', productId: 'psw-harmonic' },
  { group: 'Precision & Servo Gearboxes', title: 'W Series High Torque Precision Gearbox', desc: 'Zero-backlash, high-torque precision reducer for heavy pedestals.', size: 'PDF · Datasheet', image: './images/pitson/ptc-output-solid-shaft.webp', productId: 'w-series' },
  { group: 'Precision & Servo Gearboxes', title: 'PHG Series Hollow Rotary Gearbox', desc: 'Hollow rotary table for precision indexing and turntables.', size: 'PDF · approx. 6 MB', image: './images/pitson/phg-hollow.png', productId: 'phg-hollow' },
  { group: 'Precision & Servo Gearboxes', title: 'Servo Planetary Gearbox (PTL)', desc: 'Low-backlash planetary gearbox for dynamic servo motors.', size: 'PDF · Datasheet', image: './images/pitson/ptl-planetary.png', productId: 'ptl-planetary' },
  { group: 'Worm & Bevel Gearboxes', title: 'NWP Low-Backlash Worm Gearbox', desc: 'Adjustable low-backlash worm gearbox engineered for servo motors.', size: 'PDF · approx. 22 MB', image: './images/pitson/nwp-hero.webp', productId: 'nwp-series' },
  { group: 'Worm & Bevel Gearboxes', title: 'K1 Series Spiral Bevel Gearbox', desc: 'Precision right-angle spiral bevel gearbox with low noise.', size: 'PDF · approx. 3 MB', image: './images/pitson/bevel-k1.png', productId: 'k1-bevel' },
  { group: 'Actuators, Motors & Gears', title: 'Actuator Gearbox for Robot Joints', desc: 'Rotary harmonic actuator integrated for collaborative robot joints.', size: 'PDF · Datasheet', image: './images/pitson/act-robot-joint.png', productId: 'act-actuator' },
  { group: 'Actuators, Motors & Gears', title: 'AL Series BLDC Motors', desc: 'Brushless DC motors and drivers to pair with Toro gearboxes.', size: 'PDF · approx. 5 MB', image: './images/pitson/bldc-motor.png', productId: 'bldc-motors' },
  { group: 'Actuators, Motors & Gears', title: 'Rack & Pinion Gears (DIN 5, 6, 7)', desc: 'Precision hardened racks and pinions for linear motion axes.', size: 'PDF · approx. 6 MB', image: './images/pitson/spur-rack.png', productId: 'rack-pinion' },
];

export const PHILOSOPHY_VALUES = [
  { num: '01', title: 'Engineered Innovation', desc: 'We apply deep engineered gearing innovation to understand and solve our customers’ toughest motion problems.' },
  { num: '02', title: 'Long-Term Partnership', desc: 'We work in close partnership with customers and suppliers, delivering enhanced product and service offerings.' },
  { num: '03', title: 'Rapid Expertise', desc: 'We deliver deep application expertise with responsive gearing engineering and technical support.' },
  { num: '04', title: 'Total Value', desc: 'We add measurable value by reducing total cost of ownership. Our customers remain central to everything we do.' },
];

export const MARQUEE_ITEMS = [
  'Zero Backlash Gearboxes',
  'Strain Wave Harmonic Drives',
  'Precision Planetary',
  'Servo Worm Reducers',
  'Extruder Drives',
  'Robotics & Automation',
  'Defense & Aerospace',
  'DIN 4–6 Profile Ground',
  'Custom Engineering',
];
