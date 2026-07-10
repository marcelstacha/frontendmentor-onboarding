import { useOutletContext } from "react-router-dom"

import PropTypes from 'prop-types';

InfoInput.propTypes = {
   htmlFor: PropTypes.string.isRequired,
   checked: PropTypes.arrayOf(PropTypes.bool).isRequired,
   setChecked: PropTypes.func.isRequired
};

export default function InfoInput({ htmlFor, checked, setChecked }) {

   const {
      mail,
      setMail,
      name,
      setName,
      phone,
      setPhone,
      isValid
   } = useOutletContext()

   let value
   let fn
   let label
   let inputMode
   let index

   switch (htmlFor) {
      case "name":
         value = name
         fn = setName
         label = "Name"
         index = 0
         break
      case "mail":
         value = mail
         fn = setMail
         label = "Email Address"
         index = 1
         break
      case "phone":
         value = phone
         fn = setPhone
         label = "Phone Number"
         inputMode = "numeric"
         index = 2
   }

   console.log(checked, isValid[index], value, value.length)

   return (<>
      <span className="block">
         <label htmlFor={htmlFor} className="label">
            <span>{label}</span>
            <span className={checked[index] == true && isValid[index] == false ? "error-inline" : ""}>
               {checked[index] == true && isValid[index] == false &&
                  (value.length == 0 ? "This field is required" : "Invalid information")}
            </span>
         </label>
         <input
            className={checked[index] == true && isValid[index] == false ? "invalid" : ""}
            placeholder={`Enter your ${label.toLowerCase()}`}
            id={htmlFor}
            value={value || ""}
            onChange={(e) => {

               let newValue = e.target.value
               if (value.length == 0 && newValue.startsWith(' ')) {
                  newValue = newValue.trimStart();
               }
               fn(newValue);

               setChecked((prev) => {
                  let newArr = [...prev];
                  newArr[index] = false;
                  return newArr;
               })
            }}
            inputMode={inputMode}
         >
         </input>
      </span>

   </>)
}