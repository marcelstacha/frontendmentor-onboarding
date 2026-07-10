import { useOutletContext } from 'react-router-dom';
import useGetPriceString from '../hooks/useGetPriceString';
import { motion } from "motion/react"

import PropTypes from 'prop-types';

PlanButton.propTypes = {
   plan: PropTypes.string.isRequired,
   clickHandler: PropTypes.func.isRequired,
};

export default function PlanButton({ plan, clickHandler }) {

   const {
      isArcade,
      isAdvanced,
      isPro,
      isYearly,
   } = useOutletContext()

   const { priceString } = useGetPriceString()

   const free = "2 months free"
   let check
   let id = null
   const display = plan[0].toUpperCase() + plan.slice(1);

   switch (plan) {
      case "arcade":
         check = isArcade
         id = 0
         break
      case "advanced":
         check = isAdvanced
         id = 1
         break
      case "pro":
         check = isPro
         id = 2
         break
   }

   return (<>

      <div
         className={`block-button ${check ? "selected" : ""}`}
         onClick={() => clickHandler(plan)}
      >
         <motion.img
            className="block-button-icon"
            src={`/icon-${plan}.svg`}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
               scale: { type: "spring", visualDuration: 0.25, bounce: 0.5 },
            }}
         ></motion.img>
         <div className="block-description block-service-description">
            <span className="block-type">{display}</span>
            <span className="price">{priceString(id, "service")}</span>
            <span className="months">{isYearly ? free : ""}</span>
         </div>
      </div>

   </>)
}
