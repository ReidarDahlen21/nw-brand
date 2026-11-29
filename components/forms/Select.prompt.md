Native-backed dropdown styled to match Input.

```jsx
<Select label="Perfil de riesgo" options={['Conservador','Moderado','Agresivo']} />
<Select size="sm" aria-label="Tipo" value={tipo} onChange={e => setTipo(e.target.value)}
  options={[{ value: '', label: 'Todos' }, { value: 'BONO', label: 'Bono' }, { value: 'X', label: 'Sin uso', disabled: true }]} />
```

Sizes: `md` (default) and `sm` — the application control: 13px, 32px tall, 4px radius (the values of `--app-text-s`, `--app-control-h`, `--app-radius-s`). `sm` works without `tokens/app.css` (same values, written inline).

Every other prop (`id`, `name`, `disabled`, `required`, `aria-label`, `defaultValue`…) goes to the `<select>`; `style` goes to the wrapper. With `label` and no `id`, the label is tied to the control with `useId`. An option can be `{ value, label, disabled, title }`. Without `label`, give it an `aria-label` or wrap it in your own `<label>`.
