import { useState } from 'react';

const steps = ['Vitals', 'Medical History', 'Medication'];

export default function HealthOnboardingPage() {
  const [step, setStep] = useState(0);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Health Onboarding</h2>
      <div className="flex gap-2">
        {steps.map((name, idx) => (
          <div
            key={name}
            className={`rounded-full px-3 py-1 text-xs ${idx <= step ? 'bg-brand-500 text-white' : 'bg-slate-200'}`}
          >
            {idx + 1}. {name}
          </div>
        ))}
      </div>

      <form className="grid gap-3 rounded-xl border border-slate-200 p-4 md:grid-cols-2">
        {step === 0 && (
          <>
            <input className="rounded-lg border px-3 py-2" placeholder="Height (cm)" />
            <input className="rounded-lg border px-3 py-2" placeholder="Weight (kg)" />
          </>
        )}
        {step === 1 && <textarea className="col-span-2 rounded-lg border px-3 py-2" placeholder="Allergies / chronic conditions" />}
        {step === 2 && <input className="col-span-2 rounded-lg border px-3 py-2" placeholder="Current medications" />}
      </form>

      <div className="flex gap-2">
        <button
          className="rounded-lg border px-4 py-2"
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          type="button"
        >
          Back
        </button>
        <button
          className="rounded-lg bg-brand-500 px-4 py-2 text-white"
          onClick={() => setStep((s) => Math.min(2, s + 1))}
          type="button"
        >
          {step === 2 ? 'Finish' : 'Next'}
        </button>
      </div>
    </div>
  );
}
