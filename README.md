# Folklori Shqiptar

Website statik (HTML5 + CSS3 + JavaScript Vanilla, pa framework) që prezanton kulturën,
traditat dhe destinacionet turistike të Shqipërisë përmes një harte interaktive.

## Si ta hapësh

Hap thjesht `index.html` në browser (ose me ekstensionin "Live Server" në VS Code).
Nuk ka backend, nuk nevojiten instalime apo build tools.

## Struktura e projektit

```
index.html          → struktura kryesore + të gjitha seksionet
css/style.css        → dizajni, temat light/dark, responsive
js/script.js          → të dhënat (rajone, gatime, veshje, valle, destinacione, restorante),
                        harta interaktive SVG, modal, kërkimi, gjuha, tema
images/
  ├─ hero/            → foto atmosferike për hero section
  ├─ gatime/           → foto për gatimet tradicionale
  ├─ veshje/           → foto për veshjet tradicionale
  ├─ vende/            → foto për destinacionet turistike
  └─ restorante/       → foto për restorantet demo
```

## Për imazhet

Projekti **nuk përmban foto reale** (siç kërkohej), vetëm path-e demonstruese, p.sh.:

```
images/gatime/tave-kosi.jpg
images/veshje/veshja-korce.jpg
images/vende/berat.jpg
```

Kur një imazh mungon, karta shfaq automatikisht një **ikonë emoji** si placeholder —
nuk shfaqen gabime në console. Për të shtuar foto reale, thjesht vendos file-in me
të njëjtin emër (të njëjtin ID) brenda folderit përkatës — kodi tashmë e pret atje.
ID-të e sakta për çdo kategori gjenden te objektet `GATIME`, `VESHJE`, `VALLE`,
`DESTINACIONE` dhe `RESTORANTE` në `js/script.js`.

## Shtimi i qyteteve/rajoneve të reja

Të gjitha të dhënat (rajone, gatime, veshje, valle, destinacione, restorante) janë
objekte JavaScript të thjeshta në krye të `js/script.js`, të organizuara për t'u
zgjeruar lehtësisht — shto vetëm një hyrje të re në objektin përkatës dhe (nëse është
rajon i ri) një pozicion në `REGION_META`.

## Shënim

Restorantet dhe disa detaje janë **të dhëna demo** (jo API, jo informacion i
verifikuar), siç u kërkua në specifikimet e projektit.
