# Multi-Step Form

**Multi-Step Form** ist eine Umsetzung der [Multi-step-form-Challenge von Frontend Mentor](https://www.frontendmentor.io/challenges/multistep-form-YVAnSdqQBJ): ein vierstufiges Anmeldeformular für ein fiktives Gaming-Abo mit Validierung, Planauswahl, Add-ons und Zusammenfassung. Umgesetzt mit React, React Router und reinem CSS nach Design-Vorlage für Desktop und Mobile.

![Screenshot des Formulars](public/screenshot.png)

---

## Funktionsumfang

### 1. Persönliche Daten (`/step-1`)

- **Filter beim Tippen:** Nicht erlaubte Zeichen landen gar nicht erst im Feld:
   - Name: nur Buchstaben inklusive Umlaute, Leerzeichen und Bindestriche
   - E-Mail: keine Leerzeichen und kein „+“
   - Telefon: nur Ziffern
- **Validierung beim Absenden:** Name, E-Mail-Adresse und Telefonnummer werden als Ganzes geprüft:
   - Name: mindestens 2 Zeichen, kein Bindestrich am Anfang oder Ende, keine doppelten Bindestriche oder Leerzeichen
   - E-Mail: genau ein „@“, davor mindestens ein Zeichen, danach eine Domain mit Punkt (nicht am Anfang oder Ende)
   - Telefon: 6 bis 15 Ziffern
- **Eigene Fehlermeldungen:** Unterscheidung zwischen leerem Feld („This field is required“) und ungültigem Format („Invalid information“).
- **Fehler verschwinden beim Tippen:** Die Meldung eines Feldes wird zurückgesetzt, sobald es bearbeitet wird.

### 2. Plan auswählen (`/step-2`)

- **Drei Pläne:** Arcade, Advanced und Pro.
- **Monatlich oder jährlich:** Ein Umschalter ändert alle Preise und blendet beim Jahresabo „2 months free“ ein.

### 3. Add-ons (`/step-3`)

- **Drei optionale Zusatzleistungen** mit eigenem Checkbox-Design und Preisanzeige passend zur gewählten Abrechnung.

### 4. Zusammenfassung (`/step-4`)

- **Übersicht** über Plan, Add-ons und Gesamtpreis.
- **„Change“** führt direkt zurück zur Planauswahl, alle Eingaben bleiben erhalten.

### 5. Bestätigung (`/success`)

- **Abschlussseite** mit Animation. Danach wird das Formular zurückgesetzt.

### Allgemein

- **Navigation zwischen allen Schritten**, ohne dass Eingaben verloren gehen.
- **Schutz vor übersprungenen Schritten:** Wer Schritt 2 bis 4 direkt über die URL aufruft, ohne Schritt 1 gültig ausgefüllt zu haben, wird zu Schritt 1 weitergeleitet.
- **Fortschrittsanzeige** in der Seitenleiste (Desktop) bzw. oben (Mobile).
- **Responsive Design** von 320 px bis Desktop, nach den Design-Vorlagen der Challenge.
- **Tastaturbedienung:** Alle Elemente sind per Tab erreichbar und haben sichtbare Fokuszustände. Die Pläne sind als Radio-Buttons umgesetzt und lassen sich mit den Pfeiltasten wechseln.

---

## Technische Umsetzung

- **Verschachteltes Routing:** Jeder Schritt hat eine eigene Route. Ein gemeinsames Layout hält den Formularzustand und gibt ihn über `useOutletContext` an die einzelnen Schritte weiter.
- **Preislogik als reine Funktionen:** Plan-, Add-on- und Gesamtpreis werden in `utils/calculateTotal.js` berechnet, getrennt von der Darstellung. Die Preise selbst stehen zentral in `utils/prices.js`.
- **Validierung als reine Funktionen:** Name, E-Mail und Telefonnummer werden in `utils/inputValidation.js` geprüft, getrennt von der Darstellung. Der Zeichenfilter beim Tippen sitzt direkt in der Eingabekomponente.
- **Unit-Tests mit Jest:** 39 Tests prüfen Preisberechnung und Eingabevalidierung, inklusive Randfällen wie unbekannten Plänen, fehlender Abrechnungsart oder den Längengrenzen der Telefonnummer.
- **Barrierefreie Eingabeelemente:** Eigene Optik für Karten, Checkboxen und Umschalter, darunter aber native `input`-Elemente. So bleiben Tastaturbedienung und Screenreader-Unterstützung erhalten.
- **Prop-Validierung** mit PropTypes.

---

## Tech-Stack

- **Framework:** React
- **Build-Tool:** Vite
- **Routing:** React Router
- **Animationen:** Motion (`motion/react`)
- **Tests:** Jest mit Babel
- **Styling:** CSS mit Custom Properties, Flexbox und Media Queries
- **Deployment:** Netlify

---

## Projektstruktur

```text
multi-step-form/
├── assets/fonts/                 # Ubuntu (Regular, Medium, Bold)
├── design/                       # Design-Vorlagen der Challenge
├── public/                       # Icons, Hintergründe, Netlify _redirects
├── src/
│   ├── components/
│   │   ├── AddonButton.jsx       # Add-on-Karte mit Checkbox
│   │   ├── Heading.jsx           # Überschrift und Untertitel eines Schritts
│   │   ├── InfoInput.jsx         # Eingabefeld mit Label, Zeichenfilter und Fehlermeldung
│   │   ├── LayoutStep.jsx        # Einzelner Schritt der Fortschrittsanzeige
│   │   ├── LayoutStepList.jsx    # Fortschrittsanzeige
│   │   ├── NavigationButtons.jsx # „Go Back“ / „Next Step“ / „Confirm“
│   │   └── PlanButton.jsx        # Plan-Karte als Radio-Button
│   ├── hooks/
│   │   └── useGetPriceString.js  # Formatiert Preise für die Anzeige
│   ├── pages/
│   │   ├── Layout.jsx            # Formularzustand und Seitenrahmen
│   │   ├── Page0.jsx             # Startseite mit Link zur Challenge
│   │   ├── Page1.jsx – Page4.jsx # Die vier Formularschritte
│   │   └── Page5.jsx             # Bestätigung
│   ├── utils/
│   │   ├── calculateTotal.js     # Preisberechnung
│   │   ├── calculateTotal.test.js
│   │   ├── inputValidation.js    # Prüfung von Name, E-Mail und Telefon
│   │   ├── inputValidation.test.js
│   │   └── prices.js             # Preistabelle
│   ├── App.jsx                   # Routing
│   └── main.jsx                  # Einstiegspunkt
├── index.html
├── package.json
└── vite.config.js
```

---

## Installation & Lokale Entwicklung

### Voraussetzungen

- Node.js (Version 20 oder neuer)
- npm

### Schritte

1. **Abhängigkeiten installieren:**

   ```bash
   npm install
   ```

2. **Entwicklungsserver starten:**

   ```bash
   npm run dev
   ```

   Die Anwendung ist anschließend lokal (sowie im lokalen Netzwerk via `--host`) erreichbar.

3. **Tests ausführen:**

   ```bash
   npm test
   ```

4. **Produktions-Build erstellen:**

   ```bash
   npm run build
   ```

   Erzeugt das optimierte Bundle im Ordner `dist/`.

5. **Code-Qualität prüfen (ESLint):**

   ```bash
   npm run lint
   ```
