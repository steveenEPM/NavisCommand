/**
 * 
NM (Nautical Miles): Millas Náuticas recorridas.

Es una medida de rendimiento (parecida a los km/l en un auto). Entre más alto sea el número, más eficiente es el barco, porque recorre más distancia con la misma cantidad de combustible.

Eficiencia = (Distancia Total (NM)/Consumo Total (Litros))/100
Si el  X tiene una eficiencia de 21.7, significa que por cada 100 litros gastados, avanzó 21.7 millas.
 */

import type Vessel from "../data/vecel";

export function calcularEficiencia(millas: number, litros: number): number {
  if (litros === 0) return 0; // Evitar división por cero
  const resultado = (millas / litros) * 100;
  return parseFloat(resultado.toFixed(1)); // Para obtener el 21.7
}


/**
 * 
 *Si tienes un array con dos barcos donde uno tiene "80" y el otro "50" de combustible, la función sumará 80 + 50 = 130, lo dividirá entre 2$ y te devolverá "65.00%".
 */
export const calculateAverageFuel = (vessels: Vessel[]): number => {

  if (vessels.length === 0) return 0;

  const totalFuel = vessels.reduce((acc, vessel) => {
    // 1. Limpiamos el string (quitamos el % si lo tiene)
    // 2. Convertimos a número decimal
    const level: number = +vessel.fuel_level

    // Sumamos si es un número válido, si no, sumamos 0
    return acc + (isNaN(level) ? 0 : level);
  }, 0);

  const average: number = totalFuel / vessels.length;

  // Retornamos el promedio con dos decimales y el símbolo %
  return +average.toFixed(2);
};

/**
 * 
 *Si tienes un array con dos barcos donde uno tiene "80" y el otro "50" de agua, la función sumará 80 + 50 = 130, lo dividirá entre 2$ y te devolverá "65.00%".
 */
export const calculateAverageWater = (vessels: Vessel[]): number => {

  if (vessels.length === 0) return 0;

  const totalFuel = vessels.reduce((acc, vessel) => {
    // 1. Limpiamos el string (quitamos el % si lo tiene)
    // 2. Convertimos a número decimal
    const level: number = +vessel.water_level

    // Sumamos si es un número válido, si no, sumamos 0
    return acc + (isNaN(level) ? 0 : level);
  }, 0);

  const average = totalFuel / vessels.length;

  // Retornamos el promedio con dos decimales y el símbolo %
  return +average.toFixed(2)
};

