//Ejercicio 2: Inmutabilidad de `const`

//1. Declara la constante `PI`
const PI = 3.14;

//2. Intenta reasignar `PI` (esto debería causar un error)
//const PI = 3.14159; el error: SyntaxError: Identifier 'PI' has already been declared.

//3. Declara un objeto `circle`
const circle = {radius:10};
console.log(circle.radius)
//4. Modifica la propiedad `radius` de `circle`
circle.radius = 20;

//¿Qué valor esperas para `radius`?
//pensé que el código generaría un error, ya que esperaba que no pudiera redeclarar una constante, pero me di cuenta de que aunque no puedo volver a asignar el valor de una constante, sí puedo modificar sus propiedades internas