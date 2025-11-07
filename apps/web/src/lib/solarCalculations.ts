// Calculs solaires réalistes inspirés de PVsyst

export interface RegionData {
  name: string;
  irradiation: number; // kWh/m²/an
  country: string;
}

// Données d'irradiation moyennes pour les principales régions africaines (source: PVGIS)
export const AFRICAN_REGIONS: RegionData[] = [
  { name: "Lomé", irradiation: 1825, country: "Togo" },
  { name: "Kara", irradiation: 1850, country: "Togo" },
  { name: "Abidjan", irradiation: 1650, country: "Côte d'Ivoire" },
  { name: "Bouaké", irradiation: 1750, country: "Côte d'Ivoire" },
  { name: "Dakar", irradiation: 2050, country: "Sénégal" },
  { name: "Bamako", irradiation: 2100, country: "Mali" },
  { name: "Ouagadougou", irradiation: 2000, country: "Burkina Faso" },
  { name: "Accra", irradiation: 1700, country: "Ghana" },
  { name: "Lagos", irradiation: 1600, country: "Nigeria" },
  { name: "Nairobi", irradiation: 1950, country: "Kenya" },
  { name: "Kampala", irradiation: 1700, country: "Uganda" },
  { name: "Kigali", irradiation: 1800, country: "Rwanda" },
];

export interface SimulationInputs {
  roofSurface: number; // m²
  region: string;
  monthlyConsumption: number; // kWh/mois
  electricityCost: number; // $/kWh
  panelPower?: number; // Watts par panneau (défaut: 400W)
  installationCostPerKWp?: number; // $/kWp (défaut: 1200)
}

export interface SimulationResults {
  // Données système
  numberOfPanels: number;
  installedPower: number; // kWp

  // Production
  annualProduction: number; // kWh/an
  monthlyProduction: number[]; // kWh par mois (12 valeurs)

  // Pertes système
  performanceRatio: number; // PR (0-1)
  systemLosses: {
    temperature: number; // %
    shading: number; // %
    wiring: number; // %
    inverter: number; // %
    total: number; // %
  };

  // Économique
  installationCost: number; // $
  annualSavings: number; // $/an
  paybackPeriod: number; // années
  savingsOver25Years: number; // $
  roi10Years: number; // %

  // Environnemental
  co2Avoided: number; // kg/an
  co2Avoided25Years: number; // kg sur 25 ans

  // Couverture
  coveragePercent: number; // %
  annualConsumption: number; // kWh/an

  // Région
  regionData: RegionData;
}

export function calculateSolarSystem(inputs: SimulationInputs): SimulationResults {
  // Paramètres par défaut
  const panelPower = inputs.panelPower || 400; // 400W par panneau
  const installationCostPerKWp = inputs.installationCostPerKWp || 1200; // $1200/kWp
  const panelArea = 2.0; // m² par panneau (standard 400W)

  // Récupération des données de la région
  const regionData = AFRICAN_REGIONS.find(r => r.name === inputs.region) || AFRICAN_REGIONS[0];
  const irradiationAnnual = regionData.irradiation; // kWh/m²/an

  // Calcul du nombre de panneaux
  // Surface utilisable = 85% de la surface disponible (espaces, orientation)
  const usableSurface = inputs.roofSurface * 0.85;
  const numberOfPanels = Math.floor(usableSurface / panelArea);

  // Puissance installée (kWp)
  const installedPower = (numberOfPanels * panelPower) / 1000; // kWp

  // Calcul des pertes système (inspiré de PVsyst)
  const systemLosses = {
    temperature: 8, // Pertes dues à la température (8%)
    shading: 3, // Pertes d'ombrage (3%)
    wiring: 2, // Pertes câblage (2%)
    inverter: 2, // Pertes onduleur (2%)
    total: 15, // Total des pertes (15%)
  };

  // Performance Ratio (PR)
  const performanceRatio = 1 - (systemLosses.total / 100); // ~0.85

  // Production annuelle (kWh/an)
  // E = P × H × PR
  // où P = puissance installée (kWc)
  //    H = irradiation annuelle (kWh/m²/an) / 1000 (pour conversion)
  //    PR = performance ratio
  const annualProduction = installedPower * (irradiationAnnual / 1000) * performanceRatio * 1000;

  // Production mensuelle (distribution simplifiée basée sur irradiation moyenne)
  // Variation saisonnière: saison sèche (Nov-Mar) = 110%, saison humide (Avr-Oct) = 95%
  const monthlyFactors = [1.1, 1.1, 1.1, 0.95, 0.9, 0.85, 0.85, 0.9, 0.95, 1.0, 1.1, 1.1];
  const monthlyProduction = monthlyFactors.map(factor => (annualProduction / 12) * factor);

  // Calculs économiques
  const installationCost = installedPower * installationCostPerKWp;
  const annualConsumption = inputs.monthlyConsumption * 12;
  const annualSavings = Math.min(annualProduction, annualConsumption) * inputs.electricityCost;
  const paybackPeriod = installationCost / annualSavings;
  const savingsOver25Years = (annualSavings * 25) - installationCost;
  const roi10Years = ((annualSavings * 10 - installationCost) / installationCost) * 100;

  // Couverture des besoins
  const coveragePercent = Math.min(100, (annualProduction / annualConsumption) * 100);

  // Impact environnemental
  // Facteur d'émission moyen en Afrique: 0.85 kg CO₂/kWh (sources fossiles)
  const co2Avoided = annualProduction * 0.85;
  const co2Avoided25Years = co2Avoided * 25;

  return {
    numberOfPanels,
    installedPower,
    annualProduction,
    monthlyProduction,
    performanceRatio,
    systemLosses,
    installationCost,
    annualSavings,
    paybackPeriod,
    savingsOver25Years,
    roi10Years,
    co2Avoided,
    co2Avoided25Years,
    coveragePercent,
    annualConsumption,
    regionData,
  };
}

export function formatNumber(num: number, decimals: number = 0): string {
  return num.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

export function formatCurrency(num: number, currency: string = "$"): string {
  return `${currency}${formatNumber(num, 0)}`;
}
