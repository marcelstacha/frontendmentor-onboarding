import PropTypes from 'prop-types';

LayoutStep.propTypes = {
   activeStep: PropTypes.number.isRequired,
   index: PropTypes.number.isRequired,
   description: PropTypes.string.isRequired
};

export default function LayoutStep({ activeStep, index, description }) {

   return (<>
      <div className="row">
         <span className={`num ${activeStep == Number(index) ? "active-num" : ""}`}
            aria-current={activeStep == Number(index) ? "step" : undefined}>
            {index}
         </span>
         <span className="step-description">
            <span className="step">Step {index}</span>
            <span className="bold description">{description}</span>
         </span>
      </div>
   </>)
}