// lib/emi.ts

// EMI calculation (monthly)
export const monthlyEMI = (principal:number, annualRatePct:number, months:number) =>{
  if (principal <= 0 || months <= 0) return 0;
  const r = (annualRatePct/100)/12;
  if (r === 0) return +(principal/months).toFixed(2);
  const emi = principal * r * Math.pow(1+r, months) / (Math.pow(1+r, months)-1);
  return +emi.toFixed(2);
};

// total savings (simple accumulation, no compounding)
export const totalSavings = (perDay:number, years:number)=>{
  const days = Math.round(years*365);
  return +(perDay*days).toFixed(2);
};
