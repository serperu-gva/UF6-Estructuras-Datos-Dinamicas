# Ejercicios

## Ejercicios - Colas

### Ejercicio Q1

**a)** Pide una serie de nombres por teclado y guárdalos en una cola.  
**b)** Muestra por pantalla la cola completa.  
**c)** Simula la atención de una fila de clientes extrayéndolos uno por uno de la cola (con `poll`).  
**d)** Muestra un mensaje cada vez que atiendes a un cliente y cuando la cola está vacía.

---

<!--
### Ejercicio Q2

Se quiere simular un sistema de impresión en una oficina.

**a)** Cada trabajo enviado a imprimir debe añadirse a una cola con su nombre y número de páginas.  
**b)** Mientras la cola tenga elementos, se van extrayendo (con `poll`) y mostrando cómo se imprimen.  
**c)** Muestra el total de páginas impresas al final.  
**d)** Añade una opción para cancelar todos los trabajos (vaciar la cola).

---

### Ejercicio Q3

En un supermercado, queremos gestionar una cola de clientes.

**a)** Cada cliente tiene un nombre y un importe de compra.  
**b)** Cada vez que se atiende a un cliente, se muestra su nombre y el importe.  
**c)** Calcula la media de dinero gastado por cliente.  
**d)** Muestra el cliente que ha realizado la compra más grande.

---

### Ejercicio Q4

Queremos simular una cola de procesos de un sistema operativo.

**a)** Cada proceso tiene un identificador y un tiempo de ejecución (en segundos).  
**b)** Los procesos se introducen en la cola por orden de llegada.  
**c)** Mientras haya procesos, se van extrayendo y se muestra: «Ejecutando proceso X durante Y segundos».  
**d)** Muestra al final el tiempo total de ejecución del sistema.

---
-->

### Ejercicio Q5

Se quiere simular una cola de autobuses en una estación.

**a)** Cada autobús se identifica por su número de línea.  
**b)** Los autobuses llegan y se añaden a la cola.  
**c)** Cada vez que un autobús sale, se quita de la cola.  
**d)** Muestra la situación actual de la cola después de cada salida.  
**e)** Añade una opción para ver cuál es el próximo autobús que saldrá (`peek`).

---

## Ejercicios - Pilas

### Ejercicio S1

**a)** Pide una frase por teclado y guarda cada palabra en una pila.  
**b)** Muestra la frase en orden inverso extrayendo las palabras una a una con `pop`.  
**c)** Muestra la frase original y la invertida.

<!--
---

### Ejercicio S2

Queremos comprobar si una palabra es un **palíndromo** (se lee igual de delante hacia atrás).

**a)** Lee una palabra y guarda cada letra en una pila.  
**b)** Extrae las letras de la pila y reconstruye la palabra al revés.  
**c)** Comprueba si la palabra original y la invertida son iguales.  
**d)** Muestra un mensaje indicando si es palíndromo o no.

---

### Ejercicio S3

Queremos simular el funcionamiento del botón «Deshacer» de un editor de texto.

**a)** Cada vez que el usuario escribe una palabra, se añade a una pila.  
**b)** Si el usuario escribe «deshacer», se elimina (`pop`) la última palabra.  
**c)** Muestra el texto actual después de cada acción.  
**d)** El programa termina cuando se escribe «fin».

---

### Ejercicio S4

Queremos comprobar si los paréntesis de una expresión matemática están bien cerrados.

**a)** Lee una expresión (por ejemplo: `(2+3)*(4-(1+1))`).  
**b)** Usa una pila para guardar los paréntesis de apertura `(`.  
**c)** Cada vez que encuentres un `)`, extrae un elemento de la pila.  
**d)** Al final, si la pila está vacía, los paréntesis están bien equilibrados.

---
-->

### Ejercicio S5

Se quiere simular una pila de objetos en un almacén.

**a)** Cada objeto tiene un nombre y un peso.  
**b)** Los objetos se apilan con `push`.  
**c)** Cuando se descarga el almacén, se extraen con `pop`.  
**d)** Muestra el nombre y el peso de cada objeto mientras se descarga.  
**e)** Calcula el peso total de todos los objetos descargados.

## Ejercicios - Estructuras asociativas (Diccionarios)

### Ejercicio H1

**a)** Pide una frase por teclado y almacena cada palabra en un array.  
**b)** Guarda cada palabra en una estructura asociativa, donde la clave sea la palabra y el valor sea el recuento.  
**c)** Muestra las palabras y el número de repeticiones.  
**d)** Muestra qué palabra es la que más se repite.

<!--
### Ejercicio H2

Construye un traductor básico de palabras individuales.

**a)** Almacena una lista de traducciones en una estructura clave-valor donde la clave sea una palabra en un idioma y el valor sea su traducción a otro idioma. Añade, al menos, 5 parejas clave-valor por teclado.  
**b)** Permite al usuario introducir una palabra y que el programa muestre la traducción. Si no está en el diccionario, lo indica.  
**c)** Permite añadir una nueva traducción al diccionario durante la ejecución del programa.  
**d)** Modifica el programa para mostrar un menú que permita al usuario elegir entre buscar una palabra en el diccionario, añadir una nueva palabra o terminar el programa.  
**e)** Añade una nueva opción para mostrar todas las palabras del diccionario.

### Ejercicio H3

**a)** Permite añadir parejas «nombre - número de teléfono» en una estructura clave-valor. Se podrán añadir hasta que el usuario introduzca la cadena «fin» como nombre.  
**b)** Permite consultar el número de teléfono de un nombre dado.  
**c)** Permite borrar un contacto dado su nombre.  
**d)** Modifica el programa de forma que se muestre un menú que permita elegir entre: añadir un nuevo contacto, borrarlo dado el nombre y consultar el teléfono dado el nombre.

### Ejercicio H4

Un pequeño almacén quiere informatizar el sistema de ventas y el inventario. Cada producto se representa con un nombre, un precio unitario y una cantidad en stock. Además, se quiere llevar un registro de cuántas unidades se han vendido de cada producto.

**a)** Crea una estructura clave-valor donde cada clave sea el nombre de un producto y el valor sea un array con el precio unitario y el stock.  
**b)** Rellena la estructura con 5 productos diferentes, introduciendo por teclado todos los valores.  
**c)** Permite añadir un producto más, introduciendo por teclado el nombre y el precio unitario, y con un stock inicial de 100.  
**d)** Permite realizar ventas: pide el nombre y la cantidad, comprueba si hay stock y actualiza los valores.  
**e)** Crea un menú que permita al usuario elegir entre añadir un producto, realizar una venta o terminar el programa.  
**f)** Añade una nueva opción al menú para mostrar el estado actual del stock.
-->

### Ejercicio H5

En una plataforma de valoración se ha preparado un test de 10 preguntas. Cada pregunta puede recibir una puntuación de 1 a 5 estrellas por parte de los usuarios. Queremos un programa que acumule los resultados en una estructura clave-valor anidada y que nos permita calcular estadísticas para cada pregunta y en conjunto.

La estructura será:

- Clave exterior: número de pregunta (1…10).
- Valor exterior: otra estructura clave-valor donde:
  - Clave interior: puntuación (1…5).
  - Valor interior: recuento de usuarios que han dado esa puntuación.

**a)** Declara e inicializa la estructura con valores enteros aleatorios.  
**b)** Permite al usuario solicitar un número de pregunta y mostrar un histograma de las puntuaciones para esa pregunta. Por ejemplo:

```plaintext
Pregunta 3:
1: **
2: *
3: ****
4: **
5: *
```

**c)** Haz que, además del histograma, calcule la puntuación media de la pregunta. Por ejemplo, para la pregunta anterior:

```plaintext
media = (1 * n_resp1 + 2 * n_resp2 + ··· + 5 * n_resp5) / (n_resp1 + n_resp2 + ··· + n_resp5)

donde n_respX es el número de respuestas (asteriscos) de la pregunta X:
  n_resp1 = 2
  n_resp2 = 1
  n_resp3 = 4
  n_resp4 = 2
  n_resp5 = 1
```
