# 2. La classe Queue

Una Queue és un tipus de col·lecció en Java que ens permet emmagatzemar dades seguint l’ordre FIFO (First In, First Out), és a dir, el primer que entra és el primer que ix.

Les cues són molt útils quan volem gestionar elements en ordre d’arribada, com per exemple una cua de persones esperant el seu torn.

Per exemple, podem crear una cua per a emmagatzemar els noms de persones que esperen:

::: tabs
== Java
```Java
Queue<String> cua = new LinkedList<>();
:::

Ací declarem una Queue de tipus String, que farà servir una LinkedList internament per a guardar els elements.

Per a afegir dades a la cua fem servir el mètode add:

::: Java
``` Java
cua.add("Josep");
cua.add("Maria");
cua.add("Pere");
```
:::

Ara hem afegit a Josep, Maria i Pere a la cua, en eixe ordre.

Per a obtindre o traure un element de la cua, utilitzem el mètode poll (lleva i retorna el primer element):

::: tabs
== Java
``` Java
String primer = cua.poll(); // primer = "Josep"
```
:::

També podem mirar el primer element sense llevar-lo amb peek:

::: tabs
== Java

```Java
String seguent = cua.peek(); // seguent = "Maria"
```
:::

El exemple complet podria ser el següent:

::: tabs
== Java

```Java

// Importem les llibreries necessàries
import java.util.LinkedList;
import java.util.Queue;

public class ExempleQueue {
  public static void main(String[] args) {

    // Creem la cua
    Queue<String> cua = new LinkedList<>();

    // Afegim elements
    cua.add("Josep");
    cua.add("Maria");
    cua.add("Pere");

    // Consultem el primer sense llevar-lo
    System.out.println("Primer de la cua: " + cua.peek());

    // Traiem elements un per un
    while (!cua.isEmpty()) {
      String persona = cua.poll();
      System.out.println("Servint: " + persona);
    }

    // Comprovem si la cua està buida
    System.out.println("Cua buida? " + cua.isEmpty());
  }
}
```