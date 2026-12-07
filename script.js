
// ========================================
// CARVER STREET FINDS — JAVASCRIPT
// ========================================

// 1. Guide information
const guideName = "Carver Street Finds";
const currentYear = new Date().getFullYear();

// 2. Running count
let placeCount = 0;

// 3. Display guide name
const guideNameElement = document.getElementById("guide-name");

if (guideNameElement) {
    guideNameElement.textContent = guideName;
}

// 4. Dynamic copyright
const copyrightElement = document.getElementById("copyright");

if (copyrightElement) {
    copyrightElement.textContent =
        `© ${currentYear} ${guideName}. All rights reserved.`;
}

// 5. Count featured places
const placeCards = document.querySelectorAll(".destination-card");

placeCards.forEach(() => {
    placeCount++;
});

// Display computed count
const placeCountElement = document.getElementById("place-count");

if (placeCountElement) {
    placeCountElement.textContent =
        `Places featured: ${placeCount}`;
}

// 6. Labelled console messages
console.log("Guide name:", guideName);
console.log("Current year:", currentYear);
console.log("Places featured:", placeCount);
