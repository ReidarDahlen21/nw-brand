Navy toast notification with a colored left accent bar signaling tone. With `onClose`, a × close button (a real `<button aria-label="Cerrar">`, reachable with Tab, the champagne `--shadow-focus` ring on keyboard focus).

```jsx
<Toast tone="success">Transferencia realizada con éxito</Toast>
<Toast tone="danger" onClose={() => setError(null)}>No pudimos procesar el pago</Toast>
```
