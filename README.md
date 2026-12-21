# Předěl

**[Vyzkoušet](https://donkeydushan.github.io/predel/)**

Kde pro tebe jedna barva končí a druhá začíná? Vybereš dvojici barev, u 12 vzorků řekneš,
která z nich to je, a stránka ti ukáže, na kterém odstínu máš hranici.

Výsledek jde jedním tlačítkem zkopírovat do schránky jako obrázek. Když to prohlížeč
nepovolí, obrázek se stáhne.

Inspirováno principem testu [ismy.blue](https://ismy.blue/). Kód, texty i vzhled jsou vlastní.

## Dvojice

červená–oranžová · oranžová–žlutá · žlutá–zelená · zelená–modrá · modrá–fialová ·
fialová–růžová · růžová–červená

Jen sousedé na barevném kruhu: mezi ostatními dvojicemi leží třetí barva. Další dvojici
přidáš v `src/colorPairs.ts`.

## Spuštění

Potřebuje Node 22.12+.

```bash
npm install
npm run dev
```

`npm test` spustí testy, `npm run build` sestaví web do `dist/`.
Push do `main` web otestuje a nasadí na GitHub Pages.

## Jak se hranice počítá

Po každé odpovědi se přepočítá pravděpodobnost všech možných poloh hranice (bayesovský odhad
s logistickou křivkou, jejíž šířka se odhaduje taky, a malou šancí na překlik). Další vzorek se vybírá z míst, kde je
hranice pravděpodobná. Výsledkem je průměr rozdělení, odchylka je jeho směrodatná odchylka.

Nic se nikam neposílá ani neukládá.
