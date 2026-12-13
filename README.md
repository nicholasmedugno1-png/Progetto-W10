# Weather App (`progetto-w10`)

Applicazione web meteo sviluppata con **React**, **Vite** e **React-Bootstrap**, collegata alle API di **OpenWeatherMap**. Permette di cercare qualsiasi città, consultare le condizioni meteo attuali e le previsioni sui prossimi 5 giorni, visualizzare grafici sull'andamento meteo, salvare le località preferite e cambiare tema tra modalità scura e chiara.

## Funzionalità principali

* **Ricerca città e navigazione dinamica**: barra di ricerca integrata nell'header (`MyHeader` / `SearchBar`) con navigazione verso la rotta dedicata `/city/:cityName` e pagina di fallback (`MyErrorUrl`) per URL non validi.

* **Meteo attuale e previsioni a 5 giorni**: visualizzazione dei parametri principali (temperatura, percepita, umidità, vento, probabilità di precipitazioni) e andamento giornaliero (`WeatherLayout`, `WeatherSection`, `MyCard`, `NextFiveDay`).

* **Grafici e dettagli meteo**: rappresentazione grafica dei dati tramite **Recharts** (`Grafic`) e pannello laterale informativo (`WeatherSidebar`).

* **Gestione preferiti con persistenza**: salvataggio e rimozione delle città preferite tramite custom hook (`SaveMyPreferit.js`) con sincronizzazione su `localStorage`.

* **Sfondi dinamici e tema Dark/Light**:

  * Cambio tema globale (`dark` / `light`) gestito tramite `data-bs-theme` di Bootstrap.

  * Sfondi meteo in formato `.avif` (`public/img/bgWeather/`) selezionati automaticamente in base alle condizioni atmosferiche (`Clear`, `Clouds`, `Drizzle`, `Fog`, `Mist`, `Rain`, `Snow`, `Thunderstorm`) tramite `MyBackgrounds.js`.

## Architettura e Fetch Centralizzata (`weatherApi.js`)

Tutte le richieste verso OpenWeatherMap passano attraverso la funzione centralizzata `fetchWeather(endpoint)` definita in `src/api/weatherApi.js`, evitando duplicazioni nei componenti:

* **URL base e configurazione automatica**: costruisce l'endpoint completo partendo da `https://api.openweathermap.org/data/2.5` e aggiunge automaticamente `appid`, unità metriche (`units=metric`) e lingua italiana (`lang=it`).

* **Gestione intelligente dei query parameters**: verifica se l'endpoint passato contiene già `?` per decidere se concatenare i parametri con `&` oppure `?`.

* **Validazione chiave API**: controlla subito la presenza di `import.meta.env.VITE_OPENWEATHER_API_KEY`, sollevando un errore esplicito se mancante.

* **Gestione centralizzata degli errori HTTP**: intercetta le risposte non valide (`!res.ok`) ed estrae il messaggio restituito dall'API (es. città non trovata) o lo status HTTP, permettendo ai componenti UI di mostrare stati di errore coerenti (`MyErrorSearch`).

```
// Esempio di utilizzo nei componenti
const current = await fetchWeather(`/weather?q=${encodeURIComponent(city)}`);
const forecast = await fetchWeather(`/forecast?q=${encodeURIComponent(city)}`);

```

## Flusso dei dati e gestione dello stato (`App.jsx`)

* **Routing**: gestito tramite `react-router` con tre percorsi principali: `/` (`HomePage`), `/city/:cityName` (`WeatherLayout`) e `*` (`MyErrorUrl`).

* **State lifting e callback**: `App.jsx` mantiene lo stato condiviso della città selezionata (`selectedCity`), i dati meteo correnti (`weatherData`), la probabilità di precipitazione (`popPercent`) e il tema (`theme`), passando callback memorizzate con `useCallback` (`handleSelectCity`, `handleWeatherChange`, `toggleTheme`) ai componenti figli.

* **Persistenza preferiti**: il custom hook `SaveMyPreferit` gestisce l'array `favorites` e la funzione `toggleFavorite` (controllo case-insensitive per evitare duplicati), salvando automaticamente ogni aggiornamento in `localStorage` dentro un blocco `try/catch` non bloccante.

## Tecnologie utilizzate

* **Frontend**: React 19, React DOM, React Router

* **UI & Styling**: Bootstrap 5, React-Bootstrap, React Icons, CSS custom

* **Grafici**: Recharts

* **Build Tool & Linter**: Vite, Oxlint

* **API**: OpenWeatherMap REST API (`https://api.openweathermap.org/data/2.5`)

## Struttura del progetto

```
├── index.html
├── package.json
├── public/
│   └── img/
│       └── bgWeather/          # Sfondi .avif per le diverse condizioni meteo
└── src/
    ├── api/
    │   └── weatherApi.js       # Client fetch centralizzato per OpenWeatherMap
    ├── components/
    │   ├── fixedComponent/
    │   │   ├── MyDate.jsx
    │   │   ├── MyErrorSearch.jsx
    │   │   ├── MyErrorUrl.jsx
    │   │   ├── MyHeader.jsx
    │   │   ├── MyNav.jsx
    │   │   └── SearchBar.jsx
    │   ├── FavoriteButton.jsx
    │   ├── Grafic.jsx
    │   ├── MyCard.jsx
    │   ├── NextFiveDay.jsx
    │   └── WeatherSidebar.jsx
    ├── myFunction/
    │   ├── MyBackgrounds.js    # Selezione sfondo in base al meteo
    │   └── SaveMyPreferit.js   # Hook per gestione preferiti in localStorage
    ├── pages/
    │   ├── HomePage.jsx
    │   ├── WeatherLayout.jsx
    │   └── WeatherSection.jsx
    ├── App.jsx                 # Gestione rotte, tema e stato condiviso
    ├── App.css
    ├── index.css
    └── main.jsx

```

## Installazione e avvio in locale

1. **Clona il repository**

   ```
   git clone <URL-DEL-REPOSITORY>
   cd progetto-w10
   
   ```

2. **Installa le dipendenze**

   ```
   npm install
   
   ```

3. **Configura la chiave API di OpenWeatherMap**
   Crea un file `.env` nella root del progetto e inserisci la tua API key:

   ```
   VITE_OPENWEATHER_API_KEY=la_tua_chiave_api_openweathermap
   
   ```

4. **Avvia il server di sviluppo**

   ```
   npm run dev
   
   ```

## Script disponibili

* `npm run dev` — Avvia l'ambiente di sviluppo con Vite

* `npm run build` — Genera la build di produzione

* `npm run preview` — Avvia l'anteprima locale della build di produzione

* `npm run lint` — Esegue il controllo del codice con Oxlint