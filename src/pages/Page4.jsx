import { useNavigate, useOutletContext } from 'react-router-dom'
import useGetPriceString from '../hooks/useGetPriceString'
import Heading from '../components/Heading'
import NavigationButtons from '../components/NavigationButtons';
import { getPlanPrice } from '../utils/calculateTotal';

export default function Page4() {

   const {
      isArcade,
      isAdvanced,
      isPro,

      isOnline,
      isStorage,
      isCustom,

      isYearly,

   } = useOutletContext()

   const navigate = useNavigate()

   const addons = []

   const { priceString } = useGetPriceString()

   let service = ""
   let serviceString = ""
   let serviceNum
   let addonNum = []
   let monthYear = ""

   if (isArcade) service = "Arcade"
   if (isAdvanced) service = "Advanced"
   if (isPro) service = "Pro"

   switch (service) {
      case ("Arcade"): serviceNum = 0
         break
      case ("Advanced"): serviceNum = 1
         break
      case ("Pro"): serviceNum = 2
         break
   }

   if (isYearly) {
      serviceString = service + " (Yearly)"
      monthYear = "/yr"
   } else {
      serviceString = service + " (Monthly)"
      monthYear = "/mo"
   }

   if (isOnline) {
      addons.push("Online Service")
      addonNum.push(0)
   }
   if (isStorage) {
      addons.push("Larger Storage")
      addonNum.push(1)
   }
   if (isCustom) {
      addons.push("Customizable Profile")
      addonNum.push(2)
   }

   let sum = 0
   let serviceCost = getPlanPrice(service, isYearly)
   let addonCost = 0


   for (const item of addonNum) {
      let cost = priceString(item, "addon", true)
      addonCost = addonCost + Number(cost)
   }

   sum = serviceCost + addonCost

   console.log(sum)

   return (<>
      <div className="content">
         <Heading
            primary="Finishing up"
            secondary="Double-check everything looks OK before confirming."
         />
         <div className="finish-container">
            <div className="finish-container-blue">
               <div className="finish-service">
                  <div className="finish-service-text">
                     <span className="service">{serviceString}</span>
                     <span
                        className="change"
                        onClick={() => navigate("/step-2")}
                     >
                        Change
                     </span>
                  </div>
                  <div className="finish-service-price">
                     {priceString(serviceNum, "service")}
                  </div>
               </div>
               <hr className="line"></hr>
               <div className="finish-addons basic-container">
                  {addons.length == 0 ?
                     <div
                        className="addon-row">
                        <span className="addon-text">No Add-ons</span>
                     </div>
                     :
                     addons.map((item, index) => {
                        return (
                           <div
                              className="addon-row"
                              key={index}>
                              <span className="addon-text">{item}</span>
                              <span className="addon-price">+{priceString(addonNum[index], "addon")}</span>
                           </div>
                        );
                     })}
               </div>
            </div>
            <div className="finish-container-sum basic-container">
               <span className="finish-container-text">Total {isYearly ? "(per year)" : "(per month)"}</span>
               <span className="finish-container-price">+${sum}{monthYear}</span>
            </div>
         </div>
         <NavigationButtons
            index={4}
         />
      </div >
   </>)
}