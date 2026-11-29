import { CSSProperties, ChangeEventHandler, SelectHTMLAttributes } from 'react';
export interface SelectOption {
  label?: string;
  value?: string;
  /** Una opción que se ve pero no se elige (p. ej. "elegí cuál" cuando hay más de una). */
  disabled?: boolean;
}
export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'value' | 'onChange' | 'style' | 'size' | 'children'> {
  label?: string;
  options?: (SelectOption | string)[];
  value?: string;
  onChange?: ChangeEventHandler<HTMLSelectElement>;
  /** `sm`: densidad de aplicación (no requiere `tokens/app.css`). Por defecto `md`. */
  size?: 'sm' | 'md';
  /** Va al contenedor (label + control), no al <select>. */
  style?: CSSProperties;
}
export function Select(props: SelectProps): JSX.Element;
