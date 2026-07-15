import {electricityKgPerKwh,fuelKgCO2,passengerKmFactors,transportLabels,vehicleDefaults} from '../data/emissionFactors';
import type {Comparison,Transport,TripInput,TripResult} from '../types';
const cabin={economy:1,premium:1.6,business:2.4,first:3.4};
export const formatEmission=(v:number)=>`${v<1?v.toFixed(2):v.toFixed(1)} kg CO₂e`;
export const formatDistance=(v:number)=>`${new Intl.NumberFormat('pt-BR',{maximumFractionDigits:0}).format(v)} km`;
export function calculatePassengerEmission(input:TripInput,mode:Transport=input.transport){
  const distance=input.distance*(input.tripType==='round-trip'?2:1); const p=Math.max(1,input.passengers);
  if(mode==='bike'||mode==='walk') return 0;
  if(mode==='electric') return distance*((input.consumption||vehicleDefaults.electric)/100)*electricityKgPerKwh/p;
  if(['gasoline','ethanol','diesel','hybrid'].includes(mode)){
    const fuel=mode==='hybrid'?'gasoline':mode as keyof typeof fuelKgCO2;
    const efficiency=input.consumption||vehicleDefaults[mode as keyof typeof vehicleDefaults];
    return (distance/efficiency*fuelKgCO2[fuel]*(mode==='hybrid'?0.72:1))/p;
  }
  const base=distance*(passengerKmFactors[mode]||0);
  return mode==='flight'?base*cabin[input.flightClass||'economy']:base;
}
export function compareTransportModes(input:TripInput):Comparison[]{
 const modes:Transport[]=['gasoline','electric','motorcycle','bus','train',...(input.distance>=200?['flight' as Transport]:[]),'bike'];
 return modes.map(transport=>({transport,label:transportLabels[transport],emission:calculatePassengerEmission(input,transport)})).sort((a,b)=>a.emission-b.emission);
}
export function calculateTrip(input:TripInput):TripResult{
 const totalDistance=input.distance*(input.tripType==='round-trip'?2:1); const passengerEmission=calculatePassengerEmission(input); const totalEmission=['gasoline','ethanol','diesel','hybrid','electric','motorcycle'].includes(input.transport)?passengerEmission*input.passengers:passengerEmission*input.passengers;
 const speed:Partial<Record<Transport,number>>={walk:5,bike:18,train:100,flight:700,bus:70}; const durationHours=totalDistance/(speed[input.transport]||75);
 const rating=passengerEmission<1?'Impacto muito baixo':passengerEmission<15?'Impacto baixo':passengerEmission<50?'Impacto moderado':passengerEmission<120?'Impacto alto':'Impacto muito alto';
 let energyLabel='Emissão operacional direta zero'; if(['gasoline','ethanol','diesel','hybrid','motorcycle'].includes(input.transport)) energyLabel=`${(totalDistance/(input.consumption||vehicleDefaults[input.transport as keyof typeof vehicleDefaults])).toFixed(1)} L estimados`; if(input.transport==='electric') energyLabel=`${(totalDistance*(input.consumption||17)/100).toFixed(1)} kWh estimados`;
 return {id:crypto.randomUUID(),createdAt:new Date().toISOString(),input,totalDistance,durationHours,totalEmission,passengerEmission,energyLabel,rating,comparisons:compareTransportModes(input)};
}
