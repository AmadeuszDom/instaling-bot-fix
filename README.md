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
  - `token` - token bota od [@BotFather](https://t.me/BotFather)
  - `chat_id` - ID czatu: napisz cokolwiek do swojego bota, otwórz `https://api.telegram.org/bot<TOKEN>/getUpdates` i skopiuj `message.chat.id`
- `debug` - umożliwia wyświetlanie dodatkowych logów z przeglądarki (nie są one wysyłane przez webhook!) oraz zapisuje zrzut każdego pytania w `pages/` i `screenshots/` (błędy zapisywane są zawsze)
