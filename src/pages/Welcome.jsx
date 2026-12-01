import { NavLink } from "react-router-dom";

export default function Welcome() {
   return (
      <>
         <div className="page0-container">
            <div>
               <h3 className="page0-heading">Requirements / Vorgaben:</h3>
               <a href="https://www.frontendmentor.io/challenges/multistep-form-YVAnSdqQBJ" target="_blank" rel="noopener noreferrer">
                  <div className="page0-container-inner">
                     <img src="./fementor.svg" className="fementor-logo" alt="Frontend Mentor" />
                  </div>
               </a>
            </div>
            <div>
               <h3 className="page0-heading">Umsetzung:</h3>
               <NavLink to={"/step-1"}>
                  <div className="page0-container-inner-top">
                     <p className="page0-text">
                        Multi-step form
                        <br />
                        Challenge
                     </p>
                  </div>
               </NavLink>
            </div>
            <div>Marcel Stacha - 2026</div>
         </div>
      </>
   );
}
