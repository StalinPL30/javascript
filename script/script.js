document.writeln("Hola Mundo desde un archivo externo");//Muestra el mensaje en el cuerpo del documento HTML
/*
Variable:Es un espacio de memoria donde se almacena un dato, que se puede camabiar durante la ejecucion del programa. Y se la puede eliminar cuando ya no se necesite.
Tipos de variables:
Variables primitivas: Almacenan datos simples
Variables de tipo obejto: Almacenan datos complejos.
Tipos de datos:
1.-Numericas: Enteros y decimales
2.-Variables de tipo objeto: Cadenas de texto, booleanos, arreglos y ogjetos
3.-Especiales: nulas y indefinidas.
Declaracion de variables:
1.-var:declaracion de variable con alcance globar o local a una función, pero no a un bloque.
2.-let:declaracion de variable con alcance local a un bloque.
3.-constante: declaracion de variable con alcance local a un bloque, pero su valor no puede cambiar.
Arreglo: Es un espacio de memoria que se divide en n partes, donde cada parte almacena un dato.
Sintaxis: Una variable no puede iciar con un numero, ni contener espacios, ni caracteres especiales, ni ser una palabra reservada, se recomienda usar camelCase.
*/
var edad = 30;//Variable de tipo global
var nombre = "Juan";//Variable de tipo global
var estatura = 1.75;//Variable de tipo global
var esSoltero = true;//Variable de tipo global
var hijos = null;//Variable de tipo global
var direccion= undefined;//Variable de tipo global
var paises = ["Argentina", "Brasil","Colombia"];//Variable de tipo global;
document.writeln("<br>");
document.writeln("<h1> Manejo de Java Script</h1>");//Muestra el mensaje en el cuerpo del documento HTML
document.writeln("<br>");//Salto de linea
document.writeln(" Mi edad es: " + edad);//Muestra el mensaje en el cuerpo del documento HTML
//Funciones en JS:
function mostrarNombre(){
    let nombre = "Pedro";//Variable de tipo local
    document.writeln("<br>");//Salto de linea
    document.writeln(" Mi nombre es: " + nombre);//Muestra el mensaje en el cuerpo del documento HTML
}
//Manera de llamar a una función
mostrarNombre();
document.writeln("<br> no
