export type Transport='gasoline'|'ethanol'|'diesel'|'hybrid'|'electric'|'motorcycle'|'bus'|'train'|'flight'|'bike'|'walk';
export type TripType='one-way'|'round-trip';
export interface TripInput {origin:string;destination:string;distance:number;transport:Transport;passengers:number;tripType:TripType;consumption?:number;flightClass?:'economy'|'premium'|'business'|'first'}
export interface Comparison {transport:Transport;label:string;emission:number}
export interface TripResult {id:string;createdAt:string;input:TripInput;totalDistance:number;durationHours:number;totalEmission:number;passengerEmission:number;energyLabel:string;rating:string;comparisons:Comparison[]}
