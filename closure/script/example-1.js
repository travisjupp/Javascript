// example-1.js
// function sum(num1, num2) {
//     return num1 + num2;
// }
// console.log(sum(2, 3));


// var num1 = 2;
// var num2 = 3;
//
// function sum() {
//     return num1 + num2;
// }
//
// console.log(sum());


var num1 = 2;

function sum() {
  var num2 = 3;
    return function () {
        return num1 + num2;
    };
}

var myFunc = sum();

console.dir(myFunc);
