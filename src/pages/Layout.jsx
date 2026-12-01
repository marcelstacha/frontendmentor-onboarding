import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

import LayoutStepList from "../components/LayoutStepList";

export default function Layout() {
   //1
   const [mail, setMail] = useState("");
   const [phone, setPhone] = useState("");
   const [name, setName] = useState("");
   const [isValid, setIsValid] = useState({ name: false, mail: false, phone: false });

   // 2
   const [plan, setPlan] = useState("Arcade");
   const [isYearly, setIsYearly] = useState(false);

   // 3
   const [isOnline, setIsOnline] = useState(false);
   const [isStorage, setIsStorage] = useState(false);
   const [isCustom, setIsCustom] = useState(false);

   const navigate = useNavigate();
   const location = useLocation();

   let activeStep = parseInt(location.pathname.split("/")[1].replace("step-", ""), 10);

   if (location.pathname == "/success") {
      activeStep = 4;
   } else if (isNaN(activeStep)) {
      activeStep = 1;
   }

   useEffect(() => {
      if (activeStep != 1 && location.pathname !== "/success" && Object.values(isValid).includes(false)) {
         navigate("/step-1");
      }
   }, [activeStep, isValid, navigate, location.pathname]);

   return (
      <>
         <main>
            <div className="side-panel">
               <div className="side-panel-inner">
                  <LayoutStepList activeStep={activeStep} />
               </div>
            </div>
            <Outlet
               context={{
                  mail,
                  setMail,
                  name,
                  setName,
                  phone,
                  setPhone,
                  isValid,
                  setIsValid,

                  plan,
                  setPlan,
                  isYearly,
                  setIsYearly,

                  isOnline,
                  setIsOnline,
                  isStorage,
                  setIsStorage,
                  isCustom,
                  setIsCustom,
               }}
            />
         </main>
      </>
   );
}
