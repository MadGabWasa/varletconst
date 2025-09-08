//Ejercicio 1: Diferencias entre `var` y `let`
function displayMessage() {
    var message = "hello world"
    var message = "hola mundo"

    if (true) {
      let message = "hello, JavaScript"//no funciona
      console.log(message)
    }

    console.log(message)
  }
 //Llama a la función
  displayMessage();

//conclusion: var se puede redeclarar y let no, al usar let la variable es limitada al bloque en el que se declara

