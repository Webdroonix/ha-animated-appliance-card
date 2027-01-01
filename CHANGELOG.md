# Changelog

## 3.7.1
- Godzina końca pracy trzyma się formatu czasu (12/24 h) z profilu użytkownika w Home Assistant, a nie samego języka. Dzięki @IliyanLaskov (#2)!

## 3.7.0
- Nowe urządzenie `device: printer` – drukarka / urządzenie wielofunkcyjne: drukowanie (głowica jeździ, kartka wychodzi i zadrukowuje się linijka po linijce), skanowanie (światło pod pokrywą), kopiowanie, przygotowanie, uśpienie, brak papieru, zacięcie, otwarta pokrywa, brak/mało atramentu.
- Modele `inktank` (zbiorniki z przodu, domyślny), `inkjet`, `laser` (toner); style `brother`, `epson`, `hp`, `canon` (same kolory, bez logo).
- Encje drukarki same się znajdują w tym samym urządzeniu (Brother, IPP); można je nadpisać `jam_entity`, `cover_entity`, `paper_entity`, `low_ink_entity`, `no_ink_entity`, `message_entity`, `pages_entity`, `ink_entities`, `toner_entity`…

## 3.6.2
- Automatyczna walidacja HACS, odznaki i przycisk „Open in HACS” w README; przygotowanie do domyślnej listy HACS.

## 3.6.1
- Naprawa: mapa 3D była „płaska” (bez ścian i robota 3D), gdy karta pokazywała pokoje – warstwa podświetlenia pokoi spłaszczała scenę 3D w przeglądarce. Lepsze dopasowanie rozmiaru mapy.

## 3.6.0
- Mapa 3D: przytrzymaj nazwę pokoju → robot sprząta ten pokój (Roborock `app_segment_clean`, z potwierdzeniem); opcje `room_clean`, `clean_repeat`, `clean_service`/`clean_data` dla innych robotów.

## 3.5.1
- Mapa 3D mieści się w karcie (także na telefonie) i nie wychodzi poza jej krawędzie; podpisy pokoi domyślnie tylko w dużym widoku (`map_layout: full`).

## 3.5.0
- Cały dom na mapie 3D: pokoje z mapy robota (Roborock `get_maps` + kolory segmentów) dopasowane do obszarów HA po nazwie; podświetlenie przy włączonym świetle, mruganie przy ruchu, temperatura, otwarte drzwi; kliknięcie nazwy pokoju przełącza światła.
- `map_layout: full`, `map_height`, `map_select_entity`, `rooms`, `room_labels`.

## 3.4.0
- Robot sprzątający: `map_entity` – prawdziwa mapa w 3D (ściany wyciągnięte w górę, kolory pokoi, robot 3D w miejscu z mapy, kręcący się lidar, fala podczas sprzątania, powolny obrót). Opcje `wall_color`, `wall_height`, `map_rotate`.

## 3.3.0
- `device: heat_pump` – pompa ciepła: wentylator jednostki zewnętrznej (prędkość z `compressor_entity` lub `power_entity`), wydmuch zimnego/ciepłego powietrza, odszranianie (szron, para, kapanie), rury, moduł z zasobnikiem CWU, kaloryfer (grzanie/chłodzenie), kran; temperatura zewnętrzna, zasilanie, CWU, COP.
- `device: ac` – klimatyzacja ścienna: klapka (swing), nawiew zależny od `fan_mode`, chłodzenie / grzanie / osuszanie / wentylacja / utrzymywanie temperatury, termometr pokojowy, wilgotność.
- `device: vacuum` – robot sprzątający: jazda zygzakiem, szczotki, ślad mopa, powrót do bazy, ładowanie, bateria, pokój, metraż, postęp; `model: station`.
- Nowe style: daikin, mitsubishi, panasonic, nibe, gree, roborock, dreame.

## 3.2.0
- Nowe urządzenie `device: boiler` – piec gazowy / kocioł wiszący:
  - płomień w okienku komory spalania, wielkość zależna od modulacji palnika (`modulation_entity`),
  - rozgrzany wymiennik ciepła, para z komina przy pracy palnika,
  - pompa obiegowa (`pump_entity`) kręci się, woda płynie w rurach: CO zasilanie/powrót, CWU, zimna woda, gaz,
  - grzanie domu: nagrzewający się kaloryfer z falami ciepła; grzanie wody: kran z ciepłą wodą i parą,
  - `model: system` – kocioł z zasobnikiem (zbiornik z rozkładem temperatury),
  - stany: czuwa, grzeje dom, grzeje wodę, ochrona przed mrozem, błąd; rozpoznawane z `phase_entity` (PL/EN/DE) albo z palnika + `dhw_entity`,
  - wyświetlacz pokazuje temperaturę zasilania, w opisie: moc, zasilanie, temperatura wody, praca pompy,
  - style `viessmann`, `vaillant`, `buderus`, `junkers`.

## 3.1.3
- Tło karty z koloru motywu – czytelne na animowanym tle.

## 3.1.2
- Mleczne, matowe szkło.

## 3.1.1
- Mniej przezroczyste tło.

## 3.1.0
- Nowa nazwa: Animated Appliance Card (AGD); `custom:animated-laundry-card` nadal działa.

## 3.0.0
- Zmywarki, lodówki (5 układów), piekarniki (także dwie komory).

## 2.0.0
- Pralki od przodu / od góry (EU, US), suszarki US, style marek, para, grzanie, namaczanie, odpompowanie, chłodzenie, nazwa programu.

## 1.0.1
- Zrzuty ekranu, dopasowanie długich napisów, zawijanie etapów.

## 1.0.0
- Pierwsza wersja: animowana pralka i suszarka.
