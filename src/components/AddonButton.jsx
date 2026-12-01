import PropTypes from "prop-types";
import useGetPriceString from "../hooks/useGetPriceString";

AddonButton.propTypes = {
   handler: PropTypes.func.isRequired,
   isChecked: PropTypes.bool.isRequired,
   addon: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
   heading: PropTypes.string.isRequired,
   text: PropTypes.string.isRequired,
};

export default function AddonButton({ handler, isChecked, addon, heading, text }) {
   const { priceString } = useGetPriceString();

   return (
      <>
         <label htmlFor={addon} className={`block-button block-button-row${isChecked ? " selected" : ""}`}>
            <div className="block-description block-description-main">
               <div className="checkbox-wrapper">
                  <input type="checkbox" id={addon} checked={isChecked} onChange={handler} />
                  <span className="cbx">
                     <svg width="12px" height="11px" viewBox="0 0 12 11">
                        <polyline points="1 6.29411765 4.5 10 11 1"></polyline>
                     </svg>
                  </span>
               </div>
               <div className="block-description-sub">
                  <span className="block-type">{heading}</span>
                  <span className="block-subtext">{text}</span>
               </div>
            </div>
            <div className="block-description-price">
               <span>+{priceString(addon, "addon")}</span>
            </div>
         </label>
      </>
   );
}
