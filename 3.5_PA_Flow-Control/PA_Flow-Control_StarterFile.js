/*
    Assignment: SDC260 3.5 Performance Assessment - Flow Control
    Author: Carrnell Baskerville
    Date: November 29, 2026
    Purpose: Powers the Greenway Park Trail Recommender. An array of trail
             objects holds the park data, a for...of loop writes every trail
             card onto the page, and an if...else if chain reads the visitor's
             pet and hiking-level choices to recommend one trail.
*/

/* =========================================
   GREENWAY PARK TRAIL DATA
========================================= */

const trails = [
    { name: "River Walk", difficulty: "low", time: 20 },
    { name: "Forest Loop", difficulty: "medium", time: 45 },
    { name: "Hill Summit Trail", difficulty: "high", time: 90 },
    { name: "Lake Side Path", difficulty: "low", time: 30 },
    { name: "Rock Ridge Trail", difficulty: "high", time: 75 },

    // Three new trails (the first one includes my Student ID)
    { name: "carbas9620 Overlook Trail", difficulty: "medium", time: 60 },
    { name: "Meadow Creek Trail", difficulty: "low", time: 25 },
    { name: "Eagle Bluff Climb", difficulty: "high", time: 120 }
];

/* =========================================
   PAGE ELEMENTS
========================================= */

const trailContainer = document.getElementById("trailContainer");
const trailForm = document.getElementById("trailForm");
const experienceSelect = document.getElementById("experience");
const result = document.getElementById("result");

// Turns "low" into "Low" so levels read well on the page
function formatLevel(level) {
    return level.charAt(0).toUpperCase() + level.slice(1);
}

/* =========================================
   DISPLAY TRAILS VIA LOOP
========================================= */

// for...of visits every trail object in the array, one at a time,
// and adds one card per trail to the grid
for (const trail of trails) {
    trailContainer.innerHTML += `
        <article class="card">
            <h3>${trail.name}</h3>
            <p>Difficulty: ${formatLevel(trail.difficulty)}</p>
            <p>Average Time: ${trail.time} minutes</p>
        </article>
    `;
}

/* =========================================
   FORM LOGIC
========================================= */

trailForm.addEventListener("submit", function (event) {
    // Stop the form from reloading the page
    event.preventDefault();

    // Read the visitor's selections ("" means nothing was chosen)
    const petChoice = trailForm.querySelector('input[name="pets"]:checked');
    const pets = petChoice ? petChoice.value : "";
    const experience = experienceSelect.value;

    let recommendedName;

    // Conditional structure: trail guidelines from the park
    if (pets === "yes" && experience === "low") {
        // 1. Pets + low experience
        recommendedName = "River Walk";
    } else if (pets === "yes" && (experience === "medium" || experience === "high")) {
        // 2. Pets + medium or high experience
        recommendedName = "Forest Loop";
    } else if (pets === "no" && experience === "low") {
        // 3. No pets + low experience
        recommendedName = "Lake Side Path";
    } else if (pets === "no" && experience === "medium") {
        // 4. No pets + medium experience
        recommendedName = "Forest Loop";
    } else if (pets === "no" && experience === "high") {
        // 5. No pets + high experience
        recommendedName = "Rock Ridge Trail";
    } else {
        // 6. Default when none of the conditions are met
        recommendedName = "River Walk";
    }

    // Look up the full trail object so the result can show its details
    const recommended = trails.find(function (trail) {
        return trail.name === recommendedName;
    });

    // Describe the selections in plain words for the results panel
    const petText = pets === "" ? "Not selected" : formatLevel(pets);
    const levelText = experience === "" ? "Not selected" : formatLevel(experience);

    // Write the recommendation into the Results <aside>
    result.innerHTML = `
        <h3>Recommended Trail: ${recommended.name}</h3>
        <p>Difficulty: ${formatLevel(recommended.difficulty)}</p>
        <p>Average Time: ${recommended.time} minutes</p>
        <p>Your selections: Pets: ${petText}; Experience: ${levelText}</p>
    `;
});
