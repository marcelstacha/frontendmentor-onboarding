
import LayoutStep from '../components/LayoutStep';
import PropTypes from 'prop-types';

LayoutStepList.propTypes = {
   activeStep: PropTypes.number.isRequired
};

export default function LayoutStepList({ activeStep }) {

   const description = ["Your Info", "Select Plan", "Add-ons", "Summary"]

   return (<>
      {description.map((step, index) =>
         <LayoutStep
            key={step}
            activeStep={activeStep}
            index={index + 1}
            description={description[index]}
         />
      )}
   </>)
}