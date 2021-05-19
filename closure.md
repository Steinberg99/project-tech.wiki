# Closure

## Wat is een closure?

Een closure is een combinatie van twee functies waar de ene functie in de andere zit. De binnenste functie heeft dan nog steeds toegang tot de scope van de buitenste functie. Hij heeft natuurlijk ook toegang tot zijn eigen scope. Hier staat een voorbeeld van dit principe.

```js
function outer() {
  var a = 0;
  function inner() {
    a++;
    console.log(a);
  }
  return inner;
}

var X = outer();

X(); //In de console: 1
X(); //In de console: 2
X(); //In de console: 3
```

Wanneer er een instantie wordt gemaakt van deze functie wordt de outer functie uitgevoerd. Deze functie creëert variabele `a` en de inner functie en de en geeft deze inner functie als waarde terug. De variabele `X` is nu dus gelijk aan de inner functie en kan dus met `X()` uitgevoerd worden. Zodra de outer functie geëxecuteerd is zal hij niet langer bestaan. Dit zou betekenen dat zijn variabele `a` en de waarde hiervan verloren gaan.

Dit is echter niet het geval, want hier komt namelijk de closure van de inner function aan de pas. De inner functie slaat namelijk de variabelen uit de scope van de outer functie op in zijn closure zodra deze outer functie geëxecuteerd is. In dit voorbeeld kan de inner function de variabele `a` van de outer functie nog steeds gebruiken. Dit kan dus nog zelfs nadat de outer functie al niet meer bestaat.

Elke keer dat de functie `X()` wordt aangeroepen wordt de waarde van a, die nu in zijn closure staat, met één verhoogd. De waarde van `a` is opgeslagen in de closure van variabele X. In het volgende voorbeeld veranderd deze waarde dus ook niet zodra de functie `Y()` wordt uitgevoerd. Dit komt omdat deze functie nu de waarde van `a` aanpast die is opgeslagen in de closure van variabele Y.

```js
function outer() {
  var a = 0;
  function inner() {
    a++;
    console.log(a);
  }
  return inner;
}

var X = outer();
var Y = outer();

Y(); //In de console: 1

X(); //In de console: 1
X(); //In de console: 2
X(); //In de console: 3
```

Het is ook mogelijk om in de inner functie een variabele aan te maken. Elke keer dat `X()` dan wordt aangeroepen zullen deze variabelen opnieuw aangemaakt worden. Het volgende voorbeeld geeft dus dit resultaat.

```js
function outer() {
  var a = 0;
  function inner() {
    var b = 0;
    a++;
    b++;
    console.log(`a: ${a}, b: ${b}`);
  }
  return inner;
}

var X = outer();
var Y = outer();

X(); //In de console: 'a: 1, b: 1'
X(); //In de console: 'a: 2, b: 1'
X(); //In de console: 'a: 3, b: 1'
```

## Waar zijn closures goed voor?

Met behulp van closures is het mogelijk om privé variabelen te maken die gekoppeld zijn aan de instantie van de inner functie. In het vorige voorbeeld is `X` immers de enige variabele die de variabelen uit zijn voormalige outer functie kan aanpassen. Dit is handig wanneer je bijvoorbeeld een variabele wilt maken die maar door één functie beïnvloed kan worden, oftewel een privé variabele.

## Bronnen

- W3Schools. (z.d.). JavaScript Function Closures. Geraadpleegd op 19 mei 2021, van https://www.w3schools.com/js/js_function_closures.asp
- MDN Web Docs. (2021, april 27). Closures. https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures
- Ram, P. (2019, 29 augustus). A simple guide to help you understand closures in JavaScript. Medium. https://medium.com/@prashantramnyc/javascript-closures-simplified-d0d23fa06ba4
