"use client";

import { useId } from "react";

/* Labelled form controls. They take their colour from the section they sit in. */

type Shared = { name: string; label: string; value: string; error?: string; hint?: string; optional?: boolean; onValue: (value: string) => void; onCheck?: () => void };

function Shell({ id, label, optional, hint, error, children }: { id: string; label: string; optional?: boolean; hint?: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between gap-4 text-sm font-semibold">
        {label}{optional && <span className="font-normal opacity-65">Optional</span>}
      </label>
      {children}
      {error ? <p id={`${id}-note`} className="mt-2 text-sm font-medium text-[#B4371D] in-ink:text-[#FFB4A1]">{error}</p>
        : hint && <p id={`${id}-note`} className="mt-2 text-sm opacity-65">{hint}</p>}
    </div>
  );
}

const aria = (id: string, { error, hint }: Shared) => ({
  id,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error || hint ? `${id}-note` : undefined,
});

export function TextField({ type = "text", autoComplete, placeholder, inputMode, ...props }:
  Shared & Pick<React.InputHTMLAttributes<HTMLInputElement>, "type" | "autoComplete" | "placeholder" | "inputMode">) {
  const id = useId();
  return (
    <Shell id={id} {...props}>
      <input {...aria(id, props)} className="field" name={props.name} type={type} value={props.value} required={!props.optional} autoComplete={autoComplete} placeholder={placeholder} inputMode={inputMode}
        onChange={(e) => props.onValue(e.target.value)} onBlur={props.onCheck} />
    </Shell>
  );
}

export function TextArea({ placeholder, rows = 5, ...props }: Shared & { placeholder?: string; rows?: number }) {
  const id = useId();
  return (
    <Shell id={id} {...props}>
      <textarea {...aria(id, props)} className="field resize-y" name={props.name} rows={rows} value={props.value} required={!props.optional} placeholder={placeholder}
        onChange={(e) => props.onValue(e.target.value)} onBlur={props.onCheck} />
    </Shell>
  );
}

export function SelectField({ options, placeholder, ...props }: Shared & { options: { value: string; label: string }[]; placeholder?: string }) {
  const id = useId();
  return (
    <Shell id={id} {...props}>
      <select {...aria(id, props)} className="field" name={props.name} value={props.value} required={!props.optional} onChange={(e) => props.onValue(e.target.value)}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
    </Shell>
  );
}

/** One choice from a short list, shown as pills. */
export function Choices({ name, label, value, options, optional, error, onValue }: Shared & { options: string[] }) {
  const id = useId();
  return (
    <fieldset aria-describedby={error ? `${id}-note` : undefined}>
      <legend className="flex w-full items-baseline justify-between gap-4 text-sm font-semibold">
        {label}{optional && <span className="font-normal opacity-65">Optional</span>}
      </legend>
      <div className="mt-4 flex flex-wrap gap-2.5">
        {options.map((option) => (
          <label key={option} className="choice">
            <input className="sr-only" type="radio" name={name} value={option} checked={value === option} onChange={() => onValue(option)}
              onClick={() => optional && value === option && onValue("")} />
            {option}
          </label>
        ))}
      </div>
      {error && <p id={`${id}-note`} className="mt-3 text-sm font-medium text-[#B4371D] in-ink:text-[#FFB4A1]">{error}</p>}
    </fieldset>
  );
}

/** Invisible to people; bots tend to fill it. */
export function Honeypot({ value, onValue }: { value: string; onValue: (value: string) => void }) {
  return (
    <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
      <label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onValue(e.target.value)} /></label>
    </div>
  );
}
