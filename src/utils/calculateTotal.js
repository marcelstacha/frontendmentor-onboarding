export function getPlanPrice(service, isYearly) {

   if (service == "Arcade") {
      return isYearly ? 90 : 9
   }

   if (service == "Advanced") {
      return isYearly ? 120 : 12
   }

   if (service == "Pro") {
      return isYearly ? 150 : 15
   }

   return 0

}