let workouts =
JSON.parse(localStorage.getItem("workouts"))
|| [];

function renderWorkouts(){

const list =
document.getElementById("workoutList");

list.innerHTML="";

let totalCalories = 0;
let totalMinutes = 0;

workouts.forEach((workout,index)=>{

totalCalories += workout.calories;
totalMinutes += workout.duration;

const li =
document.createElement("li");

li.innerHTML=`
<div>
<strong>${workout.name}</strong>
<br>
⏱ ${workout.duration} mins |
🔥 ${workout.calories} cal
</div>

<button
class="delete-btn"
onclick="deleteWorkout(${index})">
Delete
</button>
`;

list.appendChild(li);

});

document.getElementById(
"calorieStat"
).textContent = totalCalories;

document.getElementById(
"minutesStat"
).textContent = totalMinutes;

document.getElementById(
"workoutCount"
).textContent =
workouts.length;

document.getElementById(
"totalCalories"
).textContent =
`${totalCalories} / 1000`;

const percentage =
Math.min(
(totalCalories/1000)*100,
100
);

document.getElementById(
"progressFill"
).style.width =
percentage + "%";

localStorage.setItem(
"workouts",
JSON.stringify(workouts)
);

}

function addWorkout(){

const workout =
document.getElementById("workout").value;

const duration =
Number(
document.getElementById("duration").value
);

const calories =
Number(
document.getElementById("calories").value
);

if(workout && duration && calories){

workouts.push({
name:workout,
duration,
calories
});

renderWorkouts();

document.getElementById(
"workout"
).value="";

document.getElementById(
"duration"
).value="";

document.getElementById(
"calories"
).value="";
}
}

function deleteWorkout(index){

workouts.splice(index,1);

renderWorkouts();

}

document
.getElementById("themeBtn")
.addEventListener("click",()=>{

document.body.classList.toggle(
"light"
);

});

renderWorkouts();