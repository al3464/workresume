// 1
window.onload = (e) => {
    document.querySelector("#search").onclick = searchButtonClicked
    document.querySelector("#popular").onclick=PopularSearchButtonClicked
    document.querySelector("#gaming").onclick=RandomSearchButtonClicked
};

// 2
let displayTerm = "";
let recentSearches = [];
// 3
function searchButtonClicked() {
    console.log("searchButtonClicked() called");
    // 1
    const GIPHY_URL = "https://api.giphy.com/v1/gifs/search?";

    //2
    //public api key from here: https://developers.giphy.com/docs/
    //if this one no longer works, get your own(it's free!)
    let GIPHY_KEY = "dc6zaTOxFJmzC";

    //3 build up our URL string
    let url = GIPHY_URL;
    url += "api_key=" + GIPHY_KEY;

    //4 - parse the user entered term we wish to search 
    let term = document.querySelector("#searchterm").value;
    displayTerm = term;

    //5-get rid of any leading and trailing spaces
    term = term.trim();

    //6 - encode spaces and special characters
    term = encodeURIComponent(term);

    //7 - if there's no term to search then bail out of the function (return does this)
    if (term.length < 1) return;

    //8 - append the search term to the URL - the parameter name is 'q'
    url += "&q=" + term;

    //9 - grab the user chosen search 'limit' from the <select>  and append it to the url
    let limit = document.querySelector("#limit").value;
    url += "&limit=" + limit;

    //10 update the UI
    document.querySelector("#status").innerHTML = "<b>Searching for ' " + displayTerm + "'</b>";

    //11 - see what the URL looks like
    console.log(url);

    // 12 Request data!
    getData(url);

    recentSearches.push($('#searchterm').val());
    $('#textboxSearch').val("");
    $('#searchHistory').text("");
    $.each(recentSearches, function (index, value) {
        $('#searchHistory').append("<li class='historyItem'  onclick='addtotextbox("+index+")'>" + value + '</li>');
    });


}

function addtotextbox(id)
{
$('#searchterm').val(recentSearches[id]);
}

function getData(url) {
    //1 - create a new XHR object
    let xhr = new XMLHttpRequest();

    //2 - set the onload handler
    xhr.onload = dataLoaded;

    //3 - set the onerror handler
    xhr.onerror = dataError;

    //4 - open connection and send the reqeust
    xhr.open("GET", url);
    xhr.send();
}

function PopularSearchButtonClicked() {
   
    const Trend_Search_URL = "https://api.giphy.com/v1/gifs/trending?";
   
    let url = Trend_Search_URL;
    let api_key = "R8pqEJO6MvIK0lEF9Fc6uipWKketcJkD";
    url += "api_key=" + api_key;

    let limit = document.querySelector("#limit").value;
    url += "&limit=" + limit;

    document.querySelector("#status").innerHTML = "<b>Searching for popular Gifs</b>";;
    getData(url);
}

function RandomSearchButtonClicked() {
   
    const Random_Search_URL = "https://api.giphy.com/v1/gifs/random?";
   
    let url = Random_Search_URL;
    let api_key = "EnGBHYS8ZAy6IB36huIGrNdjeJwUk3gX";
    url += "api_key=" + api_key;
    document.querySelector("#status").innerHTML = "<b>Searching for Random Gifs</b>";;
    getData(url);
}


function dataLoaded(e) {
    //5 - event.target is the xhr object 
    let xhr = e.target;

    //6 - xhr.responseText is the JSON file we just download
    console.log(xhr.responseText);

    let obj = JSON.parse(xhr.responseText);

    if (!obj.data || obj.data.length == 0) {
        document.querySelector("#status").InnerHTML = "<b>No results found for '" + displayTerm + "'</b>";
        return; //Bail out
    }
    let results = obj.data;
    console.log("results.length = " + results.length);
    let bigString = "<p><i>Here are " + results.length + " results for'" + displayTerm + "'</i></p>";

    for (let i = 0; i < results.length; i++) {
        let result = results[i];

        let smallURL = result.images.fixed_width_small.url;
        if (!smallURL) smallURL = "images/no-image-found.png";

        let url = result.url;

        let rating = (result.rating ? result.rating : "NA").toUpperCase();
        let line = ` <div class = 'result'><img src='${smallURL}' title='${result.id}' />`;
        line += `<span><a target='_blank' href='${url}'>View on Giphy</a>`;
        line += `<p>Rating: ${rating}</span>`
        line += `</div>`;

        bigString += line;
    }

    document.querySelector("#content").innerHTML = bigString;

    document.querySelector("#status").innerHTML = "<b>Success!</b>";
}

function dataError(e) {
    console.log("An error occured");
}







