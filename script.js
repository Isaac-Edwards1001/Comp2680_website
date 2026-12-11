

document.addEventListener("DOMContentLoaded", function () {

    // ===== MOBILE NAVIGATION MENU =====

    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");

    if (hamburger && navLinks) {

        hamburger.addEventListener("click", function () {

            navLinks.classList.toggle("open");

            // Update the menu accessibility status
            let isOpen = navLinks.classList.contains("open");
            hamburger.setAttribute("aria-expanded", isOpen);

        });

        // Close the mobile menu when a link is clicked
        const links = navLinks.querySelectorAll("a");

        links.forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("open");
                hamburger.setAttribute("aria-expanded", "false");

            });

        });

    }


    // ===== FOOD CATEGORY FILTER =====

    const filterButtons = document.querySelectorAll(".filter-btn");
    const foodCards = document.querySelectorAll(".food-card");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            // Remove active class from all buttons
            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            // Make selected button active
            button.classList.add("active");

            // Get selected food category
            let category = button.getAttribute("data-category");

            foodCards.forEach(function (card) {

                let foodCategory = card.getAttribute("data-category");

                if (category === "all" || category === foodCategory) {

                    card.classList.remove("hidden");

                } else {

                    card.classList.add("hidden");

                }

            });

        });

    });


    // ===== SHOPPING CART =====

    let cart = [];

    const addCartButtons = document.querySelectorAll(".add-cart");

    const cartCount = document.getElementById("cartCount");
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");

    const cartButton = document.getElementById("cartButton");
    const cartSection = document.getElementById("cartSection");
    const clearCartButton = document.getElementById("clearCart");


    // ===== ADD FOOD TO CART =====

    addCartButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            let foodName = button.getAttribute("data-name");

            let foodPrice = Number(
                button.getAttribute("data-price")
            );

            // Add selected food to cart
            cart.push({
                name: foodName,
                price: foodPrice
            });

            // Update cart display
            updateCart();

            // Temporarily change button text
            button.textContent = "Added ✓";

            setTimeout(function () {
                button.textContent = "Add to Cart";
            }, 1200);

        });

    });


    // ===== UPDATE CART DETAILS =====

    function updateCart() {

        // Display number of items
        cartCount.textContent = cart.length;

        // Remove old cart items
        cartItems.innerHTML = "";

        let total = 0;

        // Show message when cart is empty
        if (cart.length === 0) {

            let emptyMessage = document.createElement("li");

            emptyMessage.textContent = "Your cart is currently empty.";

            cartItems.appendChild(emptyMessage);

        } else {

            // Display all selected food items
            cart.forEach(function (item, index) {

                total = total + item.price;

                let listItem = document.createElement("li");

                let itemName = document.createElement("span");

                itemName.textContent =
                    item.name + " - $" + item.price.toFixed(2);

                // Remove button for each food item
                let removeButton = document.createElement("button");

                removeButton.textContent = "Remove";

                removeButton.style.background = "#d34b58";
                removeButton.style.color = "white";
                removeButton.style.border = "none";
                removeButton.style.padding = "8px 12px";
                removeButton.style.borderRadius = "15px";
                removeButton.style.cursor = "pointer";

                removeButton.addEventListener("click", function () {

                    removeItem(index);

                });

                listItem.appendChild(itemName);
                listItem.appendChild(removeButton);

                cartItems.appendChild(listItem);

            });

        }

        // Display total price
        cartTotal.textContent = total.toFixed(2);

    }


    // ===== REMOVE ONE ITEM FROM CART =====

    function removeItem(index) {

        cart.splice(index, 1);

        updateCart();

    }


    // ===== CLEAR SHOPPING CART =====

    if (clearCartButton) {

        clearCartButton.addEventListener("click", function () {

            if (cart.length === 0) {

                alert("Your cart is already empty.");

            } else {

                cart = [];

                updateCart();

                alert("Your cart has been cleared.");

            }

        });

    }


    // ===== OPEN SHOPPING CART =====

    if (cartButton && cartSection) {

        cartButton.addEventListener("click", function () {

            cartSection.scrollIntoView({
                behavior: "smooth"
            });

        });

    }


    // ===== CONTACT FORM =====

    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            // Prevent the page from refreshing
            event.preventDefault();

            let fullName = document.getElementById("fullName").value.trim();

            let email = document.getElementById("email").value.trim();

            let message = document.getElementById("message").value.trim();


            // Check for empty fields
            if (fullName === "" || email === "" || message === "") {

                formMessage.style.color = "#d34b58";

                formMessage.textContent =
                    "Please fill in all required fields.";

                return;

            }


            // Display success message
            formMessage.style.color = "#39784c";

            formMessage.textContent =
                "Thank you, " + fullName +
                "! Your message has been received in this demo.";


            // Clear the form fields
            contactForm.reset();

        });

    }


    // ===== INITIAL CART DISPLAY =====

    updateCart();

});

