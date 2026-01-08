import GuitarPreview from "../components/GuitarPreview";
import ColorSelector from "../components/ColorSelector";
import OptionSelector from "../components/OptionSelector";

import useGuitarBuilder from "../hooks/useGuitarBuilder";
import logo from "../assets/logo.png";

import {
  BODY_COLORS,
  NECK_OPTIONS,
  PICKGUARD_OPTIONS,
  HARDWARE_OPTIONS,
  PICKUP_OPTIONS,
  KNOB_OPTIONS,
} from "../constants/guitarOptions";

function Builder() {
  const {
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
  } = useGuitarBuilder();

  return (
    <div className="app">
      <img
        src={logo}
        alt="Partscaster Builder logo"
        className="app-logo"
      />

      <div className="layout">
        {/* PREVIEW */}
        <div className="preview">
          <GuitarPreview
            bodyColor={bodyColor}
            neckType={neckType}
            pickguardColor={pickguardColor}
            hardwareColor={hardwareColor}
            pickupType={pickupType}
            knobColor={knobColor}
            relic={relic}
          />
        </div>

        {/* CONTROLS */}
        <div className="controls-grid">
          <ColorSelector
  title="Body Color"
  selected={bodyColor}
  onSelect={setBodyColor}
  options={BODY_COLORS}
/>

        <div className="selector">
  <h3>Finish</h3>

  <label className="checkbox">
    <input
      type="checkbox"
      checked={relic}
      onChange={() => setRelic(!relic)}
    />
    <span>Relic finish</span>
  </label>
</div>

<OptionSelector
  title="Neck"
  selected={neckType}
  onSelect={setNeckType}
  options={NECK_OPTIONS}
/>

<OptionSelector
  title="Pickguard"
  selected={pickguardColor}
  onSelect={setPickguardColor}
  options={PICKGUARD_OPTIONS}
/>

<OptionSelector
  title="Hardware"
  selected={hardwareColor}
  onSelect={setHardwareColor}
  options={HARDWARE_OPTIONS}
/>

<OptionSelector
  title="Pickups"
  selected={pickupType}
  onSelect={setPickupType}
  options={PICKUP_OPTIONS}
/>

<OptionSelector
  title="Knobs"
  selected={knobColor}
  onSelect={setKnobColor}
  options={KNOB_OPTIONS}
/>
        </div>
      </div>
    </div>
  );
}

export default Builder;