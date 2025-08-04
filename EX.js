// ===== HOMEWORK ASSIGNMENT =====
// Grade Calculator for 5 Subjects

console.log("=== Homework: Grade Calculator ===");

// TODO: Step 1 - Declare an array with 5 subject marks
let marks = [78, 98, 66, 79, 85]

// TODO: Step 2 - Loop through the array to compute the total
    let total = 0;

for (let i = 0; i < 5; i++) {

    total += marks[i];
}
console.log(total);
    
// TODO: Step 3 - Calculate average from the total
    let average = 0
    average = total / 5
    console.log(average)
// TODO: Step 4 - Use if-else to print the overall grade
    if (average >= 90) {
        console.log("A")
    } else if (average < 90 && average >= 80) {
        console.log("B")

    } else if (average < 80 && average >= 70) {
        console.log("C")
    } else 
        console.log("Failed")
// Grade rules: A (90+), B (80–89), C (70–79), F (<70)
