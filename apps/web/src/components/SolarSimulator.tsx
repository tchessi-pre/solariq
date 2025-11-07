import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Calculator, Download, BarChart3, TrendingUp, Leaf, Zap, Lock, Crown, Phone } from "lucide-react";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import { calculateSolarSystem, AFRICAN_REGIONS, type SimulationInputs, type SimulationResults } from "@/lib/solarCalculations";
import { downloadPDF } from "@/lib/pdfExport";
import { useSimulationHistory } from "@/hooks/useSimulationHistory";
import { useLanguage } from "@/hooks/useLanguage";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";

const SolarSimulator = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const navigate = useNavigate();
  const { saveSimulation } = useSimulationHistory();
  const { user, canSimulate, getRemainingSimulations, incrementSimulations } = useAuth();

  const [showResults, setShowResults] = useState(false);
  const [roofSurface, setRoofSurface] = useState([100]);
  const [monthlyConsumption, setMonthlyConsumption] = useState([500]);
  const [formData, setFormData] = useState<SimulationInputs>({
    roofSurface: 100,
    region: "Lomé",
    monthlyConsumption: 500,
    electricityCost: 0.15,
  });
  const [results, setResults] = useState<SimulationResults | null>(null);

  const handleCalculate = () => {
    // Check authentication
    if (!user) {
      toast({
        title: "Connexion requise",
        description: "Veuillez vous connecter pour utiliser le simulateur",
        variant: "destructive"
      });
      navigate('/connexion');
      return;
    }

    // Check simulation limit
    if (!canSimulate()) {
      toast({
        title: "Limite atteinte",
        description: "Passez à Premium pour des simulations illimitées",
        variant: "destructive"
      });
      navigate('/premium');
      return;
    }

    const inputs: SimulationInputs = {
      ...formData,
      roofSurface: roofSurface[0],
      monthlyConsumption: monthlyConsumption[0],
    };

    const calculatedResults = calculateSolarSystem(inputs);
    setResults(calculatedResults);
    setFormData(inputs);
    setShowResults(true);

    // Increment simulation count
    incrementSimulations();

    // Sauvegarder dans l'historique
    saveSimulation(inputs, calculatedResults);

    const remaining = getRemainingSimulations() - 1;
    toast({
      title: "Simulation réussie",
      description: user.plan === 'premium'
        ? "Vos résultats ont été calculés et sauvegardés"
        : `Vos résultats ont été sauvegardés. ${remaining} simulation${remaining > 1 ? 's' : ''} restante${remaining > 1 ? 's' : ''}`,
    });
  };

  const handleDownloadPDF = () => {
    if (results) {
      downloadPDF(results, {
        roofSurface: formData.roofSurface,
        monthlyConsumption: formData.monthlyConsumption,
        electricityCost: formData.electricityCost,
      });

      toast({
        title: "Rapport téléchargé",
        description: "Le rapport PDF a été généré avec succès",
      });
    }
  };

  return (
    <section id="simulator" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">le simulateur solaire intelligent pour l’Afrique</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Calculs réalistes basés sur les données PVGIS et inspirés de PVsyst
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Auth & Plan Status */}
          {user && (
            <Alert className="mb-6">
              <AlertDescription className="flex items-center justify-between">
                <div>
                  {user.plan === 'premium' ? (
                    <span className="flex items-center gap-2">
                      <Crown className="h-4 w-4 text-primary" />
                      <strong>Plan Premium</strong> - Simulations illimitées
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Lock className="h-4 w-4" />
                      <strong>Plan Gratuit</strong> - {getRemainingSimulations()} simulation{getRemainingSimulations() > 1 ? 's' : ''} restante{getRemainingSimulations() > 1 ? 's' : ''}
                    </span>
                  )}
                </div>
                {user.plan !== 'premium' && (
                  <Button variant="outline" size="sm" onClick={() => navigate('/premium')}>
                    <Crown className="h-4 w-4 mr-2" />
                    Passer à Premium
                  </Button>
                )}
              </AlertDescription>
            </Alert>
          )}

          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="w-6 h-6 text-primary" />
                Paramètres de simulation
              </CardTitle>
              <CardDescription>
                Personnalisez les paramètres selon votre situation
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              {/* Région */}
              <div className="space-y-2">
                <Label htmlFor="region">Région / Ville</Label>
                <Select
                  value={formData.region}
                  onValueChange={(value) => setFormData({ ...formData, region: value })}
                >
                  <SelectTrigger id="region">
                    <SelectValue placeholder="Sélectionnez votre région" />
                  </SelectTrigger>
                  <SelectContent>
                    {AFRICAN_REGIONS.map((region) => (
                      <SelectItem key={region.name} value={region.name}>
                        {region.name}, {region.country} ({region.irradiation} kWh/m²/an)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-sm text-muted-foreground">
                  L'irradiation varie selon la région et impacte directement la production
                </p>
              </div>

              {/* Surface du toit */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <Label htmlFor="surface">Surface disponible du toit</Label>
                  <span className="text-2xl font-bold text-primary">{roofSurface[0]} m²</span>
                </div>
                <Slider
                  id="surface"
                  value={roofSurface}
                  onValueChange={setRoofSurface}
                  max={500}
                  min={20}
                  step={5}
                  className="w-full"
                />
                <p className="text-sm text-muted-foreground">
                  Surface exploitable sur votre toit (85% sera utilisée)
                </p>
              </div>

              {/* Consommation mensuelle */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <Label htmlFor="consumption">Consommation électrique mensuelle</Label>
                  <span className="text-2xl font-bold text-accent">{monthlyConsumption[0]} kWh</span>
                </div>
                <Slider
                  id="consumption"
                  value={monthlyConsumption}
                  onValueChange={setMonthlyConsumption}
                  max={2000}
                  min={100}
                  step={50}
                  className="w-full"
                />
                <p className="text-sm text-muted-foreground">
                  Vérifiez votre facture d'électricité pour cette information
                </p>
              </div>

              {/* Coût de l'électricité */}
              <div className="space-y-2">
                <Label htmlFor="cost">Coût de l'électricité (par kWh)</Label>
                <div className="relative">
                  <Input
                    id="cost"
                    type="number"
                    step="0.01"
                    value={formData.electricityCost}
                    onChange={(e) => setFormData({ ...formData, electricityCost: parseFloat(e.target.value) })}
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">$/kWh</span>
                </div>
              </div>

              <Button
                onClick={handleCalculate}
                className="w-full"
                size="lg"
                variant="hero"
              >
                <Calculator className="mr-2 h-5 w-5" />
                Calculer mon potentiel solaire
              </Button>
            </CardContent>
          </Card>

          {showResults && results && (
            <SimulationResults
              results={results}
              inputs={formData}
              onDownloadPDF={handleDownloadPDF}
            />
          )}
        </div>
      </div>
    </section>
  );
};

interface SimulationResultsProps {
  results: SimulationResults;
  inputs: SimulationInputs;
  onDownloadPDF: () => void;
}

const SimulationResults = ({ results, inputs, onDownloadPDF }: SimulationResultsProps) => {
  // Données pour le graphique de production mensuelle
  const monthNames = ["Jan", "Fév", "Mar", "Avr", "Mai", "Jun", "Jul", "Aoû", "Sep", "Oct", "Nov", "Déc"];
  const monthlyData = results.monthlyProduction.map((production, index) => ({
    month: monthNames[index],
    production: Math.round(production),
  }));

  // Données pour le graphique de rentabilité cumulée
  const roiData = Array.from({ length: 26 }, (_, year) => ({
    year: year,
    cumulative: year === 0 ? -results.installationCost : (results.annualSavings * year) - results.installationCost,
  }));

  const chartConfig = {
    production: {
      label: "Production",
      color: "hsl(var(--primary))",
    },
    cumulative: {
      label: "Rentabilité",
      color: "hsl(var(--secondary))",
    },
  };

  const navigate = useNavigate();

  return (
    <div className="mt-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h3 className="text-3xl font-bold">Résultats de votre simulation</h3>
        <div className="flex gap-2 flex-wrap">
          <Button onClick={() => navigate('/installateurs')} variant="outline">
            <Phone className="mr-2 h-4 w-4" />
            Contacter un installateur
          </Button>
          <Button onClick={onDownloadPDF} variant="hero">
            <Download className="mr-2 h-4 w-4" />
            Télécharger le devis PDF
          </Button>
        </div>
      </div>

      {/* Cartes de résultats principaux */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <ResultCard
          icon={<Zap className="w-6 h-6" />}
          title="Production annuelle"
          value={`${Math.round(results.annualProduction).toLocaleString()} kWh`}
          description="Énergie produite par an"
          variant="primary"
        />
        <ResultCard
          icon={<BarChart3 className="w-6 h-6" />}
          title="Système installé"
          value={`${results.installedPower.toFixed(2)} kWp`}
          description={`${results.numberOfPanels} panneaux solaires`}
          variant="accent"
        />
        <ResultCard
          icon={<TrendingUp className="w-6 h-6" />}
          title="Retour sur investissement"
          value={`${results.paybackPeriod.toFixed(1)} ans`}
          description={`ROI 10 ans: ${results.roi10Years.toFixed(0)}%`}
          variant="secondary"
        />
        <ResultCard
          icon={<Leaf className="w-6 h-6" />}
          title="CO₂ évité"
          value={`${Math.round(results.co2Avoided / 1000).toLocaleString()} t/an`}
          description="Impact environnemental positif"
          variant="primary"
        />
      </div>

      {/* Données techniques */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Données techniques détaillées</CardTitle>
          <CardDescription>Analyse complète du système photovoltaïque</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="font-semibold text-primary">Localisation et irradiation</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Région:</span>
                  <span className="font-medium">{results.regionData.name}, {results.regionData.country}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Irradiation annuelle:</span>
                  <span className="font-medium">{results.regionData.irradiation} kWh/m²/an</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-primary">Performance système</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Performance Ratio (PR):</span>
                  <span className="font-medium">{(results.performanceRatio * 100).toFixed(1)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Pertes totales:</span>
                  <span className="font-medium">{results.systemLosses.total}%</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-primary">Détail des pertes</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Température:</span>
                  <span>{results.systemLosses.temperature}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Ombrage:</span>
                  <span>{results.systemLosses.shading}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Câblage:</span>
                  <span>{results.systemLosses.wiring}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Onduleur:</span>
                  <span>{results.systemLosses.inverter}%</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-primary">Données économiques</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Coût installation:</span>
                  <span className="font-medium">${Math.round(results.installationCost).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Économies annuelles:</span>
                  <span className="font-medium">${Math.round(results.annualSavings).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Économies 25 ans:</span>
                  <span className="font-medium text-secondary">${Math.round(results.savingsOver25Years).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Graphique de production mensuelle */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Production mensuelle estimée</CardTitle>
          <CardDescription>Variation saisonnière de la production (kWh/mois)</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis
                  dataKey="month"
                  className="text-xs"
                />
                <YAxis className="text-xs" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar
                  dataKey="production"
                  fill="hsl(var(--primary))"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Graphique de rentabilité cumulée */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Rentabilité cumulée sur 25 ans</CardTitle>
          <CardDescription>Évolution des économies dans le temps ($)</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={roiData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis
                  dataKey="year"
                  className="text-xs"
                  label={{ value: "Années", position: "insideBottom", offset: -5 }}
                />
                <YAxis className="text-xs" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  type="monotone"
                  dataKey="cumulative"
                  stroke="hsl(var(--secondary))"
                  strokeWidth={3}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Couverture des besoins */}
      <Card className="shadow-glow border-primary/20">
        <CardHeader>
          <CardTitle>Couverture de vos besoins énergétiques</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Votre installation couvrira :</span>
              <span className="text-3xl font-bold text-primary">{results.coveragePercent.toFixed(0)}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-4 overflow-hidden">
              <div
                className="h-full bg-gradient-hero transition-all duration-1000 rounded-full"
                style={{ width: `${Math.min(100, results.coveragePercent)}%` }}
              />
            </div>
            <p className="text-sm text-muted-foreground">
              Vos panneaux solaires produiront environ {results.coveragePercent > 100 ? "plus que" : `${results.coveragePercent.toFixed(0)}% de`} votre consommation annuelle de {results.annualConsumption.toLocaleString()} kWh
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Impact environnemental */}
      <Card className="shadow-soft bg-gradient-to-br from-card to-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-primary" />
            Impact environnemental
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">{Math.round(results.co2Avoided).toLocaleString()} kg</div>
              <div className="text-sm text-muted-foreground">CO₂ évité par an</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-secondary">{Math.round(results.co2Avoided25Years / 1000).toLocaleString()} t</div>
              <div className="text-sm text-muted-foreground">CO₂ évité sur 25 ans</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-accent">{Math.round(results.co2Avoided25Years / 20).toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Équivalent arbres plantés</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

interface ResultCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  description: string;
  variant?: "primary" | "secondary" | "accent";
}

const ResultCard = ({ icon, title, value, description, variant = "primary" }: ResultCardProps) => {
  const borderColors = {
    primary: "border-primary/30 hover:border-primary/50",
    secondary: "border-secondary/30 hover:border-secondary/50",
    accent: "border-accent/30 hover:border-accent/50",
  };

  const iconColors = {
    primary: "text-primary",
    secondary: "text-secondary",
    accent: "text-accent",
  };

  return (
    <Card className={`shadow-soft hover:shadow-glow transition-all ${borderColors[variant]}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <div className={iconColors[variant]}>{icon}</div>
          <CardDescription className="text-xs uppercase">{title}</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className={`text-2xl font-bold mb-1 ${iconColors[variant]}`}>
          {value}
        </div>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
};

export default SolarSimulator;
