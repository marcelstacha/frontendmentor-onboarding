import { useNavigate, useOutletContext } from 'react-router-dom';

import NavigationButtons from '../components/NavigationButtons';
import PlanButton from '../components/PlanButton';

export default function Page2() {

   const { setPlan, isYearly, setIsYearly } = useOutletContext()

   const navigate = useNavigate()

   function clickHandler(type) {
      setPlan(type)
   }

   function nextHandler() {
      navigate("/step-3")
   }

   return (<>
      <div className="content">
         <span className="block-top">
            <h1>Select your plan</h1>
            <p className="info-secondary">You have the option of monthly or yearly billing.</p>
         </span>

         <div className="block-container">
            <PlanButton
               planName="Arcade"
               clickHandler={clickHandler}
            />
            <PlanButton
               planName="Advanced"
               clickHandler={clickHandler}
            />
            <PlanButton
               planName="Pro"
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