import { motion } from "framer-motion";

import {
  BODY_IMAGES,
  NECK_IMAGES,
  PICKGUARD_IMAGES,
  HARDWARE_IMAGES,
  PICKUP_IMAGES,
  KNOB_IMAGES,
  STRINGS_IMAGE,
  RELIC_IMAGE,
} from "../constants/guitarAssets";

function GuitarPreview({
  bodyColor,
  neckType,
  pickguardColor,
  hardwareColor,
  pickupType,
  knobColor,
  relic,
}) {
  return (
    <div className="guitar">
      <motion.img
        key={bodyColor}
        src={BODY_IMAGES[bodyColor]}
        alt="Guitar body"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />

      {relic && (
        <motion.img
          src={RELIC_IMAGE}
          alt="Relic finish"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        />
      )}

      <img src={NECK_IMAGES[neckType]} alt="Guitar neck" />
      <img src={PICKGUARD_IMAGES[pickguardColor]} alt="Pickguard" />
      <img src={HARDWARE_IMAGES[hardwareColor]} alt="Hardware" />
      <img src={PICKUP_IMAGES[pickupType]} alt="Pickups" />
      <img src={KNOB_IMAGES[knobColor]} alt="Knobs" />
      <img src={STRINGS_IMAGE} alt="Guitar strings" />
    </div>
  );
}

export default GuitarPreview;