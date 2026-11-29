export interface TabsProps {
  tabs?: string[];
  active?: string;
  onChange?: (tab: string) => void;
  onDark?: boolean;
  /** `sm`: densidad de aplicación, 14px y 32px de alto (no requiere `tokens/app.css`). Por defecto `md`, 16px y 48px. */
  size?: 'sm' | 'md';
}
export function Tabs(props: TabsProps): JSX.Element;
