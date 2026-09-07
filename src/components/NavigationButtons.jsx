
import PropTypes from 'prop-types';
import { useNavigate } from "react-router-dom";

NavigationButtons.propTypes = {
   index: PropTypes.number.isRequired,
   nextHandler: PropTypes.func
};

export default function NavigationButtons({ index, nextHandler = null }) {

   const navigate = useNavigate();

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

   return (<>
      <div className="button-container">
         {(index != 1) &&

            <button className="back"
               onClick={() => navigate(`/step-${linkPrev}`)}>
               Go Back
            </button>

         }
         {nextHandler == null && index != 1 ?
            <button className={index == 4 ? "confirm-button" : null}
               onClick={() => navigate(index != 4 ? `/step-${linkNext}` : "/success")}
            >
               {(index != 4) ? "Next Step" : "Confirm"}
            </button>
            :
            <button onClick={nextHandler}>
               Next Step
            </button>
         }
      </div >
   </>)
}