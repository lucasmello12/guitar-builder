import { useState } from "react";

function useGuitarBuilder() {
  const [bodyColor, setBodyColor] = useState("black");
  const [neckType, setNeckType] = useState("maple");
  const [pickguardColor, setPickguardColor] = useState("white");
  const [hardwareColor, setHardwareColor] = useState("chrome");
  const [pickupType, setPickupType] = useState("ssswhite");
  const [knobColor, setKnobColor] = useState("white");
  const [relic, setRelic] = useState(false);

  return {
    bodyColor,
    setBodyColor,
    neckType,
    setNeckType,
    pickguardColor,
    setPickguardColor,
    hardwareColor,
    setHardwareColor,
    pickupType,
    setPickupType,
    knobColor,
    setKnobColor,
    relic,
    setRelic,
  };
}

export default useGuitarBuilder;