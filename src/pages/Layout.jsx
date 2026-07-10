import { Outlet, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom"

import LayoutStepList from "../components/LayoutStepList"

export default function Layout() {

   //1
   const [mail, setMail] = useState("")
   const [phone, setPhone] = useState("")
   const [name, setName] = useState("")
   const [isValid, setIsValid] = useState([false, false, false])

   // 2
   const [isArcade, setIsArcade] = useState(true)
   const [isAdvanced, setIsAdvanced] = useState(false)
   const [isPro, setIsPro] = useState(false)
   const [isYearly, setIsYearly] = useState(false)

   // 3
   const [isOnline, setIsOnline] = useState(false)
   const [isStorage, setIsStorage] = useState(false)
   const [isCustom, setIsCustom] = useState(false)

   const prices = [9, 12, 15]
   const addonPrices = [1, 2, 2]
   const pricesText = ["/mo", "/yr"]

   const navigate = useNavigate();
   const location = useLocation();
   let activeStep = parseInt(location.pathname.split('/')[1].replace('step-', ''), 10);

   if (location.pathname == "/success") {
      activeStep = 4
   } else if (isNaN(activeStep)) {
      activeStep = 1
   }

   useEffect(() => {
      if (activeStep != 1 && isValid.includes(false)) {
         navigate("/step-1")
      }
   }, [activeStep, isValid, navigate])

   return (<>
      <main>
         <div className="side-panel">
            <div className="side-panel-inner">
               <LayoutStepList
                  activeStep={activeStep}
               />
            </div>
         </div>
         <Outlet
            context={{
               mail, setMail,
               name, setName,
               phone, setPhone,
               isValid, setIsValid,

               isArcade, setIsArcade,
               isAdvanced, setIsAdvanced,
               isPro, setIsPro,
               isYearly, setIsYearly,

               isOnline, setIsOnline,
               isStorage, setIsStorage,
               isCustom, setIsCustom,

               prices, pricesText, addonPrices
            }}
         />
      </main>
   </>)
}