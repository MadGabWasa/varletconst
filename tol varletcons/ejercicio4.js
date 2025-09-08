// Ejercicio 4: Ciclos y Alcance de Variables

//1. Usando `var`
console.log("ciclo con var")
for (var i = 0; i < 5; i++) {
   //Imprime en consola el valor de i
  console.log("Dentro del ciclo (var):", i);
}
 //Imprime en consola el valor de i
console.log("Fuera del ciclo (var):", i); 


  //2. Usando `let`
console.log("ciclo con let");
for (let j = 0; j < 5; j++) {
  //Imprime en consola el valor de i
  console.log("Dentro del ciclo (let):", j);
}
 console.log("fuera del ciclo (let):", j); //esto da undefined

  //3. Usando `const` NO funciona
console.log("ciclo con const");
  for (const x =0; x<5;x++ ) { 
    console.log ("dentro de el ciclo (const):". x)
       //Imprime en consola el valor de i
  console.log ("dentro de el ciclo (const):". x)
}

//"Conclusión: var mantiene su valor fuera del bloque if, mientras que let solo es accesible dentro del bloque donde se declara. Por otro lado, const también tiene un ámbito de bloque, pero no permite reasignar su valor una vez que ha sido definido."
  