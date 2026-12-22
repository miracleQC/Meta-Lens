# Meta Lens

Polskie rozszerzenie SEO do Chrome i Edge (Manifest V3). Kliknij ikonę na otwartej stronie lub użyj **Alt+Shift+S**, jeśli skrót jest dostępny. Kod działa lokalnie, bez serwera, kluczy API i kompilacji.

## Instalacja

1. Pobierz repozytorium i rozpakuj ZIP lub sklonuj projekt.
2. Otwórz `chrome://extensions` albo `edge://extensions`.
3. Włącz tryb dewelopera i wybierz **Załaduj rozpakowane** (Load unpacked).
4. Wskaż katalog **extension** zawierający plik manifest.json. Zostaw go na dysku.
5. Otwórz stronę i wybierz Meta Lens z menu rozszerzeń.

## Raport

- **Przegląd** pokazuje title, meta description, liczbę znaków po uporządkowaniu odstępów, wszystkie H1, canonical, meta robots, język i URL.
- **Nagłówki** zawierają liczniki H1–H6 i listę w kolejności dokumentu.
- **Meta tagi** pokazują nazwy oraz wartości tagów meta w head, w tym Open Graph i Twitter Cards. Powtarzające się wpisy pozostają widoczne.
- **Kopiuj raport** zapisuje tekst w schowku. **Pobierz JSON** eksportuje dane z czasem odczytu w UTC.

Odczyt obejmuje aktualny DOM głównego dokumentu, także ukryte nagłówki. Pomija ramki, Shadow DOM i nagłówki HTTP. Po zmianie treści kliknij **Odśwież**. Brak meta robots nie przesądza o indeksowaniu. Strony wewnętrzne przeglądarki i sklepy rozszerzeń mogą blokować odczyt.

## Prywatność

Uprawnienie activeTab daje tymczasowy dostęp do wywołanej karty, a scripting umożliwia uruchomienie scan.js. Rozszerzenie nie wysyła raportu do sieci ani nie zapisuje historii. Przed udostępnieniem raportu sprawdź pełny URL i wartości meta, które mogą zawierać prywatne dane lub tokeny.

## Testy

Uruchom `node --test tests/scan.test.cjs` w katalogu repozytorium (Node.js 18+). Testy używają atrap DOM. Aby sprawdzić interfejs, otwórz stronę z kilkoma nagłówkami i porównaj listę z panelem Elements w DevTools. Sprawdź również kopiowanie, pobranie JSON i komunikat na karcie ustawień.
