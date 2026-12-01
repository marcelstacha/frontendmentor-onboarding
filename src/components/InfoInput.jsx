import { useOutletContext } from "react-router-dom";

import PropTypes from "prop-types";

InfoInput.propTypes = {
   id: PropTypes.string.isRequired,
   showError: PropTypes.bool.isRequired,
   setShowErrors: PropTypes.func.isRequired,
};

export default function InfoInput({ id, showError, setShowErrors }) {
   const { mail, setMail, name, setName, phone, setPhone, isValid } = useOutletContext();

   let value;
   let fn;
   let label;
   let inputMode;
   let inputType;
   let notAllowedSymbols;

   switch (id) {
      case "name":
         value = name;
         fn = setName;
         label = "Name";
         inputType = "text";
         notAllowedSymbols = /[^\p{L} -]/gu;
         break;
      case "mail":
         value = mail;
         fn = setMail;
         label = "Email Address";
         inputType = "text";
         inputMode = "email";
         notAllowedSymbols = /[ +]/g;
         break;
      case "phone":
         value = phone;
         fn = setPhone;
         label = "Phone Number";
         inputType = "tel";
         inputMode = "numeric";
         notAllowedSymbols = /[^0-9]/g;
   }
   const hasError = showError && !isValid[id];

   function handleChange(e) {
      let newValue = e.target.value;
      if (value.length == 0 && newValue.startsWith(" ")) {
         newValue = newValue.trimStart();
      }
      newValue = newValue.replace(notAllowedSymbols, "");

      fn(newValue);

      setShowErrors((prev) => ({ ...prev, [id]: false }));
   }

   return (
      <>
         <span className="block">
            <label htmlFor={id} className="label">
               <span>{label}</span>
               <span className={hasError ? "error-inline" : ""}>
                  {hasError && (value.length == 0 ? "This field is required" : "Invalid information")}
               </span>
            </label>
            <input
               className={hasError ? "invalid" : ""}
               placeholder={`Enter your ${label.toLowerCase()}`}
               id={id}
               type={inputType}
               value={value || ""}
               onChange={handleChange}
               inputMode={inputMode}
            ></input>
         </span>
      </>
   );
}
