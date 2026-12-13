# Kilometr

Prototyp garażu dla jednego kierowcy. React Native, TypeScript i Expo SDK 54. Bez logowania i bez serwera danych.

## Uruchomienie na Androidzie

1. Zainstaluj Node.js 22 LTS lub nowszy i npm. W Android Studio uruchom wirtualny telefon, np. Pixel 5 z Androidem 14 (API 34).
2. Upewnij się, że emulator jest widoczny w `adb devices`. Użyj [Expo Go dopasowanego do SDK 54](https://expo.dev/go?sdkVersion=54&platform=android&device=false). Jeżeli masz już inny SDK w Expo Go, najprościej wybrać nowy emulator.
3. W katalogu projektu wykonaj poniższe polecenia.

```sh
npm ci
npx expo start
```

W terminalu Expo naciśnij `a`. Przy pierwszym starcie zamknij podpowiedź Expo Go. Gdy emulator nie widzi serwera po sieci lokalnej, uruchom Metro przez `npx expo start --localhost` i wykonaj w drugim terminalu `adb reverse tcp:8081 tcp:8081`. Otwórz w Expo Go adres `exp://127.0.0.1:8081`.

## Decyzje

Na pierwszym ekranie kierowca widzi swoje auto, przebieg i trzy najbliższe terminy. Pomarańczowy kolor wyróżnia sprawy na najbliższy tydzień, a jeden dotyk pozwala oznaczyć sprawę jako załatwioną lub to cofnąć. Na dole zostawiłem jedną kwotę za bieżący miesiąc, żeby łatwo było ją znaleźć obok terminów. Dopiero po dotknięciu kwoty wysuwa się panel z porównaniem sześciu miesięcy i podziałem kosztów na paliwo oraz serwis.

## Co sprawdzić

- Dotknij wiersza z olejem. Zamknij aplikację i otwórz ją ponownie. Stan listy oraz data pierwszego uruchomienia pozostają w AsyncStorage.
- Otwórz koszty, wybierz inny słupek i sprawdź sumę. Zamknij panel, przeciągając nagłówek w dół, dotykając tła, krzyżyka lub systemowego przycisku Wstecz.
- Otwórz panel ponownie. Wskazówka zmienia się przy każdym otwarciu w obrębie sesji. Ruch respektuje systemowe ograniczenie animacji.
- Uruchom `npm run typecheck` oraz `npm test`. Testy obejmują m.in. terminy na granicy miesiąca, losowanie oraz odczyt uszkodzonej listy.

## Zakres prototypu

Dane auta, kwoty i terminy startowe są przykładowe i znajdują się w `src/model.ts`. Wykres pokazuje sześć przykładowych wartości przypisanych do ostatnich sześciu miesięcy. Ilustracja to własny komponent SVG. Prototyp nie pobiera przebiegu z pojazdu ani nie wysyła powiadomień. Kolejnym krokiem byłaby edycja terminów i dodawanie rzeczywistych wydatków. Działanie sprawdzone w emulatorze Androida. Intensywność haptyki wymaga oceny na telefonie.
