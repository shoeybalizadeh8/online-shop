const products = [
    {
        id: 1,
        title:
            "لپ تاپ 15.6 اینچی لنوو مدل IdeaPad Slim 3 15IRH8-i7 13620H 16GB 512SSD",
        price: 32000000,
        img: "./images/products/image01.png",
        description:
            "این لپ‌تاپ لنوو با پردازنده‌ی قدرتمند i7 نسل ۱۳ و ۱۶ گیگابایت رم، مناسب برای کارهای روزمره و سنگین. حافظه ۵۱۲ گیگابایتی SSD عملکرد سریعی را فراهم می‌کند.",
    },
    {
        id: 2,
        title:
            "لپ تاپ 14 اینچی ایسوس مدل VivoBook R465FA - Core i5 1135G7 8GB 256SSD",
        price: 27000000,
        img: "./images/products/image02.png",
        description:
            "لپ‌تاپ اقتصادی ایسوس با پردازنده i5 نسل ۱۱، دارای ۸ گیگابایت رم و ۲۵۶ گیگابایت حافظه SSD، مناسب برای استفاده روزمره و سبک.",
    },
    {
        id: 3,
        title: "لپ تاپ 13.3 اینچی اپل مدل MacBook Air 2020 M1 8GB 256SSD",
        price: 55000000,
        img: "./images/products/image03.png",
        description:
            "مک‌بوک ایر با پردازنده M1 و ۸ گیگابایت رم، ایده‌آل برای کاربران حرفه‌ای اپل که به دنبال سرعت و عملکرد بالا در یک بدنه سبک هستند.",
    },
    {
        id: 4,
        title: "لپ تاپ 16 اینچی اچ‌پی مدل Envy x360 - Ryzen 7 5700U 16GB 512SSD",
        price: 47000000,
        img: "./images/products/image04.png",
        description:
            "لپ‌تاپ تبدیل‌پذیر اچ‌پی با پردازنده Ryzen 7 و ۱۶ گیگابایت رم، مناسب برای کارهای گرافیکی و مالتی‌مدیا. صفحه‌نمایش ۱۶ اینچی و کیفیت ساخت عالی.",
    },
    {
        id: 5,
        title: "لپ تاپ 15.6 اینچی دل مدل G5 15 SE - Ryzen 5 4600H 8GB 512SSD",
        price: 36000000,
        img: "./images/products/image05.png",
        description:
            "لپ‌تاپ گیمینگ دل با پردازنده Ryzen 5 و ۸ گیگابایت رم، مناسب برای گیمرها و کاربران حرفه‌ای که به دنبال عملکرد قوی هستند.",
    },
    {
        id: 6,
        title:
            "لپ تاپ 15.6 اینچی ایسر مدل Nitro 5 AN515-45 - Ryzen 7 5800H 16GB 1TB SSD",
        price: 54000000,
        img: "./images/products/image06.png",
        description:
            "یک لپ‌تاپ گیمینگ قدرتمند از ایسر با پردازنده Ryzen 7 و ۱۶ گیگابایت رم. دارای ۱ ترابایت حافظه SSD برای بازی‌های حجیم و اجرای سریع.",
    },
    {
        id: 7,
        title:
            "لپ تاپ 14 اینچی لنوو مدل ThinkPad X1 Carbon Gen 9 - Core i7 1165G7 16GB 1TB SSD",
        price: 62000000,
        img: "./images/products/image07.png",
        description:
            "لپ‌تاپ حرفه‌ای و باکیفیت از سری ThinkPad با پردازنده i7 و ۱۶ گیگابایت رم. مناسب برای کاربران تجاری و حرفه‌ای که به دنبال کیفیت ساخت بالا و امنیت هستند.",
    },
    {
        id: 8,
        title: "لپ تاپ 13.3 اینچی دل مدل XPS 13 - Core i7 1185G7 16GB 512SSD",
        price: 71000000,
        img: "./images/products/image08.png",
        description:
            "لپ‌تاپ دل XPS با طراحی زیبا و پردازنده i7، ۱۶ گیگابایت رم و صفحه‌نمایش باکیفیت، انتخابی عالی برای کاربران حرفه‌ای و علاقه‌مندان به تکنولوژی.",
    },
    {
        id: 9,
        title: "لپ تاپ 14 اینچی ایسوس مدل ZenBook 14 - Ryzen 5 5500U 8GB 512SSD",
        price: 38000000,
        img: "./images/products/image09.png",
        description:
            "لپ‌تاپ سبک و زیبا از سری ZenBook با پردازنده Ryzen 5 و ۸ گیگابایت رم. مناسب برای کارهای روزمره و سبک با باتری قوی.",
    },
    {
        id: 10,
        title:
            "لپ تاپ 15.6 اینچی ام‌اس‌آی مدل GF63 Thin 11SC - Core i5 11400H 16GB 512SSD",
        price: 46000000,
        img: "./images/products/image10.png",
        description:
            "لپ‌تاپ قدرتمند MSI با پردازنده i5 نسل ۱۱، ۱۶ گیگابایت رم و کارت گرافیک مناسب. گزینه‌ای عالی برای گیمرها و کاربران حرفه‌ای.",
    },
    {
        id: 11,
        title: "لپ تاپ 15.6 اینچی اچ‌پی مدل Pavilion 15 - Core i5 1235U 8GB 512SSD",
        price: 34000000,
        img: "./images/products/image11.png",
        description:
            "لپ‌تاپ اقتصادی اچ‌پی با پردازنده i5 نسل ۱۲، ۸ گیگابایت رم و ۵۱۲ گیگابایت حافظه SSD، مناسب برای استفاده‌های روزمره و تجاری.",
    },
    {
        id: 12,
        title: "لپ تاپ 16 اینچی اپل مدل MacBook Pro 2021 M1 Pro 16GB 1TB SSD",
        price: 85000000,
        img: "./images/products/image12.png",
        description:
            "مک‌بوک پرو با پردازنده M1 Pro و ۱۶ گیگابایت رم، مناسب برای کاربران حرفه‌ای اپل که به دنبال عملکرد بی‌نظیر در کارهای سنگین و حرفه‌ای هستند.",
    },
];

let basket = [];

const productsContainer = document.querySelector(".wrapper")
const navToggleIcon = document.querySelector(".nav__toggle-icon")
const headerList = document.querySelector(".header-list")
const cover = document.querySelector(".cover")
const basketItemContent = document.querySelector(".basket-main")
const basketBtn = document.querySelector(".basket-btn")
const basketContent = document.querySelector(".basket")
const basketScreen = document.querySelector(".basket-screen")
const xBtn = document.querySelector(".x-btn")
const statusToast = document.querySelector(".status-toast")
const failToast = document.querySelector(".fail-toast")
const failProgressLine = document.querySelector(".fail-progress-line")
const progressLine = document.querySelector(".progress-line")
const basketCount = document.querySelector(".basket-count")
const totalPriceElem = document.querySelector(".total-price")
const clearButton = document.querySelector(".clear-button")

function showProducts() {
    products.forEach(function (product) {
        productsContainer.insertAdjacentHTML("beforeend",
            `<article class="product-content">
                    <header class="product-header"><img src="${product.img}" alt="product" class="product-img"></header>
                    <main class="product-main">
                        <h3 class="product-title">${product.title}</h3>
                        <p class="product-caption">${product.description}</p>
                    </main>
                    <footer class="product-footer">
                        <p class="product-price">${product.price.toLocaleString()} ت</p>
                        <button class="add-to-cart" onclick="addProductToBasket(${product.id})"><svg xmlns="http://www.w3.org/2000/svg" fill="none"
                                viewBox="0 0 24 24" stroke-width="2" stroke="#fff" class="basket-btn__icon">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                            </svg>افزودن به سبد خرید</button>
                    </footer>
                </article> `
        )
    })
}

function addProductToBasket(productId) {

    const findProduct = products.find(function (product) {
        return product.id === productId
    })

    const isProductInBasket = basket.some(function (product) {
        return product.id === findProduct.id
    })

    if (isProductInBasket) {
        failToast.style.left = "2rem"
        setTimerToFailToast()
    } else {
        statusToast.style.left = "2rem"

        const basketNewProduct = {
            id: findProduct.id,
            price: findProduct.price,
            img: findProduct.img,
            title: findProduct.title,
            description: findProduct.description,
            count: 1
        }

        basket.push(basketNewProduct)
        setTimerToToast()
    }

    saveBasketToLocalStorage()
    productBasketCount()
}

function increaseProduct(productId) {
    const productToIncreaseCount = basket.find(function (product) {
        return product.id === productId
    })

    productToIncreaseCount.count += 1

    saveBasketToLocalStorage()
    showBasketModal()
}

function removeProduct(productId) {
    const productIndex = basket.findIndex(function (product) {
        return product.id === productId
    })

    basket.splice(productIndex, 1)
    showBasketModal()
    saveBasketToLocalStorage()
}

function decreaseProduct(productId) {
    const productToIncreaseCount = basket.find(function (product) {
        return product.id === productId
    })

    if (productToIncreaseCount.count > 1) {
        productToIncreaseCount.count -= 1
    }

    saveBasketToLocalStorage()
    showBasketModal()
}

function saveBasketToLocalStorage() {
    localStorage.setItem("basket", JSON.stringify(basket))
}

function getProductFromLocalStorage() {
    const localBasket = JSON.parse(localStorage.getItem("basket"))

    if (localBasket) {
        basket = localBasket
    }

    showProducts()
    productBasketCount()
}

function setTimerToToast() {
    let progressSteps = 0

    const progressInterval = setInterval(function () {
        progressSteps++
        progressLine.style.width = `${progressSteps}%`

        if (progressSteps > 105) {
            progressLine.style.width = `1%`
            statusToast.style.left = "-25rem"
            clearInterval(progressInterval)
        }
    }, 30)


}

function setTimerToFailToast() {
    let progressSteps = 0

    const progressInterval = setInterval(function () {
        progressSteps++
        failProgressLine.style.width = `${progressSteps}%`

        if (progressSteps > 105) {
            progressLine.style.width = `1%`
            failToast.style.left = "-28rem"
            clearInterval(progressInterval)
        }
    }, 30)


}

function showNavList() {
    navToggleIcon.classList.toggle("nav__toggle-icon--open")
    headerList.classList.toggle("header-list--open")
    cover.classList.toggle("cover--show")
}

function showBasketModal() {
    basketScreen.classList.add("basket-screen--show")

    const rect = basketBtn.getBoundingClientRect();
    let top = rect.bottom + 15;
    let left = rect.left;

    const basketWidth = basketContent.offsetWidth;
    const viewportWidth = window.innerWidth;

    if (left + basketWidth > viewportWidth) {
        left = viewportWidth - basketWidth - 10
    }

    basketContent.style.top = `${top}px`
    basketContent.style.left = `${left}px`

    basketItemContent.innerHTML = ""

    if (basket.length) {
        basket.forEach(function (product) {

            basketItemContent.insertAdjacentHTML("beforeend",
                `<div class="basket-item">
        <img src="${product.img}" alt="img1" class="basket-product__img">
            <div class="basket-item_details">
                <p class="basket-item_title">${product.title}</p>
                <p class="basket-item_price">${product.price.toLocaleString()} تومان</p>
            </div>
            <div>
                <div class="buttons">
                    <button class="increase basket-item__btn" onclick="increaseProduct(${product.id})">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
                            stroke="#fff" class="increase-icon">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>

                    </button>
                    <button class="remove-button basket-item__btn" onclick="removeProduct(${product.id})">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                            stroke-width="1.5" stroke="#fff" class="remove-button__icon">
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                        </svg>

                    </button>
                    <button class="decrease basket-item__btn" onclick="decreaseProduct(${product.id})">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="3"
                            stroke="#fff" class="decrease-icon">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14" />
                        </svg>

                    </button>
                </div>
                <div class="product-count-card">
                    <p>تعداد: <span class="product-count">${product.count}</span></p>
                </div>
            </div>
            </div>`
            )

        })

    } else {
        basketItemContent.innerHTML =
            `<p style="text-align: center; color: red;">
                سبد خرید شما خالی میباشد!
            </p>`
    }

    calculateTotalPrice()
    productBasketCount()
}

function calculateTotalPrice() {
    let totalPrice = 0

    basket.forEach(function (product) {
        totalPrice += product.price * product.count
    })

    totalPriceElem.innerHTML = totalPrice.toLocaleString()
}

function clearBasket() {
    basket = []
    saveBasketToLocalStorage()
    showBasketModal()
    productBasketCount()
}

function productBasketCount() {
    basketCount.innerHTML = basket.length
}

function closeBasketModal() {
    basketScreen.classList.remove("basket-screen--show")
}

navToggleIcon.addEventListener("click", showNavList)
basketBtn.addEventListener("click", showBasketModal)
xBtn.addEventListener("click", closeBasketModal)
clearButton.addEventListener("click", clearBasket)
