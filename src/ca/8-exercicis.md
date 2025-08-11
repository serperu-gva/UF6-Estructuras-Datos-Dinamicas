# Exercicis

## Exercicis - Estructures associatives

### Exercici H1

**a)** Demana una frase per teclat i emmagatzema cada paraula en un vector.  
**b)** Guarda cada paraula en una estructura associativa, on la clau siga la paraula i el valor siga el recompte.  
**c)** Mostra les paraules i el nombre de repeticions.  
**d)** Mostra quina paraula és la que més es repeteix.  

### Exercici H2

Construeix un traductor bàsic de paraules individuals.

**a)** Emmagatzema una llista de traduccions en una estructura clau-valor on la clau és una paraula en una llengua i el valor és la seua traducció en altra llengua. Afig, almenys, 5 elements clau-valor per teclat.  
**b)** Permet a l'usuari introduir una paraula i que el programa mostre la traducció. Si no està en el diccionari, ho indica.  
**c)** Permet afegir una nova traducció al diccionari durant l'execució del programa.  
**d)** Modifica el programa per a mostrar un menú que permetrà a l'usuari triar entre buscar una paraula al diccionari, afegir una nova paraula o acabar el programa.  
**e)** Afig una nova opció per a mostrar totes les paraules del diccionari.  

### Exercici H3

**a)** Permet afegir parelles "nom - número de telèfon" en una estructura clau-valor. Es podran afegir fins que l'usuari introduisca la cadena "fi" com a nom.  
**b)** Permet consultar el número de telèfon d'un nom donat.  
**c)** Permet esborrar un contacte donat el seu nom.  
**d)** Modifica el programa de forma que es mostre un menú que permeta triar a entre: afegir un nou contacte, esborrar-ne donat el nom i consultar el telèfon donat el nom.  

### Exercici H4

Un petit magatzem vol informatitzar el sistema de vendes i l'inventari. Cada producte es representa amb un nom, un preu unitari i una quantitat en estoc. A més, es vol dur un registre de quantes unitats s'han venut de cada producte.

**a)** Crea una estructura clau-valor on cada clau siga el nom d'un producte i el valor siga un vector amb el preu unitari i estoc.  
**b)** Emplena l'estructura amb 5 productes diferents, introduint per teclat tots els valors.  
**c)** Permet afegir un producte més, introduint per teclat el nom i el preu unitari, i amb estoc inicial de 100.  
**d)** Permet realitzar vendes: demana nom i quantitat, comprova si hi ha en estoc i actualitza els valors.  
**e)** Crea un menú que permeta a l'usuari triar entre afegir un producte, realitzar una venda o acabar el programa.  
**f)** Afig una nova opció al menú per a mostrar l'estat actual de l'estoc.  

### Exercici H5

En una plataforma de valoració s'ha preparat un test de 10 preguntes. Cada pregunta pot rebre una puntuació de 1 a 5 estrelles per part dels usuaris. Volem un programa que acumule els resultats en una estructura clau-valor niada, i que ens permeta calcular estadístiques per a cada pregunta i en conjunt.

La estructura serà:

- Clau exterior: número de pregunta (1…10)
- Valor exterior: una altra estructura clau-valor on
  - Clau interior: puntuació (1…5)
  - Valor interior: recompte d'usuaris que han donat eixa puntuació

**a)** Declara i inicialitza l'estructura amb valors enters aleatoris.  
**b)** Permet a l'usuari demanar un número de pregunta, i mostrar un histograma de les puntuacions per a eixa pregunta. Per exemple:  

```plaintext
Pregunta 3:
1: **
2: *
3: ****
4: **
5: *
```

**c)** Fes que, a més de l'histograma, calcule la puntuació mitjana de la pregunta. Per exemple, per a la pregunta anterior:  

```plaintext
mitjana = (1 * n_resp1 + 2 * n_resp2 + ··· + 5 * n_resp5) / (n_resp1 + n_resp2 + ··· + n_resp5)

on n_respX és el número de respostes (asteriscs) de la pregunta X:
  n_resp1 = 2
  n_resp2 = 1
  n_resp3 = 4
  n_resp4 = 2
  n_resp5 = 1
```

## Exercicis - Llistats

### Exercici L1

**a)** Demana valors enters a l'usuari fins que escriga un valor negatiu. Guarda'ls en una llista.  
**b)** Mostra la llista completa.  
**c)** Mostra quants valors hi ha i la suma total.  
**d)** Mostra només els valors parells.  
**e)** Mostra només els valors imparells.  
**f)** Permet a l'usuari demanar una posició (es demanarà fins que trie una correcta) i elimina el valor del llistat en eixa posició.  

### Exercici L2

**a)** Crea una llista amb noms d'alumnes. L'usuari va afegint noms fins que escriu "fi".  
**b)** Mostra el nombre d'alumnes i els seus noms en l'ordre original.  
**c)** Mostra els noms ordenats alfabèticament.  
**d)** Permet buscar un nom i indicar si està en la llista.  
**e)** Modifica el programa per a mostrar un menú amb les següents opcions:  

- Mostrar els alumnes ordenats alfabèticament.
- Buscar un alumne i, si existeix, indicar la posició.
- Afegir un alumne (si no es troba ja al llistat).
- Eliminar un alumne (si existeix).

### Exercici L3

S'han recollit les temperatures màximes de cada dia durant un mes. Es volen analitzar.

**a)** Emmagatzema 30 valors en una llista (números aleatoris entre 15 i 20, per exemple). Mostra el llistat dels dies junt amb la seua temperatura.  
**b)** Mostra la mitjana mensual, i també els dies amb temperatura superior a la mitjana.  
**c)** Mostra la longitud de la seqüència més llarga de dies seguits amb temperatures superiors a 30 °C.  

### Exercici L4

S'ha recollit el temps (en segons) que cada usuari ha tardat en respondre una enquesta. Es volen detectar patrons i casos sospitosos.

**a)** Genera un llistat de temps per a cada usuari amb números aleatoris entre 1 i 100. Mostra els temps i la mitjana.  
**b)** Mostra quins usuaris (indicant les posicions) han respost en menys de 10 segons (possibles bots). Per exemple:  

```plaintext
Els usuaris que han respost en menys de 10 segons són: 3, 6, 15, 27,
```

**c)** Mostra el percentatge d'usuaris que han tardat entre 20 i 60 segons.  

### Exercici L5

S'està celebrant un torneig d'escacs i es registren els resultats de les partides entre participants. Cada resultat indica el nom del guanyador i del perdedor.

**a)** Introdueix en un llistat els resultats de les partides. Cada posició del llistat indica una partida, i ha d'haver dos valors (guanyador, perdedor). Usa un vector per a emmagatzemar els dos valors en cada posició del llistat.  
**b)** Mostra la llista de jugadors únics que han participat (sense repetir).  
**c)** Mostra el nombre total de victòries per a cada jugador.  

---


<!--

## 4. HashMap

## 4.1. HashMap - Nivell A

1. Implementa un per gestionar les puntuacions dels jugadors. L'usuari ha d'afegir nous jugadors i les seues puntuacions, i també mostrar les puntuacions actuals.
2. Crea un programa per emmagatzemar paraules en anglès i les seues traduccions. L'usuari ha d'afegir noves paraules i obtindre les seues traduccions.

## 4.2. HashMap - Nivell B

3. Crea un programa en Java que permeta gestionar l'inventari d'una botiga. El programa hauria de ser capaç d'emmagatzemar el preu unitari i la quantitat disponible de diferents productes utilitzant un HashMap. L'usuari haurà de poder afegir nous productes, especificant el nom, preu unitari i la quantitat disponible. A més, el programa haurà de permetre mostrar l'inventari, mostrant per a cada producte la seua quantitat, preu unitari i el total acumulat de cada tipus de producte..
4. Escriu un programa en Java que facilite la gestió de les despeses en diferents categories. Utilitza un HashMap per emmagatzemar el preu unitari i la quantitat gastada per a cada categoria de despesa. L'usuari haurà de poder afegir noves despeses especificant la categoria, preu unitari i quantitat gastada. El programa també ha de permetre mostrar les despeses, indicant per a cada categoria la quantitat gastada, el preu unitari i el total acumulat de cada tipus de despesa.

## 5. ArrayList

## 5.1. ArrayList - Nivell A

1. Desenvolupa un programa que permeta als usuaris afegir comandes a una llista mitjançant un menú interactiu. Les comandes poden ser qualsevol text, des de tasques fins a productes d'una botiga. Després, mostra la llista completa de comandes.
2. Implementa un programa que mostre un menú on l'usuari pot gestionar una agenda de contactes. L'usuari pot afegir nous contactes (nom i número de telèfon) i mostrar la llista completa de contactes emmagatzemats en un ArrayList.
3. Crea un programa que utilitze un ArrayList per emmagatzemar nombres enters. L'usuari ha de poder afegir tants nombres com vullga. Després, calcula i mostra la mitjana dels nombres que ocupen posicions parelles a la llista.

## 5.2. ArrayList - Nivell B

4. Escriu un programa que utilitze un ArrayList per emmagatzemar una sèrie de paraules. L'usuari ha de poder afegir paraules a la llista. Després, elimina les paraules repetides i mostra la llista sense duplicats.
5. Implementa un programa que inverteix l'ordre dels elements d'un ArrayList. L'usuari pot afegir tants nombres com vullga, i el programa ha de mostrar la llista en l'ordre invers.
-->