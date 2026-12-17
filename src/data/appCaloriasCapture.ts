export type PhoneTab = 'hoy' | 'agregar' | 'alimentos' | 'progreso';
export type PhoneAddFlow = '' | 'voz' | 'codigo' | 'foto' | 'completar';

export interface WeekDayBar {
  readonly day: string;
  readonly kcal: string;
  readonly height?: number;
  readonly isOver?: boolean;
  readonly isToday?: boolean;
}

export const WEEK_DAYS: readonly WeekDayBar[] = [
  { day: 'S', kcal: '-' },
  { day: 'D', kcal: '-' },
  { day: 'L', kcal: '1.973', height: 0.9 },
  { day: 'M', kcal: '1.790', height: 0.81 },
  { day: 'M', kcal: '2.288', height: 1, isOver: true },
  { day: 'J', kcal: '2.012', height: 0.91 },
  { day: 'V', kcal: '1.636', height: 0.74, isToday: true },
];

export interface MacroBar {
  readonly label: string;
  readonly pct: string;
  readonly grams: string;
  readonly colorVar: string;
  readonly width: string;
}

export const MACROS: readonly MacroBar[] = [
  { label: 'Proteínas', pct: '72%', grams: '115 / 160 g', colorVar: 'var(--cal-protein)', width: '72%' },
  { label: 'Grasas', pct: '89%', grams: '58,1 / 65 g', colorVar: 'var(--cal-fat)', width: '89%' },
  { label: 'Carbos', pct: '70%', grams: '154,7 / 220 g', colorVar: 'var(--cal-carbs)', width: '70%' },
];

export interface TodayBreakfastEntry {
  readonly name: string;
  readonly amount: string;
  readonly kcal: string;
  readonly p: string;
  readonly g: string;
  readonly c: string;
}

export const TODAY_BREAKFAST: readonly TodayBreakfastEntry[] = [
  { name: 'Pan blanco', amount: '85 g', kcal: '190', p: 'P 23', g: 'G 4,1', c: 'C 9,3' },
  { name: 'Azúcar', amount: '20 g', kcal: '80', p: 'P 0', g: 'G 0', c: 'C 20' },
];

export interface ComboEntry {
  readonly name: string;
  readonly meta: string;
  readonly kcal: string;
}

export const COMBOS: readonly ComboEntry[] = [
  { name: 'Desayuno pan y mermelada', meta: '3 ítems', kcal: '313 kcal' },
  { name: 'Prote + banana', meta: '3 ítems', kcal: '276 kcal' },
];

export interface FrequentEntry {
  readonly name: string;
  readonly amount: string;
  readonly kcal: string;
}

export const FREQUENTS: readonly FrequentEntry[] = [
  { name: 'Empanada de carne', amount: '67 g', kcal: '223 kcal' },
  { name: 'Pan blanco', amount: '85 g', kcal: '190 kcal' },
  { name: 'Cafe', amount: '30 g', kcal: '9 kcal' },
];

export interface VoiceParsedEntry {
  readonly name: string;
  readonly qty: string;
  readonly rule: string;
  readonly excluded: boolean;
}

export const VOICE_PARSED: readonly VoiceParsedEntry[] = [
  { name: 'Huevo', qty: '2 unidades', rule: 'incluido', excluded: false },
  { name: 'Pan blanco', qty: '1 porción', rule: 'con', excluded: false },
  { name: 'Manteca', qty: 'no se agrega', rule: 'sin', excluded: true },
];

export interface FoodCatalogItem {
  readonly name: string;
  readonly brand?: string;
  readonly kcal: string;
  readonly p: string;
  readonly g: string;
  readonly c: string;
  readonly split: readonly { readonly v: number; readonly c: string }[];
}

export const FOOD_CATALOG: readonly FoodCatalogItem[] = [
  { name: 'Azúcar', kcal: '400', p: '0', g: '0', c: '100', split: [{ v: 100, c: 'var(--cal-carbs)' }] },
  {
    name: 'Banana',
    kcal: '89',
    p: '1,1',
    g: '0,3',
    c: '22,8',
    split: [
      { v: 1.1, c: 'var(--cal-protein)' },
      { v: 0.3, c: 'var(--cal-fat)' },
      { v: 22.8, c: 'var(--cal-carbs)' },
    ],
  },
  {
    name: 'Cafe',
    kcal: '30',
    p: '15',
    g: '13',
    c: '1,2',
    split: [
      { v: 15, c: 'var(--cal-protein)' },
      { v: 13, c: 'var(--cal-fat)' },
      { v: 1.2, c: 'var(--cal-carbs)' },
    ],
  },
  {
    name: 'Carrot cake',
    kcal: '321',
    p: '4,6',
    g: '13,3',
    c: '20,1',
    split: [
      { v: 4.6, c: 'var(--cal-protein)' },
      { v: 13.3, c: 'var(--cal-fat)' },
      { v: 20.1, c: 'var(--cal-carbs)' },
    ],
  },
  {
    name: 'Cerveza',
    kcal: '43',
    p: '0,5',
    g: '0',
    c: '3,6',
    split: [
      { v: 0.5, c: 'var(--cal-protein)' },
      { v: 3.6, c: 'var(--cal-carbs)' },
    ],
  },
  {
    name: 'Chocolinas Original',
    brand: 'Bagley',
    kcal: '453',
    p: '8,9',
    g: '17',
    c: '66',
    split: [
      { v: 8.9, c: 'var(--cal-protein)' },
      { v: 17, c: 'var(--cal-fat)' },
      { v: 66, c: 'var(--cal-carbs)' },
    ],
  },
  {
    name: 'Empanada de carne',
    kcal: '333',
    p: '12,1',
    g: '19,2',
    c: '27,4',
    split: [
      { v: 12.1, c: 'var(--cal-protein)' },
      { v: 19.2, c: 'var(--cal-fat)' },
      { v: 27.4, c: 'var(--cal-carbs)' },
    ],
  },
];

export interface WeightTrendPoint {
  readonly shortDay: string;
  readonly fullDay: string;
  readonly kg: number;
}

export const WEIGHT_TREND_7D: readonly WeightTrendPoint[] = [
  { shortDay: 'Mié', fullDay: 'Miércoles', kg: 78.6 },
  { shortDay: 'Jue', fullDay: 'Jueves', kg: 78.4 },
  { shortDay: 'Vie', fullDay: 'Viernes', kg: 78.5 },
  { shortDay: 'Sáb', fullDay: 'Sábado', kg: 78.1 },
  { shortDay: 'Dom', fullDay: 'Domingo', kg: 78.0 },
  { shortDay: 'Lun', fullDay: 'Lunes', kg: 77.9 },
  { shortDay: 'Mar', fullDay: 'Martes', kg: 77.7 },
];

export const COMPLETE_DAY_SAMPLE = {
  prompt:
    'Me quedan 564 kcal: 45 g de proteínas, 6,9 g de grasas y 65,3 g de carbohidratos. Proponé una cena simple que entre en eso y respondé solo con JSON.',
  json: `{
  "comida": "Cena",
  "plato": "Pechuga a la plancha con arroz y ensalada",
  "kcal": 501,
  "proteinas_g": 45,
  "grasas_g": 6.8,
  "carbos_g": 65
}`,
  validatedBadge: 'JSON validado: 1 cena lista para registrar',
  resultSummary: 'Suma 501 kcal a tus 1.636 kcal del día:',
  updatedKcal: '2.137 / 2.200 kcal',
  updatedMacros: 'P 160 / 160 g, G 64,9 / 65 g, C 219,7 / 220 g',
  sampleNotice: 'Datos de ejemplo: la cena y la respuesta del chat son ilustrativas.',
} as const;
