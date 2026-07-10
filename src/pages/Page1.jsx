import { useOutletContext } from 'react-router-dom';
import { useNavigate } from "react-router-dom"
import InfoInput from "../components/InfoInput";
import { useState, useEffect } from 'react';

export default function Page1() {

   const regexName = /^(?!-)[a-zA-Zäöüß]+(?:-?[a-zA-Zäöüß]+)*(?: (?!-)[a-zA-Zäöüß]+(?:-?[a-zA-Zäöüß]+)*)*(?<!-)$/;
   const regexPhone = /^\d{1,15}$/;
   const regexMail = /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~]+)*@(?:[A-Za-z0-9](?:[-A-Za-z0-9]*[A-Za-z0-9])?\.)+[A-Za-z]{1,24}$/i;

   const [checked, setChecked] = useState([false, false, false])

   const {
      setIsValid,
      name,
      mail,
      phone
   } = useOutletContext()

   const navigate = useNavigate();

   useEffect(() => {
      const imagesToPreload = [
         '/icon-arcade.svg',
         '/icon-advanced.svg',
         '/icon-pro.svg',
      ];
      imagesToPreload.forEach(src => {
         const img = new Image();
         img.src = src;
      });
      return () => { };
   }, []);

   function nextHandler(e) {
      e.preventDefault();
      setChecked([true, true, true])

      const newArr = checkInputs()

      if (!newArr.includes(false)) {
         navigate("/step-2")
      }
   }

   function checkInputs() {
      let newArr = []
      let isNameValid
      let isMailValid
      let isPhoneValid

      if (name.trim().length < 2) {
         isNameValid = false
      } else {
         const result = regexName.test(name)
         isNameValid = result
      }

      if (mail.trim().length < 5) {
         isMailValid = false
      } else {
         const result = regexMail.test(mail)
         isMailValid = result
      }


      if (phone.trim().length < 4) {
         isPhoneValid = false
      } else {
         const result = regexPhone.test(phone)
         isPhoneValid = result
      }

      newArr[0] = isNameValid
      newArr[1] = isMailValid
      newArr[2] = isPhoneValid

      setIsValid(newArr)

      console.log(isNameValid)

      return newArr
   }

   return (<>
      <form className="content" onSubmit={(e) => nextHandler(e)}>
         <span className="block-top">
            <h1>Personal info</h1>
            <p className="info-secondary">Please provide your name, email address, and phone number.</p>
         </span>
         <InfoInput
            htmlFor="name"
            checked={checked}
            setChecked={setChecked}
         />
         <InfoInput
            htmlFor="mail"
            checked={checked}
            setChecked={setChecked}
         />
         <InfoInput
            htmlFor="phone"
            checked={checked}
            setChecked={setChecked}
         />
         <div className="button-container button-container-first">
            <button>
               Next Step
            </button>
         </div>
      </form>
   </>)
}