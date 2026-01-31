// document.getElementById("btn-alert").onclick = function () {

//     alert('hammad awan');

//     let statement = "alert('hammad awan')";

//     document.getElementById("btn-output").innerHTML = statement;

//     document.getElementById("btn-result").innerHTML= "";
// }

// document.getElementById("btn-number").onclick = function () {

//     alert(123);

//     let statement = "alert(123)";

//     document.getElementById("btn-output").innerHTML = statement;

//     document.getElementById("btn-result").innerHTML= "";
// }

// document.getElementById("btn-clear").onclick= function(){
//     document.getElementById("btn-output").innerText= "";
// }

// document.getElementById("btn-variable").onclick = function () {

//     document.getElementById("btn-output").innerHTML= "";
//     document.getElementById("btn-result").innerHTML= "";


//     let html = "<ul><li>A variable name can't contain any spaces.</li><li>A variable name can contain only letters, numbers, dollar, signs, and underscores.</li><li>Though a variable name can't be any of JavaScript's keywords, it can contain keywords.For example, <code>userAlert</code> and <code>myVar</code> are legal.</li><li>Capital letters are fine, but be careful. Variable names are case sensitive. A <code>rose</code> is not a<code>Rose.</code> If you assign the string \"Floribundas\" to the variable <code>rose</code>, and then ask JavaScriptfor the value assigned to <code>Rose</code>, you'll come up empty.</li></ul>";

//     document.getElementById("btn-result").innerHTML= html;

// }
// document.getElementById("btn-camalcase").onclick= function() {

//     document.getElementById("btn-output").innerHTML= "";
//     document.getElementById("btn-result").innerHTML= "";

//     let html = "<h3>Example</h3><ul><li><code>User</code></li><li><code>userResponce</code></li><li><code>userResponceTime</code></li><li><code>userResponceTimeLimit</code></li>";

//     document.getElementById("btn-result").innerHTML= html;

//     document.getElementById("clear").onclick = function () {
//     document.getElementById("btn-result").innerHTML = "";
// }

// }

// document.getElementById("btn-sumtwonumber").onclick= function(){


//      let num1= 10
//      let num2= 20
//      let sum = num1 + num2

//     let statement = "let num1 = " + num1 + "<br>let num2 = " + num2 + "<br>let sum = num1 + num2";

//     document.getElementById("btn-output").innerHTML= statement;

//     document.getElementById("btn-result").innerHTML= "<p class= 'text-center'>" + sum + "</p>";

    
//     document.getElementById("clear").onclick = function () {

//     document.getElementById("btn-result").innerHTML = "";
// }

// }


// document.getElementById("btn-subtracttwonumber").onclick= function(){


//      let num1= 30
//      let num2= 10
//      let sum = num1 - num2

//     let statement = "let num1 = " + num1 + "<br>let num2 = " + num2 + "<br>let subtract = num1 - num2";

//     document.getElementById("btn-output").innerHTML= statement;

//     document.getElementById("btn-result").innerHTML= "<p class= 'text-center'>" + sum + "</p>";

    
//     document.getElementById("clear").onclick = function () {

//     document.getElementById("btn-result").innerHTML = "";
// }

// }


// document.getElementById("btn-multipletwonumber").onclick= function(){


//      let num1= 30
//      let num2= 10
//      let sum = num1 * num2

//     let statement = "let num1 = " + num1 + "<br>let num2 = " + num2 + "<br>let multiple = num1 * num2";

//     document.getElementById("btn-output").innerHTML= statement;

//     document.getElementById("btn-result").innerHTML= "<p class= 'text-center'>" + sum + "</p>";

    
//     document.getElementById("clear").onclick = function () {

//     document.getElementById("btn-result").innerHTML = "";
// }

// }

// document.getElementById("btn-dividetwonumber").onclick= function(){


//      let num1= 30
//      let num2= 10
//      let result = num1 / num2

//     let statement = "let num1 = " + num1 + "<br>let num2 = " + num2 + "<br>let result = num1 / num2";

//     document.getElementById("btn-output").innerHTML= statement;

//     document.getElementById("btn-result").innerHTML= "<p class= 'text-center'>" + result + "</p>";

    
//     document.getElementById("clear").onclick = function () {

//     document.getElementById("btn-result").innerHTML = "";
// }



// }
// document.getElementById("btn-calculatesumnumber").onclick= function(){

//     let statement= 36/6*3+2**4-(3+5);

//     let result= "36/6*3+2**4-(3+5)";

//     document.getElementById("btn-output").innerHTML= result;
//     document.getElementById("btn-result").innerHTML= "<p class= 'text-center'>" + statement + "</p>";

//     document.getElementById("clear").onclick = function () {

//     document.getElementById("btn-result").innerHTML = "";
// }



// }

document.getElementById("btn-Contenatesomestring").onclick= function(){
    let firstname= "Good day"
    let secondname= "Hammad"
    let symbols= "!"
    let sum= firstname + " " + secondname + symbols
    alert(sum)

}

document.getElementById("btn-Asknamefromuser").onclick= function(){
    let firstname= prompt("please enter your first name")
    let secondname= prompt("please enter your second name")
    let fullname= firstname + " " + secondname
    console.log('firstname',firstname) 
    console.log('secondname',secondname) 
    console.log('fullname',fullname) 


}

document.getElementById("btn-Comparisionoperator").onclick= function(){

    var number1= prompt("Enter your number1")
    var number2= prompt("Enter your number2")

    if(number1 <= number2){
        alert("yes, your condition is true.")

    }
    else{
        alert("no, your condition is false.")
    }
}

document.getElementById("btn-ifelseif").onclick= function(){

    var number1= 10
    var number2= 20

    if(number1 >= number2){
        alert("yes, your condition is true.")

    }
    else if(number1 == number2){
        alert("yes,your second condition is true.")
    }
    else if(number1 <= number2){
        alert("yes, your third condition is true.")
    }
    else{
        alert("no, your condition is false.")
    }
}

document.getElementById("btn-Testingsetsofcondidtion").onclick= function(){

    var age= prompt("Enter your age?")
    var weight= prompt("Enter your weight?")

    if(age>= 18 && weight<= 70){
        alert("you are a smart man.")
    }
    else if(age>= 18 && weight> 70){
        alert("you are a fat gay.")
    }
    else{
        alert("you are a baby")
    }

}

document.getElementById("btn-ifstatementnested").onclick= function(){

    var age= prompt("your age?")

    if(age>= 18){
        var weight= prompt("your weight")

        if(weight<=70){
            alert("you are a fit man.")
        }
        else{
            alert("yor are a fat gay.")
        }

    }
    else{
        alert("yor are a baby.")

    }
}

document.getElementById("btn-Login").onclick= function(){

    var username= prompt("your name")
    var password= prompt("your password")

    if(username== "Hammad Aslam" && password== "123"){
        alert("Login")

    }
    else{
        alert("No Login")
    }

}















































































