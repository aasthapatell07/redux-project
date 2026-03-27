import LakmeLipstick from "./assets/LakmeLipstick.jpg";
import WhiteTop from "./assets/White.png";
import HMBlackTop from "./assets/HMBlackTop.jpg";
import LevisSkinnyJeans from "./assets/LevisSkinnyJeans.jpg";
import ZaraFloralDress from "./assets/ZarafloralDress.jpg";
import PumaHoddie from "./assets/PumaHoddie.jpg";
import NikeWhiteSneakers from "./assets/NikeWhiteSneakers.jpg";
import ZaraLeatherJacket from "./assets/ZaraLeatherJacket.jpg";
import RoadsterTshirt from "./assets/RoadsterT-shirt.jpg";
import Forever21Skirt from "./assets/Forever21Skirt.jpg";
import AllenSollyBlazer from "./assets/Allen-SollyBlazer.jpg";
import AdidasTrackPants from "./assets/AdidasTrackPants.jpg";
import MaybellinePinkBlush from "./assets/MaybellinePinkBlush.jpg";
import LakmeFoundation from "./assets/LakmeFoundation.jpg";
import LorealMascara from "./assets/LorealMascara.jpg";
import MACLipstick from "./assets/MACLipstick.jpg";
import ColorbarCompact from "./assets/ColorbarCompact.jpg";
import LakmeEyeliner from "./assets/LakmeEyeliner.jpg";
import MaybellineHighlighter from "./assets/MaybellineHighLighter.jpg";
import SwissBeautyPrimer from "./assets/Swissbeautyprimer.jpg";
import MacLipgloss from "./assets/MacLipgloss.jpg";
import HudaBeautyEyeshadow from "./assets/HudabeautyEyeshadow.jpg";
import LevisDenimJacket from "./assets/LevisDenimjacket.jpg";
import BibaPlazzo from "./assets/BibaPlazzo.jpg";
import OnlySweater from "./assets/OnlySweater.jpg";
import HMBodycon from "./assets/HMbodycon.jpg";
import EthnicKurti from "./assets/EthnicKurti.jpg";
import GarnierBBCream from "./assets/GarnierBBCream.jpg";
import RealTechniquesBrushes from "./assets/RealTechnniquesBrushes.jpg";
import LakmeNailpolish from "./assets/LakmeNailpolish.jpg";
import WetnWildContour from "./assets/WetnWildContour.jpg";
import ColorBarSettingSpray from "./assets/ColorBarSettingspray.jpg";

import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "./redux/productSlice";
import { useEffect } from "react";
import { addItem, removeItem } from "./redux/slice";
const Product = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const selecter = useSelector((state) => state.products.items);
  console.log(selecter);

  const cartselector = useSelector((state) => state.cart.items);
  console.log(cartselector.length);

  const imageMap = {
    "69a12635a553effd9c7358e6": LakmeLipstick,
    "69a12635a553effd9c7358e7": WhiteTop,
    "69a12635a553effd9c7358e8": HMBlackTop,
    "69a12635a553effd9c7358e9": LevisSkinnyJeans,
    "69a12635a553effd9c7358ea": ZaraFloralDress,
    "69a12635a553effd9c7358eb": PumaHoddie,
    "69a12635a553effd9c7358ec": NikeWhiteSneakers,
    "69a12635a553effd9c7358ed": ZaraLeatherJacket,
    "69a12635a553effd9c7358ee": RoadsterTshirt,
    "69a12635a553effd9c7358ef": Forever21Skirt,
    "69a12635a553effd9c7358f0": AllenSollyBlazer,
    "69a12635a553effd9c7358f1": AdidasTrackPants,
    "69a12635a553effd9c7358f2": MaybellinePinkBlush,
    "69a12635a553effd9c7358f3": LakmeFoundation,
    "69a12635a553effd9c7358f4": LorealMascara,
    "69a12635a553effd9c7358f5": MACLipstick,
    "69a12635a553effd9c7358f6": ColorbarCompact,
    "69a12635a553effd9c7358f7": LakmeEyeliner,
    "69a12635a553effd9c7358f8": MaybellineHighlighter,
    "69a12635a553effd9c7358f9": SwissBeautyPrimer,
    "69a12635a553effd9c7358fa": MacLipgloss,
    "69a12635a553effd9c7358fb": HudaBeautyEyeshadow,
    "69a12635a553effd9c7358fc": LevisDenimJacket,
    "69a12635a553effd9c7358fd": BibaPlazzo,
    "69a12635a553effd9c7358fe": OnlySweater,
    "69a12635a553effd9c7358ff": HMBodycon,
    "69a12635a553effd9c735900": EthnicKurti,
    "69a12635a553effd9c735901": GarnierBBCream,
    "69a12635a553effd9c735902": RealTechniquesBrushes,
    "69a12635a553effd9c735903": LakmeNailpolish,
    "69a12635a553effd9c735904": WetnWildContour,
    "69a12635a553effd9c735905": ColorBarSettingSpray,
  };

  return (
    <div className="grid">
      {selecter.map((item) => (
        <div className="product-card" key={item._id}>

          <div className="product-image">
            <img src={imageMap[item._id]} alt={item.title} />
          </div>

          <div className="product-info" >
          <h3>{item.brand} {item.title}</h3>
          <div className="product-details">
            <div>₹ {item.price}</div>
            <div>Stock: {item.stock}</div>
            <p>{item.description}</p>
            {
              cartselector.find(cartItem => cartItem._id === item._id) ?
                <button onClick={() => dispatch(removeItem(item))} className="btn remove-button">Remove From Cart</button>
                :
                <button
                  onClick={() => dispatch(addItem({ ...item, mappedImage: imageMap[item._id] }))}
                  className="btn"
                >
                  Add to Cart
                </button>
            }
          </div>
</div>
        </div>
      ))}
    </div>
  );
};

export default Product;