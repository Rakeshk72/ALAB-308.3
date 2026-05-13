// PART 1 - FIZZ BUZZ

// Loop from 1 to 100
for (let i = 1; i <= 100; i++) {

    // Divisible by both 3 and 5
    if (i % 3 === 0 && i % 5 === 0) {

        console.log("Fizz Buzz");

    }

    // Divisible by 3
    else if (i % 3 === 0) {

        console.log("Fizz");

    }

    // Divisible by 5
    else if (i % 5 === 0) {

        console.log("Buzz");

    }

    // Not divisible by 3 or 5
    else {

        console.log(i);

    }
}

// PART 2 - PRIME TIME

// Starting number
let n = 10;

// Start searching from next number
let number = n + 1;
// Infinite loop
while (true) {

    // Assume number is prime
    let isPrime = true;

    // Check divisibility
    for (let i = 2; i < number; i++) {

        // If divisible
        if (number % i === 0) {

            isPrime = false;
            break;

        }
    }

    // If prime found
    if (isPrime) {

        console.log("Next prime number is:", number);
        break;

    }

    // Move to next number
    number++;

}



// PART 3 - FEELING LOOPY

// CSV data
let csvData =
"ID,Name,Occupation,Age\n" +
"42,Bruce,Knight,41\n" +
"57,Bob,Fry Cook,19\n" +
"63,Blaine,Quiz Master,58\n" +
"98,Bill,Doctor's Assistant,26";

// Variables for cells
let cell1 = "";
let cell2 = "";
let cell3 = "";
let cell4 = "";

// Tracks current column
let column = 1;

// Loop through every character
for (let i = 0; i < csvData.length; i++) {

    let char = csvData[i];

    // If comma found
    if (char === ",") {

        column++;

    }

    // If new line found
    else if (char === "\n") {

        // Print row
        console.log(cell1, cell2, cell3, cell4);

        // Reset variables
        cell1 = "";
        cell2 = "";
        cell3 = "";
        cell4 = "";

        // Reset column
        column = 1;

    }

    // Store characters
    else {

        if (column === 1) {

            cell1 += char;

        }

        else if (column === 2) {

            cell2 += char;

        }

        else if (column === 3) {

            cell3 += char;

        }

        else if (column === 4) {

            cell4 += char;

        }

    }

}

// Print last row
console.log(cell1, cell2, cell3, cell4);



