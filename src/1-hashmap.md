# 4. Diccionarios o Mapas (HashMap)

Un **diccionario** o **mapa** es una estructura de datos que permite almacenar información en **parejas clave-valor**.  
A diferencia de una lista, donde los elementos tienen una posición numérica (índice), aquí cada valor se identifica con una **clave única**.

En Java, esta estructura se conoce como **HashMap**, pero en otros lenguajes recibe nombres como:
- **Dictionary** (C#, Python)
- **Map** (C++, Kotlin, JavaScript)
- **Array asociativo** (PHP)

## Concepto general
- Cada elemento está formado por una **clave** y un **valor**.
- Las claves no pueden repetirse.
- Los valores pueden ser de cualquier tipo (texto, número, objeto, etc.).
- Las operaciones de búsqueda por clave son muy rápidas.

## Operaciones básicas (aplicables a cualquier lenguaje)

| Operación | Descripción |
|-----------|-------------|
| **put / set / insert** | Añade una nueva pareja clave-valor |
| **get / access** | Devuelve el valor asociado a una clave |
| **remove / delete** | Elimina una pareja clave-valor |
| **containsKey / in** | Comprueba si existe una clave |
| **keySet / keys** | Devuelve todas las claves |
| **values** | Devuelve todos los valores |

---

Por ejemplo, podemos crear un HashMap para almacenar el nombre y la edad de una persona:

::: tabs
== Java

```java
HashMap<String, Integer> persona = new HashMap<>();
```

:::

Aquí declaramos un mapa que tendrá cadenas (`String`) como claves y enteros (`Integer`) como valores.

Para añadir datos al HashMap utilizamos el método `put`:

::: tabs
== Java

```java
persona.put("Josep", 30); 
persona.put("Maria", 25);
```

:::

Ahora hemos añadido los datos de Josep (30 años) y Maria (25 años) al mapa, utilizando sus nombres como clave.

Obtenemos un valor dada su clave:

::: tabs
== Java

```java
int edadMaria = persona.get("Maria"); //edadMaria = 25
```

:::

Veremos que es muy rápido y fácil acceder a los valores a partir de la clave.

Para recorrer el mapa se puede utilizar un **bucle foreach** que itera directamente sobre las **entradas** del mapa.

::: tabs
== Java

- Cada entrada (Entry) contiene una clave y el valor asociado.
- Esto se consigue con el método `entrySet()`, que devuelve un conjunto (`Set`) de objetos `Map.Entry`.
Cada `Map.Entry` representa una pareja clave-valor dentro del mapa.

```java
for (Map.Entry<Clave, Valor> entrada : mapa.entrySet()) {
    // Accedemos a la clave y al valor
    Clave clave = entrada.getKey();
    Valor valor = entrada.getValue();

    // Realizamos alguna acción con ellos
    System.out.println(clave + " -> " + valor);
}
```
:::

El ejemplo completo podría ser el siguiente:

## Ejemplos

::: tabs
== Java

```java
// Importamos la librería para poder utilizar HashMap
import java.util.HashMap;
// Importamos la librería para poder utilizar HashMap
import java.util.HashMap;
import java.util.Map;

public class EjemploHashMap {
  public static void main(String[] args) {

    // Creamos un HashMap con claves String y valores Integer
    HashMap<String, Integer> persona = new HashMap<>();

    // Añadimos parejas clave-valor
    persona.put("Josep", 30);
    persona.put("Maria", 25);

    // Accedemos a un valor mediante su clave
    int edadMaria = persona.get("Maria");
    System.out.println("Edad de Maria: " + edadMaria);

    // 🔹 Recorrido con entrySet()
    for (Map.Entry<String, Integer> entrada : persona.entrySet()) {
      String clave = entrada.getKey();
      int valor = entrada.getValue();
      System.out.println(clave + " - " + valor);
    }

    // Eliminamos un elemento
    persona.remove("Josep");

    // Comprobamos si una clave existe
    System.out.println("¿Contiene Maria? " + persona.containsKey("Maria"));
  }
}
```