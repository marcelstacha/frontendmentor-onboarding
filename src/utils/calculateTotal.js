import { PLAN_PRICES } from "../utils/prices"

export function getPlanPrice(service, isYearly) {

   if (service == "Arcade") {
      return isYearly ? PLAN_PRICES.Arcade.yearly : PLAN_PRICES.Arcade.monthly
   }

   if (service == "Advanced") {
      return isYearly ? PLAN_PRICES.Advanced.yearly : PLAN_PRICES.Advanced.monthly
   }

   if (service == "Pro") {
      return isYearly ? PLAN_PRICES.Pro.yearly : PLAN_PRICES.Pro.monthly
   }

   return 0

}