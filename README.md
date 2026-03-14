## Weather Forecast App (WeatherProject)

A responsive weather dashboard built with **React**, **Vite**, and **Chakra UI** that lets you search for any city and view both **current conditions** and a **7‑day forecast** using the Visual Crossing Weather API.

### ✨ Key Features

- **City-based weather search**
  - User can type a city name and fetch live weather data.
  - Input validation prevents empty searches and shows friendly errors like **"Enter City Name"** or **"City not found"**.
- **Current conditions panel**
  - Shows temperature, feels-like temperature, condition text, humidity, pressure, wind speed, precipitation probability, sunrise and sunset.
  - Displays a **dynamic weather icon** based on the API’s `icon` value (e.g. clear-day, clear-night, cloudy, rain).
- **7-day forecast cards**
  - Cards for upcoming days with **min/max temperatures**, condition text, and condition icon.
  - Each card formats the date into **Day, Date, Month** using JavaScript `Date` APIs.
- **Responsive layout (mobile + desktop)**
  - Built entirely with **Chakra UI’s responsive props**.
  - Layout automatically switches between **row** and **column** directions based on screen size.
  - Font sizes, paddings, and spacings scale smoothly from small to large screens.
- **Loading skeletons**
  - While fetching data, the UI shows **skeleton placeholders** for the main content and forecast cards to improve perceived performance.
- **Clean theming and design**
  - Uses a full-screen **background image** (`sunset1.png`) for a visual weather feel.
  - Accent color `#ff6a5b` applied consistently for buttons, borders, and branding.

---

### 🧱 Project Structure (Core Files)

- `src/main.jsx`
  - Entry point that wraps the app with Chakra’s custom `Provider` from `src/components/ui/provider`.
- `src/App.jsx`
  - Top-level component that:
    - Manages all major pieces of state:
      - `UserInput`, `Searched`, `Error`, `isLoading`.
      - `Conditions` (current conditions: temp, humidity, feelslike, etc.).
      - `DaysData` (resolved address, description, days array, etc.).
      - `DayDates` (formatted day, month, date for the main banner).
    - Calls the **API helper** and processes the data.
    - Renders:
      - `Header`
      - Initial “Weather Forecast” hero section + search bar
      - Skeleton loading UI
      - `BottonSection` (main detailed layout) after a search.
- `src/components/Header.jsx`
  - Top navigation bar with:
    - App logo **SYNOPTIC**.
    - Current location display **“Weather in {city}”** with an icon when searched.
    - Header search input + Search button (active when results are already shown).
    - Responsive `M≡NU` label on the right.
- `src/components/BottonSection.jsx`
  - Main lower section with:
    - Left column: weather icon + sunrise/sunset times.
    - Middle column: current date, big temperature, feels-like, condition text.
    - Right column: **“More Details”** list (wind speed, humidity, pressure, precipitation probability).
    - Bottom: horizontal/vertical list of `Temp` cards for the daily forecast.
- `src/components/Temp.jsx`
  - Individual forecast card displaying:
    - Day name (e.g. Monday).
    - Date + month.
    - Min and max temperatures.
    - Daily condition icon and text.
- `src/components/ApiCall.js`
  - Encapsulated API logic for Visual Crossing Weather API.

---

### 🌐 Weather API Integration

- **Endpoint**
  - Uses **Visual Crossing Weather API** `timeline` endpoint:
    - `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/{location}`
- **Query parameters**
  - `unitGroup=metric` – temperatures in Celsius.
  - `contentType=json` – JSON response.
  - `include=days,current` – returns both **daily data** and **current conditions**.
  - `key=<YOUR_API_KEY>` – API key (currently hardcoded in `ApiCall.js`).
- **Helper function: `fetchWeatherData(location)`** (`src/components/ApiCall.js`)
  - Builds the URL with the above params.
  - Uses the **Fetch API**:
    - `const response = await fetch(url);`
    - `const data = await response.json();`
  - If `response.ok` is false, throws a descriptive error using `data?.message` or a fallback.
  - Returns the parsed `data` object for use in `App.jsx`.

---

### 🔧 Core Methods and Logic (Highlighted)

- **`Getdata` in `App.jsx` (data fetch + validation)**
  - Handles the entire fetch lifecycle:
    - Sets `isLoading` to `true`.
    - Adds a 1-second artificial `sleep` for smoother skeleton display:
      - `const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));`
    - Validates input:
      - If `UserInput` is empty after `trim()`, sets `Error` to `"Enter City Name"` and exits.
    - Calls `fetchWeatherData(UserInput)` from `ApiCall.js`.
    - Validates API response:
      - Checks for `resolvedAddress`. If missing, sets error `"City not found"`.
    - On success, calls **`setdata(ApiData)`** to map the API response into local state.
    - Handles errors in a `try/catch/finally` block and always resets `isLoading` at the end.

- **`setdata(ApiData)` in `App.jsx` (state mapping)**
  - Normalizes and stores:
    - **DaysData**:
      - `Name` (resolved address).
      - `ApiDate`, `Text`, `cloudIcon`, `tempmin`, `tempmax`, `ApiDay` (array of `days`), `condition`.
    - **Conditions** (current conditions):
      - `Condition`, `dateTime`, `humidity`, `feelslike`, `icon`, `pressure`, `sunrise`, `sunset`, `temp`, `precipprob`, `windspeed`.
  - Calls **`getdates(ApiData.days[0].datetime)`** to format the main banner date.

- **`getdates(Apidate)` in `App.jsx` (date formatting)**
  - Uses JavaScript `Date` and `toLocaleDateString` for friendly text:
    - Extracts day number with `getDate()`.
    - Gets weekday name with `{ weekday: "long" }`.
    - Gets month name with `{ month: "long" }`.
  - Updates `DayDates` with `Day`, `Month`, and `Date`.
  - Clears the input with `setUserInput("")` for a fresh feel after each search.

- **`ChangeInput` in `App.jsx`**
  - Toggles `Searched` state to control conditional rendering between:
    - Initial hero + search screen.
    - Results layout (`BottonSection`).

- **`getWeatherIcon(icon)` in `App.jsx`**
  - Maps API icon string values to local PNG assets:
    - `"clear-day"`, `"clear-night"`, `"partly-cloudy-day"`, `"cloudy"`, `"rain"`.
  - Used both in `BottonSection` and `Temp` components to keep icon logic centralized.

- **`useEffect` date parsing in `Temp.jsx`**
  - For each daily `DaysData` item:
    - Extracts `datetime` and converts it into **Day, Month, Date** using the same `Date` functions.
    - Stores result in local `DayDates` state for each card.

---

### 📱 Responsive Design with Chakra UI

This project heavily uses **Chakra UI’s responsive prop syntax** to make the UI work on both **mobile and desktop**:

- **Flex direction switching**
  - `flexDir={{ base: "column", md: "row" }}` in:
    - `Header` main `HStack` (logo + search + menu stack on small screens).
    - Search bar wrapper in `App.jsx` (button stacks below input on mobile).
    - Top info section in `BottonSection` (icon, main temp, and details stack vertically on small screens).
    - **Temp cards container** in `BottonSection`:
      - `flexDir={{ base: "column", md: "row" }}`
      - **Result:** forecast cards show in a **column on mobile** and as a **row on larger screens**.

- **Responsive font sizes**
  - Hero title `Weather Forecast`:
    - `fontSize={{ base: "3xl", md: "5xl", lg: "6xl" }}`.
  - Header logo:
    - `fontSize={{ base: "20px", md: "25px" }}`.
  - Current temperature in `BottonSection`:
    - `fontSize={{ base: "3xl", md: "5xl" }}`.
  - Smaller description texts and details:
    - Use combinations like `fontSize={{ base: "xs", md: "sm" }}` and `fontSize={{ base: "sm", md: "md" }}` for readability on all device sizes.

- **Responsive widths and spacing**
  - Search input and button in `App.jsx`:
    - Input width: `w={{ base: "100%", md: "60%" }}`.
    - Button margins: `marginLeft={{ base: 0, md: "20px" }}`, `marginTop={{ base: "12px", md: 0 }}`.
  - Temp cards:
    - `w={{ base: "100%", sm: "160px" }}` so they fill the screen on mobile and shrink into fixed cards on larger screens.
  - Header section widths:
    - Left/right areas: `w={{ base: "100%", md: "40%" }}` and `w={{ base: "100%", md: "60%" }}`.

---

### 🧩 Loading Skeletons

- While data is loading (`isLoading === true`):
  - `App.jsx` renders a `Stack` with `Skeleton` components to mimic the layout of the final weather cards.
  - This provides a **smoother UX** instead of a blank screen during network requests.
- There is also a dedicated `skeleton.jsx` component that shows skeleton lines using Chakra’s `Skeleton` component and `Stack`.

---

### 🛠️ Tech Stack

- **Frontend**
  - React (Vite setup)
  - Chakra UI (`@chakra-ui/react`) for layout, styling, and responsiveness
  - `react-icons` for header location icon
- **Utilities**
  - Native Fetch API for network calls (wrapped inside `fetchWeatherData`)
  - Visual Crossing Weather API for weather data
- **Tooling**
  - Vite for dev server and build
  - ESLint for linting

---

### 🚀 Getting Started

1. **Install dependencies**

```bash
npm install
```

2. **Run the dev server**

```bash
npm run dev
```

3. **Open the app**

- Navigate to the local URL shown in your terminal (usually `http://localhost:5173`).

4. **Configure API key (optional but recommended)**

- Currently, the API key is hardcoded in `src/components/ApiCall.js` as `apiKey`.
- For production or public repos, move this to an environment variable and reference it from there.

---

### ✅ What This Project Demonstrates

- **API consumption & error handling**
  - Clean separation of API logic in `ApiCall.js` and robust validation in `Getdata`.
- **State-driven UI**
  - Conditional rendering for skeletons, initial screen, and results based on `Searched` and `isLoading`.
- **Responsive design with Chakra**
  - Heavy use of responsive props for font sizes, flex direction, spacing, and widths.
- **Date formatting and data mapping**
  - Efficient mapping of raw API data into UI-friendly structures (`Conditions`, `DaysData`, `DayDates`).

This README documents the architecture and highlights the main methods and techniques you used to build a **responsive, API-driven weather application** with Chakra UI.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
