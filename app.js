var input = document.getElementById("input");
var para = document.getElementById("strengthPara");
var lengthPara = document.getElementById("Paralength");
para.innerText = "Password is"

input.addEventListener("input",()=>{
     var inputValLength = document.getElementById("input").value.length;
    if(inputValLength === 0){
     para.innerText = "Password is"
     para.style.color = "black"
    }
   
else if(inputValLength>0 && inputValLength<=4){
    para.innerText = "Password is weak"
    para.style.color = "red";
}
else if(inputValLength<=8){
    para.innerText = "Password is medium"
    para.style.color = "blue";
}
else if(inputValLength>8){
    para.innerText = "Password is strong"
    para.style.color = "green";
}
lengthPara.innerText = inputValLength

})



// color animation 
var color = "";
var charIdx;
var colorChars = "";
var selectedArr = [];
var timerId;
var speed;
var colorCode = [
    ["A","B","C","D","E","F"],
    [0,1,2,3,4,5,6,7,8,9]
]



setInterval(()=>{
     colorChars = ""
    for(var i=0;i<6;i++){
        var rdIdx = Math.floor(Math.random() * 2);
        selectedArr = colorCode[rdIdx]
        charIdx = Math.floor(Math.random() *selectedArr.length)
        colorChars += selectedArr[charIdx]; 
    }
    color = `#${colorChars}`;
    document.body.style.backgroundColor = color;
},500)