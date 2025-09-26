"use strict"
import tabs from "./modules/tabs"
import loader from "./modules/loader"
import time_blocking from "./modules/time-blocking"
import modal, { openModal } from "./modules/modal"
import offerMenu from "./modules/offerMenu"
import forms from "./modules/forms"
import dayTime from "./modules/dayTime"
import slider from "./modules/slider"

window.addEventListener("DOMContentLoaded", () => {
    const timerId = setTimeout(()=> openModal(".modal__content", ".modal", timerId), 5000)
    tabs(".tabheader__item", ".tab_content", ".tabheader__items")
    loader(".loader-wrapper")
    time_blocking("2026-6-26")
    modal("[data-modal]", ".modal", ".modal__content", timerId)
    offerMenu()
    dayTime()
    forms("form", timerId)
    slider(".offer__slide", ".offer__slider-prev", ".offer__slider-next", "#total", "#current")
})