const welcomeMessage = document.getElementById("welcome-message");

if(welcomeMessage){

    welcomeMessage.textContent =
    "👋 Welcome to KWASUCrib! Find your perfect hostel.";

    welcomeMessage.style.opacity = "1";

    setTimeout(function(){

        welcomeMessage.style.opacity = "0";

    },4000);

}

const exploreButton = document.getElementById("explore-btn");
const hostelSection = document.getElementById("hostels");

if (exploreButton && hostelSection) {

    exploreButton.addEventListener("click", function () {

        hostelSection.scrollIntoView({
            behavior: "smooth"
        });

    });

}
/*
console.log('JavaScript is connected')
*/


const searchButton = document.getElementById("search-btn");
const searchInput = document.getElementById("search-input");

searchInput.addEventListener("input", function () {

    const hostelCards = document.querySelectorAll(".hostel-card");

    const searchText = searchInput.value.toLowerCase();

    hostelCards.forEach(function (card) {
        const hostelName = card.dataset.name.toLowerCase();
        if(hostelName.includes(searchText)) {
            card.style.display = "block";
        }else{
            card.style.display = "none";
        }
    });
});


const likeButtons = document.querySelectorAll(".like-btn");
likeButtons.forEach(function (button) {
    const card = button.parentElement;
    const hostelName =card.dataset.name;
    const likes = button.previousElementSibling.querySelector("span");
    let savedLikes = localStorage.getItem(hostelName);
    if (savedLikes !== null) {
         likes.textContent = savedLikes;
    }

    button.addEventListener("click", function (){
        let count = Number(likes.textContent);
        count++;
        likes.textContent = count;
        localStorage.setItem(hostelName, count);
    });
});


const topButton = document.getElementById("topBtn");

if (topButton) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            topButton.style.display = "block";
        } else {
            topButton.style.display = "none";
        }

    });

    topButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


const favoriteButtons = document.querySelectorAll(".favorite-btn");

favoriteButtons.forEach(function(button) {
    const card = button.parentElement;
    const hostelName = card.dataset.name;
    if(localStorage.getItem(hostelName + "-favorite") === "saved"){
        button.textContent = "❤️ Saved";
    }

    button.addEventListener("click", function() {
        if(button.textContent === "🤍 Save Hostel") {
            button.textContent = "❤️ Saved";
            localStorage.setItem(hostelName + "-favorite", "saved");
        }else{
            button.textContent = "🤍 Save Hostel";
            localStorage.removeItem(hostelName + "-favorite");
        }
    });
});


const themeButton = document.getElementById("theme-btn");

if (themeButton) {

    if (localStorage.getItem("theme") === "dark") {

        document.body.classList.add("dark-mode");
        themeButton.textContent = "☀️ Light Mode";

    }

    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            themeButton.textContent = "☀️ Light Mode";
            localStorage.setItem("theme", "dark");

        } else {

            themeButton.textContent = "🌙 Dark Mode";
            localStorage.setItem("theme", "light");

        }

    });

}

const form = document.getElementById("contact-form");

if (form) {

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const message = document.getElementById("message").value.trim();

        const result = document.getElementById("form-message");

        if (name === "" || email === "" || message === "") {

            result.textContent = "❌ Please fill in all fields.";

            result.style.color = "red";

        } else {

            result.textContent = "✅ Message sent successfully!";

            result.style.color = "green";

            form.reset();
        }
    });
}

const askAiButton = document.getElementById("ask-ai-btn");
const aiQuestion = document.getElementById("ai-question");
const aiResponse = document.getElementById("ai-response");

if (askAiButton) {

    askAiButton.addEventListener("click", async function () {

        const question = aiQuestion.value.trim();

        if (question === "") {

            aiResponse.innerHTML = "⚠️ Please enter a question.";

            return;

        }

            aiResponse.innerHTML = `
            <p>🤖 KWASUCrib AI is finding the best hostel for you...</p>
            `;

            askAiButton.disabled = true;
            askAiButton.textContent = "Thinking...";

        try {

            const response = await fetch("http://localhost:3000/ask-ai", {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify({

                    question: question

                })

            });

            const data = await response.json();
            askAiButton.disabled = false;
            askAiButton.textContent = "Ask AI";

            aiResponse.innerHTML = `
                <h3>${data.hostel.name}</h3>

                <p><strong>Price:</strong> ${data.hostel.price}</p>

                <ul>
                    ${data.hostel.features.map(feature => `<li>${feature}</li>`).join("")}
                </ul>

                <p>${data.ai}</p>
            `;
            const history = document.getElementById("chat-history");

            const chat = `
            <div class="history-card">
                <p>💬 <strong>You:</strong> ${question}</p>
                <p>🤖 <strong>AI:</strong> ${data.hostel.name}</p>
            </div>
            `;

            history.innerHTML += chat;

            localStorage.setItem("chatHistory", history.innerHTML);

            while (history.children.length > 5) {
                history.removeChild(history.lastElementChild);
        }

        } catch (error) {
            askAiButton.disabled = false;
            askAiButton.textContent = "Ask AI";
            aiResponse.innerHTML = "❌ Unable to connect to AI.";

        }

    });

}

const compareButtons = document.querySelectorAll(".compare-btn");

const comparisonBox = document.getElementById("comparison-box");

let selectedHostels = [];

compareButtons.forEach(function(button){

    button.addEventListener("click",function(){

        const hostelCard = button.closest(".hostel-card");

        const hostel = {

            name: hostelCard.dataset.name,

            price: hostelCard.dataset.price,

            features: hostelCard.dataset.features

        };

        if(selectedHostels.length < 2){

            selectedHostels.push(hostel);

        }

        if(selectedHostels.length === 2){

            comparisonBox.innerHTML = `

<table class="compare-table">

<tr>

<th>Feature</th>

<th>${selectedHostels[0].name}</th>

<th>${selectedHostels[1].name}</th>

</tr>

<tr>

<td>Price</td>

<td>${selectedHostels[0].price}</td>

<td>${selectedHostels[1].price}</td>

</tr>

<tr>

<td>Features</td>

<td>${selectedHostels[0].features}</td>

<td>${selectedHostels[1].features}</td>

</tr>

</table>

<button id="clearCompare">🗑️ Clear Comparison</button>

`;

document.getElementById("clearCompare").addEventListener("click",function(){

selectedHostels=[];

comparisonBox.innerHTML="<p>Select two hostels to compare.</p>";

});

}

    });

});

const priceFilter = document.getElementById("price-filter");
const electricityFilter = document.getElementById("electricity-filter");

function filterHostels(){

const cards = document.querySelectorAll(".hostel-card");

cards.forEach(card=>{

const price = Number(card.dataset.price.replace(/[₦,]/g,""));
const features = card.dataset.features;

let show=true;

if(priceFilter.value==="120" && price>120000) show=false;

if(priceFilter.value==="150" && price>150000) show=false;

if(priceFilter.value==="180" && price>180000) show=false;

if(electricityFilter.value==="yes" && !features.includes("24/7")) show=false;

card.style.display = show ? "block":"none";

});

}

if (priceFilter && electricityFilter) {

    priceFilter.addEventListener("change", filterHostels);

    electricityFilter.addEventListener("change", filterHostels);

}

const reviewButtons = document.querySelectorAll(".review-btn");

reviewButtons.forEach(button => {

    const card = button.closest(".hostel-card");

    const hostelName = card.dataset.name;

    const reviewsDiv = card.querySelector(".reviews");

    // Load saved reviews
    const savedReviews = JSON.parse(localStorage.getItem(hostelName + "-reviews")) || [];

    savedReviews.forEach(review => {
        reviewsDiv.innerHTML += `
        <div class="review">⭐ ${review}</div>
        `;
    });

    button.addEventListener("click", () => {

        const input = card.querySelector(".review-input");

        const text = input.value.trim();

        if (text === "") return;

        reviewsDiv.innerHTML += `
        <div class="review">⭐ ${text}</div>
        `;

        savedReviews.push(text);

        localStorage.setItem(
            hostelName + "-reviews",
            JSON.stringify(savedReviews)
        );

        input.value = "";

    });

});

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const target = Number(counter.dataset.target);

    let count = 0;

    const updateCounter = () => {

        const increment = Math.ceil(target / 80);

        count += increment;

        if (count >= target) {

            counter.textContent = target + "+";

        } else {

            counter.textContent = count;

            requestAnimationFrame(updateCounter);

        }

    };

    updateCounter();

});

const hostelCards = document.querySelectorAll(".hostel-card");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show-card");

        }

    });

});

hostelCards.forEach(card => {

    observer.observe(card);

});

const bookButtons = document.querySelectorAll(".book-btn");

bookButtons.forEach(function(button){

    button.addEventListener("click", function(){

        button.textContent = "✅ Booked";
        button.disabled = true;

    });

});

const history = document.getElementById("chat-history");

if (history) {
    history.innerHTML = localStorage.getItem("chatHistory") || "";
}