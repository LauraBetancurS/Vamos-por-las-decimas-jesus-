// services/digimonFetch.ts
import type { Digimon } from "../types/types";

export const getDigimons = async (): Promise<Digimon[]> => {
  try {
    const res = await fetch("https://digi-api.com/api/v1/digimon?pageSize=25");
    const data = await res.json();

    console.log("Raw API data:", data); 

    const cleanDigimons: Digimon[] = data.content.map((d: any) => ({
      id: String(d.id),
      name: d.name,
      image: d.image, 
    }));

    console.log("Clean Digimons in service:", cleanDigimons);
    return cleanDigimons;
  } catch (error) {
    console.error("Error al obtener Digimon:", error);
    throw error;
  }
};
