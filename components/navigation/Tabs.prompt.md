Underline tab bar for switching views within a page (e.g. portfolio timeframes).

```jsx
<Tabs tabs={['General','Portafolio','Movimientos']} active={tab} onChange={setTab} />
```

`size="sm"` is the application density (14px text, 32px tall), like `Dialog`, `Select` and `Input`: use it inside a product (the admin), where the 48px brand size pushes down a page title on the same row.

```jsx
<Tabs size="sm" tabs={['Próximas','Turnos','Tipos']} active={tab} onChange={setTab} />
```
