import { motion } from "motion/react";
import { useOutletContext } from "react-router-dom";
import useGetPriceString from "../hooks/useGetPriceString";

import PropTypes from "prop-types";

PlanButton.propTypes = {
   planName: PropTypes.string.isRequired,
   clickHandler: PropTypes.func.isRequired,
};

export default function PlanButton({ planName, clickHandler }) {
   const { plan, isYearly } = useOutletContext();
   const { priceString } = useGetPriceString();

   const isSelected = plan === planName;
   const free = "2 months free";

   const display = planName[0].toUpperCase() + planName.slice(1);

   return (
      <>
         <label className={`block-button ${isSelected ? "selected" : ""}`}>
            <input
               type="radio"
               name="plan"
               value={planName}
               checked={isSelected}
               onChange={() => clickHandler(planName)}
               className="visually-hidden"
            />
            <motion.img
               className="block-button-icon"
               src={`/icon-${planName.toLowerCase()}.svg`}
               initial={{ opacity: 0, scale: 0 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{
                  scale: { type: "spring", visualDuration: 0.25, bounce: 0.5 },
               }}
            />
            <div className="block-description block-service-description">
               <span className="block-type">{display}</span>
               <span className="price">{priceString(planName, "service")}</span>
               <span className="months">{isYearly ? free : ""}</span>
            </div>
         </label>
      </>
   );
}
