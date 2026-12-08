
import GlassButton from "../../../components/buttons/GlassButton/GlassButton";
import GlassCard from "../../../components/cards";
import "./ComponentDetails.scss";

function ComponentDetails({ activeItem, data }) {
  const isButton = activeItem === "Buttons";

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
          )}
        </div>
      </section>

      <section className="component-details__section">
        <div className="component-details__heading">
          <span>02 / INSTALLATION</span>
          <h2>Import the component</h2>
        </div>

        <pre className="component-details__code">
          <code>{data.installation}</code>
        </pre>
      </section>

      <section className="component-details__section">
        <div className="component-details__heading">
          <span>03 / PROPERTIES</span>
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
          <span>04 / USAGE</span>
          <h2>Start building</h2>
        </div>

        <pre className="component-details__code">
          <code>{data.usage}</code>
        </pre>
      </section>
    </div>
  );
}

export default ComponentDetails;
