
export const componentDocs = {
  Buttons: {
    title: "Glass Buttons",
    subtitle: "Beautiful, customizable buttons for modern interfaces.",
    description:
      "GlassButton is a reusable button component with multiple variants, sizes, loading and disabled states.",

    installation: `import GlassButton from "../../components/buttons";`,

    usage: `import GlassButton from "../../components/buttons";

function Example() {
  return (
    <GlassButton variant="primary" size="medium">
      Get Started
    </GlassButton>
  );
}

export default Example;`,

    props: [
      { name: "variant", type: "string", default: "primary", description: "Controls the button appearance." },
      { name: "size", type: "string", default: "medium", description: "Controls the button size." },
      { name: "children", type: "ReactNode", default: "-", description: "Content displayed inside the button." },
      { name: "disabled", type: "boolean", default: "false", description: "Disables button interaction." },
      { name: "loading", type: "boolean", default: "false", description: "Displays the loading state." },
      { name: "onClick", type: "function", default: "-", description: "Runs when the button is clicked." }
    ],

    variants: ["primary", "secondary", "outline", "ghost", "danger"],
    sizes: ["small", "medium", "large"]
  },

  Cards: {
    title: "Glass Cards",
    subtitle: "Elegant glass-style cards for displaying content.",
    description:
      "GlassCard is a flexible content container with configurable variants, padding and hover effects.",

    installation: `import GlassCard from "../../components/cards";`,

    usage: `import GlassCard from "../../components/cards";

function Example() {
  return (
    <GlassCard
      title="Welcome Back!"
      description="Your dashboard is ready."
      variant="default"
      padding="medium"
    >
      <p>Explore your workspace.</p>
    </GlassCard>
  );
}

export default Example;`,

    props: [
      { name: "title", type: "string", default: "-", description: "Card heading." },
      { name: "description", type: "string", default: "-", description: "Supporting text." },
      { name: "variant", type: "string", default: "default", description: "Controls the card appearance." },
      { name: "padding", type: "string", default: "medium", description: "Controls inner spacing." },
      { name: "hover", type: "boolean", default: "true", description: "Enables the hover effect." },
      { name: "children", type: "ReactNode", default: "-", description: "Additional card content." }
    ],

    variants: ["default", "outlined", "elevated"],
    sizes: ["small", "medium", "large"]
  },

  Inputs: {
    title: "Glass Input",
    subtitle: "Beautiful and flexible input fields for modern interfaces.",
    description:
      "GlassInput provides reusable input fields with labels, helper text, validation errors and multiple sizes.",

    installation: `import GlassInput from "../../components/inputs/GlassInput";`,

    usage: `import GlassInput from "../../components/inputs/GlassInput";

function Example() {
  return (
    <GlassInput
      label="Email Address"
      placeholder="Enter your email"
      helperText="We'll never share your email."
    />
  );
}

export default Example;`,

    props: [
      { name: "label", type: "string", default: "-", description: "Input label." },
      { name: "placeholder", type: "string", default: "Enter text...", description: "Placeholder text." },
      { name: "type", type: "string", default: "text", description: "HTML input type." },
      { name: "value", type: "string", default: "-", description: "Controlled input value." },
      { name: "onChange", type: "function", default: "-", description: "Handles input changes." },
      { name: "error", type: "string", default: "-", description: "Displays validation error." },
      { name: "helperText", type: "string", default: "-", description: "Displays supporting text." },
      { name: "size", type: "string", default: "medium", description: "Controls input size." },
      { name: "disabled", type: "boolean", default: "false", description: "Disables the input." }
    ],

    variants: ["default"],
    sizes: ["small", "medium", "large"]
  }
};
