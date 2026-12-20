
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
  
  Textareas: {
    title: "Glass Textarea",
    subtitle: "Flexible multiline text fields.",
    description: "GlassTextarea provides customizable multiline inputs with labels, helper text and validation states.",
    installation: `import GlassTextarea from "../../components/textareas/GlassTextarea";`,
    usage: `import GlassTextarea from "../../components/textareas/GlassTextarea";

function Example() {
  return (
    <GlassTextarea
      label="Message"
      placeholder="Enter your message..."
      rows={4}
      helperText="Write your message here."
    />
  );
}`,
    props: [
      { name: "label", type: "string", default: "-", description: "Textarea label." },
      { name: "placeholder", type: "string", default: "Enter your message...", description: "Placeholder text." },
      { name: "value", type: "string", default: "-", description: "Textarea value." },
      { name: "onChange", type: "function", default: "-", description: "Handles changes." },
      { name: "rows", type: "number", default: "4", description: "Visible rows." },
      { name: "error", type: "string", default: "-", description: "Validation message." },
      { name: "helperText", type: "string", default: "-", description: "Supporting text." },
      { name: "disabled", type: "boolean", default: "false", description: "Disables textarea." }
    ],
    variants: ["default"],
    sizes: ["medium"]
  },

  Checkboxes: {
    title: "Glass Checkbox",
    subtitle: "Elegant checkbox controls.",
    description: "GlassCheckbox provides a customizable checkbox with disabled and checked states.",
    installation: `import GlassCheckbox from "../../components/checkboxes/GlassCheckbox";`,
    usage: `import { useState } from "react";
import GlassCheckbox from "../../components/checkboxes/GlassCheckbox";

function Example() {
  const [checked, setChecked] = useState(false);

  return (
    <GlassCheckbox
      label="Accept terms"
      checked={checked}
      onChange={(e) => setChecked(e.target.checked)}
    />
  );
}`,
    props: [
      { name: "label", type: "string", default: "Accept terms and conditions", description: "Checkbox label." },
      { name: "checked", type: "boolean", default: "false", description: "Checked state." },
      { name: "onChange", type: "function", default: "-", description: "Handles changes." },
      { name: "disabled", type: "boolean", default: "false", description: "Disables checkbox." }
    ],
    variants: ["default"],
    sizes: ["medium"]
  },

  Switches: {
    title: "Glass Switch",
    subtitle: "Modern toggle controls.",
    description: "GlassSwitch provides a reusable toggle switch for boolean settings.",
    installation: `import GlassSwitch from "../../components/switches/GlassSwitch";`,
    usage: `import { useState } from "react";
import GlassSwitch from "../../components/switches/GlassSwitch";

function Example() {
  const [enabled, setEnabled] = useState(false);

  return (
    <GlassSwitch
      label="Enable notifications"
      checked={enabled}
      onChange={(e) => setEnabled(e.target.checked)}
    />
  );
}`,
    props: [
      { name: "checked", type: "boolean", default: "false", description: "Switch state." },
      { name: "onChange", type: "function", default: "-", description: "Handles changes." },
      { name: "label", type: "string", default: "-", description: "Switch label." },
      { name: "disabled", type: "boolean", default: "false", description: "Disables switch." }
    ],
    variants: ["default"],
    sizes: ["medium"]
  },

  Avatars: {
    title: "Glass Avatar",
    subtitle: "Stylish user profile avatars.",
    description: "GlassAvatar displays profile images or fallback initials.",
    installation: `import GlassAvatar from "../../components/avatars/GlassAvatar";`,
    usage: `import GlassAvatar from "../../components/avatars/GlassAvatar";

function Example() {
  return (
    <GlassAvatar
      name="Alpha User"
      size="large"
    />
  );
}`,
    props: [
      { name: "src", type: "string", default: "-", description: "Profile image URL." },
      { name: "alt", type: "string", default: "User avatar", description: "Image description." },
      { name: "name", type: "string", default: "-", description: "User name for fallback." },
      { name: "size", type: "string", default: "medium", description: "Avatar size." },
      { name: "fallback", type: "string", default: "U", description: "Fallback character." }
    ],
    variants: ["default"],
    sizes: ["small", "medium", "large"]
  },

  Tooltips: {
    title: "Glass Tooltip",
    subtitle: "Helpful contextual hints.",
    description: "GlassTooltip displays additional information on hover or keyboard focus.",
    installation: `import GlassTooltip from "../../components/tooltips/GlassTooltip";`,
    usage: `import GlassTooltip from "../../components/tooltips/GlassTooltip";

function Example() {
  return (
    <GlassTooltip text="More information" position="top">
      <button>Hover me</button>
    </GlassTooltip>
  );
}`,
    props: [
      { name: "children", type: "ReactNode", default: "-", description: "Trigger element." },
      { name: "text", type: "string", default: "Tooltip information", description: "Tooltip content." },
      { name: "position", type: "string", default: "top", description: "Tooltip position." }
    ],
    variants: ["default"],
    sizes: ["medium"]
  },

  Navigation: {
    title: "Glass Navbar",
    subtitle: "Modern navigation for your applications.",
    description: "GlassNavbar provides a reusable navigation bar with logo, links and active states.",
    installation: `import GlassNavbar from "../../components/navigation/GlassNavbar";`,
    usage: `import GlassNavbar from "../../components/navigation/GlassNavbar";

function Example() {
  return (
    <GlassNavbar
      logo="ALPHA UI"
      activeLink="Home"
      links={[
        { label: "Home" },
        { label: "Docs" },
        { label: "About" }
      ]}
      onNavigate={(link) => console.log(link.label)}
    />
  );
}`,
    props: [
      { name: "logo", type: "string", default: "ALPHA UI", description: "Navbar brand." },
      { name: "links", type: "array", default: "[]", description: "Navigation links." },
      { name: "activeLink", type: "string", default: "-", description: "Active link label." },
      { name: "onNavigate", type: "function", default: "-", description: "Handles navigation." }
    ],
    variants: ["default"],
    sizes: ["medium"]
  },

  Typography: {
    title: "Glass Text",
    subtitle: "Consistent typography styles.",
    description: "GlassText provides reusable heading, body and caption styles.",
    installation: `import GlassText from "../../components/typography/GlassText";`,
    usage: `import GlassText from "../../components/typography/GlassText";

function Example() {
  return (
    <GlassText as="h1" variant="heading" weight="bold">
      Welcome to ALPHA UI
    </GlassText>
  );
}`,
    props: [
      { name: "children", type: "ReactNode", default: "-", description: "Text content." },
      { name: "as", type: "string", default: "p", description: "HTML element." },
      { name: "variant", type: "string", default: "body", description: "Typography style." },
      { name: "weight", type: "string", default: "regular", description: "Font weight." },
      { name: "color", type: "string", default: "-", description: "Text color." }
    ],
    variants: ["heading", "subheading", "body", "caption"],
    sizes: ["regular", "medium", "semibold", "bold"]
  },

  Icons: {
    title: "Glass Icon",
    subtitle: "Flexible Lucide icon component.",
    description: "GlassIcon renders icons from lucide-react with customizable size, color and stroke width.",
    installation: `import GlassIcon from "../../components/icons/GlassIcon";`,
    usage: `import GlassIcon from "../../components/icons/GlassIcon";

function Example() {
  return <GlassIcon name="Sparkles" size={28} color="#7155A8" />;
}`,
    props: [
      { name: "name", type: "string", default: "Star", description: "Lucide icon name." },
      { name: "size", type: "number", default: "20", description: "Icon dimensions." },
      { name: "color", type: "string", default: "currentColor", description: "Icon color." },
      { name: "strokeWidth", type: "number", default: "2", description: "Stroke thickness." }
    ],
    variants: ["default"],
    sizes: ["small", "medium", "large"]
  },

  Progress: {
    title: "Glass Progress",
    subtitle: "Beautiful progress indicators.",
    description: "GlassProgress displays completion percentage using a customizable progress bar.",
    installation: `import GlassProgress from "../../components/progress/GlassProgress";`,
    usage: `import GlassProgress from "../../components/progress/GlassProgress";

function Example() {
  return (
    <GlassProgress
      value={75}
      label="Project completion"
      size="medium"
    />
  );
}`,
    props: [
      { name: "value", type: "number", default: "50", description: "Current progress." },
      { name: "max", type: "number", default: "100", description: "Maximum progress." },
      { name: "label", type: "string", default: "-", description: "Progress label." },
      { name: "showValue", type: "boolean", default: "true", description: "Displays percentage." },
      { name: "size", type: "string", default: "medium", description: "Bar thickness." },
      { name: "color", type: "string", default: "#7155A8", description: "Progress color." }
    ],
    variants: ["default"],
    sizes: ["small", "medium", "large"]
  },

  Skeletons: {
    title: "Glass Skeleton",
    subtitle: "Animated loading placeholders.",
    description: "GlassSkeleton displays placeholder shapes while content is loading.",
    installation: `import GlassSkeleton from "../../components/skeletons/GlassSkeleton";`,
    usage: `import GlassSkeleton from "../../components/skeletons/GlassSkeleton";

function Example() {
  return (
    <>
      <GlassSkeleton variant="title" />
      <GlassSkeleton variant="text" count={3} />
      <GlassSkeleton variant="circular" />
    </>
  );
}`,
    props: [
      { name: "variant", type: "string", default: "text", description: "Placeholder shape." },
      { name: "width", type: "string", default: "-", description: "Custom width." },
      { name: "height", type: "string", default: "-", description: "Custom height." },
      { name: "count", type: "number", default: "1", description: "Number of placeholders." },
      { name: "animated", type: "boolean", default: "true", description: "Enables shimmer animation." }
    ],
    variants: ["text", "title", "circular", "rectangular"],
    sizes: ["custom"]
  },

  Feedback: {
    title: "Glass Alert",
    subtitle: "Clear and elegant feedback messages.",
    description: "GlassAlert displays success, error, warning and informational messages.",
    installation: `import GlassAlert from "../../components/feedback/GlassAlert";`,
    usage: `import GlassAlert from "../../components/feedback/GlassAlert";

function Example() {
  return (
    <GlassAlert
      title="Success!"
      message="Your changes have been saved."
      variant="success"
    />
  );
}`,
    props: [
      { name: "title", type: "string", default: "-", description: "Alert heading." },
      { name: "message", type: "string", default: "-", description: "Alert message." },
      { name: "variant", type: "string", default: "info", description: "Alert style." },
      { name: "onClose", type: "function", default: "-", description: "Optional close handler." }
    ],
    variants: ["success", "error", "warning", "info"],
    sizes: ["medium"]
  },

};
