Navy toast notification with a colored left accent bar signaling tone. With `onClose`, a × close button (a real `<button aria-label="Cerrar">`, reachable with Tab, a solid `--focus-ring` ring on keyboard focus, since the 45% `--shadow-focus` is too faint on navy).

```jsx
<Toast tone="success">Transferencia realizada con éxito</Toast>
<Toast tone="danger" onClose={() => setError(null)}>No pudimos procesar el pago</Toast>
```
