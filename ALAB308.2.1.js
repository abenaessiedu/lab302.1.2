//PART 1: GROWING PAINS : IF-ELSE STATEMENTS
//each plant requires a minimum space of 0.8 sq meters. 
//the area is starting with 20 plants, the plants double in number every week.  

const PI = 3.1415;
//radius of garden 
const radius = 5;
//minimum space a single plant takes 
const minPlantSpace = 0.8;
// how much space for garden 
const area = PI * radius * radius;
// starting number of plants 
const startingPlants = 20;
// how many plants can fit in the area of the garden 
const capacity = area / minPlantSpace
//80% of the maximum capacity (0.8 represents 80%)
const eightyPercentofMax = capacity * 0.8
//50% of the maximum capacity (0.5 represents 50%)
const fiftyPercentofMax = capacity * 0.5


console.log('Area:', area)
console.log('Capacity: ', capacity)
console.log('80% of capacity', eightyPercentofMax)
console.log('50% of capacity', fiftyPercentofMax)


//what is the number of plants after 1 week (it doubles)
let totalNumberOfPlants = startingPlants * 2
console.log('Number of Plants After Week 1', totalNumberOfPlants)




//NOTE: after 1 week, they end up with 40 plants; they double every week 

// // check if plant count (ex: is 40 > 78) 
if (totalNumberOfPlants > eightyPercentofMax) {
    //Pruned, to stop them from exceeding the capacity of the garden. 
    // This condition should be met if the plant count after the given number of 
    // weeks is greater than 80% of the maximum capacity of the garden. 
    console.log('Pruned. Too many plants...')

    //check if plant count is between 50-80% (ex: 40>=49 && 40<=78)
} else if (totalNumberOfPlants >= fiftyPercentofMax && totalNumberOfPlants <= eightyPercentofMax) {
    console.log('Pruned. Acceptable growth')
    //Monitored, if they are growing at an acceptable rate.
    //This condition should be met if the plant count is between 50% and 80% of the 
    // maximum capacity of the garden after the given number of weeks.
} else {
    //Planted, if there is room to plant more plants.
    //This condition should be met if the plant count after the given number of 
    // weeks is less than 50% of the maximum capacity of the garden.
    //Within your submission, include the results for 1, 2, and 3 weeks of growth as inputs.
    console.log('planted')
}

// how many plants after 2 weeks 
totalNumberOfPlants = totalNumberOfPlants * 2
console.log('Number of Plants After Week 2', totalNumberOfPlants)

// how many plants after 2 weeks 
totalNumberOfPlants = totalNumberOfPlants * 2
console.log('Number of Plants After Week 3', totalNumberOfPlants)



//PART 2: THINKING BIGGER 
//we are now starting with 100 plants 
//they won't be pruned for 10 weeks 

const PI = 3.1415;
//radius of garden 
const radius = 5;
//minimum space a single plant takes 
const minPlantSpace = 0.8;
// how much space for garden 
const area = PI * radius * radius;
// starting number of plants 
const startingPlants = 100;
// how many weeks will the plants go without pruning 
const weeks = 10;
// how many plants can fit in the area of the garden 
const capacity = area / minPlantSpace;
//how many plants will there be after 10 weeks 
const plantsAfter10Weeks = startingPlants * (2 ** weeks);
//space needed for these plants 
const spaceNeeded = plantsAfter10Weeks * minPlantSpace;
// additional space for the growing number of plants 
const additionalSpace = spaceNeeded - area;
//new radius if the garden is expanded 
const newRadius = Math.sqrt(spaceNeeded / PI); 


console.log('Area:', area);
console.log('Capacity: ', capacity);
console.log('plantsAfter10Weeks', plantsAfter10Weeks);
console.log('Space needed for plants', spaceNeeded);
console.log('Additional space needed', additionalSpace);
console.log('New radius of the expanded garden', newRadius); 



// //the amount of additional space needed to accomodate 1,000 plants after 10 weeka would be 
// //it would be 800 sq meters 

// //if the space remained circular, what would be the radius of this expanded garden? 






//PART 3: ERRORS IN JUDGEMENT 
//constants for the garden- UNCHANGING 
const PI3 = 3.1415; 
const radius = 5; 
const minPlantSpace =0.8; 
//the original garden's area and maximum capacity 
const area = PI3 * radius * radius; 
// how many plants can fit in the area of the garden 
const capacity = area / minPlantSpace;
// starting with 100 plants and letting them grow for 10 weeks without pruning 
const startingPlants = 100; 
const weeks = 10; 
// number of plants after 10 weeks 
const plantsAfter10Weeks = startingPlants * (2 ** weeks); 
// space needed for these plants 
const spaceNeeded = plantsAfter10Weeks * minPlantSpace; 

//try and catch errors ;/
try {
    //trying to see if the needed space exceeds the garden's area 
    if (spaceNeeded > area) {
        throw Error("The garden does not have enough space");
    }
    //if there is enough space, then a diff msg
    console.log("The garden has enough space!"); 
    console.log('Number of plants after 10 weeks', plantsAfter10Weeks); 
    console.log('Space needed for plants', spaceNeeded); 
    console.log('The area of the garden', area); 
} catch (error) {
    console.log('The garden does not have space')
    console.log('Number of plants after 10 weeks', plantsAfter10Weeks); 
    console.log('Space needed for plants', spaceNeeded); 
    console.log('The area of the garden', area); 
}









//JADE'S CODE (from OFFICE HRs) 
//     console.log('PLANTS LAB:');

// // pie
// const PI = 3.1415;
// // radius of garden
// const radius = 5;
// // how much space our garden
// const area = PI * radius * radius;
// // minimum space a single plant takes (in square meters)
// const minPlantSpace = 0.8;
// // starting number of plants
// const startingPlants = 20;
// // how many plants can fit the area of the garden
// const capacity = area / minPlantSpace
// // 80% of the maximum capacity (0.8 represents 80%)
// const eightyPercentOfMax = capacity * 0.8
// // 50% of the maxcium capacity (0.5 represents 50%)
// const fiftyPercentOfMax = capacity * 0.5

// console.log('Area: ', area);
// console.log('Capacity: ', capacity)
// console.log('80% of Capacity: ', eightyPercentOfMax)
// console.log('50% of Capacity: ', fiftyPercentOfMax)

// // what is the number of plants after 1 week (it doubles after one week)
// let totalNumberOfPlants = startingPlants * 2
// console.log('Week 1 # of plants: ', totalNumberOfPlants)

// // NOTE: After 1 week, the end up with 40 plants (they double)

// // check if plant count (ex: 40 > 78)
// if (totalNumberOfPlants > eightyPercentOfMax) {
//     // Pruned, to stop them from exceeding the capacity of the garden.
//     // This condition should be met if the plant count after the given number of 
//     // weeks is greater than 80% of the maximum capacity of the garden.
//     console.log('Pruned. Too many plants...')
//     // check if plant count is between 50% and 80% (ex: 40 >= 49 && 40 <= 78)
// } else if (totalNumberOfPlants >= fiftyPercentOfMax && totalNumberOfPlants <= eightyPercentOfMax) {
//     // Monitored, if they are growing at an acceptable rate.
//     // This condition should be met if the plant count is between 50% and 80% 
//     // of the maximum capacity of the garden after the given number of weeks.
//     console.log('Monitor. Acceptable rate of growth.')
// } else {
//     // Planted, if there is room to plant more plants.
//     // This condition should be met if the plant count after the given number 
//     // of weeks is less than 50% of the maximum capacity of the garden.
//     console.log('Planted. We need more plants.')
// }



// // how many plants after 2 weeks
// totalNumberOfPlants = totalNumberOfPlants * 2
// console.log('Week 2 # of plants: ', totalNumberOfPlants)

// // how many plants after 3 weeks
// totalNumberOfPlants = totalNumberOfPlants * 2
// console.log('Week 3 # of plants: ', totalNumberOfPlants)




// // INFO :




// // Within your submission, include the results for 1, 2, and 3 weeks of growth as inputs.




// // Armando's Code:

// // const PI = 3.1415;
// // const plantRadius = 5;
// // const Area = PI *plantRadius*plantRadius; 
// // let minPlantSpace = 0.8;
// // const startingPlants = 20;
// // let plants1 = startingPlants;
// // plants1 = plants1 * 2;
// //     console.log('Plants Week 1: ', plants1)
// // plants2 = plants1 * 2;
// //     console.log('Plants Week 2: ', plants2)
// // plants3 = plants2 * 2;
// //     console.log('Plants Week 3: ', plants3)
// // const maxPlants = Area / minPlantSpace;
// // console.log('Capacity: ', maxPlants); 
// // const eightyPercentOfMax = maxPlants * 0.8
// // console.log('80% of Capacity: ', eightyPercentOfMax);


// // // Week 1
// // let percent1 = (plants1 / maxPlants);
// // console.log('% of Total Capacity: ', percent1);
// //  if (percent1 > 0.8){ 
// //     console.log("Action:Pruned");
// //  }
// //  else if (percent1 >= 0.5 && percent1 <= 0.8) {
// //     console.log("Action:Monitored");
// //  }
// //  else {
// //     ("Action:Planted");
// // }
// // //Week 2
// // let percent2 = (plants2 / maxPlants);
// // console.log('% of Total Capacity: ', percent2);
// //  if (percent2 > 0.8){ 
// //     console.log("Action:Pruned");
// //  }
// //  else if (percent2 => 0.5 || percent2 <= 0.8) {
// //     console.log("Action:Monitored");
// //  }
// //  else {
// //     ("Action:Planted");
// // }
// // // Week 3
// // let percent3 = (plants3 / maxPlants);
// // console.log('% of Total Capacity: ', percent3);
// //  if (percent3 > 0.8){ 
// //     console.log("Action:Pruned");
// //  }
// //  else if (percent3 => 0.5 || percent3 <= 0.8) {
// //     console.log("Action:Monitored");
// //  }
// //  else {
// //     ("Action:Planted");
// // }