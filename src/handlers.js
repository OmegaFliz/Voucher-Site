import { sidebar } from "./selectors";

export const manageInventoryBtnHandler = () => {
  sidebar.classList.add("duration-300");
  sidebar.classList.remove("translate-x-full");
};

export const closeSideBarBtnHandler = () => {
  sidebar.classList.add("translate-x-full");
};

export const checkoutHandler = () => {
  window.print();
};
