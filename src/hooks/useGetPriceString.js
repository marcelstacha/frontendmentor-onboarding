import { useOutletContext } from "react-router-dom";
import { ADDON_PRICES, PLAN_PRICES } from "../utils/prices";

export default function useGetPriceString() {
   const { isYearly } = useOutletContext();

   function priceString(plan, type) {
      if (type == "service") {
         return `$${isYearly ? PLAN_PRICES[plan].yearly + "/yr" : PLAN_PRICES[plan].monthly + "/mo"}`;
      } else if (type == "addon") {
         return `$${isYearly ? ADDON_PRICES[plan].yearly + "/yr" : ADDON_PRICES[plan].monthly + "/mo"}`;
      }
   }

   return { priceString };
}
