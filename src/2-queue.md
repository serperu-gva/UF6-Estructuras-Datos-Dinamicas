# 2. Colas (Queue)

Una **cola (Queue)** es una estructura de datos muy utilizada en programación y presente en casi todos los lenguajes.  
Su funcionamiento se basa en el principio **FIFO (First In, First Out)**, es decir: **el primer elemento que entra es el primero que sale**.

## Concepto general
- Una **cola** es como una fila de personas esperando su turno: la primera que llega es la primera que será atendida.
- Se puede utilizar para:
  - Gestionar peticiones en orden de llegada.
  - Almacenar tareas pendientes.
  - Simular procesos (por ejemplo, una cola de impresión o una cola de mensajes).

## Operaciones básicas (aplicables a cualquier lenguaje)

| Operación | Descripción |
|-----------|-------------|
| **enqueue / add / push** | Añade un elemento al final de la cola |
| **dequeue / poll / remove** | Quita y devuelve el primer elemento |
| **peek / front / first** | Muestra el primer elemento sin quitarlo |
| **isEmpty** | Comprueba si la cola está vacía |

---

## Ejemplos

Podemos crear una cola para almacenar los nombres de las personas que esperan:

::: tabs
== Java

```Java
Queue<String> cola = new LinkedList<>();
```
:::

Aquí declaramos una `Queue` de tipo `String`, que utilizará una `LinkedList` internamente para guardar los elementos.

Para añadir datos a la cola utilizamos el método `add`:

::: tabs
== Java

```Java
cola.add("Josep");
cola.add("Maria");
cola.add("Pere");
```
:::

Ahora hemos añadido a Josep, Maria y Pere a la cola, en ese orden.

Obtener o extraer un elemento de la cola (quita y devuelve el primer elemento):

::: tabs
== Java

```Java
String primero = cola.poll(); // primero = "Josep"
```
:::

También podemos consultar el primer elemento sin quitarlo:

::: tabs
== Java

```Java
String siguiente = cola.peek(); // siguiente = "Maria"
```
:::

El ejemplo completo podría ser el siguiente:

::: tabs
== Java

```Java

// Importamos las librerías necesarias
import java.util.LinkedList;
import java.util.Queue;

public class EjemploQueue {
  public static void main(String[] args) {

    // Creamos la cola
    Queue<String> cola = new LinkedList<>();

    // Añadimos elementos
    cola.add("Josep");
    cola.add("Maria");
    cola.add("Pere");

    // Consultamos el primero sin quitarlo
    System.out.println("Primero de la cola: " + cola.peek());

    // Extraemos elementos uno por uno
    while (!cola.isEmpty()) {
      String persona = cola.poll();
      System.out.println("Atendiendo: " + persona);
    }

    // Comprobamos si la cola está vacía
    System.out.println("¿Cola vacía? " + cola.isEmpty());
  }
}
```