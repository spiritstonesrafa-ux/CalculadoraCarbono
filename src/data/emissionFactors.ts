import type { Transport } from '../types';
// Médias aproximadas para fins educativos. Variam por país, ocupação, veículo, eficiência, matriz elétrica e metodologia.
export const passengerKmFactors:Partial<Record<Transport,number>>={bus:0.089,train:0.041,flight:0.158,bike:0,walk:0,motorcycle:0.103};
export const fuelKgCO2={gasoline:2.31,ethanol:1.46,diesel:2.68};
export const vehicleDefaults={gasoline:12,ethanol:8.5,diesel:14,hybrid:20,motorcycle:30,electric:17};
export const electricityKgPerKwh=Number(import.meta.env.VITE_ELECTRICITY_FACTOR||0.10);
export const transportLabels:Record<Transport,string>={gasoline:'Carro a gasolina',ethanol:'Carro a etanol',diesel:'Carro a diesel',hybrid:'Carro híbrido',electric:'Carro elétrico',motorcycle:'Motocicleta',bus:'Ônibus',train:'Trem',flight:'Avião',bike:'Bicicleta',walk:'Caminhada'};
