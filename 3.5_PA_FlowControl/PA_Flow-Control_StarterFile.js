/*
    Assignment: SDC260 Performance Assessment 3.5 - Flow Control
    Author: Carrnell Baskerville
    Date: November 29, 2026
    Purpose: Stores the Greenway Park trails in an array of objects, uses a loop to
             display a card for each trail, and uses if / else if / else logic to
             recommend a trail from the visitor's pet and experience selections.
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
    // Three additional trails (one includes my Student ID)
    { name: "carbas9620 Scenic Overlook", difficulty: "medium", time: 60 },
    { name: "Cedar Creek Trail", difficulty: "low", time: 25 },
    { name: "Eagle Bluff Trail", difficulty: "high", time: 110 }
];

/* =========================================
   DISPLAY TRAILS VIA LOOP
   ========================================= */
const trailContainer = document.getElementById("trailContainer");

// Build one card for every trail object in the array
for (const trail of trails) {
    trailContainer.innerHTML += `
        <article class="card">
            <h3>${trail.name}</h3>
            <p>Difficulty: ${trail.difficulty}</p>
            <p>Average Time: ${trail.time} minutes</p>
        </article>`;
}

/* =========================================
   FORM LOGIC
   ========================================= */
const trailForm = document.getElementById("trailForm");
const result = document.getElementById("result");

trailForm.addEventListener("submit", function (event) {
    // Stop the form from reloading the page
    event.preventDefault();

    // Read the visitor's selections (pets may be unselected)
    const petChoice = document.querySelector('input[name="pets"]:checked');
    const pets = petChoice ? petChoice.value : "";
    const experience = document.getElementById("experience").value;

    // Choose a trail based on the park's guidelines
    let recommendation = "";
    if (pets === "yes" && experience === "low") {
        recommendation = "River Walk";
    }
    else if (pets === "yes" && (experience === "medium" || experience === "high")) {
        recommendation = "Forest Loop";
    }
    else if (pets === "no" && experience === "low") {
        recommendation = "Lake Side Path";
    }
    else if (pets === "no" && experience === "medium") {
        recommendation = "Forest Loop";
    }
    else if (pets === "no" && experience === "high") {
        recommendation = "Rock Ridge Trail";
    }
    else {
        // Default when no condition is met
        recommendation = "River Walk";
    }

    // Look up the recommended trail's details and show them in the Results aside
    const trail = trails.find(t => t.name === recommendation);
    result.innerHTML = `
        <h3>Recommended Trail: ${trail.name}</h3>
        <p>Difficulty: ${trail.difficulty} | Average Time: ${trail.time} minutes</p>`;
});
