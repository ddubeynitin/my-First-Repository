let resultArea = document.querySelector("#resultArea");
let operater = document.querySelectorAll(".operaterBtn");
// let result = resultArea.value;
let flag = 0;

function numVal(val){
    flag = 1;
    resultArea.value += val;
}
function add(){
    var plus = "+";
    resultArea.value += plus; 
}
function sub(){
    var minus = "-";
    resultArea.value += minus; 
}
function mult(){
    var multiply = "*";
    resultArea.value += multiply; 
}
function div(){
    var divide = "/";
    resultArea.value += divide; 
}
function mod(){
    var modules = "%";
    resultArea.value += modules; 
}
function dot(){
    var point = ".";
    resultArea.value += point; 
}

function equal(){
        if(flag == 1){
            var res = eval(resultArea.value);
            resultArea.value = res;
        }else{}
    }



function clearbtn(){
    resultArea.value = "";
    flag = 0;
}

function backspace(){
    var arr = resultArea.value;
    resultArea.value = "";
    for (var i = 0; i < arr.length-1; i++) {
        resultArea.value += arr[i];
        
    }

    if(arr.length == 0){
        flag = 0;
    }else{
        flag = 1;
    }
    // alert("hello ==");
}

