import React, { useState, useEffect } from "react";
import "./css/LandTax.css";

/* =========================
STATE TAX RATES
========================= */
const TAX_RATES = {
  CA: 1.2,
  NY: 1.7,
  FL: 0.98,
  TX: 1.8,
  WA: 0.92,
  IL: 2.1,
  GA: 1.05,
  MA: 1.15,
  CO: 0.6,
  AZ: 0.72,
  NV: 0.84
};

const locations = [
  { city: "Los Angeles", state: "CA" },
  { city: "San Francisco", state: "CA" },
  { city: "New York", state: "NY" },
  { city: "Miami", state: "FL" },
  { city: "Austin", state: "TX" },
  { city: "Chicago", state: "IL" },
  { city: "Seattle", state: "WA" },
  { city: "Atlanta", state: "GA" },
  { city: "Boston", state: "MA" },
  { city: "Denver", state: "CO" },
  { city: "Phoenix", state: "AZ" },
  { city: "Las Vegas", state: "NV" }
];

/* =========================
TOOLTIP COMPONENT
========================= */
function Tooltip({ show, text }) {
  return <div className={`tooltip ${show ? "visible" : ""}`}>{text}</div>;
}

export default function TransactionForm({
  price,
  setPrice,
  downPercent,
  setDownPercent,
  propertyTax,
  setPropertyTax,
  insurance,
  setInsurance,
  hoa,
  setHoa
}) {
  const [locationInput, setLocationInput] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [selectedState, setSelectedState] = useState(null);
  const [activeTip, setActiveTip] = useState(null);

  /* =========================
  TOOLTIPS
  ========================= */
  const tips = {
    location:
      "Tell us where your house is. Different places have different taxes, so we use this to calculate your monthly tax automatically.",
    price:
      "Enter how much the house costs. If the price increases, your monthly payment also increases.",
    downPercent:
      "This is the money you pay first from your pocket. Paying more now means you borrow less and pay less every month.",
    downAmount:
      "This shows how much cash you must pay now. It is calculated automatically from the down payment percent.",
    tax:
      "This is money paid to the government every month for owning the house. We calculate it automatically using your location.",
    insurance:
      "Money paid monthly to protect your house from fire, flood, or damage. You can change this if needed.",
    hoa:
      "Extra monthly maintenance charges for apartment services like security, cleaning, or parking."
  };

  /* =========================
  CALCULATIONS
  ========================= */
  const downPayment = (price * downPercent) / 100;
  const closingCost = price * 0.04;

  const calculateTax = (state) => {
    const rate = TAX_RATES[state] || 1.2;
    const monthly = Math.round((price * rate) / 100 / 12);
    setPropertyTax(monthly);
  };

  useEffect(() => {
    if (selectedState) calculateTax(selectedState);
  }, [price, selectedState]);

  /* =========================
  SEARCH LOCATION
  ========================= */
  const handleChange = (e) => {
    const value = e.target.value;
    setLocationInput(value);

    const filtered = locations.filter((loc) =>
      `${loc.city}, ${loc.state}`
        .toLowerCase()
        .startsWith(value.toLowerCase())
    );

    setSuggestions(filtered);
  };

  const handleSelect = (loc) => {
    setLocationInput(`${loc.city}, ${loc.state}`);
    setSelectedState(loc.state);
    calculateTax(loc.state);
    setSuggestions([]);
  };

  /* =========================
  UI
  ========================= */
  return (
    <div>
      <h2>Property Inputs</h2>

      {/* LOCATION */}
      <div className="formGroup">
        <label>
          Home Location{" "}
          <span
            className="infoIcon"
            onMouseEnter={() => setActiveTip("location")}
            onMouseLeave={() => setActiveTip(null)}
          >
            ⓘ
          </span>
        </label>
        <input
          className="input"
          value={locationInput}
          onChange={handleChange}
          placeholder="Type city name"
        />
        <Tooltip show={activeTip === "location"} text={tips.location} />

        {suggestions.length > 0 && (
          <ul className="dropdown">
            {suggestions.map((loc) => (
              <li key={loc.city} onClick={() => handleSelect(loc)}>
                {loc.city}, {loc.state}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* PRICE */}
      <div className="formGroup">
        <label>
          Purchase Price{" "}
          <span
            className="infoIcon"
            onMouseEnter={() => setActiveTip("price")}
            onMouseLeave={() => setActiveTip(null)}
          >
            ⓘ
          </span>
        </label>
        <input
          className="input"
          type="number"
          value={price}
          onChange={(e) => setPrice(+e.target.value)}
        />
        <input
          type="range"
          min="50000"
          max="2000000"
          step="1000"
          value={price}
          onChange={(e) => setPrice(+e.target.value)}
        />
        <Tooltip show={activeTip === "price"} text={tips.price} />
        <small className="small">
          Closing cost (4%): ${closingCost.toLocaleString()}
        </small>
      </div>

      {/* DOWN PAYMENT */}
      <div className="formGroup">
        <label>
          Down Payment %{" "}
          <span
            className="infoIcon"
            onMouseEnter={() => setActiveTip("downPercent")}
            onMouseLeave={() => setActiveTip(null)}
          >
            ⓘ
          </span>
        </label>
        <input
          className="input"
          type="number"
          value={downPercent}
          onChange={(e) => setDownPercent(+e.target.value)}
        />
        <input
          type="range"
          min="0"
          max="100"
          value={downPercent}
          onChange={(e) => setDownPercent(+e.target.value)}
        />
        <Tooltip show={activeTip === "downPercent"} text={tips.downPercent} />
      </div>

      {/* DOWN AMOUNT */}
      <div className="formGroup">
        <label>
          Down Payment Amount{" "}
          <span
            className="infoIcon"
            onMouseEnter={() => setActiveTip("downAmount")}
            onMouseLeave={() => setActiveTip(null)}
          >
            ⓘ
          </span>
        </label>
        <input
          className="input"
          value={`$${downPayment.toLocaleString()}`}
          readOnly
        />
        <Tooltip show={activeTip === "downAmount"} text={tips.downAmount} />
      </div>

      <hr />

      <h2>Monthly Costs</h2>

      {/* TAX */}
      <div className="formGroup">
        <label>
          Tax (auto){" "}
          <span
            className="infoIcon"
            onMouseEnter={() => setActiveTip("tax")}
            onMouseLeave={() => setActiveTip(null)}
          >
            ⓘ
          </span>
        </label>
        <input className="input" value={propertyTax} readOnly />
        <Tooltip show={activeTip === "tax"} text={tips.tax} />
      </div>

      {/* INSURANCE */}
      <div className="formGroup">
        <label>
          Insurance{" "}
          <span
            className="infoIcon"
            onMouseEnter={() => setActiveTip("insurance")}
            onMouseLeave={() => setActiveTip(null)}
          >
            ⓘ
          </span>
        </label>
        <input
          min="0"
          className="input"
          type="number"
          value={insurance}
          onChange={(e) => setInsurance(+e.target.value)}
        />
        <Tooltip show={activeTip === "insurance"} text={tips.insurance} />
      </div>

      {/* HOA */}
      <div className="formGroup">
        <label>
          HOA{" "}
          <span
            className="infoIcon"
            onMouseEnter={() => setActiveTip("hoa")}
            onMouseLeave={() => setActiveTip(null)}
          >
            ⓘ
          </span>
        </label>
        <input
          min="0"
          className="input"
          type="number"
          value={hoa}
          onChange={(e) => setHoa(+e.target.value)}
        />
        <Tooltip show={activeTip === "hoa"} text={tips.hoa} />
      </div>

      {selectedState && (
        <div className="greenBox">
          Tax Rate Used: {TAX_RATES[selectedState]}%
        </div>
      )}
    </div>
  );
}
