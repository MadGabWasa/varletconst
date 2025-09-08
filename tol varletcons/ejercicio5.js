//Ejercicio 5: Comprendiendo Closure con `let` y `var`

const funcs = [];

//Usando `var`
for (var i = 0; i < 3; i++) {
  funcs.push(() => {
    console.log(i); //¿Qué valor esperas en cada llamada?
  });
}

for (let f of funcs) {
  f(); //Ejecuta las funciones almacenadas
}

//Usando `let`
const funcsLet = [];

for (let j = 0; j < 3; j++) {
  funcsLet.push(() => {
    console.log(j); //¿Qué valor esperas en cada llamada?
  });
}

for (let f of funcsLet) {
  f(); //Ejecuta las funciones almacenadas
}
//Con var, todas las funciones comparten la misma variable i, por lo que al final todas imprimen 3. En cambio, con let, cada función mantiene su propia variable j, lo que hace que se impriman los valores 0, 1 y 2