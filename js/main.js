"use strict";

// Эта строка сообщает CSS, что JavaScript загрузился.
document.documentElement.classList.add("js");

// Находим кнопку и блок мобильной навигации.
const menuButton = document.querySelector(".menu-button");
const siteNav = document.querySelector(".site-nav");

// Если кнопка и меню найдены, добавляем обработчики.
if (menuButton && siteNav) {

    // Эта функция закрывает мобильное меню.
    function closeMenu() {
        menuButton.setAttribute("aria-expanded", "false");
        siteNav.classList.remove("is-open");
    }

    // При нажатии кнопки меняем состояние меню.
    menuButton.addEventListener("click", function () {
        const menuIsOpen = menuButton.getAttribute("aria-expanded") === "true";

        menuButton.setAttribute("aria-expanded", String(!menuIsOpen));
        siteNav.classList.toggle("is-open", !menuIsOpen);
    });

    // После перехода по ссылке закрываем мобильное меню.
    siteNav.addEventListener("click", function (event) {
        if (event.target.closest("a")) {
            closeMenu();
        }
    });

    // Клавиша Escape также закрывает мобильное меню.
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeMenu();
            menuButton.focus();
        }
    });
}

// Находим форму фильтра каталога.
const filterForm = document.querySelector("#catalog-filter");

// Фильтр запускается только на странице каталога, где эта форма есть.
if (filterForm) {
    const categorySelect = document.querySelector("#category-filter");
    const searchInput = document.querySelector("#search-products");
    const productCards = document.querySelectorAll(".catalog-product");
    const noResults = document.querySelector("#no-results");

    // Эта функция оставляет видимыми подходящие товары.
    function filterProducts() {
        const selectedCategory = categorySelect.value;
        const searchText = searchInput.value.trim().toLowerCase();
        let visibleProducts = 0;

        productCards.forEach(function (card) {
            const cardCategory = card.dataset.category;
            const cardText = card.textContent.toLowerCase();

            const categoryMatches =
                selectedCategory === "all" ||
                selectedCategory === cardCategory;

            const textMatches = cardText.includes(searchText);
            const shouldShow = categoryMatches && textMatches;

            card.hidden = !shouldShow;

            if (shouldShow) {
                visibleProducts = visibleProducts + 1;
            }
        });

        // Показываем сообщение, если товаров нет.
        noResults.hidden = visibleProducts !== 0;
    }

    // Обновляем список при изменении категории или текста поиска.
    filterForm.addEventListener("input", filterProducts);
    filterForm.addEventListener("change", filterProducts);

    // Не перезагружаем страницу при отправке формы фильтра.
    filterForm.addEventListener("submit", function (event) {
        event.preventDefault();
        filterProducts();
    });

    // После сброса формы обновляем список товаров.
    filterForm.addEventListener("reset", function () {
        window.setTimeout(filterProducts, 0);
    });
}

// Находим формы заказа и обратной связи.
const localForms = document.querySelectorAll(".js-local-form");

// Перебираем найденные формы.
localForms.forEach(function (form) {

    // Если браузер разрешил отправку, показываем учебное сообщение.
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const status = form.querySelector(".form-status");

        if (status) {
            status.textContent =
                "Форма заполнена. В учебной версии данные на сервер не отправляются.";
        }
    });
});