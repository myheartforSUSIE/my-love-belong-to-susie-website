/* =========================
   PAGE SYSTEM
========================= */

const pages =
    document.querySelectorAll(".page");

let currentPage = 0;


function nextPage() {

    if (
        currentPage >= pages.length - 1
    ) {
        return;
    }

    pages[currentPage].classList.remove(
        "active"
    );

    currentPage++;

    pages[currentPage].classList.add(
        "active"
    );

}


/* =========================
   YES BUTTON
========================= */

function sayYes() {

    document.getElementById(
        "popup-title"
    ).innerText =
        "I KNEW IT! ❤️";


    document.getElementById(
        "popup-text"
    ).innerText =
        "You just made me the happiest person alive. I promise I'll treasure every moment with you. 💕";


    document.getElementById(
        "popup"
    ).classList.add("active");


    createHearts();

}


/* =========================
   CLOSE POPUP
========================= */

function closePopup() {

    document.getElementById(
        "popup"
    ).classList.remove("active");

}


/* =========================
   RUNAWAY NO BUTTON
========================= */

const noButton =
    document.getElementById(
        "noButton"
    );


function moveNoButton() {

    const buttonWidth =
        noButton.offsetWidth;

    const buttonHeight =
        noButton.offsetHeight;


    const maxX =
        window.innerWidth
        -
        buttonWidth
        -
        20;


    const maxY =
        window.innerHeight
        -
        buttonHeight
        -
        20;


    const randomX =
        Math.max(
            10,
            Math.random() * maxX
        );


    const randomY =
        Math.max(
            10,
            Math.random() * maxY
        );


    noButton.style.position =
        "fixed";


    noButton.style.left =
        randomX + "px";


    noButton.style.top =
        randomY + "px";

}


/* PC */

noButton.addEventListener(
    "mouseenter",
    moveNoButton
);


/* PHONE */

noButton.addEventListener(
    "touchstart",
    function(event) {

        event.preventDefault();

        moveNoButton();

    }
);


/* CLICK */

noButton.addEventListener(
    "click",
    function(event) {

        event.preventDefault();

        moveNoButton();

    }
);


/* =========================
   EXTRA HEARTS
========================= */

function createHearts() {

    for (
        let i = 0;
        i < 30;
        i++
    ) {

        const heart =
            document.createElement(
                "span"
            );


        heart.innerHTML =
            "❤️";


        heart.style.position =
            "fixed";


        heart.style.left =
            Math.random() * 100 + "%";


        heart.style.top =
            Math.random() * 100 + "%";


        heart.style.fontSize =
            (
                15 +
                Math.random() * 30
            ) + "px";


        heart.style.zIndex =
            "200";


        heart.style.pointerEvents =
            "none";


        document.body.appendChild(
            heart
        );


        heart.animate(
            [
                {
                    transform:
                        "translateY(0) scale(0)",

                    opacity: 0
                },

                {
                    transform:
                        "translateY(-100px) scale(1)",

                    opacity: 1
                },

                {
                    transform:
                        "translateY(-300px) scale(0.5)",

                    opacity: 0
                }
            ],

            {
                duration:
                    2500 +
                    Math.random() * 2000,

                easing:
                    "ease-out"
            }
        );


        setTimeout(
            function() {

                heart.remove();

            },
            5000
        );

    }

}