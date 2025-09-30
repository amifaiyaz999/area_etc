let input = prompt (`Welcome to this area calculator:\n1. Area of a square .\n2 . Area of a Triangle. \n3. area of a circle . \n4.Area of a rectangle`)


if (input==`1`){
    let l = prompt(`enter the lenth of a side a square: `)
    let result = l*l;
    alert(`The area of a Square:${result} square units`)
}
else if (input==`2`){
    let b = prompt(`enter the base length of the triangle:`)
    let h = prompt(`Enter the height length of the triange`)
    let result = h*b/2;
    alert(`The area of a triange :${result} square units`)
}

else if (input ==`3`){
    let r = prompt(`enter the radius of a circle:`);
    let result = 3.14159*r*r
    alert(`The area of a circle:${result} square unit `)
}

else if (input==`4`){
    let l = prompt(`please enter length of a rectangle`)
    let b = prompt(`enter the breadth of rectangle`)
    let result = l*b
    alert(`the area of rectangle is ${result} square units`)
}