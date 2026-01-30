import "./PricingCard.css";

function PricingCard({ icon, title, feature1, feature2, price, buttonText }) {
  return (
    <div className="pricing-card">
      <img src={icon} alt={title} />
      <h3>{title}</h3>

      <div className="line"></div>
      <p>{feature1}</p>

      <div className="line"></div>
      <p>{feature2}</p>

      <div className="line"></div>
      <div className="price">{price}</div>

      <button className={`btn ${price !== "FREE" ? "blue" : ""}`}>
        {buttonText}
      </button>
    </div>
  );
}

export default PricingCard;
