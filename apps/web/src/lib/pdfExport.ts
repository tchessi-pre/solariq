import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { SimulationResults } from "./solarCalculations";

export function generatePDFReport(
  results: SimulationResults,
  inputs: {
    roofSurface: number;
    monthlyConsumption: number;
    electricityCost: number;
  }
) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();

  // Configuration des couleurs (thème solaire)
  const primaryColor: [number, number, number] = [34, 197, 94]; // Vert
  const secondaryColor: [number, number, number] = [255, 215, 0]; // Jaune

  let yPos = 20;

  // En-tête avec logo et titre
  doc.setFillColor(...secondaryColor);
  doc.rect(0, 0, pageWidth, 40, "F");

  doc.setTextColor(0, 0, 0);
  doc.setFontSize(24);
  doc.setFont("helvetica", "bold");
  doc.text("SolarIQ", pageWidth / 2, 20, { align: "center" });

  doc.setFontSize(14);
  doc.setFont("helvetica", "normal");
  doc.text("Rapport de simulation solaire", pageWidth / 2, 30, { align: "center" });

  yPos = 55;

  // Section 1: Informations générales
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...primaryColor);
  doc.text("1. Informations générales", 14, yPos);
  yPos += 10;

  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(0, 0, 0);

  const generalInfo = [
    ["Localisation", results.regionData.name + ", " + results.regionData.country],
    ["Surface disponible", inputs.roofSurface + " m²"],
    ["Consommation mensuelle", inputs.monthlyConsumption + " kWh"],
    ["Coût de l'électricité", inputs.electricityCost + " $/kWh"],
    ["Date du rapport", new Date().toLocaleDateString("fr-FR")],
  ];

  autoTable(doc, {
    startY: yPos,
    head: [],
    body: generalInfo,
    theme: "plain",
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: 60 },
      1: { cellWidth: 100 },
    },
  });

  yPos = (doc as any).lastAutoTable.finalY + 15;

  // Section 2: Système photovoltaïque
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...primaryColor);
  doc.text("2. Système photovoltaïque dimensionné", 14, yPos);
  yPos += 10;

  const systemInfo = [
    ["Nombre de panneaux", results.numberOfPanels.toString()],
    ["Puissance installée", results.installedPower.toFixed(2) + " kWp"],
    ["Performance Ratio (PR)", (results.performanceRatio * 100).toFixed(1) + " %"],
    ["Irradiation annuelle", results.regionData.irradiation + " kWh/m²/an"],
  ];

  autoTable(doc, {
    startY: yPos,
    head: [],
    body: systemInfo,
    theme: "plain",
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: 60 },
      1: { cellWidth: 100 },
    },
  });

  yPos = (doc as any).lastAutoTable.finalY + 15;

  // Section 3: Pertes système
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...primaryColor);
  doc.text("3. Analyse des pertes", 14, yPos);
  yPos += 10;

  const lossesInfo = [
    ["Pertes température", results.systemLosses.temperature + " %"],
    ["Pertes ombrage", results.systemLosses.shading + " %"],
    ["Pertes câblage", results.systemLosses.wiring + " %"],
    ["Pertes onduleur", results.systemLosses.inverter + " %"],
    ["Total des pertes", results.systemLosses.total + " %"],
  ];

  autoTable(doc, {
    startY: yPos,
    head: [],
    body: lossesInfo,
    theme: "striped",
    headStyles: { fillColor: primaryColor },
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: 60 },
      1: { cellWidth: 100 },
    },
  });

  yPos = (doc as any).lastAutoTable.finalY + 15;

  // Section 4: Production énergétique
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...primaryColor);
  doc.text("4. Production énergétique", 14, yPos);
  yPos += 10;

  const productionInfo = [
    ["Production annuelle", Math.round(results.annualProduction).toLocaleString() + " kWh/an"],
    ["Production mensuelle moyenne", Math.round(results.annualProduction / 12).toLocaleString() + " kWh/mois"],
    ["Couverture des besoins", results.coveragePercent.toFixed(1) + " %"],
  ];

  autoTable(doc, {
    startY: yPos,
    head: [],
    body: productionInfo,
    theme: "plain",
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: 60 },
      1: { cellWidth: 100 },
    },
  });

  yPos = (doc as any).lastAutoTable.finalY + 15;

  // Nouvelle page pour les données économiques
  doc.addPage();
  yPos = 20;

  // Section 5: Analyse économique
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...primaryColor);
  doc.text("5. Analyse économique", 14, yPos);
  yPos += 10;

  const economicInfo = [
    ["Coût d'installation", "$" + Math.round(results.installationCost).toLocaleString()],
    ["Économies annuelles", "$" + Math.round(results.annualSavings).toLocaleString() + "/an"],
    ["Période de retour", results.paybackPeriod.toFixed(1) + " ans"],
    ["ROI sur 10 ans", results.roi10Years.toFixed(1) + " %"],
    ["Économies sur 25 ans", "$" + Math.round(results.savingsOver25Years).toLocaleString()],
  ];

  autoTable(doc, {
    startY: yPos,
    head: [],
    body: economicInfo,
    theme: "striped",
    headStyles: { fillColor: primaryColor },
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: 80 },
      1: { cellWidth: 80 },
    },
  });

  yPos = (doc as any).lastAutoTable.finalY + 15;

  // Section 6: Impact environnemental
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...primaryColor);
  doc.text("6. Impact environnemental", 14, yPos);
  yPos += 10;

  const envInfo = [
    ["CO₂ évité par an", Math.round(results.co2Avoided).toLocaleString() + " kg/an"],
    ["CO₂ évité sur 25 ans", Math.round(results.co2Avoided25Years).toLocaleString() + " kg"],
    ["Équivalent arbres plantés", Math.round(results.co2Avoided25Years / 20).toLocaleString() + " arbres"],
  ];

  autoTable(doc, {
    startY: yPos,
    head: [],
    body: envInfo,
    theme: "plain",
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: 80 },
      1: { cellWidth: 80 },
    },
  });

  yPos = (doc as any).lastAutoTable.finalY + 20;

  // Conclusion
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(0, 0, 0);
  doc.text("CONCLUSION", 14, yPos);
  yPos += 8;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);

  const conclusionText = `Grâce à cette installation solaire de ${results.installedPower.toFixed(2)} kWp composée de ${results.numberOfPanels} panneaux, vous pourrez produire environ ${Math.round(results.annualProduction).toLocaleString()} kWh par an.

Cela représente une couverture de ${results.coveragePercent.toFixed(0)}% de vos besoins énergétiques annuels et vous permettra d'économiser environ $${Math.round(results.annualSavings).toLocaleString()} par an sur votre facture d'électricité.

Votre investissement initial de $${Math.round(results.installationCost).toLocaleString()} sera rentabilisé en ${results.paybackPeriod.toFixed(1)} ans, et vous permettra d'économiser $${Math.round(results.savingsOver25Years).toLocaleString()} sur 25 ans.

En plus des bénéfices économiques, vous contribuerez à la protection de l'environnement en évitant l'émission de ${Math.round(results.co2Avoided).toLocaleString()} kg de CO₂ par an.`;

  const splitText = doc.splitTextToSize(conclusionText, pageWidth - 28);
  doc.text(splitText, 14, yPos);

  // Pied de page
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(128, 128, 128);
    doc.text(
      "SolarIQ - Rapport généré le " + new Date().toLocaleDateString("fr-FR"),
      pageWidth / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: "center" }
    );
  }

  return doc;
}

export function downloadPDF(
  results: SimulationResults,
  inputs: {
    roofSurface: number;
    monthlyConsumption: number;
    electricityCost: number;
  }
) {
  const doc = generatePDFReport(results, inputs);
  const fileName = `SolarIQ_Solaire_${results.regionData.name}_${new Date().toISOString().split("T")[0]}.pdf`;
  doc.save(fileName);
}
