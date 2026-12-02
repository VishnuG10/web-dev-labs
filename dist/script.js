"use strict";
const zipInput = document.getElementById("zip");
const zipPattern = /^\d{5}$/;
if (zipInput) {
    const isValidZip = zipPattern.test(zipInput.value);
    console.log(isValidZip);
}
const aname = "Ada";
let labsCompleted = 6;
let isEnrolled = true;
labsCompleted = labsCompleted + 1;
console.log(`${aname} has completed ${labsCompleted} labs.`);
//Lab 8
const goalsList = document.querySelector("#goals-list");
const goals = ["HTML", "CSS", "JavaScript"];
goals.forEach(function (goal) {
    const item = document.createElement("li");
    item.textContent = goal;
    goalsList?.appendChild(item);
});
const likeBtn = document.querySelector("#like-btn");
const likeCount = document.querySelector("#like-count");
const likeMessage = document.querySelector("#like-message");
if (likeBtn && likeCount) {
    likeBtn.addEventListener("click", function () {
        LikeCounter.increment();
    });
}
else {
    console.warn("Like button or count element missing from the page");
}
const LikeCounter = {
    likes: Number(localStorage.getItem("likes")) || 0,
    increment() {
        this.likes = this.likes + 1;
        localStorage.setItem("likes", this.likes.toString());
        this.render();
    },
    render() {
        if (likeCount) {
            likeCount.textContent = `${this.likes} likes`;
        }
    }
};
LikeCounter.render();
function updateLikeDisplay(count) {
    if (likeCount) {
        likeCount.textContent = `${count} likes`;
    }
    if (count >= 10) {
        likeMessage.textContent = "Wow, thanks for all the likes!";
    }
    else if (count >= 5) {
        likeMessage.textContent = "Glad you like it!";
    }
    else {
        likeMessage.textContent = "";
    }
}
function formatLikes(value) {
    if (typeof value === "string") {
        return `${parseInt(value, 10)} likes`;
    }
    return `${value} likes`;
}
console.log(formatLikes(7)); // "7 likes"
console.log(formatLikes("7")); // "7 likes"
if (likeBtn) {
    likeBtn.addEventListener("click", function () {
        LikeCounter.increment();
    });
}
else {
    console.warn("like-btn not found on this page");
}
//Lab 9
function getGreetingAfterDelay() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            resolve("Hello from the future!");
        }, 800);
    });
}
async function showGreeting() {
    const message = await getGreetingAfterDelay();
    console.log(message);
}
showGreeting();
const factBtn = document.querySelector("#fact-btn");
const factDisplay = document.querySelector("#fact-display");
async function loadFact() {
    factDisplay.textContent = "Loading...";
    try {
        const response = await fetch("https://catfact.ninja/fact");
        if (!response.ok) {
            throw new Error("Server responded with an error");
        }
        const data = await response.json();
        factDisplay.textContent = data.fact;
    }
    catch (error) {
        factDisplay.textContent = "Couldn't load a fact right now. Try again.";
        console.error(error);
    }
}
factBtn.addEventListener("click", loadFact);
// Lab 10
const themeBtn = document.querySelector("#theme-btn");
themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
});
function getStoredTheme() {
    return localStorage.getItem("theme") === "dark" ? "dark" : "light";
}
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}
const locationBtn = document.querySelector("#location-btn");
const locationDisplay = document.querySelector("#location-display");
locationBtn.addEventListener("click", function () {
    if (!("geolocation" in navigator)) {
        locationDisplay.textContent = "Geolocation isn't supported.";
        return;
    }
    navigator.geolocation.getCurrentPosition(function (position) {
        const here = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
        };
        locationDisplay.textContent =
            `You're near ${here.latitude.toFixed(2)}, ${here.longitude.toFixed(2)}`;
    }, function (error) {
        locationDisplay.textContent = "Location access was denied.";
        console.warn(error);
    });
});
function saveToStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}
function loadFromStorage(key) {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
}
saveToStorage("likes", 5);
const savedLikes = loadFromStorage("likes"); // type: number | null
const someCatFact = { fact: "Cats sleep a lot.", length: 17 };
saveToStorage("lastFact", someCatFact);
const savedFact = loadFromStorage("lastFact"); // type: CatFact | null
console.log("likes (number):", savedLikes, typeof savedLikes);
console.log("lastFact (CatFact):", savedFact, savedFact?.fact);
//# sourceMappingURL=script.js.map