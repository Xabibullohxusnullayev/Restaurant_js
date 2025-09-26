import getResources from "../services/get-resources"
function offerMenu(){
    class OfferMenu {
        constructor(src, alt, title, descr, discount, sale, parentSelector) {
            this.src = src
            this.alt = alt
            this.title = title
            this.descr = descr
            this.discount = discount
            this.sale = sale
            this.parent = document.querySelector(parentSelector)
            this.formatToUSD()
        }


        formatToUSD() {
            this.discount = this.discount.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD',
            })
            this.sale = this.sale.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD',
            })
        }

        render() {
            const element = document.createElement('div')
            element.innerHTML = `
				<img src="${this.src}" alt="${this.alt}">
				<div>
					<h3>${this.title}</h3>
					<p>${this.descr}</p>
					<p><del>${this.discount}</del> <span class="primary-text">${this.sale}</span></p>
				</div>
			`

            this.parent.append(element)
        }
    }
    getResources().then((data) => {
        data.forEach(offer => {
            const { src, alt, descr, discount, sale = discount, title } = offer
            new OfferMenu(
                src,
                alt,
                title,
                descr,
                discount,
                sale,
                '.offers-items'
            ).render()
        })
    }
    )
    
}
// Promise bu bizada kutib turadi va bu bizda data kelgandan keyin ishlaydi

export default offerMenu