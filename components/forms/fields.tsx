import { forwardRef, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

// 16px on phones: iOS Safari zooms the page into any field whose text is smaller than that.
const control =
  "w-full rounded-xl border border-line bg-white px-4 text-base sm:text-[0.9375rem] text-ink outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-muted/70 hover:border-navy-200 focus:border-navy-600 focus:shadow-[0_0_0_4px_rgb(27_81_137/0.12)] aria-[invalid=true]:border-red-400 aria-[invalid=true]:focus:shadow-[0_0_0_4px_rgb(248_113_113/0.15)]";

export function Field({ label, error, hint, required, htmlFor, children, className }: {
  label: string; error?: string; hint?: string; required?: boolean; htmlFor: string; children: ReactNode; className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-2 block font-display text-sm font-medium text-ink">
        {label} {required && <span className="text-leaf-600" aria-hidden>*</span>}
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} role="alert" className="mt-1.5 text-[0.8125rem] text-red-600">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-[0.8125rem] text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(function Input({ className, ...props }, ref) {
  return <input ref={ref} className={cn(control, "h-12", className)} {...props} />;
});

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(function Textarea({ className, ...props }, ref) {
  return <textarea ref={ref} className={cn(control, "min-h-32 resize-y py-3", className)} {...props} />;
});

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement> & { placeholder?: string; options: readonly string[] }>(
  function Select({ className, placeholder, options, ...props }, ref) {
    return (
      <div className="relative">
        <select ref={ref} className={cn(control, "h-12 appearance-none pr-10", className)} {...props}>
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <ChevronDown size={18} aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted" />
      </div>
    );
  },
);

/** Hidden honeypot field to catch bots. */
export const Honeypot = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(function Honeypot(props, ref) {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>Website<input ref={ref} type="text" tabIndex={-1} autoComplete="off" {...props} /></label>
    </div>
  );
});
