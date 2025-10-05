import {
  newProductName,
  newProductPrice,
  productCardTemplate,
  productGroup,
  productSelect,
} from "./selectors";
import { v4 as uuidv4 } from "uuid";
import { products } from "./states";

export const addNewProductBtnHandler = () => {
  const currentId = uuidv4();
  productGroup.append(
    createProductCard(
      currentId,
      newProductName.value,
      newProductPrice.valueAsNumber
    )
  );
  productSelect.append(new Option(`${newProductName.value} - ${newProductPrice.valueAsNumber}`, currentId));

  products.push({
    id: currentId,
    name: newProductName.value,
    price: newProductPrice.valueAsNumber,
  });

  newProductName.value = "";
  newProductPrice.value = "";
};

export const productsRender = (products) => {
  products.forEach(({ id, name, price }) => {
    productGroup.append(createProductCard(id, name, price));
    productSelect.append(new Option(`${name} - ${price}`, id));
  });
};

export const createProductCard = (id, name, price) => {
  const productCard = productCardTemplate.content.cloneNode(true);
  const currentProduct = productCard.querySelector(".product-card");
  const productName = productCard.querySelector(".product-name");
  const productPrice = productCard.querySelector(".product-price");
  productName.innerText = name;
  productPrice.innerText = price;

  currentProduct.id = id;

  return productCard;
};
