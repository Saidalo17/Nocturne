import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

export function Field({
  label,
  ...props
}: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm text-haze">{label}</span>
      <input {...props} className="field scheme-dark" />
    </label>
  );
}

export function TextArea({
  label,
  ...props
}: { label: string } & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm text-haze">{label}</span>
      <textarea rows={3} {...props} className="field" />
    </label>
  );
}
