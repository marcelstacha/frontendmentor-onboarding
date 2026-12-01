import { motion } from "motion/react";
import { useEffect } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";

export default function Confirmation() {
   const { plan, setPlan, setIsYearly, setMail, setPhone, setName, isValid, setIsOnline, setIsStorage, setIsCustom, setIsValid } =
      useOutletContext();
   const navigate = useNavigate();
   const selected = plan == "Arcade" || plan == "Advanced" || plan == "Pro";

   useEffect(() => {
      if (!selected || Object.values(isValid).includes(false)) {
         navigate("/step-1");
      } else {
         setMail("");
         setPhone("");
         setName("");
         setPlan("Arcade");
         setIsYearly(false);
         setIsOnline(false);
         setIsStorage(false);
         setIsCustom(false);
         setIsValid({ name: false, mail: false, phone: false });
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, []);

   return (
      <>
         <div className="content">
            <div className="confirmation-container">
               <motion.img
                  src="/icon-thank-you.svg"
                  className="confirmation-img"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                     scale: { type: "spring", visualDuration: 0.4, bounce: 0.5 },
                  }}
               ></motion.img>
               <h1 className="confirmation-thankyou">Thank you!</h1>
               <p className="confirmation-text">
                  Thanks for confirming your subscription! We hope you have fun using our platform. If you ever need support, please feel free to
                  email us at support@loremgaming.com.
               </p>
            </div>
         </div>
      </>
   );
}
