import type { ReactNode } from "react";

const control =
  "mt-2 w-full rounded-lg border bg-card px-3.5 text-sm text-ink-950 outline-none transition-colors duration-[var(--duration-fast)] placeholder:text-ink-600 focus:border-blue-600";

export function Field({
  label,
  hint,
  required,
  error,
  children,
}: {
  label: string;
  hint?: string | undefined;
  required?: boolean | undefined;
  error?: string | undefined;
  children: (props: { className: string; id: string; invalidProps: Record<string, string | boolean> }) => ReactNode;
}) {
  const id = `f-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  const errorId = `${id}-error`;
  const invalidProps: Record<string, string | boolean> = error
    ? { "aria-invalid": true, "aria-describedby": errorId }
    : {};

  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink-600">
        {label}
        {required && <span className="ml-1 text-red-600">*</span>}
      </label>
      {children({ className: error ? `${control} border-red-600` : control, id, invalidProps })}
      {hint && <p className="mt-1.5 text-xs text-ink-600">{hint}</p>}
      {error && (
        <p id={errorId} className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextField(props: {
  label: string;
  type?: string;
  required?: boolean | undefined;
  hint?: string | undefined;
  placeholder?: string;
  error?: string | undefined;
  maxLength?: number;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <Field label={props.label} required={props.required} hint={props.hint} error={props.error}>
      {({ className, id, invalidProps }) => (
        <input
          id={id}
          {...invalidProps}
          maxLength={props.maxLength}
          type={props.type ?? "text"}
          required={props.required}
          placeholder={props.placeholder}
          value={props.value}
          onChange={(event) => props.onChange(event.target.value)}
          className={`${className} h-11`}
        />
      )}
    </Field>
  );
}

export function TextArea(props: {
  label: string;
  required?: boolean | undefined;
  hint?: string | undefined;
  placeholder?: string;
  rows?: number;
  error?: string | undefined;
  maxLength?: number;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <Field label={props.label} required={props.required} hint={props.hint} error={props.error}>
      {({ className, id, invalidProps }) => (
        <textarea
          id={id}
          {...invalidProps}
          maxLength={props.maxLength}
          required={props.required}
          rows={props.rows ?? 5}
          placeholder={props.placeholder}
          value={props.value}
          onChange={(event) => props.onChange(event.target.value)}
          className={`${className} py-3 leading-relaxed`}
        />
      )}
    </Field>
  );
}
