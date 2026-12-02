# fleetnfloat-web

Strona F&F GROUP (FLEET&FLOAT, www.fnfgroup.pl): wizytówka grupy i strony działów F&F LEASE, F&F.IT, F&F HOMES, F&F HR. Statyczny serwis w Astro.

## Uruchomienie

```bash
cd fleetnfloat-web
npm install
npm run dev      # podgląd na http://localhost:4321
npm run build    # wynik w dist/
```

## Kontakt i materiały

Strona używa adresu `biuro@fnfgroup.pl` z `src/data/firma.ts`. Przycisk otwiera program pocztowy odwiedzającego. Zapytanie z kalendarza zawiera pojazd, termin i szacunkową kwotę netto.

- Formularz na stronie pojawi się po ustawieniu obu pól: `formularz` (adres usługi przyjmującej zapytania) i `politykaPrywatnosci` (link do zatwierdzonej polityki).
- `telefon` i `kraz` pojawią się po wpisaniu publicznych danych firmy.
- Nadal można dodać własne zdjęcia floty, zdjęcia BYGGA z prawem do publikacji, szczegóły inwestycji oraz potwierdzony zakres usług kadrowych.

## Materiały

- `public/brand/`: logo w wariantach od klienta; `logo-na-granacie.svg` to wersja na granatowe tło, przekolorowana z `logo.svg` zgodnie z arkuszem znaku.
- `public/realizacje/kursy-symulator.webp`: zrzut ekranu z platformy kursy.fleetnfloat.com; pochodzenie zapisane w pliku `.json` obok.
- `PRODUCT.md`: potwierdzone fakty o firmie i ograniczenia treści (bez cen BYGGA, bez wymyślonych liczb i opinii).
- `.impeccable/surfaces/`: kierunek wizualny strony głównej (wizytówka F&F GROUP).

## Rezerwacje (kalendarz F&F LEASE)

Kalendarz najmu okazjonalnego na `/lease/` czyta plik `public/rezerwacje.json` (na serwerze: `/var/www/fnfgroup/rezerwacje.json`). Każde auto ma listę okresów od–do (włącznie):

```json
{
  "lexus-lc500": [{ "od": "2026-10-16", "do": "2026-10-18" }],
  "lexus-rx350": [],
  "mercedes-glc": []
}
```

Plik na serwerze można podmienić w dowolnej chwili, bez przebudowy strony. Auta i ich opisy są w `src/data/flota.ts`.

## Wdrożenie (www.fnfgroup.pl)

Strona jest statyczna i działa na serwerze Hetzner (91.107.222.145) obok kursy.fleetnfloat.com, za Caddy, który sam wystawia certyfikaty HTTPS.

1. **DNS domeny fnfgroup.pl** u rejestratora:
   - rekord `A` dla `fnfgroup.pl` (host `@`) → `91.107.222.145`
   - rekord `A` dla `www` → `91.107.222.145`
2. **Automatyczne wdrażanie.** Serwer co 2 minuty sprawdza gałąź `main` na GitHubie. Gdy pojawi się nowy commit (także edycja pliku na github.com), sam go buduje i publikuje. Nie są potrzebne żadne klucze ani sekrety. Włączenie, jednorazowo na serwerze (`ssh root@91.107.222.145`):
   ```
   curl -fsSL https://raw.githubusercontent.com/krzysztofjanowsianowski-ship-it/fleetnfloat-web/main/scripts/setup-autopull.sh | bash
   ```
   Dziennik wdrożeń: `journalctl -u fnfgroup-autopull -n 50`. Jeśli zmiana psuje budowanie, strona zostaje w poprzedniej wersji, a w zakładce *Actions* na GitHubie przebieg „Budowanie strony” jest czerwony.
3. **Ręcznie z serwera** (od razu, bez czekania na sprawdzenie): `ssh root@91.107.222.145`, potem
   ```
   curl -fsSL https://raw.githubusercontent.com/krzysztofjanowsianowski-ship-it/fleetnfloat-web/main/scripts/server-deploy.sh | bash
   ```
   Skrypt buduje stronę na serwerze, instaluje konfigurację Caddy i podmienia pliki. To samo robi automatyczne wdrażanie, łącznie z konfiguracją Caddy.
4. **Z własnej kopii projektu** (komputer z Node 22 i dostępem SSH): jednorazowo `./scripts/setup-server.sh`, potem `./scripts/deploy.sh`.

`fnfgroup.pl` przekierowuje na `https://www.fnfgroup.pl`. Dopóki w `src/data/firma.ts` brakuje danych firmy, strona ma `noindex`; po uzupełnieniu danych znacznik znika przy następnym wdrożeniu.
