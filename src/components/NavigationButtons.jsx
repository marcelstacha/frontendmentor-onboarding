import { NavLink } from "react-router-dom";
import PropTypes from 'prop-types';

NavigationButtons.propTypes = {
   index: PropTypes.number.isRequired,
   nextHandler: PropTypes.func
};

export default function NavigationButtons({ index, nextHandler = null }) {

   index = Number(index)
   let linkPrev = null
   let linkNext = null

   function getPrev(i) { return i - 1 }
   function getNext(i) { return i + 1 }

   switch (index) {
      case 2:
      case 4:
         linkPrev = getPrev(index)
         break
      case 3:
         linkPrev = getPrev(index)
         linkNext = getNext(index)
         break
   }

   console.log(index, linkPrev, linkNext)

   return (<>
      <div className="button-container">
         {(index != 1) &&
            <NavLink to={`/step-${linkPrev}`}>
               <button className="back">
                  Go Back
               </button>
            </NavLink>
         }
         {nextHandler == null && index != 1 ?
            <NavLink to={`${index != 4 ? `/step-${linkNext}` : "/success"}`}>
               <button className={index == 4 ? "confirm-button" : null}>
                  {(index != 4) ? "Next Step" : "Confirm"}
               </button>
            </NavLink>
            :
            <button onClick={nextHandler}>
               Next Step
            </button>
         }
      </div >
   </>)
}