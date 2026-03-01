let count = 0;
const classifier = ml5.imageClassifier('https://storage.googleapis.com/tm-model/oFstalCjU/model.json', modelReady);
function potato(){
    button = document.getElementById("potato")
    button.innerHTML = "hi";
    count++;
    document.getElementById("count").innerHTML = count;
    if (count >= 10){
        document.getElementById("count").innerHTML = "bye";
        button.disabled = true;
    }
}

function i(){
    console.log("i")
}

thing = m