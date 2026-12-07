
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


// ========================================
// MODULE 88.4 — MAKE YOUR GUIDE DECIDE
// ========================================

// 1. Rating label
const placeRating = 4.5;
let ratingLabel;

if (placeRating >= 4) {
    ratingLabel = "Highly recommended";
} else if (placeRating >= 2.5) {
    ratingLabel = "Worth a visit";
} else {
    ratingLabel = "Only if you're nearby";
}

const ratingResult = document.getElementById("rating-result");

if (ratingResult) {
    ratingResult.textContent = ratingLabel;
}

// 2. Budget check
const priceLevel = 1;
const isOpen = true;

const isGoodOption = priceLevel <= 2 && isOpen;

const budgetResult = document.getElementById("budget-result");

if (budgetResult) {
    budgetResult.textContent = isGoodOption
        ? "Good option right now"
        : "Maybe another time";
}

// 3. Distance note
const isWalkingDistance = true;

const distanceResult = document.getElementById("distance-result");

if (distanceResult) {
    distanceResult.textContent = isWalkingDistance
        ? "Walking distance"
        : "Better to commute";
}

// 4. Console messages
console.log("Rating:", ratingLabel);
console.log("Budget:", isGoodOption);
console.log("Distance:", isWalkingDistance);
