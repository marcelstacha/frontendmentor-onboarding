import { useNavigate, useOutletContext } from "react-router-dom"
import { useEffect } from "react"
import { motion } from "motion/react"

export default function Page5() {

   const { isArcade, isAdvanced, isPro, setMail, setPhone, setName, isValid, setIsArcade, setIsAdvanced, setIsPro, setIsOnline, setIsStorage, setIsCustom } = useOutletContext()
   const navigate = useNavigate()

   const selected = isArcade + isAdvanced + isPro

   useEffect(() => {
      if (!selected || isValid.includes(false)) {
         navigate("/step-1")
      } else {
         setMail("")
         setPhone("")
         setName("")
         setIsArcade(false)
         setIsAdvanced(false)
         setIsPro(false)
         setIsOnline(false)
         setIsStorage(false)
         setIsCustom(false)
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [])

   return (<>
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
               Thanks for confirming your subscription! We hope you have fun
               using our platform. If you ever need support, please feel free
               to email us at support@loremgaming.com.
            </p>
         </div>
      </div>
   </>)
}