//Ejercicio 3: Bloques de Código y Alcance

// 1. Declara la variable `x` usando `let`
 let x=5;
if (true) {
  
  let x = 10;
  //2. Declara otra variable `x` usando `let` dentro del bloque

  console.log(x); //¿Qué valor esperas aquí?
}

console.log(x); //¿Qué valor esperas aquí?

//4. Repite el ejercicio usando `const`

const y = 5;
if (true) {
  const y = 10
  console.log(y); // ¿Qué valor esperas aquí?
}

console.log(y); // ¿Qué valor esperas aquí?

//"Conclusión: tanto let como const pueden ser redeclaradas dentro de un bloque, ya que su ámbito está limitado a ese bloque específico, y fuera de él no tienen efecto."
