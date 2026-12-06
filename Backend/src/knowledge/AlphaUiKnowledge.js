export const ALPHA_UI_KNOWLEDGE = `
# ALPHA UI COMPONENT DOCUMENTATION

ALPHA UI is a reusable React UI component library.

## GlassButton

GlassButton is a reusable React button component
with glassmorphism styling.

### Props

- children: Content displayed inside the button.
- variant: "primary", "secondary", or "danger".
  Default: "primary".
- size: "small", "medium", or "large".
  Default: "medium".
- type: HTML button type. Default: "button".
- onClick: Function called when clicked.
- disabled: Disables the button. Default: false.
- loading: Displays "Loading..." and disables the button.
- className: Adds additional CSS classes.
- ...rest: Additional HTML button attributes.

### Styling

- Glass background with backdrop blur.
- 14px border radius.
- Hover moves the button 4px upward.
- Hover adds a purple glow.
- Disabled state uses 50% opacity.
- Focus-visible displays an outline.
- Small padding: 8px 16px.
- Medium padding: 12px 24px.
- Large padding: 16px 32px.

### Important Notes

- Default and named exports are available.
- Loading and disabled states prevent interaction.
- Do not invent additional props, variants, or sizes.
`;