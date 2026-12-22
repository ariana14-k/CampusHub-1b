const events = [
    "Web development Workshop",
    "Career Day",
    "Programming Club meeting"
]

console.log(events[0]);
console.log(events[1]);
console.log(events[2]);

console.log("Length: " + events.length);

events[1] = "Tech Conference";
console.log(events);

events.push("Hackathon");
console.log("Push:", events);

events.pop();
console.log("Pop", events)

console.log("Includes", events.includes("Tech Conference"));

const events2 = [
    "Workshop",
    "Career Day",
    "Hackathon",
    "Club Meeting"
]

const selectedEvents = events2.slice(1, 3);

console.log("Slice", selectedEvents, events2)

events2.splice(1, 1);
console.log("Splice fshirja:", events2);

events2.splice(1, 0, "Career Day");
console.log("Splice shtimi: ", events2);

for (let i = 0; i < 5; i++) {
    console.log(i);
}

for (let j = 0; j < events2.length; j++) {
    console.log("Eventi:", events2[j]);
}

for (let event of events2) {
    console.log("E", event)
}

let i = 0;
while (i < 3) {
    console.log(i);
    i++;
}

const programmingEvent = {
    name: "Web Development Workshop",
    location: "Room 204",
    participants: 25,
    registrationOpen: true
}

console.log(programmingEvent.name) // dot notation
console.log(programmingEvent["location"]); // bracket notation

programmingEvent.location = "Room 100",
    console.log(programmingEvent)

programmingEvent.date = "October 15";
console.log(programmingEvent)

const events3 = [
    {
        name: "Web Development Workshop",
        location: "Room 204",
        participants: 25,
        registrationOpen: true
    },
    {
        name: "Career Day",
        location: "Room 100",
        participants: 40,
        registrationOpen: true
    },
    {
        name: "Tech Conference",
        location: "Room 150",
        participants: 50,
        registrationOpen: false
    }
]

console.log(events3[1].location)
console.log(events3[events3.length - 1]["registrationOpen"]);

for (let event of events3) {
    console.log("Eventi:", event.name, event.location)
}
 
const eventNames = events3.map(function(event) {
    return event.name
})

// ose arrow function
const eNames = events3.map((data) => data.name);

console.log("Map:" , eventNames, eNames, events3)

const popularEvents = events3.filter(function(event) {
    return event.participants > 25;
})

// ose arrow function
const pEvents = events3.filter ((el) => el.participants > 25);

console.log("Filter:", popularEvents, pEvents, events3)

const foundEvent = events3.find(function(el) {
    return el.name === "Career Day";
})

// arrow function

const found = events3.find((el) => el.name === "Career Day");
console.log("Find:", foundEvent, found, events3);

// console.log(5 === "5")