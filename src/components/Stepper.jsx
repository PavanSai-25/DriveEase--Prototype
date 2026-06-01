import { Check } from "lucide-react";

const steps = ["Search", "Select Car", "Checkout", "Success"];

export default function Stepper({ active = 0 }) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {steps.map((step, index) => (
        <div key={step} className="flex items-center gap-2">
          <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-bold ${index <= active ? "bg-primary text-white" : "bg-slate-200 text-slate-500 dark:bg-slate-800"}`}>
            {index < active ? <Check size={15} /> : index + 1}
          </span>
          <span className="hidden text-xs font-bold text-slate-600 dark:text-slate-300 sm:block">{step}</span>
        </div>
      ))}
    </div>
  );
}
