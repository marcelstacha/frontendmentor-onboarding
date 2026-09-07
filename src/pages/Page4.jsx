import { useNavigate, useOutletContext } from 'react-router-dom'
import useGetPriceString from '../hooks/useGetPriceString'
import Heading from '../components/Heading'
import NavigationButtons from '../components/NavigationButtons';
import { getPlanPrice } from '../utils/calculateTotal';

export default function Page4() {

   const { plan, isYearly, isOnline, isStorage, isCustom } = useOutletContext()

   const navigate = useNavigate()

   const { priceString } = useGetPriceString()

   let serviceString = ""
   let addonNames = []
   let addons = []
   let monthYear = ""

   if (isYearly) {
      serviceString = plan + " (Yearly)"
      monthYear = "/yr"
   } else {
      serviceString = plan + " (Monthly)"
      monthYear = "/mo"
   }

   if (isOnline) {
      addonNames.push("Online Service")
      addons.push("Online")
   }
   if (isStorage) {
      addonNames.push("Larger Storage")
      addons.push("Storage")
   }
   if (isCustom) {
      addonNames.push("Customizable Profile")
      addons.push("Custom")
   }

   let sum = 0
   let serviceCost = getPlanPrice(plan, isYearly)
   let addonCost = 0


   for (const item of addons) {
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
                     {priceString(plan, "service")}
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
                     addonNames.map((item, index) => {
                        return (
                           <div
                              className="addon-row"
                              key={index}>
                              <span className="addon-text">{item}</span>
                              <span className="addon-price">+{priceString(addons[index], "addon")}</span>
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