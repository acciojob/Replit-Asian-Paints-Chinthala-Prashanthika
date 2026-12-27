//your JS code here. If required.
document.getElementById("change_button").addEventListener("click", function () {
    // Get the block ID and color entered by the user
    let blockId = document.getElementById("block_id").value;
    let color = document.getElementById("colour_id").value;

    // Select the grid item using its ID
    let selectedBlock = document.getElementById(blockId);

    // Check whether the block ID is valid
    if (selectedBlock && color !== "") {
        selectedBlock.style.backgroundColor = color;
    } else {
        alert("Please enter a valid block ID (1-9) and color.");
    }
});

// Reset button functionality
document.getElementById("Reset").addEventListener("click", function () {
    let gridItems = document.querySelectorAll(".grid-item");

    gridItems.forEach(function (item) {
        item.style.backgroundColor = "transparent";
    });

    document.getElementById("block_id").value = "";
    document.getElementById("colour_id").value = "";
});
    // Reset the background color of every grid item
    gridItems.forEach(function (item) {
        item.style.backgroundColor = "";
    });

    // Clear both input fields
    document.getElementById("block_id").value = "";
    document.getElementById("colour_id").value = "";
});