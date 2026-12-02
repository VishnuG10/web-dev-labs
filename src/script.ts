const zipInput = document.getElementById("zip") as HTMLInputElement | null;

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
const goalsList = document.querySelector<HTMLUListElement>("#goals-list");
const goals: string[] = ["HTML", "CSS", "JavaScript"];
goals.forEach(function (goal: string) {
  const item = document.createElement("li");
  item.textContent = goal;
  goalsList?.appendChild(item);
});

const likeBtn = document.querySelector<HTMLButtonElement>("#like-btn");
const likeCount = document.querySelector<HTMLParagraphElement>("#like-count");
const likeMessage = document.querySelector<HTMLElement>("#like-message")!;

if (likeBtn && likeCount) {
  likeBtn.addEventListener("click", function () {
    LikeCounter.increment();
  });
} else {
  console.warn("Like button or count element missing from the page");
}

const LikeCounter = {
  likes: Number(localStorage.getItem("likes")) || 0,
  increment(): void {
    this.likes = this.likes + 1;
    localStorage.setItem("likes", this.likes.toString());
    this.render();
  },
  render(): void {
    if (likeCount) {
      likeCount.textContent = `${this.likes} likes`;
    }
  }
};
LikeCounter.render();

function updateLikeDisplay(count: number): void {
  if (likeCount) {
    likeCount.textContent = `${count} likes`;
  }
  if (count >= 10) {
    likeMessage.textContent = "Wow, thanks for all the likes!";
  } else if (count >= 5) {
    likeMessage.textContent = "Glad you like it!";
  } else {
    likeMessage.textContent = "";
  }
}
function formatLikes(value: number | string): string {
  if (typeof value === "string") {
    return `${parseInt(value, 10)} likes`;
  }
  return `${value} likes`;
}
console.log(formatLikes(7));   // "7 likes"
console.log(formatLikes("7")); // "7 likes"
if (likeBtn) {
  likeBtn.addEventListener("click", function () {
    LikeCounter.increment();
  });
} else {
  console.warn("like-btn not found on this page");
}

//Lab 9
function getGreetingAfterDelay(): Promise<string> {
  return new Promise<string>(function (resolve) {
    setTimeout(function () {
      resolve("Hello from the future!");
    }, 800);
  });
}

async function showGreeting(): Promise<void> {
  const message = await getGreetingAfterDelay();
  console.log(message);
}
showGreeting();

const factBtn = document.querySelector<HTMLButtonElement>("#fact-btn")!;
const factDisplay = document.querySelector<HTMLElement>("#fact-display")!;
async function loadFact(): Promise<void> {
  factDisplay.textContent = "Loading...";
  try {
    const response = await fetch("https://catfact.ninja/fact");
    if (!response.ok) {
      throw new Error("Server responded with an error");
    }
    const data = await response.json();
    factDisplay.textContent = data.fact;
  } catch (error) {
    factDisplay.textContent = "Couldn't load a fact right now. Try again.";
    console.error(error);
  }
}
factBtn.addEventListener("click", loadFact);

// Lab 10
const themeBtn = document.querySelector<HTMLButtonElement>("#theme-btn")!;
themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
});
type Theme = "light" | "dark";
function applyStoredTheme(): void {
  if (getStoredTheme() === "dark") {
    document.body.classList.add("dark");
  }
}
applyStoredTheme();
function getStoredTheme(): Theme {
  return localStorage.getItem("theme") === "dark" ? "dark" : "light";
}

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

const locationBtn = document.querySelector<HTMLButtonElement>("#location-btn")!;
const locationDisplay = document.querySelector<HTMLElement>("#location-display")!;
interface UserLocation {
  latitude: number;
  longitude: number;
  accuracy?: number;
}
locationBtn.addEventListener("click", function () {
  if (!("geolocation" in navigator)) {
    locationDisplay.textContent = "Geolocation isn't supported.";
    return;
  }
  navigator.geolocation.getCurrentPosition(function (position) {
  const here: UserLocation = {
    latitude: position.coords.latitude,
    longitude: position.coords.longitude,
    accuracy: position.coords.accuracy,
  };
  locationDisplay!.textContent =
    `You're near ${here.latitude.toFixed(2)}, ${here.longitude.toFixed(2)}`;
}, function (error) {
  locationDisplay!.textContent = "Location access was denied.";
  console.warn(error);
});
});

// Lab 11
interface CatFact {
  fact: string;
  length: number;
}

function saveToStorage<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

function loadFromStorage<T>(key: string): T | null {
  const raw = localStorage.getItem(key);
  return raw ? JSON.parse(raw) : null;
}

saveToStorage<number>("likes", 5);
const savedLikes = loadFromStorage<number>("likes");   // type: number | null

const someCatFact: CatFact = { fact: "Cats sleep a lot.", length: 17 };
saveToStorage<CatFact>("lastFact", someCatFact);
const savedFact = loadFromStorage<CatFact>("lastFact"); // type: CatFact | null

console.log("likes (number):", savedLikes, typeof savedLikes);
console.log("lastFact (CatFact):", savedFact, savedFact?.fact);