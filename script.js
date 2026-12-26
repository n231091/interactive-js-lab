// Get menu button and sidebar
let menuBtn = document.getElementById("menuBtn");
let sidebar = document.getElementById("sidebar");

// Open and close sidebar
menuBtn.addEventListener("click", function() {

    sidebar.classList.toggle("open");

    // Change menu symbol
    if (sidebar.classList.contains("open")) {
        menuBtn.innerHTML = "×";
    }
    else {
        menuBtn.innerHTML = "☰";
    }

});

// Close sidebar after clicking a navigation link
let links = document.querySelectorAll("#sidebar a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        sidebar.classList.remove("open");
        menuBtn.innerHTML = "☰";

    });

});
function showVariable() {
    let variable = document.getElementById("variableDetails");
    let scope = document.getElementById("scopeDetails");

    if (variable.style.display === "block") {
        variable.style.display = "none";
    } else {
        variable.style.display = "block";
        scope.style.display = "none";
    }
}

function showScope() {
    let scope = document.getElementById("scopeDetails");
    let variable = document.getElementById("variableDetails");

    if (scope.style.display === "block") {
        scope.style.display = "none";
    } else {
        scope.style.display = "block";
        variable.style.display = "none";
    }
}
// Show and Hide Function Types

function showFunctionType(type) {

    let details = document.getElementById(type);

    if (details.style.display === "block") {

        details.style.display = "none";

    } else {

        let allBoxes = document.querySelectorAll(".function-box");

        allBoxes.forEach(function(box) {
            box.style.display = "none";
        });

        details.style.display = "block";

    }
}


// 1. Function Declaration

function runDeclaration() {

    function greet() {
        return "Hello";
    }

    document.getElementById("out1").innerHTML = greet();

}


// 2. Function Expression

function runExpression() {

    let add = function() {
        return 10 + 20;
    };

    document.getElementById("out2").innerHTML = add();

}


// 3. Arrow Function

function runArrow() {

    let multiply = () => {
        return 5 * 4;
    };

    document.getElementById("out3").innerHTML = multiply();

}


// 4. Anonymous Function

function runAnonymous() {

    let greet = function() {
        return "Welcome";
    };

    document.getElementById("out4").innerHTML = greet();

}


// 5. IIFE Function

function runIIFE() {

    let result = (function() {
        return "Hello World";
    })();

    document.getElementById("out5").innerHTML = result;

}
// Shopping Cart Array

let cart = [];


// Add Food to Cart

function addToCart(name, price) {

    let item = cart.find(function(food) {
        return food.name === name;
    });

    if (item) {
        item.quantity++;
    }
    else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    displayCart();

}


// Display Cart Items

function displayCart() {

    let cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty.";
    }

    cart.forEach(function(item, index) {

        let itemTotal = item.price * item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <h3>${item.name}</h3>

                <p>₹${item.price} × ${item.quantity} = ₹${itemTotal}</p>

                <button onclick="increaseQty(${index})">+</button>

                <button onclick="decreaseQty(${index})">-</button>

                <button onclick="removeItem(${index})">Remove</button>

            </div>
        `;

    });

    calculateBill();

}


// Increase Quantity

function increaseQty(index) {

    cart[index].quantity++;

    displayCart();

}


// Decrease Quantity

function decreaseQty(index) {

    cart[index].quantity--;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();

}


// Remove Item

function removeItem(index) {

    cart.splice(index, 1);

    displayCart();

}


// Calculate Bill

function calculateBill() {

    let total = 0;

    cart.forEach(function(item) {
        total += item.price * item.quantity;
    });

    let gst = total * 0.05;

    let discount = total * 0.10;

    let finalBill = total + gst - discount;

    document.getElementById("total").innerHTML =
        "Total: ₹" + total.toFixed(2);

    document.getElementById("gst").innerHTML =
        "GST (5%): ₹" + gst.toFixed(2);

    document.getElementById("discount").innerHTML =
        "Discount (10%): ₹" + discount.toFixed(2);

    document.getElementById("finalBill").innerHTML =
        "Final Bill: ₹" + finalBill.toFixed(2);

}


// Place Order

function placeOrder() {

    if (cart.length === 0) {
        alert("Your cart is empty. Please add food items.");
        return;
    }

    let name = prompt("Enter your name:");

    if (name === null) {
        return;
    }

    name = name.trim();

    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    let confirmOrder = confirm("Do you want to place the order?");

    if (confirmOrder) {

        alert("Thank you " + name +
              "! Your order placed successfully.");

        cart = [];

        displayCart();

    }

}
// Show and Hide Description Boxes

function showDetails(id) {

    let selectedBox = document.getElementById(id);

    if (selectedBox.style.display === "block") {

        selectedBox.style.display = "none";

    } else {

        let allBoxes = document.querySelectorAll(".detail-box");

        allBoxes.forEach(function(box) {
            box.style.display = "none";
        });

        selectedBox.style.display = "block";
    }
}


// Run Output

function runDemo(outputId, result) {

    document.getElementById(outputId).innerHTML =
        "Output: " + result;
}


// Confirm Popup

function runConfirm() {

    let result = confirm("Do you want to place the order?");

    if (result) {
        document.getElementById("confirmOutput").innerHTML =
            "You clicked OK!";
    } else {
        document.getElementById("confirmOutput").innerHTML =
            "You clicked Cancel!";
    }
}


// Prompt Popup

function runPrompt() {

    let name = prompt("Enter your name:");

    if (name === null) {
        document.getElementById("promptOutput").innerHTML =
            "You cancelled the prompt.";
    }
    else if (name.trim() === "") {
        document.getElementById("promptOutput").innerHTML =
            "Please enter your name.";
    }
    else {
        document.getElementById("promptOutput").innerHTML =
            "Welcome to Campus Canteen, " + name + "!";
    }
}