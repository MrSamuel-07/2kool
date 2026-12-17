export const PHONE_DISPLAY = '575-805-1685';
export const PHONE_RAW = '5758051685';
export const PHONE_TEL = 'tel:+15758051685';
export const DEFAULT_SMS_HREF =
  'sms:+15758051685?&body=Hi%202Kool%2C%20I%20need%20service%20in%20Las%20Cruces.';

export type SymptomKey = 'warm' | 'cooler' | 'dead';

export interface SymptomOption {
  id: SymptomKey;
  label: string;
  shortDesc: string;
  title: string;
  text: string;
  sms: string;
}

export const SYMPTOMS: SymptomOption[] = [
  {
    id: 'warm',
    label: 'AC blowing warm',
    shortDesc: "Running, but the house won't cool down",
    title: 'AC blowing warm',
    text: "Check the thermostat is set to cool and the filter isn't clogged, then look at the outdoor unit — is the fan spinning? If the air is still warm, don't keep running it. Text us what you see and we'll take it from there.",
    sms: 'Hi 2Kool, my AC is blowing warm in Las Cruces. Can you help?',
  },
  {
    id: 'cooler',
    label: 'Cooler temp rising',
    shortDesc: 'Refrigeration not holding temperature',
    title: 'Cooler temp rising',
    text: "Note the current temperature and how fast it's climbing, check the door seals shut, and keep the door closed as much as possible. Then text us the reading — with refrigeration, sooner is cheaper.",
    sms: 'Hi 2Kool, my cooler temperature is rising in Las Cruces. Can you help?',
  },
  {
    id: 'dead',
    label: "Won't start at all",
    shortDesc: 'No fan, no hum, nothing',
    title: "Won't start at all",
    text: "Check the thermostat has power and the breaker hasn't tripped. If it still won't start, leave it off and reach out — repeated restart attempts can make things worse.",
    sms: "Hi 2Kool, my system won't start at all in Las Cruces. Can you help?",
  },
];

export type ServiceName =
  | 'Refrigeration'
  | 'Air Conditioning'
  | 'Heating / HVAC'
  | 'Not sure';

export interface ServiceCardData {
  id: string;
  title: string;
  bookValue: ServiceName;
  description: string;
  bullets: string[];
  buttonLabel: string;
  featured?: boolean;
  icon: 'snowflake' | 'sun' | 'flame';
}

export const SERVICES: ServiceCardData[] = [
  {
    id: 'refrigeration',
    title: 'Refrigeration',
    bookValue: 'Refrigeration',
    description:
      "It's in the name. When cold storage warms up, product and money are on the line — get it looked at fast.",
    bullets: [
      'Cooler & freezer service',
      'Temperature problems',
      'Refrigeration repair',
    ],
    buttonLabel: 'Book refrigeration',
    featured: true,
    icon: 'snowflake',
  },
  {
    id: 'ac',
    title: 'Air Conditioning',
    bookValue: 'Air Conditioning',
    description:
      "Las Cruces summers don't wait. AC repair and service to get the house back to comfortable.",
    bullets: ['AC repair', 'Warm-air diagnosis', 'Seasonal service'],
    buttonLabel: 'Book AC service',
    icon: 'sun',
  },
  {
    id: 'hvac',
    title: 'Heating & HVAC',
    bookValue: 'Heating / HVAC',
    description:
      'Desert nights get cold too. Heating and general HVAC service for year-round comfort.',
    bullets: ['Heating service', 'HVAC maintenance', 'System check-ups'],
    buttonLabel: 'Book HVAC service',
    icon: 'flame',
  },
];

export const SERVICE_CHIPS: ServiceName[] = [
  'Refrigeration',
  'Air Conditioning',
  'Heating / HVAC',
  'Not sure',
];

export const WHY_CHECKS = [
  {
    title: 'Refrigeration + HVAC',
    text: 'Both sides of the temperature, one crew to call.',
  },
  {
    title: 'Call or text',
    text: 'Reach out at 575-805-1685, whichever is easier mid-problem.',
  },
  {
    title: 'Local to Las Cruces',
    text: 'Serving Las Cruces, NM. Follow along at @2koolrefrigeration.',
  },
];

export const STEPS = [
  {
    num: '1',
    title: 'Call or text',
    text: 'Reach 2Kool at 575-805-1685, or send the booking form below and it prepares a text for you.',
  },
  {
    num: '2',
    title: 'Describe the temp',
    text: "Tell us the system and what it's doing — blowing warm, climbing degrees, or not starting at all.",
  },
  {
    num: '3',
    title: 'Get it scheduled',
    text: "We'll line up service in Las Cruces and get your temperature back where it belongs.",
  },
];

export const FAQS = [
  {
    q: 'What areas do you serve?',
    a: "Las Cruces, New Mexico. If you're just outside the city, call or text 575-805-1685 and ask before assuming.",
  },
  {
    q: 'Do you do both refrigeration and HVAC?',
    a: 'Yes — refrigeration is the specialty in the name, and heating and cooling service is part of the job too. Tell us the system and the symptom when you reach out.',
  },
  {
    q: 'How do I book service?',
    a: 'Call or text 575-805-1685, or use the booking form above. The form prepares a text message for you — you review it and send it from your own phone.',
  },
  {
    q: 'What are your hours?',
    a: "Hours aren't listed on this concept page yet. Call or text 575-805-1685 and ask about availability for your job.",
  },
  {
    q: 'What will it cost?',
    a: "Pricing depends on the system and the problem, so no numbers are promised here. Describe what's happening when you call or text and ask what to expect.",
  },
];

export const TEMP_PRESETS = [
  { temp: 95, label: '95° Desert heat' },
  { temp: 72, label: '72° Comfort' },
  { temp: 38, label: '38° Cooler cold' },
];

export function tempLabelFor(t: number): string {
  if (t >= 95) return 'Las Cruces heat. Everything works harder up here.';
  if (t >= 84) return 'Too warm for comfort. The AC is earning its keep.';
  if (t >= 76) return 'Getting stuffy. Something may be struggling.';
  if (t >= 68) return 'Comfort zone. This is where 2Kool keeps you.';
  if (t >= 46) return 'Cool and steady, right where a fridge likes it.';
  if (t >= 36) return 'Cooler cold. Product stays safe down here.';
  return 'Freezer territory. Cold is the whole job.';
}

export function tempColorClassFor(t: number): string {
  if (t >= 90) return 'temp-hot';
  if (t >= 78) return 'temp-warm';
  return 'temp-cool';
}
