function myButton() {
    var myTemplate = document.getElementById('myTemplate');
    normalContent = document.getElementById('normalContent');
    clonedTemplate = myTemplate.content.cloneNode(true);
    normalContent.appendChild(clonedTemplate);
}