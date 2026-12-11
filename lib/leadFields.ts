export type Field =
  | { name: string; label: string; type?: 'text' | 'email' | 'tel' | 'date'; required?: boolean; autoComplete?: string; half?: boolean }
  | { name: string; label: string; type: 'select'; options: string[]; half?: boolean }
  | { name: string; label: string; type: 'textarea'; rows?: number };

export const NAME_FIELDS: Field[] = [
  { name: 'name', label: 'Name', required: true, autoComplete: 'name', half: true },
  { name: 'contact', label: 'Email or phone', required: true, autoComplete: 'email', half: true },
];
