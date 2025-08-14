import React, { useState } from "react";
import "./App.css";
import "./accordian.css";

import Accordian from "./Accordian";

const App = () => {
  const [showAcc, setShowAcc] = useState(null);
console.log("showAcc",showAcc);

  const handleClick = (ele) => {
    console.log("ele",ele);

    if (ele === showAcc) {
      setShowAcc(null);
    }
    setShowAcc(ele);
  };
const doubleClick = (ele) =>{
  setShowAcc(null)
}
  const data = [
    {
      title: "What is an eSIM?",
      content:
        "An eSIM (embedded SIM) is a digital SIM card built directly into your device. It allows you to activate cellular plans digitally without needing a physical SIM card.",
    },

    {
      title: "Which devices support eSIM?",
      content:
        "Many modern smartphones support eSIM, including recent iPhone models (iPhone XS and newer), Google Pixel phones, Samsung Galaxy devices, and select iPads.",
    },
    {
      title: "Can I use both eSIM and physical SIM simultaneously?",
      content:
        "Yes, most eSIM-compatible devices support Dual SIM functionality, allowing you to use both an eSIM and a physical SIM card at the same time.",
    },
    {
      title: "How do I activate an eSIM?",
      content:
        "To activate an eSIM, you typically scan a QR code provided by your carrier or enter the activation details manually in your device settings.",
    },
    {
      title: "What are the advantages of using an eSIM?",
      content:
        "eSIMs offer several benefits: easy switching between carriers, no physical SIM card needed, ability to store multiple profiles, and environmentally friendly.",
    },
  ];
  return <Accordian data={data} handleClick={handleClick} showAcc={showAcc}  />;
};
export default App;
