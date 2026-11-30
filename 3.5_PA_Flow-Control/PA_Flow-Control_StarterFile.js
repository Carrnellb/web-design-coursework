/*
    Assignment: SDC260 3.5 Performance Assessment - Flow Control
    Author: Carrnell Baskerville
    Date: November 29, 2026
    Purpose: Displays every Greenway Park trail as a card with a loop, then
             reads the Trail Finder form and uses if / else if / else logic
             to show the right trail recommendation in the Results aside.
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
    // Three new trails (the first includes my Student ID)
    { name: "carbas9620 Overlook Trail", difficulty: "medium", time: 60 },
    { name: "Meadow Run Path", difficulty: "low", time: 25 },
    { name: "Eagle Crest Trail", difficulty: "high", time: 120 }
];

/* =========================================
   DISPLAY TRAILS VIA LOOP
========================================= */

const trailContainer = document.getElementById("trailContainer");

// for...of loop: build one card for every trail object in the array
for (const trail of trails) {
    trailContainer.innerHTML += `
        <article class="card">
            <h3>${trail.name}</h3>
            <p>Difficulty: ${trail.difficulty}</p>
            <p>Average Time: ${trail.time} minutes</p>
        </article>
    `;
}

/* =========================================
   FORM LOGIC
========================================= */

const trailForm = document.getElementById("trailForm");
const result = document.getElementById("result");

trailForm.addEventListener("submit", function(event) {
    // Stop the form from reloading the page so the result stays visible
    event.preventDefault();

    // Read the visitor's selections ("" means nothing was chosen)
    const petChoice = document.querySelector('input[name="pets"]:checked');
    const pets = petChoice ? petChoice.value : "";
    const experience = document.getElementById("experience").value;

    let recommendation;

    // Trail guidelines: the first condition that is true decides the trail
    if (pets === "yes" && experience === "low") {
        recommendation = "River Walk";
    } else if (pets === "yes" && (experience === "medium" || experience === "high")) {
        recommendation = "Forest Loop";
    } else if (pets === "no" && experience === "low") {
        recommendation = "Lake Side Path";
    } else if (pets === "no" && experience === "medium") {
        recommendation = "Forest Loop";
    } else if (pets === "no" && experience === "high") {
        recommendation = "Rock Ridge Trail";
    } else {
        // Default when no condition is met (for example, a choice was skipped)
        recommendation = "River Walk";
    }

    // Show the recommendation in the Results aside
    result.innerHTML = `
        <h3>Recommended Trail: ${recommendation}</h3>
        <p>Bringing pets: ${pets || "not selected"} | Experience: ${experience || "not selected"}</p>
    `;
});
