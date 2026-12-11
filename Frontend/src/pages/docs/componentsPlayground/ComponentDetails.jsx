
import { useState } from "react";
import GlassButton from "../../../components/buttons/GlassButton/GlassButton";
import GlassCard from "../../../components/cards";
import "./ComponentDetails.scss";
import GlassInput from "../../../components/inputs/GlassInput";




function ComponentDetails({ activeItem, data }) {
 
  const isButton = activeItem === "Buttons";
  const isCard = activeItem === "Cards";
  const isInput = activeItem === "Inputs";

  const [cardTitle, setCardTitle] = useState("Welcome to ALPHA UI");
  const [cardDescription, setCardDescription] = useState(
    "Build beautiful interfaces with reusable components."
  );
  const [cardVariant, setCardVariant] = useState("default");
  const [cardPadding, setCardPadding] = useState("medium");
  const [cardHover, setCardHover] = useState(true);

  const generatedCode = `<GlassCard
  title="${cardTitle}"
  description="${cardDescription}"
  variant="${cardVariant}"
  padding="${cardPadding}"
  hover={${cardHover}}
>
  <button>Explore Components</button>
</GlassCard>`;

  const codeToCopy = isCard ? generatedCode : data.usage;

  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Unable to copy code:", error);
    }
  };




  return (
    <div className="component-details">
      <div className="component-details__intro">
        <span className="component-details__eyebrow">
          ALPHA UI / COMPONENTS
        </span>

        <h1>{data.title}</h1>
        <p>{data.subtitle}</p>
        <p className="component-details__description">
          {data.description}
        </p>
      </div>

      <section className="component-details__section">
        <div className="component-details__heading">
          <span>01 / LIVE PREVIEW</span>
          <h2>Explore the component</h2>
        </div>

        <div className="component-details__preview">
          {isButton ? (
            <div className="component-details__button-list">
              {data.variants.map((variant) => (
                <GlassButton key={variant} variant={variant}>
                  {variant.charAt(0).toUpperCase() + variant.slice(1)}
                </GlassButton>
              ))}

              {data.sizes.map((size) => (
                <GlassButton key={size} size={size}>
                  {size}
                </GlassButton>
              ))}

              <GlassButton loading>Loading</GlassButton>
              <GlassButton disabled>Disabled</GlassButton>
            </div>
          ) : isInput ? (
  <div style={{ maxWidth: "430px", display: "grid", gap: "22px" }}>
    <GlassInput
      label="Email Address"
      placeholder="Enter your email"
      helperText="We'll never share your email."
    />

    <GlassInput
      label="Username"
      placeholder="Enter username"
      error="Username is required."
    />

    <GlassInput
      label="Password"
      type="password"
      placeholder="Enter password"
      size="large"
    />
  </div>
) : (
            <div className="component-details__card-list">
              <GlassCard
                title={cardTitle}
                description={cardDescription}
                variant={cardVariant}
                padding={cardPadding}
                hover={cardHover}
              >
                <span className="component-details__card-label">
                  ALPHA UI
                </span>
                <p>Reusable components. Beautiful experiences.</p>
              </GlassCard>
            </div>
          )}
        </div>
      </section>

      {isCard && (
        <section className="component-details__section">
          <div className="component-details__heading">
            <span>02 / CUSTOMIZE</span>
            <h2>Make it yours</h2>
            <p>Change the properties and watch your card update.</p>
          </div>

          <div className="component-details__customizer">
            <div className="component-details__field">
              <label htmlFor="card-title">Card title</label>
              <input
                id="card-title"
                value={cardTitle}
                onChange={(e) => setCardTitle(e.target.value)}
                placeholder="Enter card title"
              />
            </div>

            <div className="component-details__field">
              <label htmlFor="card-description">Description</label>
              <textarea
                id="card-description"
                value={cardDescription}
                onChange={(e) => setCardDescription(e.target.value)}
                placeholder="Enter card description"
                rows={3}
              />
            </div>

            <div className="component-details__field">
              <label htmlFor="card-variant">Variant</label>
              <select
                id="card-variant"
                value={cardVariant}
                onChange={(e) => setCardVariant(e.target.value)}
              >
                {data.variants.map((variant) => (
                  <option key={variant} value={variant}>
                    {variant}
                  </option>
                ))}
              </select>
            </div>

            <div className="component-details__field">
              <label htmlFor="card-padding">Padding</label>
              <select
                id="card-padding"
                value={cardPadding}
                onChange={(e) => setCardPadding(e.target.value)}
              >
                {data.sizes.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>

            <label className="component-details__toggle">
              <input
                type="checkbox"
                checked={cardHover}
                onChange={(e) => setCardHover(e.target.checked)}
              />
              Enable hover effect
            </label>
          </div>
        </section>
      )}

      <section className="component-details__section">
        <div className="component-details__heading">
          <span>03 / INSTALLATION</span>
          <h2>Import the component</h2>
        </div>

        <div className="component-details__code-wrapper">
  <button
    className="component-details__copy"
    onClick={handleCopy}
  >
    {copied ? "✓ Copied!" : "Copy Code"}
  </button>

  <pre className="component-details__code">
    <code>{codeToCopy}</code>
  </pre>
</div>
      </section>

      <section className="component-details__section">
        <div className="component-details__heading">
          <span>04 / PROPERTIES</span>
          <h2>Component API</h2>
        </div>

        <div className="component-details__table-wrap">
          <table className="component-details__table">
            <thead>
              <tr>
                <th>Prop</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              {data.props.map((prop) => (
                <tr key={prop.name}>
                  <td><code>{prop.name}</code></td>
                  <td>{prop.type}</td>
                  <td>{prop.default}</td>
                  <td>{prop.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="component-details__section">
        <div className="component-details__heading">
          <span>05 / USAGE</span>
          <h2>Start building</h2>
        </div>

        <pre className="component-details__code">
          <code>
           {isButton ? (
  <div className="component-details__button-list">
    {data.variants.map((variant) => (
      <GlassButton key={variant} variant={variant}>
        {variant}
      </GlassButton>
    ))}
    {data.sizes.map((size) => (
      <GlassButton key={size} size={size}>
        {size}
      </GlassButton>
    ))}
    <GlassButton loading>Loading</GlassButton>
    <GlassButton disabled>Disabled</GlassButton>
  </div>
) : isInput ? (
  <div style={{ maxWidth: "430px", display: "grid", gap: "22px" }}>
    <GlassInput
      label="Email Address"
      placeholder="Enter your email"
      helperText="We'll never share your email."
    />
    <GlassInput
      label="Username"
      placeholder="Enter username"
      error="Username is required."
    />
    <GlassInput
      label="Password"
      type="password"
      placeholder="Enter password"
      size="large"
    />
  </div>
) : (
  <div className="component-details__card-list">
    {data.variants.map((variant) => (
      <GlassCard
        key={variant}
        title={`${variant} Card`}
        description="Beautiful reusable content for your next project."
        variant={variant}
        padding="medium"
      >
        <span className="component-details__card-label">
          ALPHA UI
        </span>
      </GlassCard>
    ))}
  </div>
)}</code>
        </pre>
      </section>
    </div>
  );
}

export default ComponentDetails;
