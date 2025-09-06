const vowels = ['a', 'e', 'i', 'o', 'u', 'y', 'å', 'ä', 'ö'];

const consonants = [
    'b', 'c', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'm',
    'n', 'p', 'q', 'r', 's', 't', 'v', 'w', 'x', 'z'
];

function isVowel(letter) {
    return vowels.includes(letter.toLowerCase());
}

function isConsonant(letter) {
    return consonants.includes(letter.toLowerCase());
}

function splitTextToLetters(text) {
    text = text.replace(/ /g, '-');
    let arr = text.split('');
    return arr;
}

function countVowels(arr) {
    let prevIsVowel = false;
    return arr.reduce((count, letter) => {
        if (isVowel(letter)) {
            if (!prevIsVowel) {
                count++;
            }
            prevIsVowel = true;
        } else if (letter !== '-') {
            prevIsVowel = false;
        }
        return count;
    }, 0);
}

function countSyllables(text){
    let splitUpText = splitTextToLetters(text);
    let numberOfSyllables = countVowels(splitUpText);
    return numberOfSyllables;
};

function checkForMatch(number1, number2){

    number1 = parseInt(number1, 10);
    number2 = parseInt(number2, 10);

    
    if(number1 === number2){
        return true;
    }
    else{
        return false;
    } 
}

function changeCeckLight(){
    let number1 = document.getElementById("output1").innerHTML;

    let number2 = document.getElementById("output2").innerHTML;
    console.log(number2);
    let check = document.getElementById("checker");
let checkText = document.getElementById("light");
    if(checkForMatch(number1, number2) == true){
        checkText.innerHTML ="yes";
        check.style.backgroundColor = "green";
    }
    else{
        checkText.innerHTML ="no";
        check.style.backgroundColor = "red";
    }
    ;
    
}

function analyzeTxt(String){
    //console.log(String)
    //x = String(x);
    let currentID = "entry" + String;
    console.log("hello");
    console.log(currentID);
    const enteredTxt = document.getElementById(currentID).value;
    const syllableCount = countSyllables(enteredTxt);
    console.log(syllableCount);
    currentOutputID = "output" + String;
    let output = document.getElementById(currentOutputID);
    output.innerHTML = syllableCount;
    changeCeckLight();
}
