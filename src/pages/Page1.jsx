import { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import InfoInput from "../components/InfoInput";
import { isMailValid, isNameValid, isPhoneValid } from "../utils/inputValidation";

export default function Page1() {
   const [showErrors, setShowErrors] = useState({ name: false, mail: false, phone: false });

   const { setIsValid, name, mail, phone } = useOutletContext();

   const navigate = useNavigate();

   useEffect(() => {
      const imagesToPreload = ["/icon-arcade.svg", "/icon-advanced.svg", "/icon-pro.svg"];
      imagesToPreload.forEach((src) => {
         const img = new Image();
         img.src = src;
      });
      return () => {};
   }, []);

   function nextHandler(e) {
      e.preventDefault();
      setShowErrors({ name: true, mail: true, phone: true });

      const checkedFields = checkWholeInputs();

      if (!Object.values(checkedFields).includes(false)) {
         navigate("/step-2");
      }
   }

   function checkWholeInputs() {
      const check = {
         name: isNameValid(name),
         mail: isMailValid(mail),
         phone: isPhoneValid(phone),
      };
      setIsValid(check);
      return check;
   }

   return (
      <>
         <form className="content" onSubmit={(e) => nextHandler(e)}>
            <span className="block-top">
               <h1>Personal info</h1>
               <p className="info-secondary">Please provide your name, email address, and phone number.</p>
            </span>
            <InfoInput id="name" showError={showErrors.name} setShowErrors={setShowErrors} />
            <InfoInput id="mail" showError={showErrors.mail} setShowErrors={setShowErrors} />
            <InfoInput id="phone" showError={showErrors.phone} setShowErrors={setShowErrors} />
            <div className="button-container button-container-first">
               <button>Next Step</button>
            </div>
         </form>
      </>
   );
}
