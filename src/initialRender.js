import { productsRender } from "./inventory";
import { sidebar } from "./selectors"
import { products } from "./states";


const initialRender = () => {
    // sidebar.classList.remove("translate-x-full")
    productsRender(products)
}

export default initialRender;