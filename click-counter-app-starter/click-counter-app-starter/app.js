// Variables
const textCount = document.getElementById("count");
const clickButton = document.getElementById("clickBtn");
const resetButton = document.getElementById("resetBtn");

// Counter
// initiating the variable
let count = 0;

// Array of colors
const colors = ["#FF5733", "#33FF57", "#3357FF", "#F333FF", "#33FFF5"];

// Array of emojis
const emojis = ["🎉", "😂", "🚀", "🔥", "🍕", "🌟"];

// Connect the 2 variables by adding an event which will link the button to the text
// variableName.typeOfEvent("nameOfEvent", actionType(inputIfAny){codeBlock})
clickButton.addEventListener("click", () => {
    // increment the variable count
    count++;

    // constant variableName = arrayName[indexValue]
    // Math.floor rounds down the decimal values (e.g. 4.89 will be rounded down to 4 instead of rounding up to 5)
    // Math.random generates a number between 0 and less than 1
    // colors.length is the length of the array (in this case 5 - 0 to 4)
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];

    // print result on the console
    // console.log(colors.length); 
    textCount.textContent = `Clicks: ${count} ${randomEmoji}`;
    textCount.style.backgroundColor = randomColor;
});

resetButton.addEventListener("click", () => {
    count = 0; // Reset the count variable
    textCount.textContent = "Clicks: 0"; // Update the display text
    textCount.style.backgroundColor = "white"; // Reset the background color
});

// function() to give the function a name and be able to use it later
// () => to use the function only once
