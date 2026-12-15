// I. UTILS
const loadJsonFetch = (url,callback) => {
    fetch(url)
        .then(response => {
            // If the response is successful, return the JSON
            if (response.ok) {
                return response.json();
            }

            // else throw an error that will be caught below
            return response.text().then(text =>{
                throw text;
            });
        }) // send the response.json() promise to the next .then()
        .then(json => { // the second promise is resolved, and `json` is a JSON object
            callback(json);
        }).catch(error => {
            // error
            console.log(error);
    });
};

// II. MAIN
let presets = [];

const changeColor = colorName => {
    console.log(colorName);
    document.querySelector("#text-description").style.color = colorName;
    document.querySelector("#text-title").style.color = colorName;
};

const loadPreset = index => {
    const currentPreset = presets[index];
    // Populate description
    document.querySelector("#text-description").innerHTML = currentPreset.description;
    document.querySelector("#text-title").innerHTML = currentPreset.title;
    // Populate selects
    // here we created the <option> elements using 1-liners and string concatenation
    const selectTextColor = document.querySelector("#select-text-color");
    selectTextColor.innerHTML = currentPreset["text-colors"].map(color => `<option value="${color}">${color}</option>`).join("");
    console.log(selectTextColor.innerHTML);
    selectTextColor.onchange = e => changeColor(e.target.value);
    // Hook up event handlers

};

const initUI = () => {
    // Populate <select>
    const selectPresets = document.querySelector("#select-presets");
    selectPresets.innerHTML = "";
    // here we created the <option> elements with `document.createElement()`
    presets.forEach((preset,index) => {
        const option = document.createElement("option");
        option.text = preset["title"];
        option.value = index;
        selectPresets.appendChild(option);
    });

    // Hook up event handler
    selectPresets.onchange = e => loadPreset(e.target.value);

    // Set initial value
    loadPreset(selectPresets.value); 
};

const dataLoaded = json => {
    console.log(json);
    //document.querySelector("#text-title").innerHTML = json["title"];
    presets = json.presets || ["No 'presets' found"];
    initUI();
};

// None of this JS will be called until HTML page is done loading
loadJsonFetch("json/appData.json",dataLoaded);
