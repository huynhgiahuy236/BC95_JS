import { el } from "./core.js";


export const closePopupChiTiet = () => {
    el.popup.classList.add("hidden")
}

export const closePopupGioHang = () => {
    el.popupGioHang.classList.add("hidden")
}


// ham combine cac event close popup ->overlay
export const popupEvents = () => {
    el.overlay.addEventListener("click", closePopupChiTiet)
    el.overlayGioHang.addEventListener("click", closePopupGioHang)
}