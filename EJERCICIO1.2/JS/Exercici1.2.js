let num1 = 2;
let num2 = 8;
let result;  //sin asignar valor aún

        // ------------ SUMA ---------------

result = num1 + num2;

        // salida por consola

console.log("la primera suma vale " + result);
console.log( `la segunda suma vale ${result}`);

document.getElementById("linea1").innerHTML = `La suma vale: ${result}`;

//RESTA

result = num1 - num2;

document.getElementById("linea2").innerHTML = `La resta vale: ${result}`;

//MULTIPLICACIÓN

result = num1 * num2;

document.getElementById("linea3").innerHTML = `La multiplicación vale: ${result}`;

//DIVISIÓN

result = num1 / num2;

document.getElementById("linea4").innerHTML = `La division vale: ${result}`;

//POTENCIA

result = num1 ** num2;

document.getElementById("linea5").innerHTML = `La potencia vale: ${result}`;

//MÓDUL

result = num1 % num2;

document.getElementById("linea6").innerHTML = `El módulo vale: ${result}`;

