<img src="./public/kass.svg" width="56" alt="">

# Kassikiri

**Komponendiraamistikud praktikas** · Karl Kundla · K-MM-24

Sama kassiblogi kolme erineva menüüga. Harus `main` on tavalised Nuxti lingid. Kõik kolm katseharu algavad samast `main`-haru versioonist. Lehtede sisu ja illustratsioonid on kõigis harudes samad, et menüüsid saaks võrrelda.

Aluseks on Kaspar Martin Suursalu [tunnis kasutatud marsruutidega versioon](https://github.com/Kasparsu/mm24blog-front/commit/a8cb1ef0c3e24c4d3d66f3d183cc1f64e6f16ba7). See versioon töötab kohaliku taustaserverita.

## Kolm menüüd

### [Nuxt UI · `nuxtui_test`](https://github.com/T0caz/mm24blog-front/tree/nuxtui_test)

Nuxt UI mooduli lisamine oli lihtne, aga kitsal ekraanil tuli menüülinkide vahesid vähendada, et Mango mahuks samale reale. Valiksin meie blogile selle lahenduse, sest kõik viis linki on kohe näha ja aktiivne leht eristub selgelt.

[UNavigationMenu menüü kood](https://github.com/T0caz/mm24blog-front/blob/nuxtui_test/app/app.vue) · [Muudatused võrreldes põhiharuga](https://github.com/T0caz/mm24blog-front/compare/main...nuxtui_test)

### [PrimeVue · `primevue_test`](https://github.com/T0caz/mm24blog-front/tree/primevue_test)

PrimeVue ja Aura teema paigaldamine läks kiiresti, kuid menüü ühendamiseks NuxtLinkiga tuli kohandada iga menüüpunkti malli. See lahendus sobiks hästi siis, kui blogisse lisandub rubriike, sest telefonis saab menüü ühe nupu taha peita.

[Menubar menüü kood](https://github.com/T0caz/mm24blog-front/blob/primevue_test/app/app.vue) · [Muudatused võrreldes põhiharuga](https://github.com/T0caz/mm24blog-front/compare/main...primevue_test)

### [Element Plus · `elementplus_test`](https://github.com/T0caz/mm24blog-front/tree/elementplus_test)

Element Plusi Nuxti moodul laadis vajalikud komponendid ise, kuid aktiivse valiku kuvamiseks tuli menüüpunktide indeksid lehtede aadressidega kokku viia. Allajoonitud valik sobib meie lihtsa blogiga hästi, kuigi telefonis tuleb pikkade linkide jaoks ruumi arvestada.

[ElMenu menüü kood](https://github.com/T0caz/mm24blog-front/blob/elementplus_test/app/app.vue) · [Muudatused võrreldes põhiharuga](https://github.com/T0caz/mm24blog-front/compare/main...elementplus_test)

## Käivitamine

Vaja on Buni. Katsetatud versiooniga 1.4.5.

```sh
git clone https://github.com/T0caz/mm24blog-front.git
cd mm24blog-front
git switch nuxtui_test
bun install --frozen-lockfile
bun run dev
```

Ava terminalis näidatud kohalik aadress. Teise menüü proovimiseks peata server klahvidega Ctrl+C, vaheta haru, käivita uuesti `bun install --frozen-lockfile` ja seejärel `bun run dev`.

## Lehed

Menüü asub failis `app/app.vue`. Lehe sisu kuvab menüü all `<NuxtPage />`.

| Menüülink | Aadress | Lehe fail |
| --- | --- | --- |
| Avaleht | `/` | `app/pages/index.vue` |
| Kassid | `/cats` | `app/pages/cats.vue` |
| Kassipojad | `/kittens` | `app/pages/kittens/index.vue` |
| Nuustik | `/kittens/nuustik` | `app/pages/kittens/nuustik.vue` |
| Mango | `/kittens/mango` | `app/pages/kittens/[name].vue` |

Nuustikul on oma leht. Mango nimi tuleb aadressist. Kui asendada aadressis `mango` sõnaga `miisu`, muutuvad nii pealkiri kui ka nimi loos.

## Kontroll

Kõigis kolmes harus on proovitud kõiki viit menüülinki arvuti ja telefoni ekraanilaiusel. Kontrollitud on ka lehtede otse avamist, aktiivse lingi tähistust ja käsuga `bun run build` loodud versiooni.
