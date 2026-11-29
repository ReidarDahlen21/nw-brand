Native-backed dropdown styled to match Input.

```jsx
<Select label="Perfil de riesgo" options={['Conservador','Moderado','Agresivo']} />
<Select size="sm" aria-label="Tipo" value={tipo} onChange={e => setTipo(e.target.value)}
  options={[{ value: '', label: 'Todos' }, { value: 'BONO', label: 'Bono' }, { value: 'X', label: 'Sin uso', disabled: true }]} />
```

Sizes: `md` (default) and `sm` — the application control: 13px, 32px tall, 4px radius (the values of `--app-text-s`, `--app-control-h`, `--app-radius-s`). `sm` works without `tokens/app.css` (same values, written inline).

Every other prop (`id`, `name`, `disabled`, `required`, `aria-label`, `defaultValue`…) goes to the `<select>`; `style` goes to the wrapper. With `label` and no `id`, the label is tied to the control with `useId`. An option can be `{ value, label, disabled, title }`. Without `label`, give it an `aria-label` or wrap it in your own `<label>`.

**The open list** (`::picker(select)`) can't be styled inline. Import `nw-brand/components/forms/Select.css` once (the web does it in its root layout): in a browser with the customizable select (`appearance: base-select`, Chromium 135+) the list gets the brand — hueso background, `--border-on-light`, the field's radius, `--shadow-card-on-light`, `--hueso-shade-10` on the hovered/focused option, the chosen one semibold with a navy checkmark, at most 18rem tall with the `.app-scroll` bar (values repeated, a component can't read `--app-*`). The closed control keeps its size; only the arrow becomes a navy chevron and the text loses the native 4px inner inset. Without the sheet, or in a browser without base-select (Firefox, Safari today), it's exactly the native list. The `<select>` stays real: `name`, `required`, `disabled`, `defaultValue` and the form value don't change. The component adds `nw-select` (and `nw-select-sm`) to the `<select>`, merged with any `className`.
