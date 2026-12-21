# Lovec pokladů

Mobilní GPS hra pro hledání virtuálních pokladů v České republice.

## Aktuální testovací verze
- Offline herní profil uložený v prohlížeči daného zařízení.
- GPS poloha a hexagonální herní pole (250 m² na pole).
- Devět truhel, tři pokusy a náhodné rozmístění výherních truhel.
- Počet pokladů v poli: 1 (60 %), 2 (30 %), 3 (10 %).
- Rarity dropů: Common 65 %, Rare 25 %, Epic 9 %, Legendary 1 %.
- Cooldown pole: 12 hodin.
- Inventář, XP, úrovně a kolekce.
- Burza, soukromá pošta a žebříček jsou zatím pouze připravené obrazovky; nekomunikují mezi hráči.

## Ukládání
Inventář, cooldowny a počet prohledaných polí se ukládají do localStorage prohlížeče. Data nejsou synchronizována mezi zařízeními.

## Poznámka
Mapa používá podkladové dlaždice OpenStreetMap a knihovnu Leaflet načítanou z CDN, proto první načtení a mapový podklad vyžadují internet. Herní účty, sdílená databáze a multiplayer zatím nejsou zapnuté.
