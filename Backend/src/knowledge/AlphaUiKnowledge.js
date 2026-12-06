
export const ALPHA_UI_KNOWLEDGE = `
# ALPHA UI COMPONENT DOCUMENTATION

ALPHA UI is a reusable UI component library.

## 1. GlassButton

Description:
GlassButton is a reusable React button component
with glassmorphism styling, multiple variants,
different sizes, loading state and disabled state.

 Props

- children:
  Content displayed inside the button.

- variant:
  Default: "primary"
  Available styles: "primary", "secondary", "danger".

- size:
  Default: "medium"
  Available sizes: "small", "medium", "large".

- type:
  Default: "button"
  Sets the HTML button type.

- onClick:
  Callback executed when the button is clicked.

- disabled:
  Default: false
  Disables the button when true.

- loading:
  Default: false
  Displays "Loading..." and disables the button.

- className:
  Default: ""
  Adds additional CSS classes.

- ...rest:
  Additional HTML button attributes are forwarded
  to the underlying button element.

### Styling

- Glassmorphism background.
- Backdrop blur effect.
- 14px border radius.
- Primary variant uses glass background.
- Secondary variant uses transparent background
  with a text-colored border.
- Danger variant uses red background (#dc2626)
  and white text.
- Small size: 8px 16px padding.
- Medium size: 12px 24px padding.
- Large size: 16px 32px padding.
- Hover effect moves the button 4px upward.
- Hover adds a purple glow shadow.
- Disabled state uses 50% opacity.
- Focus-visible displays an outline for keyboard users.

### Example

<GlassButton variant="primary" size="medium">
  Click Me
</GlassButton>

<GlassButton variant="secondary" size="small">
  Cancel
</GlassButton>

<GlassButton variant="danger" size="large">
  Delete
</GlassButton>

### Important Notes

- GlassButton is a React component.
- Its default export and named export are both available.
- Loading and disabled states prevent button interaction.
- Do not invent additional variants, sizes or props.
`;
