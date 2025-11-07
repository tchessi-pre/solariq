import { useState, useEffect } from "react";
import { SimulationResults, SimulationInputs } from "@/lib/solarCalculations";

export interface SavedSimulation {
  id: string;
  date: Date;
  inputs: SimulationInputs;
  results: SimulationResults;
}

const STORAGE_KEY = "SolarIQ_simulations";

export function useSimulationHistory() {
  const [simulations, setSimulations] = useState<SavedSimulation[]>([]);

  // Charger l'historique au démarrage
  useEffect(() => {
    loadSimulations();
  }, []);

  const loadSimulations = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Convertir les dates string en objets Date
        const withDates = parsed.map((sim: any) => ({
          ...sim,
          date: new Date(sim.date),
        }));
        setSimulations(withDates);
      }
    } catch (error) {
      console.error("Erreur lors du chargement de l'historique:", error);
    }
  };

  const saveSimulation = (inputs: SimulationInputs, results: SimulationResults) => {
    const newSimulation: SavedSimulation = {
      id: Date.now().toString(),
      date: new Date(),
      inputs,
      results,
    };

    const updated = [newSimulation, ...simulations].slice(0, 20); // Garder max 20 simulations
    setSimulations(updated);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error("Erreur lors de la sauvegarde:", error);
    }
  };

  const deleteSimulation = (id: string) => {
    const updated = simulations.filter((sim) => sim.id !== id);
    setSimulations(updated);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error("Erreur lors de la suppression:", error);
    }
  };

  const clearHistory = () => {
    setSimulations([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error("Erreur lors du nettoyage:", error);
    }
  };

  return {
    simulations,
    saveSimulation,
    deleteSimulation,
    clearHistory,
    loadSimulations,
  };
}
