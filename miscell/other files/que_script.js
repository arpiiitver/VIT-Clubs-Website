var subOptionsData = {
    option1: {
        Coding: {
            GDSC: ["SubSubOption 1.1.1", "SubSubOption 1.1.2", "SubSubOption 1.1.3"],
            //IEEE: ["SubSubOption 1.2.1", "SubSubOption 1.2.2", "SubSubOption 1.2.3"]
        },
        NonCoding: {
            VeloceRacing: ["SubSubOption 2.1.1", "SubSubOption 2.1.2", "SubSubOption 2.1.3"],
            TRF: ["SubSubOption 2.2.1", "SubSubOption 2.2.2", "SubSubOption 2.2.3"]
        }
    },
    option2: {
        Management: {
            EPEC: ["SubSubOption 2.1.1", "SubSubOption 2.1.2", "SubSubOption 2.1.3"],
            VishwaForum: ["SubSubOption 2.2.1", "SubSubOption 2.2.2", "SubSubOption 2.2.3"]
        },
        ExtraCurricular: {
            Sports: ["SubSubOption 2.1.1", "SubSubOption 2.1.2", "SubSubOption 2.1.3"],
            Zephyr: ["SubSubOption 2.2.1", "SubSubOption 2.2.2", "SubSubOption 2.2.3"],
            Antariksh: ["SubSubOption 2.3.1", "SubSubOption 2.3.2", "SubSubOption 2.3.3"]
        }
    }
};


function displaySubOptions() {
    var mainOptionsSelect = document.getElementById("options");
    var subOptionsSelect = document.getElementById("subOptions");
    var subOptionsContainer = document.getElementById("subOptionsContainer");
    var subSubOptionsContainer = document.getElementById("subSubOptionsContainer");
    var infoDiv = document.getElementById("info");

    var selectedMainOption = mainOptionsSelect.value;

    // Clear previous sub-options and sub-sub-options
    subOptionsSelect.innerHTML = "<option value='' selected>Select an option</option>"; // Add default "Select" option

    // Check if a main option is selected
    if (selectedMainOption) {
        // Populate sub-options based on the selected main option
        Object.keys(subOptionsData[selectedMainOption]).forEach(function(subOption) {
            var option = document.createElement("option");
            option.value = subOption;
            option.text = subOption;
            subOptionsSelect.add(option);
        });

        // Show sub-options container
        subOptionsContainer.style.display = "block";
        infoDiv.textContent = "";  // Reset info
    } else {
        // Hide sub-options and sub-sub-options containers if no main option is selected
        subOptionsContainer.style.display = "none";
        infoDiv.textContent = "Please select a main option.";
    }
}

function displaySubSubOptions() {
    var subOptionsSelect = document.getElementById("subOptions");
    var subSubOptionsSelect = document.getElementById("subSubOptions");
    var subSubOptionsContainer = document.getElementById("subSubOptionsContainer");
    var infoDiv = document.getElementById("info");

    var selectedMainOption = document.getElementById("options").value;
    var selectedSubOption = subOptionsSelect.value;

    // Clear previous sub-sub-options
    subSubOptionsSelect.innerHTML = "<option value='' selected>Select an option</option>"; // Add default "Select" option

    // Check if a sub-option is selected
    if (selectedSubOption) {
        // Populate sub-sub-options based on the selected main option and sub-option
        Object.keys(subOptionsData[selectedMainOption][selectedSubOption]).forEach(function(subSubOption) {
            var option = document.createElement("option");
            option.value = subSubOption;
            option.text = subSubOption;
            subSubOptionsSelect.add(option);
        });

        // Show sub-sub-options container
        subSubOptionsContainer.style.display = "block";
        infoDiv.textContent = "";  // Reset info
    } else {
        // Hide sub-sub-options container if no sub-option is selected
        subSubOptionsContainer.style.display = "none";
        infoDiv.textContent = "Please select a sub-option.";
    }
}

function displayInfo() {
    var mainOptionsSelect = document.getElementById("options");
    var subOptionsSelect = document.getElementById("subOptions");
    var subSubOptionsSelect = document.getElementById("subSubOptions");
    var infoDiv = document.getElementById("info");

    var selectedMainOption = mainOptionsSelect.value;
    var selectedSubOption = subOptionsSelect.value;
    var selectedSubSubOption = subSubOptionsSelect.value;

    // Display information based on the selected sub-sub-option, sub-option, and main option
    var infoText;
    

    if (selectedMainOption === "option1" && selectedSubOption === "Coding") {
        switch (selectedSubSubOption) {
            case "GDSC":
                //infoText = "You should go for GDSC";
                infoText = "You should go for <a href='https://gdsc.community.dev/' target='_blank'>GDSC</a>";

                break;
            case "IEEE":
                infoText = "B";
                break;
            default:
                infoText = "Please select options.";
        }
    } else if (selectedMainOption === "option1" && selectedSubOption === "NonCoding") {
        switch (selectedSubSubOption) {
            case "VeloceRacing":
                infoText = "You shoould go for Velove Racing";
                break;
            case "TRF":
                infoText = "You should go for The Robotics Forum";
                break;
            default:
                infoText = "Please select options.";
        }
    } else if (selectedMainOption === "option2" && selectedSubOption === "Management") {
        switch (selectedSubSubOption) {
            case "EPEC":
                infoText = "You should go for EPEC";
                break;
            case "VishwaForum":
                infoText = "You should go for Vishwa Forum";
                break;
            default:
                infoText = "Please select options.";
        }
    } else if (selectedMainOption === "option2" && selectedSubOption === "ExtraCurricular") {
        switch (selectedSubSubOption) {
            case "Sports":
                infoText = "You should go for sports";
                break;
            case "Zephyr":
                infoText = "You should go for Zephyr";
                break;
            case "Antariksh":
                infoText = "You should go for Anatariksh";
                break;
            default:
                infoText = "Please select options.";
        }
    } else {
        infoText = "Please select options.";
    }

    infoDiv.textContent = infoText;
}


