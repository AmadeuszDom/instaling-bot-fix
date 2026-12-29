# instaling-bot
Bot dla automatycznego rozwiązywania słówek na instaling.pl

Wymaga Node.js 14+ (Powinien działać bez problemu na 14, 15 i 16)

# Instalacja
1. Pobierz i zainstaluj Node.js (14+) https://nodejs.org/en/
2. Sklonuj repozytorium:
```
git clone https://github.com/AmadeuszDom/instaling-bot-fix
```
3. Wpisz komendę:
```
npm install
```
4. W pliku `config/Config.json` w polu `login` wpisz swój login lub e-mail, a w polu `password` swoje hasło
5. Aby uruchomić wpisz:
```
npm run start
```

# Sposób działania
- Logowanie za pomocą danych w `config/Config.json` (`login`, `password`)
- Uruchomienie nauki słówek
- Udzielanie odpowiedzi na podane słówka
  - Domyślnie odpowiedź jest udzielana dla wszystkich słówek, możesz to zmienić ustalając `valid_chance` w `config/Config.json` (`1` - `100%`, `0.85` - `85%`...)
  - Słówko musi być dostępne w `config/SavedWords.json`
  - Jeśli nie jest dostępne zostanie zapisane prawidłowe tłumaczenie, w celu udzielania poprawnych odpowiedzi później
  - Na ekranie nowego słówka bot klika "Nie znam" i przechodzi dalej
- Bot czeka na pojawienie się kolejnego elementu na stronie (maksymalnie 30 s), a przed kliknięciem robi krótką losową przerwę (`click_min`, `click_max`)
- Gdy nauka słówek się zakończy __nie zamykaj okna przeglądarki!__ Przeglądarka zamknie się sama i zapisze poznane słówka

# Objaśnienie configu
- `login` - login
- `password` - hasło
- `sites` - używane strony
  - `login` - strona na której bot ma się zalogować
- `delays` - czas oczekiwania w milisekundach na podane czynności (1 s = 1000 ms), bot losuje czas oczekiwania między min a max
  - `click_min` - minimalny czas oczekiwania przed kliknięciem w przycisk
  - `click_max` - maksymalny czas oczekiwania przed kliknięciem w przycisk
  - `type_min` - minimalny odstęp między wpisywanymi znakami
  - `type_max` - maksymalny odstęp między wpisywanymi znakami
  - `selector` - maksymalny czas oczekiwania na tekst do odczytania ze strony (zdanie, tłumaczenie, poprawna odpowiedź)
- `valid_chance` - jaka część udzielonych odpowiedzi ma być prawidłowa (`1` - `100%`, `0.85` - `85%`...)
- `show_browser` - umożliwia widzenie przeglądarki na żywo, bądź jej ukrycie, przydatne jeśli bot jest uruchamiany na Linuxie gdzie nie mamy GUI (wtedy należy wpisać `false`, gdyż bot nie wystartuje)
- `open_devtools` - pozwala na otwarcie narzędzi deweloperskich razem ze startem bota (uwaga! `show_browser` jest wtedy traktowany jako `true`)
- `mute_audio` - pozwala na wyciszenie dźwięku z przeglądarki
- `webhook` - (opcjonalne) adres webhooka Discord, na który bot wysyła logi
- `telegram` - (opcjonalne) po każdym uruchomieniu bot wysyła na Telegram wiadomość z wynikiem (sukces lub błąd z krótkim opisem)
  - `token` - token bota
  - `chat_id` - ID czatu, na który mają przychodzić wiadomości
  - Instrukcja krok po kroku: [Powiadomienia na Telegramie](#powiadomienia-na-telegramie)
- `debug` - umożliwia wyświetlanie dodatkowych logów z przeglądarki (nie są one wysyłane przez webhook!) oraz zapisuje zrzut każdego pytania w `pages/` i `screenshots/` (błędy zapisywane są zawsze)

# Powiadomienia na Telegramie
Po każdym uruchomieniu bot może wysłać Ci wiadomość z wynikiem:
```
✅ Instaling: success
42 questions, 3 new words saved, 6 min
```
```
❌ Instaling: failure
Failed while logging in: waiting for function failed: timeout 30000ms exceeded
0 questions, 1 min
```

## 1. Utwórz bota
Jeśli masz już swojego bota, przejdź do kroku 2 (token znajdziesz u [@BotFather](https://t.me/BotFather) po wysłaniu `/mybots`).
1. Otwórz w Telegramie czat z [@BotFather](https://t.me/BotFather) i naciśnij **Start**
2. Wyślij `/newbot`
3. Podaj nazwę bota (dowolna), a potem jego nazwę użytkownika (musi być wolna i kończyć się na `bot`)
4. Skopiuj token z odpowiedzi, wygląda tak: `123456789:AAExampleExampleExampleExample`

__Nikomu nie podawaj tokena!__ Kto go ma, może sterować Twoim botem. Jeśli wycieknie, wyślij do @BotFather `/revoke`, aby dostać nowy.

## 2. Napisz do swojego bota
Bot nie może odezwać się do Ciebie pierwszy, więc:
1. Wyszukaj w Telegramie nazwę użytkownika swojego bota i otwórz czat z nim (nie z @BotFather)
2. Naciśnij **Start** i wyślij dowolną wiadomość, np. `hej`

## 3. Znajdź `chat_id`
1. Otwórz w przeglądarce poniższy adres, wstawiając swój token zamiast `<TOKEN>` (słowo `bot` przed tokenem zostaje):
```
https://api.telegram.org/bot<TOKEN>/getUpdates
```
2. Znajdź fragment `"chat":{"id":987654321` - ta liczba to Twój `chat_id`

## 4. Uzupełnij config
W pliku `config/Config.json` dodaj sekcję `telegram` (lub uzupełnij ją, jeśli już jest), np. przed `valid_chance`:
```json
"telegram": {
    "token": "123456789:AAExampleExampleExampleExample",
    "chat_id": "987654321"
},
```
Jeśli zostawisz puste pola lub pominiesz tę sekcję, bot działa normalnie, tylko nie wysyła wiadomości.

Plik `config/Config.json` jest częścią repozytorium. Jeśli wysyłasz swoje zmiany na GitHuba, wpisz najpierw poniższą komendę, aby nie wysłać tam hasła i tokena:
```
git update-index --skip-worktree config/Config.json
```

## 5. Sprawdź działanie
Uruchom `npm run start` i poczekaj, aż bot skończy. Wiadomość przychodzi na końcu, więc nie dostaniesz jej, jeśli przerwiesz działanie bota wcześniej.

## Rozwiązywanie problemów
Gdy wiadomości nie uda się wysłać, w konsoli pojawi się `[TELEGRAM] Message not sent: ...` z powodem.

| Problem | Rozwiązanie |
|---|---|
| `getUpdates` pokazuje `"result":[]` | Wyślij nową wiadomość do swojego bota i odśwież stronę. Sprawdź, czy piszesz do bota, do którego należy token |
| `Unauthorized` lub `Not Found` | Token jest nieprawidłowy, skopiuj go jeszcze raz w całości |
| `Bad Request: chat not found` | Sprawdź `chat_id` i czy na czacie z botem naciśnięto **Start** |
| `Forbidden: bot was blocked by the user` | Odblokuj bota w Telegramie |
| Brak wiadomości i brak błędu w konsoli | Sprawdź, czy `token` i `chat_id` są uzupełnione |
