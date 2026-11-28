import { ADDON_PRICES, PLAN_PRICES } from "./prices";

export function getPlanPrice(plan, isYearly) {
   const prices = PLAN_PRICES[plan];
   if (!prices) return 0;
   return isYearly ? prices.yearly : prices.monthly;
}

export function getAddonPrice(addon, isYearly) {
   const prices = ADDON_PRICES[addon];
   if (!prices) return 0;
   return isYearly ? prices.yearly : prices.monthly;
}

export function getTotal(plan, addons, isYearly) {
   const addonSum = addons.reduce((sum, addon) => sum + getAddonPrice(addon, isYearly), 0);
   return getPlanPrice(plan, isYearly) + addonSum;
}
