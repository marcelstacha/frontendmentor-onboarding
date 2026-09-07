import { useOutletContext } from 'react-router-dom';
import { PLAN_PRICES, ADDON_PRICES } from '../utils/prices';

export default function useGetPriceString() {

   const { isYearly } = useOutletContext()

   function priceString(plan, type, pure = false) {
      if (pure) {
         if (type == "service") {
            return `${isYearly ? (PLAN_PRICES[plan].yearly) : PLAN_PRICES[plan].monthly}`
         } else if (type == "addon") {
            return `${isYearly ? (ADDON_PRICES[plan].yearly) : ADDON_PRICES[plan].monthly}`
         }
      } else {
         if (type == "service") {
            return `$${isYearly ? (PLAN_PRICES[plan].yearly) + "/yr" : PLAN_PRICES[plan].monthly + "/mo"}`
         } else if (type == "addon") {
            return `$${isYearly ? (ADDON_PRICES[plan].yearly) + "/yr" : ADDON_PRICES[plan].monthly + "/mo"}`
         }
      }
   }

   return { priceString }
}