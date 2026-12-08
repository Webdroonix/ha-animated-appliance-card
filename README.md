<img src="images/icon.png" width="96" align="right" alt="ikona">

# 🏠 Animated Appliance Card – animowana karta AGD

[![HACS](https://img.shields.io/badge/HACS-Default-41BDF5.svg)](https://hacs.xyz) [![Release](https://img.shields.io/github/v/release/Webdroonix/ha-animated-appliance-card)](https://github.com/Webdroonix/ha-animated-appliance-card/releases) [![Validate](https://github.com/Webdroonix/ha-animated-appliance-card/actions/workflows/validate.yml/badge.svg)](https://github.com/Webdroonix/ha-animated-appliance-card/actions/workflows/validate.yml) ![License](https://img.shields.io/github/license/Webdroonix/ha-animated-appliance-card)

[![Open in HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Webdroonix&repository=ha-animated-appliance-card&category=plugin)

Pralki, suszarki, zmywarki, lodówki, piekarniki, piece gazowe, pompy ciepła, klimatyzatory i roboty sprzątające – na żywo pokazuje, co dzieje się w środku.

> Dawniej *Animated Laundry Card* – stara nazwa `custom:animated-laundry-card` nadal działa.

Animowana karta AGD do Home Assistant. Pokazuje **na żywo, co dzieje się w środku** –
działa z każdym urządzeniem, które ma w HA encję ze stanem.

*An animated appliance card for Home Assistant (washers, dryers, dishwashers, fridges, ovens, gas boilers, heat pumps, air conditioners and robot vacuums) that shows what is happening inside.* (English below)


## 📝 Co nowego

| Wersja | Zmiany |
|---|---|
| **3.6.1** | Naprawa: mapa 3D znowu ma ściany i robota 3D także z podświetleniem pokoi |
| **3.6.0** | 🧹 Przytrzymaj nazwę pokoju na mapie 3D → robot jedzie posprzątać ten pokój |
| **3.5.1** | Mapa 3D mieści się w karcie (także na telefonie), podpisy pokoi tylko w dużym widoku |
| **3.5.0** | 🏠 **Cały dom na mapie 3D**: pokoje z mapy robota same łączą się z obszarami HA po nazwie – pokój świeci, gdy pali się w nim światło, mruga przy ruchu, nad pokojem nazwa, temperatura, 🚪 otwarte drzwi; kliknięcie nazwy włącza/wyłącza światła w pokoju; `map_layout: full` – duża mapa na cały widok |
| 3.4.0 | 🗺 **Mapa 3D robota sprzątającego** (`map_entity`): prawdziwa mapa z robota (Roborock, Dreame, Xiaomi, Valetudo…) z wyciągniętymi w górę ścianami, kolorami pokoi, robotem 3D z kręcącym się lidarem i falą przy sprzątaniu, mapa powoli się obraca; odświeża się razem z mapą w HA |
| 3.3.0 | 🌀 **Pompa ciepła** (`heat_pump`): kręcący się wentylator (prędkość z mocy/sprężarki), odszranianie ze szronem i parą, grzanie / CWU / chłodzenie, zasobnik, kaloryfer · ❄ **Klimatyzacja** (`ac`): falująca klapka (swing), nawiew zależny od biegu wentylatora, chłodzenie / grzanie / osuszanie / wentylacja, termometr pokojowy · 🤖 **Robot sprzątający** (`vacuum`): jeździ zygzakiem po pokoju, kręcą się szczotki, ślad mopa, powrót do bazy, ładowanie, bateria, pokój i metraż · nowe style: `daikin`, `mitsubishi`, `panasonic`, `nibe`, `gree`, `roborock`, `dreame` |
| 3.2.0 | 🔥 **Piec gazowy / kocioł** (`device: boiler`): płomień rośnie z modulacją palnika, rozgrzany wymiennik, para z komina, kręcąca się pompa obiegowa, przepływ w rurach (CO, CWU, gaz, zimna woda), grzejący kaloryfer, kran z ciepłą wodą, wariant z zasobnikiem (`model: system`), stany czuwa / grzeje dom / grzeje wodę / mróz / błąd, style `viessmann`, `vaillant`, `buderus`, `junkers` |
| 3.1.3 | Tło karty z koloru motywu – czytelne nawet na animowanym tle |
| 3.1.2 | Mleczne, matowe szkło |
| 3.1.1 | Mniej przezroczyste tło karty |
| 3.1.0 | Nowa nazwa: **Animated Appliance Card (AGD)**; stara `custom:animated-laundry-card` dalej działa |
| 3.0.0 | 🍽 Zmywarki, ❄ lodówki (5 układów), 🍰 piekarniki (także dwie komory) |
| 2.0.0 | Pralki od przodu / od góry (EU i US), suszarki US, style marek, para, grzanie, namaczanie, odpompowanie, chłodzenie, nazwa programu/cyklu |
| 1.0.1 | Zrzuty ekranu, dopasowanie długich napisów, zawijanie paska etapów |
| 1.0.0 | Pierwsza wersja: animowana pralka i suszarka |

> Po aktualizacji odśwież przeglądarkę (**Ctrl + F5**, w aplikacji: przeciągnij w dół lub wyczyść pamięć podręczną) – stara wersja z pamięci przeglądarki nie zna nowych urządzeń i pokaże zamiast nich pralkę.


![Pranie, płukanie, wirowanie, suszenie](images/pralka-etapy.png)

| Inne stany | Na telefonie |
|---|---|
| ![Pobór wody, pauza, koniec, antygniecenie](images/inne-stany.png) | ![Telefon](images/telefon.png) |

![Karta](images/karta-v2.png)

### Typy urządzeń (`model`)
![Typy](images/typy.png)

| `model` | Co to |
|---|---|
| `front` | pralka / suszarka ładowana od przodu (europejska) – domyślnie |
| `top_eu` | pralka ładowana od góry, wąska (europejska, bęben poziomy) |
| `top_us` | pralka amerykańska ładowana od góry – z mieszadłem albo talerzem (`impeller: true`) |
| `us` | suszarka amerykańska (szeroka, panel z tyłu) |

### Style marek (`style`)
![Style](images/style-marek.png)

`white` · `black` · `silver` · `graphite` · `electrolux` · `aeg` · `bosch` · `siemens` · `samsung` · `samsung_black` · `lg` · `lg_black` · `miele` · `whirlpool` · `beko` · `hisense` · `gorenje` · `haier` · `candy` · `indesit` · `amica` · `maytag` · `whirlpool_us` · `ge`

Style odwzorowują typowe kolory i układ panelu/drzwi danej marki (kolor korpusu, pierścień drzwi, pokrętło, wyświetlacz) – **bez logo**. Nazwy marek służą tylko do opisu stylu; znaki towarowe należą do ich właścicieli. Własne kolory: `colors: {body: "#fff", ring: "#222", ...}`.

### Etapy
| Etap | Co widać |
|---|---|
| 🚰 Pobór wody | woda leje się z góry, poziom rośnie |
| 🫧 Pranie | bęben ~9 s w lewo, przerwa, ~9 s w prawo; ubrania podnoszone i spadające w stronę obrotu, piana |
| 💧 Płukanie | czysta woda, strumień z góry |
| 🌀 Wirowanie | rozruch: obracanie → rozkładanie prania → przyspieszanie → pełne obroty (szybkość wg ustawionych obr/min), woda spływa, pralka coraz mocniej drży |
| 🔥 Suszenie | długi obrót + krótki obrót wsteczny, żar, para, ciepło nad suszarką |
| ❄ Antygniecenie | co kilka sekund mały obrót |
| ⏸ Pauza · 🚪 drzwi otwarte · ✓ koniec · ⚠ błąd | osobne rysunki |
| ♨ Para | bęben wolno się obraca, w środku kłęby pary (pralki i suszarki z funkcją parową) |
| 🔥 Grzanie | grzałka świeci, nad wodą drga ciepłe powietrze |
| 🕒 Namaczanie · pranie wstępne | wolne obroty z długimi przerwami / zwykłe pranie |
| 🚿 Odpompowanie | woda opada, pompa pracuje |
| ❄ Chłodzenie (suszarka) | obroty bez grzania, chłodny kolor |

✔ Animacja **nie restartuje się** przy zmianie czasu/postępu – zmienia się tylko przy zmianie etapu.
✔ Sama rozpoznaje stany LG ThinQ, SmartThings (Samsung), Home Connect (Bosch/Siemens), Miele, Electrolux, Haier/hOn, ConnectLife (Hisense/Gorenje) i inne – a jeśli Twoja pralka podaje etapy jako liczby, wystarczy `phase_map`.
✔ Pasek etapów (✓ Pranie › ● Płukanie › ○ Wirowanie), czas do końca, godzina końca, pasek postępu, temperatura, obroty.
✔ Wygląd „liquid glass” (można wyłączyć), język PL / EN / DE (automatycznie z HA).

## 🍽 Zmywarki, lodówki, piekarniki (`device`)

![Karty AGD](images/agd-karty.png)

![Zmywarki i lodówki](images/zmywarki-lodowki.png)
![Piekarniki](images/piekarniki.png)

| `device` | `model` | Co widać |
|---|---|---|
| `dishwasher` | `freestanding` · `builtin` | ramiona natryskowe się kręcą, strumienie wody, piana, grzałka, płukanie, suszenie (para + krople na szybie), błyszczące naczynia; w zabudowie „kropka” na podłodze |
| `fridge` | `bottom_freezer` · `top_freezer` · `side_by_side` · `french` · `single` | temperatury na wyświetlaczu, szron, otwarte drzwi (światło, jedzenie, wypływające zimne powietrze) z licznikiem „otwarte od”, ekspres ❄, eko 🌿, alarm |
| `oven` | – (także dwie komory) | grzałki góra/dół, termoobieg z wiatrakiem, grill, para, piroliza, nagrzewanie (pasek temp. do zadanej), rumieniące się ciasto, światło w środku |

```yaml
type: custom:animated-appliance-card
device: dishwasher
model: builtin
entity: sensor.zmywarka_stan
phase_entity: sensor.zmywarka_etap
remaining_entity: sensor.zmywarka_pozostaly_czas
program_entity: select.zmywarka_program
```

```yaml
type: custom:animated-appliance-card
device: fridge
model: bottom_freezer
entity: sensor.lodowka_temperatura
fridge_temp_entity: sensor.lodowka_temperatura
freezer_temp_entity: sensor.zamrazarka_temperatura
door_entity: binary_sensor.lodowka_drzwi          # może być lista
freezer_door_entity: binary_sensor.zamrazarka_drzwi
boost_entity: switch.lodowka_ekspres              # może być lista
eco_entity: switch.lodowka_eko
alarm_entity: binary_sensor.lodowka_alarm
```

```yaml
type: custom:animated-appliance-card
device: oven
style: black
entity: sensor.piekarnik_machine_state            # ready / running / paused
phase_entity: sensor.piekarnik_job_state          # preheat / cooking / cooling / finished
mode_entity: sensor.piekarnik_oven_mode           # Bake / ConvectionBake / Broil / Steam ...
temperature_entity: sensor.piekarnik_temperatura
setpoint_entity: sensor.piekarnik_setpoint
remaining_entity: sensor.piekarnik_czas_zakonczenia
lamp_entity: select.piekarnik_lampa
door_entity: binary_sensor.piekarnik_drzwi
# druga komora (np. Samsung Dual Cook):
second_entity: sensor.piekarnik_second_cavity_machine_state
second_phase_entity: sensor.piekarnik_second_cavity_job_state
second_mode_entity: sensor.piekarnik_second_cavity_oven_mode
second_temperature_entity: sensor.piekarnik_temperatura_2
second_setpoint_entity: sensor.piekarnik_setpoint_2
divider_entity: binary_sensor.piekarnik_przegroda  # włożona przegroda = dwie komory
```

## 🔥 Piec gazowy / kocioł (`device: boiler`)

![Kocioł – etapy](images/boiler.png)
![Kocioł – karta](images/boiler-card.png)

Kocioł wiszący z okienkiem komory spalania: **płomień rośnie razem z modulacją palnika**, wymiennik się rozgrzewa, z komina leci para,
kręci się pompa obiegowa, a w rurach pod kotłem płynie woda (CO zasilanie/powrót, ciepła woda, zimna woda, gaz).
Przy grzaniu domu nagrzewa się kaloryfer, przy ciepłej wodzie leci woda z kranu. Stany: czuwa, grzeje dom, grzeje wodę, ochrona przed mrozem, błąd.
`model`: `combi` (dwufunkcyjny, domyślnie) albo `system` (z zasobnikiem – pokazuje rozkład temperatury w zbiorniku).
Style: `viessmann`, `vaillant`, `buderus`, `junkers`, `bosch`, `white`.

```yaml
type: custom:animated-appliance-card
device: boiler
style: viessmann
entity: climate.vitodens_heating                      # albo binary_sensor palnika
burner_entity: binary_sensor.vitodens_burner           # palnik on/off
modulation_entity: sensor.vitodens_burner_modulation   # % – wielkość płomienia
phase_entity: sensor.piec_stan                         # opcjonalnie tekst: "Grzeje dom" / "Grzeje wodę" / heating / dhw ...
dhw_entity: binary_sensor.vitodens_dhw_active          # opcjonalnie: grzanie wody (gdy brak phase_entity)
pump_entity: binary_sensor.vitodens_circulation_pump
supply_temp_entity: sensor.vitodens_supply_temperature # na wyświetlaczu
dhw_temp_entity: sensor.vitodens_dhw_storage_temperature
frost_entity: binary_sensor.vitodens_frost_protection
```

## 🌀 Pompa ciepła, ❄ klimatyzacja, 🤖 robot sprzątający

![Nowe urządzenia](images/nowe-urzadzenia.png)
![Robot – karta](images/robot-karta.png)

| `device` | Co widać |
|---|---|
| `heat_pump` | jednostka zewnętrzna z wentylatorem (szybkość z `compressor_entity` Hz/% lub `power_entity` W), wydmuchiwane zimne/ciepłe powietrze, **odszranianie** (szron na lamelach, para, kapiąca woda), rury do domu, moduł z zasobnikiem CWU, kaloryfer (grzanie/chłodzenie), kran |
| `ac` | split ścienny: klapka opada / faluje przy swing, strumień powietrza (niebieski – chłodzenie, pomarańczowy – grzanie, krople – osuszanie), szybkość wg `fan_mode`, temperatura zadana na wyświetlaczu, termometr pokojowy; wszystko z jednej encji `climate` |
| `vacuum` | widok z góry: robot jeździ zygzakiem, kręcą się szczotki boczne, ślad mopa (`mop_entity`), powrót do bazy, ładowanie ⚡, bateria; `model: station` – stacja z opróżnianiem |

```yaml
type: custom:animated-appliance-card
device: heat_pump
style: panasonic                         # daikin / nibe / panasonic / viessmann / white ...
entity: climate.pompa_ciepla
compressor_entity: sensor.pompa_compressor_frequency   # Hz (compressor_max: 100) – albo:
power_entity: sensor.pompa_moc                         # W (power_max: 3000)
phase_entity: sensor.pompa_tryb          # opcjonalnie: heating / dhw / cooling / defrost ...
defrost_entity: binary_sensor.pompa_defrost
dhw_entity: binary_sensor.pompa_3way_valve_dhw
outdoor_temp_entity: sensor.pompa_temp_zewnetrzna
supply_temp_entity: sensor.pompa_zasilanie
dhw_temp_entity: sensor.pompa_cwu
cop_entity: sensor.pompa_cop
---
type: custom:animated-appliance-card
device: ac
style: daikin                            # mitsubishi / gree / lg / samsung ...
entity: climate.klimatyzacja_salon
humidity_entity: sensor.salon_wilgotnosc # opcjonalnie
---
type: custom:animated-appliance-card
device: vacuum
model: station
style: roborock                          # dreame (czarny) / white ...
entity: vacuum.robot
battery_entity: sensor.robot_bateria     # albo atrybut battery_level
charging_entity: binary_sensor.robot_ladowanie
mop_entity: binary_sensor.robot_mop
area_entity: sensor.robot_obszar
room_entity: sensor.robot_pokoj
progress_entity: sensor.robot_postep
```

### 🗺 Mapa 3D (`map_entity`)

![Mapa 3D](images/robot-mapa-3d.png)

Podaj encję mapy (`image.*` albo `camera.*` – np. z integracji Roborock, Xiaomi Cloud Map Extractor, Valetudo, Dreame),
a zamiast rysunku pojawi się **Twoje mieszkanie w 3D**: ściany są wyciągnięte w górę, pokoje mają swoje kolory, a robot stoi
tam, gdzie jest naprawdę (z kręcącym się lidarem i falą podczas sprzątania). Mapa powoli się obraca i odświeża się,
gdy robot wyśle nową.

```yaml
map_entity: image.robot_mapa
wall_color: "#5d6d7e"   # opcjonalnie – kolor ścian na mapie (domyślnie wykrywany sam)
wall_height: 7          # opcjonalnie – wysokość ścian
map_rotate: false       # opcjonalnie – bez obracania
```

### 🏠 Cały dom na mapie 3D

![Dom 3D](images/dom-3d.png)

Karta sama pobiera z robota (Roborock: `roborock.get_maps`) nazwy pokoi i ich kolory na mapie, a potem łączy je z **obszarami HA po nazwie**
(„Sypialnia” ↔ „Sypialnia rodziców”, „Pokój Krzysztofa” ↔ „Krzysztof pokój”…). Z każdego obszaru bierze światła, temperaturę, czujniki ruchu i drzwi:

- 💡 pokój świeci ciepło, gdy pali się w nim światło (kliknięcie nazwy pokoju włącza / wyłącza światła),
- 🏃 pokój mruga, gdy czujnik wykryje ruch, 🚪 otwarte drzwi / okna,
- 🌡 temperatura nad pokojem.

Po nowej mapie albo zmianie nazw pokoi w aplikacji robota wszystko dopasowuje się samo.

🧹 **Przytrzymaj nazwę pokoju** – robot pojedzie posprzątać właśnie ten pokój (Roborock; dla innych robotów `clean_service` + `clean_data`, wyłączenie: `room_clean: false`).

```yaml
map_layout: full        # duża mapa na całą szerokość, opis pod spodem
map_height: 560
map_select_entity: select.robot_wybrana_mapa   # gdy robot ma kilka map
rooms:                  # opcjonalnie – ręczne przypisanie / inne roboty
  Salon: salon                       # nazwa pokoju z robota → area_id
  Pokój 1: { area: krzysztof_pokoj }
# albo pełna lista (dowolny robot): [{ name: Kuchnia, color: "#f0b27a", area: kuchnia }]
room_labels: false      # bez podpisów
```

## Instalacja

**HACS:** w HACS wyszukaj **Animated Appliance Card** (albo kliknij przycisk **Open in HACS** na górze) → Pobierz → odśwież przeglądarkę.

**Ręcznie:** skopiuj `animated-appliance-card.js` do `/config/www/` i dodaj zasób
`/local/animated-appliance-card.js` (typ: *Moduł JavaScript*) w Ustawienia → Panele → Zasoby.

## Konfiguracja

Najprostsza (wystarczy encja stanu):

```yaml
type: custom:animated-appliance-card
entity: sensor.pralka_stan
```

Pełna:

```yaml
type: custom:animated-appliance-card
device: washer                 # washer | dryer
model: front                   # front | top_eu | top_us | us (suszarka)
style: electrolux              # styl marki albo white/black/silver/graphite
colors: { ring: "#222" }       # opcjonalnie własne kolory
impeller: false                # top_us: talerz zamiast mieszadła
steam_entity: switch.pralka_para        # funkcja parowa włączona → para w animacji i znaczek „z parą”
name: Pralka
entity: sensor.pralka_stan     # stan urządzenia (running / paused / off ...)
phase_entity: sensor.pralka_etap        # etap programu (opcjonalnie)
phase_map:                     # gdy etapy są liczbami albo nietypowymi nazwami
  "3": wash
  "4": rinse
  "7": spin
  "10": done
door_entity: binary_sensor.pralka_drzwi
spin_entity: select.pralka_obroty       # 600–1400 → szybkość animacji wirowania
temperature_entity: select.pralka_temperatura
program_entity: select.pralka_program   # aktualny program / cykl (np. Bawełna)
program_map: {"42": "Bawełna", "14": "Wirowanie"}   # gdy program jest numerem
remaining_entity: sensor.pralka_pozostaly_czas   # minuty, "1:23" albo timestamp
progress_entity: sensor.pralka_postep            # %
total_entity: sensor.pralka_czas_calkowity       # gdy nie ma progress_entity
extra_entities: [sensor.pralka_zuzycie_wody]
tap_action: { action: navigate, navigation_path: "#pralka" }   # domyślnie: more-info
glass: true
image_size: 190
language: pl                   # pl | en | de (domyślnie język HA)
color: "#4fc3f7"               # stały kolor zamiast koloru etapu
```

Wartości etapów dla `phase_map`: `fill`, `prewash`, `soak`, `wash`, `heat`, `steam`, `rinse`, `drain`, `spin`, `dry`, `cool`, `anticrease`, `done`, `pause`, `error`.

### Przykłady

<details><summary>ConnectLife (Hisense, Gorenje)</summary>

```yaml
type: custom:animated-appliance-card
entity: sensor.pralka_machine_status
phase_entity: sensor.pralka_current_program_phase
phase_map: {"1": fill, "2": wash, "3": wash, "4": rinse, "5": rinse, "6": spin, "7": spin, "8": spin, "10": done}
door_entity: sensor.pralka_door_status
spin_entity: select.pralka_spin_speed
remaining_entity: sensor.pralka_remaining_time_of_selected_program
```
</details>

<details><summary>LG ThinQ</summary>

```yaml
type: custom:animated-appliance-card
entity: sensor.pralka_current_status      # washing / rinsing / spinning / end ...
remaining_entity: sensor.pralka_remaining_time
```
</details>

<details><summary>SmartThings (Samsung)</summary>

```yaml
type: custom:animated-appliance-card
entity: sensor.pralka_machine_state       # run / pause / stop
phase_entity: sensor.pralka_job_state     # wash / rinse / spin / weightSensing / finish
remaining_entity: sensor.pralka_completion_time
```
</details>

<details><summary>Home Connect (Bosch, Siemens)</summary>

```yaml
type: custom:animated-appliance-card
entity: sensor.pralka_operation_state
remaining_entity: sensor.pralka_program_finish_time
progress_entity: sensor.pralka_program_progress
```
</details>

<details><summary>Suszarka / dryer</summary>

```yaml
type: custom:animated-appliance-card
device: dryer
entity: sensor.suszarka_status
phase_entity: sensor.suszarka_phase       # drying / cooling / anti_crease / finished
door_entity: binary_sensor.suszarka_drzwi
remaining_entity: sensor.suszarka_remaining
```
</details>

Pralka bez integracji? Wystarczy gniazdko z pomiarem mocy i sensor szablonowy (`running` gdy moc > 5 W).

---

## English

![English](images/english.png)

Animated washer/dryer card with front-load, EU top-load and US top-load (agitator/impeller) washers, EU and US dryers, and brand-style colour presets (no logos). Shows filling, steam, heating, soaking, draining, washing (drum turns ~9 s one way, pauses, reverses), rinsing,
spin start-up (tumble → distribute → accelerate → full speed, speed follows the selected rpm), drying,
anti-crease, pause, door open, done and error. The animation only changes when the stage changes, so it
never restarts on every remaining-time update. Stage names from LG, SmartThings, Home Connect, Miele,
Electrolux, Haier/hOn, ConnectLife and others are recognised automatically; numeric stages can be mapped with `phase_map`.

**New in 3.5.0:** whole-home 3D map – rooms from the vacuum map are matched to HA areas by name; rooms glow when lights are on, pulse on motion, show temperature and open doors; tap a room name to toggle its lights (`map_layout: full`). **3.4.0:** 3D vacuum map (`map_entity: image.robot_map`) – your real map with extruded walls, room colours and a 3D robot at its real position. **3.3.0:** heat pump (`heat_pump` – spinning fan, defrost, DHW tank), air conditioner (`ac` – swinging flap, airflow by fan speed, room thermometer) and robot vacuum (`vacuum` – zig-zag driving, brushes, mop trail, docking/charging). **3.2.0:** gas boiler (`device: boiler`) – flame size follows burner modulation, circulation pump, flowing pipes (heating, hot water, gas, cold water), warming radiator, hot-water tap, optional storage tank (`model: system`), brand styles `viessmann`, `vaillant`, `buderus`, `junkers`. Dishwashers, fridges and ovens were added in 3.0.0. After updating, hard-refresh the browser (Ctrl+F5).

Install via HACS: search for **Animated Appliance Card** (or use the **Open in HACS** button above) or copy `animated-appliance-card.js` to `/config/www`
and add it as a JavaScript module resource. See the YAML examples above (all options are the same).

## Licencja / License
MIT
