import { useNavigate, useOutletContext } from 'react-router-dom';

import NavigationButtons from '../components/NavigationButtons';
import PlanButton from '../components/PlanButton';

export default function Page2() {

   const {
      isArcade,
      isAdvanced,
      isPro,
      isYearly,

      setIsArcade,
      setIsAdvanced,
      setIsPro,
      setIsYearly,
   } = useOutletContext()

   const navigate = useNavigate()

   let selected = isArcade + isAdvanced + isPro

   function clickHandler(type) {
      switch (type) {
         case "arcade":
            setIsArcade(true)
            setIsAdvanced(false)
            setIsPro(false)
            break
         case "advanced":
            setIsArcade(false)
            setIsAdvanced(true)
            setIsPro(false)
            break
         case "pro":
            setIsArcade(false)
            setIsAdvanced(false)
            setIsPro(true)
            break
         default:
            setIsArcade(false)
            setIsAdvanced(false)
            setIsPro(false)
      }
   }

   function nextHandler() {
      selected = isArcade + isAdvanced + isPro
      if (selected == 1) {
         navigate("/step-3")
      }
   }

   return (<>
      <div className="content">
         <span className="block-top">
            <h1>Select your plan</h1>
            <p className="info-secondary">You have the option of monthly or yearly billing.</p>
         </span>

         <div className="block-container">
            <PlanButton
               plan="arcade"
               clickHandler={clickHandler}
            />
            <PlanButton
               plan="advanced"
               clickHandler={clickHandler}
            />
            <PlanButton
               plan="pro"
               clickHandler={clickHandler}
            />
         </div>

         <div className="switch-container">
            <span className={isYearly ? "toggled-off" : ""}>Monthly</span>
            <label className="switch">
               <input
                  type="checkbox"
                  checked={isYearly}
                  onChange={() => setIsYearly(prev => !prev)}
               />
               <span className="slider round"></span>
            </label>
            <span className={!isYearly ? "toggled-off" : ""}>Yearly</span>
         </div>

         <NavigationButtons
            index={2}
            nextHandler={nextHandler}
         />

      </div>
   </>)
}