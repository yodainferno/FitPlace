import type { ComponentProps } from 'react';
export function FormField({
  label,
  ...props
}: ComponentProps<'input'> & { label: string }) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium">{label}</span>
      <input
        {...props}
        className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-primary"
      />
    </label>
  );
}
