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