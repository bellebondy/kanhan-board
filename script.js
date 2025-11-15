
function Remove() {
    list = document.getElementById("list")
    last_element = list.lastElementChild;
    list.removeChild(last_element);
}

// ADD 
function Add() {
    const userInput = prompt("Enter what you would like to add to the list: ");

    if (userInput !== null && userInput.trim() !== "") {

        // Creating a new list item
        const newItem = document.createElement("li");
        newItem.textContent = userInput;

        // Add it to the list 
        const list = document.getElementById("list");
        list.appendChild(newItem);

    } else if (userInput === "" ) {
        document.getElementById("input").textContent = "Nothing entered.";

    } else {
        document.getElementById("input").textContent = "Cancelled.";
    }

}