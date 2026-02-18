import { useState } from "react";
import "./components/css/LandTax.css";
import TransactionForm from "./components/TransactionForm";
import TaxResult from "./components/TaxResult";

export default function App() {
  const [price, setPrice] = useState(100000);
  const [downPercent, setDownPercent] = useState(20);

  const [propertyTax, setPropertyTax] = useState(105);
  const [insurance, setInsurance] = useState(60);
  const [hoa, setHoa] = useState(0);

  return (
    <div className="appWrapper">
      <div className="panel">
        <TransactionForm
          price={price}
          setPrice={setPrice}
          downPercent={downPercent}
          setDownPercent={setDownPercent}
          propertyTax={propertyTax}
          setPropertyTax={setPropertyTax}
          insurance={insurance}
          setInsurance={setInsurance}
          hoa={hoa}
          setHoa={setHoa}
        />
      </div>

      <div className="panel">
        <TaxResult
          price={price}
          downPercent={downPercent}
          propertyTax={propertyTax}
          insurance={insurance}
          hoa={hoa}
        />
      </div>
    </div>
  );
}