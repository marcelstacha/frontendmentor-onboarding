import { useOutletContext } from "react-router-dom"

import PropTypes from 'prop-types';

InfoInput.propTypes = {
   id: PropTypes.string.isRequired,
   checked: PropTypes.arrayOf(PropTypes.bool).isRequired,
   setChecked: PropTypes.func.isRequired
};

export default function InfoInput({ id, checked, setChecked }) {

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
   let inputType
   let index

   switch (id) {
      case "name":
         value = name
         fn = setName
         label = "Name"
         inputType = "text"
         index = 0
         break
      case "mail":
         value = mail
         fn = setMail
         label = "Email Address"
         inputType = "email"
         index = 1
         break
      case "phone":
         value = phone
         fn = setPhone
         label = "Phone Number"
         inputType = "tel"
         inputMode = "numeric"
         index = 2
   }

   return (<>
      <span className="block">
         <label htmlFor={id} className="label">
            <span>{label}</span>
            <span className={checked[index] == true && isValid[index] == false ? "error-inline" : ""}>
               {checked[index] == true && isValid[index] == false &&
                  (value.length == 0 ? "This field is required" : "Invalid information")}
            </span>
         </label>
         <input
            className={checked[index] == true && isValid[index] == false ? "invalid" : ""}
            placeholder={`Enter your ${label.toLowerCase()}`}
            id={id}
            type={inputType}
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