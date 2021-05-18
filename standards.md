# Coding Standards

Tijdens het coderen is het voor de developer het belangrijkste dat zijn code goed door de computer wordt geïnterpreteerd. Het is echter even belangrijk hoe zijn code door andere developers geïnterpreteerd zal worden. Wanneer een team samen aan een project werk zullen ze immers in contact komen met elkaars code. Dit zal ongetwijfeld in het team onderdeel van dit project ook voorkomen. Ik heb vijf regels van de [clean code JavaScript](https://github.com/ryanmcdermott/clean-code-javascript#function-names-should-say-what-they-do) GitHub pagina zelf toegepast in mijn code om deze leesbaarder te maken.

## Refactoring

### 1. Avoid Metal Mapping

Het expliciet benoemen van variabelen is beter dan de variabelen impliciet houden. Met behulp van deze regel heb ik in mijn code het volgende aangepast.

Onduidelijke code:

```JavaScript
dogeVibesList.addEventListener('click', e => {
  if (e.target.tagName == 'INPUT') {
    enableSubmitButton();
  }
});
```

Duidelijke code:

```JavaScript
dogeVibesList.addEventListener('click', event => {
  if (event.target.tagName == 'INPUT') {
    enableSubmitButton();
  }
});
```

Ik heb dit veranderd in al de event listeners in mijn search.js bestand.

### 2. Don't add unneeded context

Wanneer het object naam al iets vertelt over zijn context hoeft dit niet in de naam van de variabelen herhaald te worden. In mijn server.js bestand heb ik aan de hand van deze regel het volgende aangepast.

Onduidelijke code:

```js
const locations = [
  {
    name: "Het Amsterdamse Bos",
    location_distance: "400m",
    location_type: "forest",
  },
  {
    name: "Super cool meer",
    location_distance: "700m",
    location_type: "lake",
  },
];
```

Duidelijke code:

```js
const locations = [
  {
    name: "Het Amsterdamse Bos",
    distance: "400m",
    type: "forest",
  },
  {
    name: "Super cool meer",
    distance: "700m",
    type: "lake",
  },
];
```

### 3. Function names should say what they do

De namen van functies moeten goed weergeven wat ze doen. In mijn search.js bestand heb ik een functie gemaakt die controleert of minimaal één checkbox in een lijst van checkboxes is aangevinkt. Deze naam heb ik met behulp van deze regel gecorrigeerd.

Onduidelijke code:

```js
function oneChecked(list) {
  for (let i = 0; i < list.length; i++) {
    if (list[i].firstElementChild.checked) {
      return true;
    }
  }
  return false;
}
```

Duidelijke code:

```js
function isOneBoxChecked(list) {
  for (let i = 0; i < list.length; i++) {
    if (list[i].firstElementChild.checked) {
      return true;
    }
  }
  return false;
}
```

### 4. Avoid negative conditionals

Negatie condities zijn moeilijker om te lezen en begrijpen dan positive condities. Aan de hand van deze regel heb ik in mijn search.js bestand het volgende aangepast.

Onduidelijke code:

```js
function enableSubmitButton() {
  if (
    ageSlider.value == 0 ||
    !isOneBoxChecked(dogeVibes) ||
    !isOneBoxChecked(locationTypes) ||
    !isOneBoxChecked(locations)
  ) {
    submitButton.disabled = true;
  } else {
    submitButton.disabled = false;
  }
}
```

Duidelijke code:

```js
function enableSubmitButton() {
  if (
    ageSlider.value != 0 &&
    isOneBoxChecked(dogeVibes) &&
    isOneBoxChecked(locationTypes) &&
    isOneBoxChecked(locations)
  ) {
    submitButton.disabled = false;
  } else {
    submitButton.disabled = true;
  }
}
```

### 5. Encapsulate conditionals

Wanneer een conditie uit meerdere condities bestaat moet hij in een functie worden verwerkt. In mijn search.js bestand heeft het toepassen van deze regel het volgende veranderd.

Onduidelijke code:

```js
function enableSubmitButton() {
  if (
    ageSlider.value != 0 &&
    isOneBoxChecked(dogeVibes) &&
    isOneBoxChecked(locationTypes) &&
    isOneBoxChecked(locations)
  ) {
    submitButton.disabled = false;
  } else {
    submitButton.disabled = true;
  }
}
```

Duidelijke code:

```js
function enableSubmitButton() {
  shouldSubmitButtonBeEnabled() ?
    submitButton.disabled = false :
    submitButton.disabled = true;
  }
}

function shouldSubmitButtonBeEnabled() {
  return (
    ageSlider.value != 0 &&
    isOneBoxChecked(dogeVibes) &&
    isOneBoxChecked(locationTypes) &&
    isOneBoxChecked(locations)
  );
}
```

## Bronnen

- McDermott, R. (z.d.). Clean code JavaScript. GitHub. Geraadpleegd op 18 mei 2021, van https://github.com/ryanmcdermott/clean-code-javascript
