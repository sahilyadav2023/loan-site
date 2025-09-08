"use client";
import { useForm } from "react-hook-form";

type Lead = { name:string; phone:string; city:string; amount:number };

export default function LeadForm(){
  const {register, handleSubmit, reset} = useForm<Lead>({ defaultValues:{ name:"", phone:"", city:"", amount:100 }});
  const onSubmit = (v:Lead)=>{
    console.log("Lead submitted", v); // TODO: hook to Supabase or email
    alert("Thanks! Our advisor will contact you soon.");
    reset();
  };

  return (
    <form id="lead" onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-xl rounded-2xl border border-border bg-white p-5">
      <h3 className="text-lg font-semibold">Join Now</h3>
      <p className="text-sm text-muted">अपनी details भरें — Advisor आपसे जल्द संपर्क करेगा।</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <input className="rounded-xl border border-border px-3 py-2" placeholder="Name" {...register("name", {required:true})}/>
        <input className="rounded-xl border border-border px-3 py-2" placeholder="Mobile" inputMode="tel" {...register("phone", {required:true})}/>
        <input className="rounded-xl border border-border px-3 py-2 sm:col-span-2" placeholder="City" {...register("city", {required:true})}/>
        <input className="rounded-xl border border-border px-3 py-2 sm:col-span-2" placeholder="Daily Saving (₹)" inputMode="numeric" {...register("amount", {valueAsNumber:true})}/>
      </div>
      <button className="btn btn-primary mt-4 h-[44px] w-full">Submit</button>
    </form>
  );
}
