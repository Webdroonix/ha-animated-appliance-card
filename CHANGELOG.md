# Changelog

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
