import PricingCard from "../components/PricingCard";
import icon1 from "../assets/icon1.png";
import icon2 from "../assets/icon2.png";
import icon3 from "../assets/icon3.png";
import "./Pricing.css";

function Pricing() {
  return (
    <div className="pricing-page">
      <div className="pricing-wrapper">
        <PricingCard
          icon={icon1}
          title="PERSONAL"
          feature1="Custom Domains"
          feature2="Sleeps after 30 mins of the inactivity"
          price="FREE"
          buttonText="SIGN UP"
        />

        <PricingCard
          icon={icon2}
          title="SMALL TEAM"
          feature1="Never Sleeps"
          feature2="Multiple workers for more powerful apps"
          price="$150"
          buttonText="Free Trial"
        />

        <PricingCard
          icon={icon3}
          title="ENTERPRISE"
          feature1="Dedicated"
          feature2="Simple Horizontally their Scalability"
          price="$400"
          buttonText="Free Trial"
        />
      </div>
    </div>
  );
}

export default Pricing;
