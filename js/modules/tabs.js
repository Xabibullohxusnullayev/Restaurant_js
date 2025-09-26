"use strict"

function tabs(tabsSelector,tab_ContentSelector, tab_ParentSelector) {
    const tabs = document.querySelectorAll(tabsSelector),
        tab_Content = document.querySelectorAll(tab_ContentSelector),
        tab_Parent = document.querySelector(tab_ParentSelector)

    function hideTab() {
        tab_Content.forEach(tabContent => {
            tabContent.style.display = "none"
        })
        tabs.forEach(tab => {
            tab.classList.remove("tabheader__item_active")
        })
    }

    function showContent(index = 3) {
        tab_Content[index].style.display = "flex"
        tabs[index].classList.add("tabheader__item_active")
    }

    hideTab()
    showContent()

    tab_Parent.addEventListener("click", event => {
        const target = event.target

        if (target && target.classList.contains("tabheader__item")) {
            tabs.forEach((tab, index) => {
                if (target === tab) {
                    hideTab()
                    showContent(index)
                }
            })
        }
    })
}

export default tabs