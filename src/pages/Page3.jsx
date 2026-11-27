import { useOutletContext } from "react-router-dom";
import AddonButton from "../components/AddonButton";
import NavigationButtons from "../components/NavigationButtons";

export default function Page3() {
   const { isOnline, setIsOnline, isStorage, setIsStorage, isCustom, setIsCustom } = useOutletContext();

   function onlineHandler() {
      setIsOnline((prev) => !prev);
   }
   function storageHandler() {
      setIsStorage((prev) => !prev);
   }
   function customHandler() {
      setIsCustom((prev) => !prev);
   }

   return (
      <>
         <div className="content">
            <span className="block-top">
               <h1>Pick add-ons</h1>
               <p className="info-secondary">Add-ons help enhance your gaming experience.</p>
            </span>
            <div className="block-container block-container-row">
               <AddonButton
                  heading="Online service"
                  text="Access to multiplayer games"
                  handler={onlineHandler}
                  isChecked={isOnline}
                  addon="Online"
               />
               <AddonButton
                  heading="Larger storage"
                  text="Extra 1TB of cloud save"
                  handler={storageHandler}
                  isChecked={isStorage}
                  addon="Storage"
               />
               <AddonButton
                  heading="Customizable Profile"
                  text="Custom theme on your profile"
                  handler={customHandler}
                  isChecked={isCustom}
                  addon="Custom"
               />
            </div>
            <NavigationButtons index={3} />
         </div>
      </>
   );
}
