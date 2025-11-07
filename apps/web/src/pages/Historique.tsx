import Layout from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { History, Trash2, FileText, Calendar, MapPin, Zap } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { useSimulationHistory } from "@/hooks/useSimulationHistory";
import { useNavigate } from "react-router-dom";
import { downloadPDF } from "@/lib/pdfExport";
import { useToast } from "@/hooks/use-toast";

const Historique = () => {
  const { t } = useLanguage();
  const { simulations, deleteSimulation, clearHistory } = useSimulationHistory();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleDownloadPDF = (simulation: any) => {
    downloadPDF(simulation.results, {
      roofSurface: simulation.inputs.roofSurface,
      monthlyConsumption: simulation.inputs.monthlyConsumption,
      electricityCost: simulation.inputs.electricityCost,
    });

    toast({
      title: "Rapport téléchargé",
      description: "Le rapport PDF a été généré avec succès",
    });
  };

  const handleDelete = (id: string) => {
    deleteSimulation(id);
    toast({
      title: "Simulation supprimée",
      description: "La simulation a été retirée de l'historique",
      variant: "destructive",
    });
  };

  return (
    <Layout>
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <History className="h-16 w-16 text-primary mx-auto mb-4" />
            <h1 className="text-4xl font-bold mb-4">{t.history.title}</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t.history.description}
            </p>
          </div>

          {simulations.length === 0 ? (
            <Card className="max-w-4xl mx-auto">
              <CardHeader>
                <CardTitle>{t.history.empty}</CardTitle>
              </CardHeader>
              <CardContent className="text-center py-8">
                <Button
                  onClick={() => navigate("/simulateur")}
                  variant="hero"
                  size="lg"
                >
                  {t.history.startSimulation}
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="max-w-6xl mx-auto space-y-6">
              <p className="text-muted-foreground">
                {simulations.length} simulation{simulations.length > 1 ? "s" : ""} enregistrée{simulations.length > 1 ? "s" : ""}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {simulations.map((simulation) => (
                  <Card key={simulation.id} className="shadow-soft hover:shadow-glow transition-all">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div className="space-y-1">
                          <CardTitle className="text-lg flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-primary" />
                            {simulation.results.regionData.name}
                          </CardTitle>
                          <CardDescription className="flex items-center gap-2">
                            <Calendar className="h-3 w-3" />
                            {new Date(simulation.date).toLocaleDateString("fr-FR")}
                          </CardDescription>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(simulation.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Puissance</p>
                          <p className="font-semibold text-primary">
                            {simulation.results.installedPower.toFixed(2)} kWp
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Production</p>
                          <p className="font-semibold">
                            {Math.round(simulation.results.annualProduction).toLocaleString()} kWh
                          </p>
                        </div>
                      </div>

                      <Button
                        onClick={() => handleDownloadPDF(simulation)}
                        variant="outline"
                        size="sm"
                        className="w-full"
                      >
                        <FileText className="mr-2 h-4 w-4" />
                        Télécharger PDF
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Historique;
