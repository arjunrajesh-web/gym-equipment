// Seeds the UNI sports demo catalogue of Toorx equipment.
//
// ⚠ PLACEHOLDER DATA. Model codes follow Toorx's product-line naming
// (TRX treadmills, BRX bikes, SRX indoor cycles, ERX ellipticals, MSX
// multi-gyms, WBX benches), but every spec, price, description and photo
// here is illustrative. Replace them with Toorx's official data sheets,
// your real prices and real product photography before launch.
//
// Photos: Unsplash (free license), hotlinked from images.unsplash.com.
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

// ── Imagery ──────────────────────────────────────────────────────────────
const IMG = {
  // dark / moody
  darkGymLine: u("1778828494354-9b717d36dc99"),
  gymMachines: u("1689877020200-403d8542d95d"),
  gymRowMachines: u("1637430308606-86576d8fef3c"),
  rackPlatesDark: u("1674834727206-4bc272bfd8da"),
  dumbbellsDark: u("1734630341082-0fec0e10126c"),
  rackGrayscale: u("1590487988256-9ed24133863e"),
  athleteGrayscale: u("1526506118085-60ce8714f8c5"),
  ellipticalWoman: u("1571388072750-31a921b3d900"),
  crossTrainer: u("1675026482188-8102367ecc16"),
  redCable: u("1790094180995-2b95b0680009"),
  spinRoom: u("1598289431512-b97b0917affc"),
  treadmillsDim: u("1740895307943-7878df384db1"),
  treadmillsMindset: u("1792602119403-b65cd81befc8"),
  darkHall: u("1770513649465-2c60c8039806"),
  treadmillRunner: u("1633394782240-f81aba3f850d"),
  treadmillRowDark: u("1639897454325-ed0e790f6388"),
  slamBall: u("1603665409265-bdc00027c217"),
  // lighter
  treadmillWindow: u("1697490565763-e2355f482371"),
  treadmillsWindows: u("1757924284732-4189190321cf"),
  treadmillRow: u("1721394749382-223a18ce8bb9"),
  cardioRow: u("1765728617805-b9f22d64e5b3"),
  treadmillsMachines: u("1771586791190-97ed536c54af"),
  bikeCurtain: u("1707985287164-c84627ad6eba"),
  bikeCurtainB: u("1707985287123-4bd2e9152d3d"),
  bikeWhite: u("1637904215427-42481f0eaefa"),
  bikesWoodFloor: u("1637907380004-827e30fa7d72"),
  rowerSeated: u("1467818488384-3a21f2b79959"),
  rowerGym: u("1780398585038-d77d3817c3c6"),
  machinesRunner: u("1790094180720-8b9b4405ae14"),
  machinesRow: u("1774864040225-867c8806d78e"),
  machinesSunlit: u("1790094180722-66931833fe93"),
  sleekGym: u("1778828494365-c798ff9cce2c"),
  homePowerRack: u("1786389865984-1c3ae7b362b7"),
  powerRackGym: u("1784798228092-659924b1a15b"),
  barbellOnRack: u("1558611848-73f7eb4001a1"),
  barbellBench: u("1765728617086-5d16a7bac916"),
  benchWindow: u("1790094180820-f511dd586433"),
  dumbbellRack: u("1775993699105-4d18bcac7e54"),
  dumbbellStack: u("1638536532686-d610adfc8e5c"),
  dumbbellPair: u("1638536534984-0d98ccdb6af5"),
  hexRow: u("1685633224688-6a77675eb119"),
  kettlebellMono: u("1653647358769-c0465db60293"),
  matsWall: u("1763004871583-4183d64096b1"),
  bandsWood: u("1584735935682-2f2b69dff9d2"),
  // equipment-focused, moody (Dec 2026 refresh)
  tmLuxe: u("1637713871652-4c9f1e601209"),
  tmBlue: u("1635887272111-2252b582d9c5"),
  tmDarkFrame: u("1611455637843-e1680ff2ad87"),
  tmSilhouette: u("1580977345188-0f9997ed457f"),
  spinLed: u("1637633716870-3460aa785ff4"),
  spinRed: u("1626379486283-5f9ccf9b7f74"),
  spinMono: u("1598290068762-8a427fd42e7e"),
  ellipticalCity: u("1786104135351-b183105df761"),
  rowerHandle: u("1519505645104-c7be90e0d630"),
  stackChain: u("1790094181064-9782262bab25"),
  cableRed: u("1790094181072-721c079061ef"),
  benchDumbbells: u("1592494624782-b5bee232f156"),
  rackHome: u("1590487988274-946a8635e5d6"),
  dumbbellDrama: u("1672344048213-76b6e77304bd"),
  dumbbellsMono: u("1612099197070-4db4ab9abcd4"),
  kettlebellChalk: u("1644085159448-1659fd88a217"),
  kettlebellsRow: u("1632077804406-188472f1a810"),
  matDumbbells: u("1683758507025-6e74ad3ca1e5"),
};

const categories = [
  { slug: "treadmills", name: "Treadmills", image: IMG.tmLuxe, description: "Folding home treadmills to commercial running machines." },
  { slug: "exercise-bikes", name: "Exercise Bikes", image: IMG.spinLed, description: "Upright and recumbent bikes with magnetic and ergometer resistance." },
  { slug: "indoor-cycles", name: "Indoor Cycles", image: IMG.spinRed, description: "Spin bikes with heavy flywheels for high-intensity rides." },
  { slug: "ellipticals", name: "Ellipticals", image: IMG.ellipticalCity, description: "Low-impact, full-body cardio for every level." },
  { slug: "rowers", name: "Rowers", image: IMG.rowerHandle, description: "Magnetic and air rowers for total-body conditioning." },
  { slug: "multi-gyms", name: "Multi-Gyms", image: IMG.stackChain, description: "Home gyms and functional trainers with selectorised stacks." },
  { slug: "benches-racks", name: "Benches & Racks", image: IMG.benchDumbbells, description: "Adjustable benches, power racks and lifting stations." },
  { slug: "weights-accessories", name: "Weights & Accessories", image: IMG.dumbbellDrama, description: "Dumbbells, kettlebells, mats and bands." },
];

const focuses = [
  { slug: "cardio", name: "Cardio & Endurance", image: IMG.treadmillRowDark, description: "Treadmills, bikes, ellipticals and rowers." },
  { slug: "strength", name: "Strength Training", image: IMG.rackGrayscale, description: "Multi-gyms, racks, benches and free weights." },
  { slug: "hiit", name: "HIIT & Performance", image: IMG.athleteGrayscale, description: "Indoor cycles, rowers and kit for intervals." },
  { slug: "home-gym", name: "Home Gym", image: IMG.homePowerRack, description: "Everything you need to train at home." },
  { slug: "compact", name: "Compact & Foldable", image: IMG.treadmillRow, description: "Full training for smaller spaces." },
];

type Seed = {
  code: string;
  name: string;
  category: string;
  focuses: string[];
  use: "HOME" | "STUDIO" | "BOTH"; // STUDIO = commercial grade
  price: number; // dollars
  compareAt?: number;
  stock: number;
  featured?: boolean;
  isNew?: boolean;
  popularity: number;
  tagline: string;
  description: string;
  highlights: string[];
  specs: [string, string][];
  dimensions: string;
  materials: string;
  images: string[];
};

const products: Seed[] = [
  // ── Treadmills ─────────────────────────────────────────────────────────
  {
    code: "TRX-WALKER", name: "Walker Compact Treadmill", category: "treadmills", focuses: ["cardio", "compact", "home-gym"], use: "HOME",
    price: 899, stock: 18, isNew: true, popularity: 78,
    tagline: "A slim, under-desk-friendly treadmill for daily steps.",
    description: "A compact walking and light-jogging treadmill for apartments and home offices. It folds flat, rolls away on built-in wheels and runs quietly enough for early mornings.",
    highlights: ["Folds flat for storage", "Quiet DC motor", "Built-in transport wheels", "Bluetooth app connectivity"],
    specs: [["Speed", "1–12 km/h"], ["Running surface", "120 × 42 cm"], ["Motor", "1.5 HP continuous"], ["Max user weight", "110 kg"], ["Warranty", "2 years"]],
    dimensions: "155 × 68 × 112 cm", materials: "Steel frame, ABS covers",
    images: [IMG.tmLuxe, IMG.treadmillRow],
  },
  {
    code: "TRX-VOYAGER", name: "Voyager Folding Treadmill", category: "treadmills", focuses: ["cardio", "home-gym", "compact"], use: "HOME",
    price: 1490, compareAt: 1690, stock: 14, featured: true, popularity: 90,
    tagline: "Folding home treadmill with auto-incline and HRC programmes.",
    description: "A full-size folding treadmill for running at home. Motorised incline, heart-rate-controlled programmes and a cushioned deck make it a serious training partner that still folds away after every session.",
    highlights: ["Motorised incline 0–15%", "Heart-rate-controlled programmes", "Cushioned deck", "Soft-drop folding"],
    specs: [["Speed", "1–18 km/h"], ["Incline", "0–15%, motorised"], ["Running surface", "140 × 50 cm"], ["Motor", "2.5 HP continuous"], ["Max user weight", "130 kg"], ["Warranty", "3 years"]],
    dimensions: "185 × 80 × 140 cm", materials: "Steel frame, aluminium side rails",
    images: [IMG.tmSilhouette, IMG.treadmillRunner],
  },
  {
    code: "TRX-3500", name: "Performance Folding Treadmill", category: "treadmills", focuses: ["cardio", "home-gym"], use: "HOME",
    price: 1990, stock: 10, popularity: 82,
    tagline: "More power, a wider belt and a bigger console.",
    description: "Built for regular runners: a stronger motor, a wider belt and a large LCD console with built-in programmes, while keeping the space-saving folding frame.",
    highlights: ["Wide 52 cm belt", "3.0 HP motor", "Large LCD console", "Shock-absorbing suspension"],
    specs: [["Speed", "1–20 km/h"], ["Incline", "0–15%, motorised"], ["Running surface", "145 × 52 cm"], ["Motor", "3.0 HP continuous"], ["Max user weight", "140 kg"], ["Warranty", "3 years"]],
    dimensions: "195 × 84 × 145 cm", materials: "Steel frame, aluminium side rails",
    images: [IMG.tmDarkFrame, IMG.treadmillsWindows],
  },
  {
    code: "TRX-POWER", name: "Power Treadmill", category: "treadmills", focuses: ["cardio", "hiit"], use: "BOTH",
    price: 2690, stock: 8, featured: true, isNew: true, popularity: 94,
    tagline: "Heavy-duty running for home gyms and light commercial use.",
    description: "A heavy-duty treadmill with a powerful AC-grade drive, a long running surface and a reinforced frame rated for light commercial use in hotels, condos and personal-training studios.",
    highlights: ["4.0 HP motor", "Long 155 cm running surface", "Rated for light commercial use", "Touch console with programmes"],
    specs: [["Speed", "0.8–22 km/h"], ["Incline", "0–18%"], ["Running surface", "155 × 56 cm"], ["Motor", "4.0 HP continuous"], ["Max user weight", "160 kg"], ["Warranty", "5 years motor · 2 years parts"]],
    dimensions: "205 × 88 × 150 cm", materials: "Reinforced steel frame",
    images: [IMG.treadmillsDim, IMG.treadmillsMindset],
  },
  {
    code: "TRX-9000", name: "Pro Commercial Treadmill", category: "treadmills", focuses: ["cardio"], use: "STUDIO",
    price: 6490, stock: 4, popularity: 70,
    tagline: "A commercial running machine built for all-day gym floors.",
    description: "Designed for commercial gyms: an AC motor built for continuous duty, a heavy-gauge frame and a low-maintenance deck and belt system.",
    highlights: ["AC motor for continuous duty", "Commercial-grade frame", "Low-maintenance deck", "Emergency stop and safety key"],
    specs: [["Speed", "0.8–25 km/h"], ["Incline", "0–20%"], ["Running surface", "160 × 58 cm"], ["Motor", "5.0 HP AC"], ["Max user weight", "180 kg"], ["Warranty", "Commercial warranty"]],
    dimensions: "215 × 92 × 160 cm", materials: "Heavy-gauge steel",
    images: [IMG.tmBlue, IMG.treadmillRowDark],
  },

  // ── Exercise bikes ─────────────────────────────────────────────────────
  {
    code: "BRX-90", name: "Magnetic Upright Bike", category: "exercise-bikes", focuses: ["cardio", "home-gym", "compact"], use: "HOME",
    price: 549, stock: 25, popularity: 76,
    tagline: "Smooth, quiet magnetic resistance for everyday rides.",
    description: "A compact upright bike with smooth magnetic resistance, an easy-read console and a comfortable adjustable saddle. Ideal for daily cardio at home.",
    highlights: ["16-level magnetic resistance", "Quiet belt drive", "Hand-pulse sensors", "Adjustable saddle"],
    specs: [["Resistance", "Magnetic, 16 levels"], ["Flywheel", "8 kg equivalent"], ["Max user weight", "120 kg"], ["Warranty", "2 years"]],
    dimensions: "98 × 55 × 140 cm", materials: "Steel frame",
    images: [IMG.spinLed, IMG.bikeCurtain],
  },
  {
    code: "BRX-3000", name: "Ergometer Upright Bike", category: "exercise-bikes", focuses: ["cardio", "home-gym"], use: "BOTH",
    price: 990, stock: 12, featured: true, popularity: 85,
    tagline: "Electromagnetic ergometer with watt-controlled training.",
    description: "An ergometer bike with electromagnetic resistance controlled in watts, so the workload stays exact whatever your cadence. Includes heart-rate programmes and chest-strap compatibility.",
    highlights: ["Watt-controlled ergometer", "Electromagnetic resistance", "Heart-rate programmes", "Step-through frame"],
    specs: [["Resistance", "Electromagnetic, 32 levels"], ["Power range", "10–350 W"], ["Max user weight", "135 kg"], ["Warranty", "3 years"]],
    dimensions: "105 × 58 × 145 cm", materials: "Steel frame",
    images: [IMG.bikesWoodFloor, IMG.bikeCurtainB],
  },
  {
    code: "BRX-R95", name: "Comfort Recumbent Bike", category: "exercise-bikes", focuses: ["cardio", "home-gym"], use: "HOME",
    price: 1090, stock: 9, popularity: 68,
    tagline: "Supported, back-friendly cardio with an easy step-in.",
    description: "A recumbent bike with a padded back-rest, a low step-in frame and gentle magnetic resistance. Great for rehabilitation, older riders and long, comfortable sessions.",
    highlights: ["Padded seat and back-rest", "Low step-in frame", "Magnetic resistance", "Side handlebars with pulse grips"],
    specs: [["Resistance", "Magnetic, 24 levels"], ["Max user weight", "135 kg"], ["Warranty", "3 years"]],
    dimensions: "160 × 65 × 110 cm", materials: "Steel frame",
    images: [IMG.bikeCurtainB, IMG.bikeCurtain],
  },

  // ── Indoor cycles ──────────────────────────────────────────────────────
  {
    code: "SRX-60", name: "Indoor Cycle", category: "indoor-cycles", focuses: ["hiit", "cardio", "home-gym"], use: "HOME",
    price: 690, stock: 20, popularity: 80,
    tagline: "Studio-style riding at home with a heavy flywheel.",
    description: "A sturdy indoor cycle with a heavy flywheel and friction resistance for that classic spin-studio feel. Fully adjustable saddle and handlebars.",
    highlights: ["Heavy flywheel", "Micro-adjust resistance", "Emergency brake", "4-way adjustable saddle"],
    specs: [["Flywheel", "20 kg"], ["Resistance", "Friction, micro-adjust"], ["Max user weight", "120 kg"], ["Warranty", "2 years"]],
    dimensions: "118 × 52 × 115 cm", materials: "Steel frame",
    images: [IMG.spinRed, IMG.spinRoom],
  },
  {
    code: "SRX-90", name: "Magnetic Indoor Cycle", category: "indoor-cycles", focuses: ["hiit", "cardio"], use: "BOTH",
    price: 1190, stock: 11, featured: true, isNew: true, popularity: 91,
    tagline: "Silent magnetic resistance and a power-ready console.",
    description: "Magnetic resistance, a silent belt drive and a console that shows cadence, power and heart rate. Built for interval training at home or in boutique studios.",
    highlights: ["Magnetic resistance", "Silent belt drive", "Cadence & power readout", "SPD/toe-cage pedals"],
    specs: [["Flywheel", "Perimeter-weighted"], ["Resistance", "Magnetic, 100 levels"], ["Max user weight", "135 kg"], ["Warranty", "3 years"]],
    dimensions: "125 × 55 × 120 cm", materials: "Steel frame, aluminium seat post",
    images: [IMG.spinRoom, IMG.spinMono],
  },
  {
    code: "SRX-500", name: "Commercial Indoor Cycle", category: "indoor-cycles", focuses: ["hiit"], use: "STUDIO",
    price: 1890, stock: 6, popularity: 66,
    tagline: "Built for back-to-back classes on studio floors.",
    description: "A commercial indoor cycle with a rust-proof frame, sealed components and quick adjustments, designed for group cycling studios.",
    highlights: ["Commercial rating", "Rust-resistant frame", "Sealed bearings", "Quick-release adjustments"],
    specs: [["Resistance", "Magnetic"], ["Max user weight", "150 kg"], ["Warranty", "Commercial warranty"]],
    dimensions: "130 × 58 × 125 cm", materials: "Steel frame, aluminium components",
    images: [IMG.spinMono, IMG.spinRed],
  },

  // ── Ellipticals ────────────────────────────────────────────────────────
  {
    code: "ERX-100", name: "Compact Elliptical", category: "ellipticals", focuses: ["cardio", "compact", "home-gym"], use: "HOME",
    price: 649, stock: 16, popularity: 72,
    tagline: "Low-impact full-body cardio in a small footprint.",
    description: "A compact elliptical for smaller rooms, with a smooth stride, moving handlebars for upper-body work and a simple console.",
    highlights: ["Smooth magnetic resistance", "Moving handlebars", "Compact footprint", "Hand-pulse sensors"],
    specs: [["Resistance", "Magnetic, 8 levels"], ["Stride length", "33 cm"], ["Max user weight", "110 kg"], ["Warranty", "2 years"]],
    dimensions: "120 × 60 × 155 cm", materials: "Steel frame",
    images: [IMG.crossTrainer, IMG.ellipticalWoman],
  },
  {
    code: "ERX-500", name: "Ergometer Elliptical", category: "ellipticals", focuses: ["cardio", "home-gym"], use: "BOTH",
    price: 1290, stock: 9, featured: true, popularity: 84,
    tagline: "Watt-controlled elliptical with a natural, long stride.",
    description: "An electromagnetic ergometer elliptical with a long, natural stride and watt-controlled programmes, built for daily use at home or in light commercial spaces.",
    highlights: ["Electromagnetic ergometer", "Long natural stride", "Watt and HR programmes", "Heavy flywheel"],
    specs: [["Resistance", "Electromagnetic, 32 levels"], ["Stride length", "46 cm"], ["Max user weight", "150 kg"], ["Warranty", "3 years"]],
    dimensions: "175 × 65 × 165 cm", materials: "Steel frame",
    images: [IMG.ellipticalCity, IMG.crossTrainer],
  },
  {
    code: "ERX-3000", name: "Front-Drive Elliptical", category: "ellipticals", focuses: ["cardio"], use: "HOME",
    price: 1590, stock: 7, isNew: true, popularity: 74,
    tagline: "Front-drive design with adjustable incline.",
    description: "A front-drive elliptical with adjustable ramp incline to target different muscle groups, plus a large console with built-in programmes.",
    highlights: ["Adjustable ramp incline", "Front-drive flywheel", "Large LCD console", "Oversized pedals"],
    specs: [["Resistance", "Electromagnetic, 24 levels"], ["Incline", "Adjustable ramp"], ["Max user weight", "140 kg"], ["Warranty", "3 years"]],
    dimensions: "180 × 70 × 170 cm", materials: "Steel frame",
    images: [IMG.ellipticalWoman, IMG.ellipticalCity],
  },

  // ── Rowers ─────────────────────────────────────────────────────────────
  {
    code: "ROWER-ACTIVE", name: "Active Magnetic Rower", category: "rowers", focuses: ["cardio", "hiit", "compact"], use: "HOME",
    price: 590, stock: 15, popularity: 77,
    tagline: "Quiet magnetic rowing that stores upright.",
    description: "A magnetic rower with a smooth, quiet stroke and an aluminium rail. It stands upright for storage when the session is over.",
    highlights: ["Quiet magnetic resistance", "Aluminium rail", "Stores upright", "Pivoting foot plates"],
    specs: [["Resistance", "Magnetic, 8 levels"], ["Rail length", "190 cm"], ["Max user weight", "120 kg"], ["Warranty", "2 years"]],
    dimensions: "200 × 52 × 60 cm", materials: "Steel, aluminium rail",
    images: [IMG.rowerHandle, IMG.rowerSeated],
  },
  {
    code: "ROWER-PRO", name: "Air & Magnetic Rower Pro", category: "rowers", focuses: ["hiit", "cardio"], use: "BOTH",
    price: 1190, stock: 8, featured: true, popularity: 83,
    tagline: "Air resistance plus magnetic control for hard intervals.",
    description: "Air resistance responds to how hard you pull, while the magnetic brake adds fine control. Built for interval training and CrossFit-style boxes.",
    highlights: ["Air + magnetic resistance", "Performance monitor", "Commercial-style rail", "Ergonomic handle"],
    specs: [["Resistance", "Air + magnetic, 16 levels"], ["Max user weight", "150 kg"], ["Warranty", "3 years"]],
    dimensions: "240 × 56 × 98 cm", materials: "Steel, aluminium rail",
    images: [IMG.rowerGym, IMG.rowerHandle],
  },

  // ── Multi-gyms ─────────────────────────────────────────────────────────
  {
    code: "MSX-50", name: "Compact Home Gym", category: "multi-gyms", focuses: ["strength", "home-gym", "compact"], use: "HOME",
    price: 990, stock: 10, popularity: 71,
    tagline: "Press, fly, pulldown and leg work from one stack.",
    description: "A compact multi-gym with chest press, butterfly, lat pulldown, low row and leg extension stations on a single weight stack.",
    highlights: ["5 training stations", "Single weight stack", "Fits small rooms", "Padded, adjustable seat"],
    specs: [["Weight stack", "50 kg"], ["Stations", "5"], ["Warranty", "2 years"]],
    dimensions: "165 × 105 × 205 cm", materials: "Steel frame, PU upholstery",
    images: [IMG.stackChain, IMG.machinesSunlit],
  },
  {
    code: "MSX-90", name: "Multi-Station Home Gym", category: "multi-gyms", focuses: ["strength", "home-gym"], use: "HOME",
    price: 1790, compareAt: 1990, stock: 7, featured: true, popularity: 88,
    tagline: "A full-body gym with a heavier stack and more stations.",
    description: "A complete multi-station home gym with a heavier weight stack, high and low pulleys, and a leg developer for full-body strength training.",
    highlights: ["High and low pulleys", "Leg developer", "Heavier stack", "Shrouded weight stack"],
    specs: [["Weight stack", "90 kg"], ["Stations", "7"], ["Warranty", "3 years"]],
    dimensions: "190 × 110 × 210 cm", materials: "Steel frame, PU upholstery",
    images: [IMG.machinesRunner, IMG.machinesRow],
  },
  {
    code: "MSX-3000", name: "Dual Pulley Functional Trainer", category: "multi-gyms", focuses: ["strength", "hiit"], use: "BOTH",
    price: 3490, stock: 5, featured: true, isNew: true, popularity: 92,
    tagline: "Two independent stacks. Hundreds of movements.",
    description: "A functional trainer with two independent weight stacks on height-adjustable pulley columns and a multi-grip pull-up bar, for home gyms and personal-training studios.",
    highlights: ["Dual independent stacks", "Height-adjustable pulleys", "Multi-grip pull-up bar", "Accessory storage"],
    specs: [["Weight stacks", "2 × 80 kg"], ["Pulley positions", "20"], ["Warranty", "5 years frame"]],
    dimensions: "160 × 100 × 220 cm", materials: "Heavy-gauge steel",
    images: [IMG.cableRed, IMG.redCable],
  },

  // ── Benches & racks ────────────────────────────────────────────────────
  {
    code: "WBX-70", name: "Adjustable Weight Bench", category: "benches-racks", focuses: ["strength", "home-gym"], use: "BOTH",
    price: 349, stock: 30, popularity: 79,
    tagline: "Flat, incline and decline in one sturdy bench.",
    description: "A multi-position bench for dumbbell and barbell work, with an adjustable back-rest and seat and a leg hold-down for decline work.",
    highlights: ["Flat, incline and decline", "Leg hold-down", "Transport wheels", "Thick padded upholstery"],
    specs: [["Back positions", "7"], ["Max load", "300 kg"], ["Warranty", "2 years"]],
    dimensions: "140 × 60 × 45 cm", materials: "Steel, PU upholstery",
    images: [IMG.benchDumbbells, IMG.benchWindow],
  },
  {
    code: "WBX-90", name: "Olympic Bench Station", category: "benches-racks", focuses: ["strength", "home-gym"], use: "HOME",
    price: 590, stock: 12, popularity: 67,
    tagline: "Bench press station with uprights and a leg developer.",
    description: "A bench station with adjustable uprights for Olympic bars, a preacher curl pad and a leg developer, so you can train the whole body from one station.",
    highlights: ["Adjustable uprights", "Preacher curl pad", "Leg developer", "Olympic bar compatible"],
    specs: [["Max load", "250 kg"], ["Warranty", "2 years"]],
    dimensions: "200 × 150 × 130 cm", materials: "Steel, PU upholstery",
    images: [IMG.barbellBench, IMG.barbellOnRack],
  },
  {
    code: "WLX-RACK", name: "Power Rack", category: "benches-racks", focuses: ["strength"], use: "BOTH",
    price: 1290, stock: 6, featured: true, popularity: 86,
    tagline: "Four-post power rack with safeties and plate storage.",
    description: "A full four-post rack with safety bars, J-hooks, a multi-grip pull-up bar and plate-storage horns, ready for squats, presses and pull-ups.",
    highlights: ["Safety bars and J-hooks", "Multi-grip pull-up bar", "Plate-storage horns", "Bolt-down option"],
    specs: [["Capacity", "400 kg"], ["Height", "225 cm"], ["Warranty", "5 years frame"]],
    dimensions: "140 × 130 × 225 cm", materials: "Heavy-gauge steel",
    images: [IMG.rackHome, IMG.rackPlatesDark],
  },

  // ── Weights & accessories ──────────────────────────────────────────────
  {
    code: "ACC-HEX25", name: "Hex Dumbbell Set with Rack", category: "weights-accessories", focuses: ["strength", "home-gym"], use: "BOTH",
    price: 1240, stock: 9, popularity: 75,
    tagline: "Ten pairs of rubber hex dumbbells on a three-tier rack.",
    description: "Rubber hex dumbbells from 2.5 to 25 kg with knurled chrome handles, plus a three-tier rack. The hex heads stop them rolling.",
    highlights: ["10 pairs, 2.5–25 kg", "Anti-roll hex heads", "Knurled chrome handles", "Three-tier rack"],
    specs: [["Pairs", "10"], ["Total weight", "275 kg"], ["Warranty", "2 years"]],
    dimensions: "Rack: 140 × 55 × 80 cm", materials: "Rubber, chrome steel",
    images: [IMG.hexRow, IMG.dumbbellsMono],
  },
  {
    code: "ACC-KB", name: "Cast Iron Kettlebell", category: "weights-accessories", focuses: ["strength", "hiit", "compact"], use: "BOTH",
    price: 49, stock: 80, popularity: 73,
    tagline: "Single-cast iron, 4–32 kg.",
    description: "One-piece cast-iron kettlebells with a wide, smooth handle for swings, cleans and snatches.",
    highlights: ["Single-piece cast iron", "Wide handle", "Flat base", "4–32 kg"],
    specs: [["Weights", "4, 8, 12, 16, 20, 24, 32 kg"], ["Warranty", "Lifetime"]],
    dimensions: "16 kg: 21 × 28 cm", materials: "Cast iron",
    images: [IMG.kettlebellChalk, IMG.kettlebellsRow],
  },
  {
    code: "ACC-MAT", name: "Equipment Floor Mat", category: "weights-accessories", focuses: ["home-gym", "compact"], use: "BOTH",
    price: 89, stock: 50, popularity: 64,
    tagline: "Protects floors and reduces noise under machines.",
    description: "A dense rubber mat that protects floors, reduces vibration and noise, and keeps treadmills, bikes and rowers stable.",
    highlights: ["Dense rubber", "Reduces noise and vibration", "Protects flooring", "Fits most cardio machines"],
    specs: [["Thickness", "6 mm"], ["Size", "200 × 100 cm"]],
    dimensions: "200 × 100 cm", materials: "Rubber",
    images: [IMG.matDumbbells, IMG.matsWall],
  },
  {
    code: "ACC-BAND", name: "Resistance Band Kit", category: "weights-accessories", focuses: ["strength", "compact", "hiit"], use: "BOTH",
    price: 59, stock: 70, isNew: true, popularity: 62,
    tagline: "Five bands, from light activation to heavy assist.",
    description: "Five resistance bands with handles, ankle straps and a door anchor, for warm-ups, rehab and full workouts anywhere.",
    highlights: ["5 resistance levels", "Handles and ankle straps", "Door anchor", "Carry bag"],
    specs: [["Levels", "5"], ["Warranty", "1 year"]],
    dimensions: "Bag: 25 × 18 cm", materials: "Natural latex, nylon",
    images: [IMG.bandsWood, IMG.dumbbellDrama],
  },
];

const reviewPool = [
  { author: "Rahul M.", location: "Verified buyer", title: "Solid and stable", body: "Very sturdy build. No wobble even at high speed, and it was easy to set up." },
  { author: "Sara K.", location: "Verified buyer", title: "Installation was quick", body: "The UNI sports team delivered, assembled and showed us how everything works. Training within the hour." },
  { author: "Arjun P.", location: "Verified buyer", title: "Quiet enough for early mornings", body: "I train before the family wakes up and nobody hears a thing." },
  { author: "Neha S.", location: "Verified buyer", title: "Great value", body: "Feels like gym-quality equipment for a home price. Very happy with the purchase." },
  { author: "David L.", location: "Verified buyer", title: "Helpful advice", body: "The consultation helped me pick the right model for my space and budget." },
  { author: "Fatima R.", location: "Verified buyer", title: "Exactly as described", body: "Delivered on the scheduled day. Everything matched the description." },
  { author: "Kevin J.", location: "Verified buyer", title: "Used daily", body: "Three months of daily use and it still feels brand new." },
];

async function main() {
  console.log("Resetting data…");
  await db.enquiry.deleteMany();
  await db.orderEvent.deleteMany();
  await db.orderItem.deleteMany();
  await db.order.deleteMany();
  await db.cartItem.deleteMany();
  await db.wishlistItem.deleteMany();
  await db.review.deleteMany();
  await db.productImage.deleteMany();
  await db.product.deleteMany();
  await db.focus.deleteMany();
  await db.category.deleteMany();
  await db.consultationRequest.deleteMany();
  await db.address.deleteMany();
  await db.user.deleteMany();

  console.log("Users…");
  const admin = await db.user.create({
    data: { email: "admin@unisports.test", name: "Store Admin", role: "ADMIN", passwordHash: await bcrypt.hash("Admin123!", 10) },
  });
  const demo = await db.user.create({
    data: {
      email: "demo@unisports.test",
      name: "Alex Morgan",
      passwordHash: await bcrypt.hash("Demo1234!", 10),
      addresses: {
        create: {
          label: "Home", fullName: "Alex Morgan", line1: "48 Linden Avenue", city: "San Francisco", state: "CA",
          postalCode: "94117", country: "United States", phone: "+1 415 555 0199", isDefault: true,
        },
      },
    },
  });

  console.log("Categories & focuses…");
  const categoryIds: Record<string, string> = {};
  for (const [i, c] of categories.entries()) {
    const row = await db.category.create({ data: { ...c, position: i } });
    categoryIds[c.slug] = row.id;
  }
  for (const [i, f] of focuses.entries()) await db.focus.create({ data: { ...f, position: i } });

  console.log("Products…");
  const day = 24 * 60 * 60 * 1000;
  for (const [i, p] of products.entries()) {
    // e.g. "toorx-trx-voyager"
    const slug = `toorx ${p.code}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const reviewCount = 2 + (i % 3);
    await db.product.create({
      data: {
        slug,
        modelCode: p.code,
        brand: "Toorx",
        name: p.name,
        tagline: p.tagline,
        description: p.description,
        highlights: JSON.stringify(p.highlights),
        specs: JSON.stringify(p.specs),
        dimensions: p.dimensions,
        materials: p.materials,
        useType: p.use,
        price: p.price * 100,
        compareAtPrice: p.compareAt ? p.compareAt * 100 : null,
        stock: p.stock,
        featured: p.featured ?? false,
        isNew: p.isNew ?? false,
        popularity: p.popularity,
        createdAt: new Date(Date.now() - (products.length - i) * day),
        categoryId: categoryIds[p.category],
        focuses: { connect: p.focuses.map((slug) => ({ slug })) },
        images: { create: p.images.map((url, position) => ({ url, position, alt: `Toorx ${p.code} ${p.name}` })) },
        reviews: {
          create: Array.from({ length: reviewCount }, (_, r) => {
            const review = reviewPool[(i * 3 + r) % reviewPool.length];
            return { ...review, rating: (i + r) % 4 === 0 ? 4 : 5, createdAt: new Date(Date.now() - (r + 1) * 9 * day) };
          }),
        },
      },
    });
  }

  console.log("Sample order for demo user…");
  const treadmill = await db.product.findUniqueOrThrow({ where: { modelCode: "TRX-POWER" }, include: { images: true } });
  const mat = await db.product.findUniqueOrThrow({ where: { modelCode: "ACC-MAT" }, include: { images: true } });
  const subtotal = treadmill.price + mat.price * 2;
  const tax = Math.round(subtotal * 0.08);
  await db.order.create({
    data: {
      number: "UNI-DEMO01",
      userId: demo.id,
      email: demo.email,
      status: "SHIPPED",
      currency: "USD",
      subtotal,
      shipping: 24900,
      tax,
      total: subtotal + 24900 + tax,
      deliveryMethod: "WHITE_GLOVE",
      shipName: "Alex Morgan", shipLine1: "48 Linden Avenue", shipCity: "San Francisco", shipState: "CA",
      shipPostalCode: "94117", shipCountry: "United States", shipPhone: "+1 415 555 0199",
      paymentProvider: "mock", paymentRef: "mock_demo", paidAt: new Date(Date.now() - 6 * day),
      trackingCarrier: "UNI sports Delivery", trackingNumber: "UNI-48120-DL",
      createdAt: new Date(Date.now() - 6 * day),
      items: {
        create: [
          { productId: treadmill.id, name: treadmill.name, modelCode: treadmill.modelCode, image: treadmill.images[0].url, unitPrice: treadmill.price, quantity: 1 },
          { productId: mat.id, name: mat.name, modelCode: mat.modelCode, image: mat.images[0].url, unitPrice: mat.price, quantity: 2 },
        ],
      },
      events: {
        create: [
          { status: "PAID", note: "Payment confirmed. Thank you for your order.", createdAt: new Date(Date.now() - 6 * day) },
          { status: "PROCESSING", note: "Your equipment is being checked and prepared.", createdAt: new Date(Date.now() - 5 * day) },
          { status: "SHIPPED", note: "Handed to the UNI sports delivery & installation team. We'll call to confirm your delivery window.", createdAt: new Date(Date.now() - 2 * day) },
        ],
      },
    },
  });

  await db.consultationRequest.create({
    data: {
      name: "Jordan Lee", email: "jordan@example.com", spaceType: "HOME", roomSize: "4 × 5 m",
      focus: "Home Gym", budget: "$3,000 – $5,000",
      message: "Setting up a home gym in the garage. Looking for a treadmill and a multi-gym that fit a 4 × 5 m space.",
    },
  });

  const voyager = await db.product.findUniqueOrThrow({ where: { modelCode: "TRX-VOYAGER" } });
  await db.enquiry.create({
    data: {
      productId: voyager.id, productName: voyager.name, modelCode: voyager.modelCode,
      name: "Sam Patel", phone: "+1 415 555 0123", email: "sam@example.com", city: "Oakland", quantity: 1,
      message: "Is installation included, and can you deliver to a second-floor apartment?",
    },
  });

  console.log(`Done. ${products.length} products. Admin: ${admin.email} / Admin123! · Customer: ${demo.email} / Demo1234!`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
