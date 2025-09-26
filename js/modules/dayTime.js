function dayTime(){
    class DayTime {
        constructor(src, alt, title, descr, parentSelectors) {
            this.src = src
            this.alt = alt
            this.title = title
            this.descr = descr
            this.parentSelectors = document.querySelector(parentSelectors)
        }

        usage() {
            const element2 = document.createElement("div")
            element2.innerHTML = `
            <img src=${this.src} alt=${this.alt}>
            <h3>${this.title}</h3>
            <p>${this.descr}</p>
            `
            this.parentSelectors.append(element2)
        }
    }

    fetch("http://localhost:3000/dayTimes", {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    }).then(Response => Response.json()).then((data) => {
        data.forEach(form => {
            const { src, alt, title, descr } = form
            new DayTime(
                src, alt, title, descr, ".daytime-items"
            ).usage()
        })
    })

}

export default dayTime