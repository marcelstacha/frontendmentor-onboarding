import PropTypes from "prop-types";

Heading.propTypes = {
   primary: PropTypes.string.isRequired,
   secondary: PropTypes.string.isRequired,
};

export default function Heading({ primary, secondary }) {
   return (
      <>
         <span className="block-top">
            <h1>{primary}</h1>
            <p className="info-secondary">{secondary}</p>
         </span>
      </>
   );
}
