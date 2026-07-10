import useGetPriceString from '../hooks/useGetPriceString';

export default function AddonButton({ handler, isChecked, i, heading, text }) {

   const { priceString } = useGetPriceString()

   return (<>
      <div className={`block-button block-button-row ${isChecked ? "selected" : ""}`} onClick={handler}>
         <div className="block-description block-description-main">
            <div className="checkbox-wrapper">
               <label htmlFor="checkbox-1">
                  <input type="checkbox" id="checkbox-1" checked={isChecked} onChange={handler} />
                  <span className="cbx">
                     <svg width="12px" height="11px" viewBox="0 0 12 11">
                        <polyline points="1 6.29411765 4.5 10 11 1"></polyline>
                     </svg>
                  </span>
               </label>
            </div>
            <div className="block-description-sub">
               <span className="block-type">{heading}</span>
               <span className="block-subtext">{text}</span>
            </div>
         </div>
         <div className="block-description-price">
            <span>{priceString(i, "addon")}</span>
         </div>
      </div>
   </>)
}