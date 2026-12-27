# [AnimES Stremio addon](https://eb33844c60da-animeflv-stremio-addon.baby-beamup.club/manifest.json)
<p align="center"><img src="https://raw.githubusercontent.com/Pigamer37/animeflv-stremio-addon/refs/heads/main/views/AnimES.png" alt="AnimES logo" width="256"/></p>

<a href="https://status.stremio-addons.net/endpoints/a6a8d1d8-e564-42dc-bd55-0f027b8ca494" style="display:block" align="center"><img src="https://status.stremio-addons.net/api/v1/endpoints/a6a8d1d8-e564-42dc-bd55-0f027b8ca494/health/badge.svg" alt="Health badge"/><img src="https://status.stremio-addons.net/api/v1/endpoints/a6a8d1d8-e564-42dc-bd55-0f027b8ca494/uptimes/7d/badge.svg" alt="7d uptime" /> Full status page</a>
<!-- <p align="center"><img src="https://www3.animeflv.net/assets/animeflv/img/logo.png?v=2.3" alt="AnimeFLV logo" width="256"/></p> -->
<p align="center"><img src="https://animeav1.com/img/logo-dark.svg" alt="AnimeAV1 logo" width="256"/></p>
<p align="center"><img src="https://i.imgur.com/cE0mosE.png" alt="Henaojara logo" width="256"/></p>
<p align="center"><img src="https://tioanime.com/assets/img/logo-dark.png" alt="Henaojara logo" width="256"/></p>
<!-- <p align="center"><img src="https://animejara.com/wp-content/uploads/2025/11/ANIMEJARA_INICIO3.png" alt="AnimeJara logo" width="300"/></p> -->
<!-- <p align="center"><img src="https://cdn.jkdesa.com/assets3/css/img/jkanimenet-dark.png?v=2.0.184" alt="JKAnime logo" width="256"/></p> -->
<p align="center"><img src="https://latanime.org/img/logito.png" alt="Latanime logo" width="256"/></p>
<p align="center"><img src="https://apotoxinfansub.com/images/isologo.svg" alt="Apotoxin Fansub logo" width="256"/></p>
<p align="center"><img src="https://porygonsubs.com/assets/img/logo-2.png" alt="PorygonSubs logo" width="256"/></p>
<!-- <p align="center"><img src="https://animegratis.net/icons/logo_animegratis_web_desktop.webp" alt="AnimeGratis logo" width="256"/></p> -->
Node.js and express.js based addon to add AnimeAV1, Henaojara, TioAnime, Latanime, Apotoxin Fansub & PorygonSubs functionallity to Stremio, not affiliated with any of them. (I'm new to backend so I'm using it as a learning experience).

## Normal use
### Install
Your best bet is to use the [addon's page on the community addon store/list](https://stremio-addons.net/addons/animeflv). This page let's you install the addon in any Stremio client you want or copy its manifest. This page also will tell you if there are any alternative deployments, if the addon is up, etc.

However, you can also install it by visiting <https://eb33844c60da-animeflv-stremio-addon.baby-beamup.club/configure>, or by copying <stremio://eb33844c60da-animeflv-stremio-addon.baby-beamup.club/manifest.json> on your browser or paste <https://eb33844c60da-animeflv-stremio-addon.baby-beamup.club/manifest.json> on the Stremio addons search bar :mag: or the Add addon button.

### Features:
- :tv: Catalog of currently airing anime, to keep up with what is currently being released
- :mag: Search the AnimeAV1, Henaojara, TioAnime & Latanime databases/catalogs through Stremio's searchbar, or filter them by genre in the Discovery tab
- :wrench: Compatible with other addons, like Cinemeta, TMDB or kitsu so you can use your preferred metadata provider (see [supported ID's](#endpoints) for technical details)
- :page_with_curl: See metadata extracted from AnimeAV1, Henaojara, TioAnime, Latanime & PorygonSubs natively in Stremio, like synopses/overviews, genres, related media, episode lists and release dates for upcoming episodes
  - :calendar: If you add series to your library (through an AnimeFLV or TioAnime ID), upcoming episodes will show up in your Stremio calendar!
- :satellite: Provides stream sources from AnimeAV1, Henaojara, TioAnime, Latanime, Apotoxin Fansub & PorygonSubs
  - :mag_right: Detective Conan episodes and movies also get Apotoxin Fansub's torrents (they play directly in Stremio) and streams. Apotoxin only subtitles Conan, so it has no catalog of its own
  - :mag_right: Pokémon and the other series PorygonSubs subtitles also get its streams (matched by IMDB ID for Pokémon, and by title for the rest)

This addon provides metadata and streaming options from AnimeAV1, Henaojara, TioAnime, Latanime, Apotoxin Fansub & PorygonSubs. It offers a catalog with airing anime on the homepage, and a searchable catalog of all AnimeAV1, Henaojara, TioAnime, Latanime & PorygonSubs, even being able to filter by genre. Additionally, when you open an item on Stremio that matches some parameters set in the manifest (generated on [`index.js`](index.js)), or whenever you start watching something, the platform will call this addon. When the program can get the data for the item you are about to watch, some metadata will be provided and/or streaming options will appear as "AnimeFLV ...", "AnimeAV1 ...", "Henaojara ...", etc. (the ones marked as external open a player on your browser, working on getting more sources to be watchable directly on Stremio. You can add them by [configuring the addon](https://eb33844c60da-animeflv-stremio-addon.baby-beamup.club/configure), as they are not added by default).

> [!TIP]
> ### Recommendations
> 1. Right now, the metadata provided by Cinemeta (the default meta and catalog addon), the TMDB meta addon or the Anime kitsu addon is much richer and works well with other addons, as they just use IMDB ID's, TMDB ID's or kitsu ID's respectively to provide and identify content. This addon should work with items provided by these catalogs, so you can get AnimeAV1's, Henaojara's, TioAnime's and Latanime's streams/sources while getting **their** metadata.
> 2. Learning japanese? I have a [Japanese subtitle addon](https://github.com/Pigamer37/buta-no-subs-stremio-addon), and there's also the [Strelingo Addon](https://github.com/Serkali-sudo), which lets you **see two subtitle languages at the same time** (English and Japanese, for example), and uses the former as a provider for Japanese subs.

## Tips are welcome!
If you like the addon and would like to thank me monetarily, you can do so through ko-fi. Thank you! :money_with_wings:\
[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/M4M219PJVI)

## Endpoints
Here's the path to call it (parameters are marked by being enclosed in {} and described below):
```
/{resource}/{type}/{ID}.json
```
Parameters
1. `resource`: stream and meta are very self explanatory, and catalog exposes a list of anime. 
   - When using catalog as a resource, you can also call `/catalog/{type}/{ID}/search={query}.json` where `query` is what to search for on AnimeAV1, Henaojara, TioAnime, Latanime & PorygonSubs, or `/catalog/{type}/{ID}/genre={query}.json` where `query` is the genre ([there's a list of genres in the manifest](index.js#L35), and `query` must match one exactly) to search or filter the whole AnimeFLV/AnimeAV1/Henaojara/TioAnime database. It's defined this way to work with Stremio. Use `animeflv`/`animeav1`... or `animeflv|genres`/`animeav1|genres`/`henaojara|genres`... as the `ID`, or use `animeflv|onair`/`animeav1|onair`/`henaojara|onair`... (without search or genre queries) to get a list of currently airing anime.
2. `type`: should not matter, but to make sure, use 'movie' or 'series' depending on what the item is
3. `ID`: Except for IMDB, different seasons have different ID's. Here we have some options:
   - `AnimeAV1 ID`: starts with "animeav1:", followed by the series AnimeAV1 slug, always. This is the "native" ID type and the one the catalogs the addon offers use. You can specify an episode number if you want. Example: `animeav1:kono-subarashii-sekai-ni-shukufuku-wo:2` *should* give results for Konosuba (Season 1 was specified with the AnimeAV1 slug) Episode 2
   - `Henaojara ID`: starts with "henaojara:", followed by the series Henaojara slug, always. This is the "native" ID type and the one the catalogs the addon offers use. You can specify an episode number if you want. Example: `henaojara:kono-subarashii-sekai-ni-shukufuku-wo:2` *should* give results for Konosuba (Season 1 was specified with the Henaojara slug) Episode 2
   - `TioAnime ID`: starts with "tioanime:", followed by the series TioAnime slug, always. This is the "native" ID type and the one the catalogs the addon offers use. You can specify an episode number if you want. Example: `tioanime:kono-subarashii-sekai-ni-shukufuku-wo:2` *should* give results for Konosuba (Season 1 was specified with the TioAnime slug) Episode 2
   - `Latanime ID`: starts with "latanime:", followed by the series Latanime slug, always. This is the "native" ID type and the one the catalogs the addon offers use. You can specify an episode number if you want. Example: `latanime:konosuba-s1-ova-castellano:2` *should* give results for Konosuba (Season 1 was specified with the Latanime slug) Episode 2 (only Spain dub results because of the slug)
   - `PorygonSubs ID`: starts with "porygonsubs:", followed by the series PorygonSubs slug, always. This is the "native" ID type and the one the catalogs the addon offers use. You can specify an episode number if you want. Example: `porygonsubs:death-note:2` *should* give results for Death Note Episode 2
   
   > [!NOTE]
   > These native ID's usually are the same (like in the example), but sometimes they may differ between them (specially on Latanime). Latanime also uses multiple slugs when using an external ID for streams, so all versions (original japanese, latin and castillian spanish) get listed

   - `IMDB ID`: starts with "tt", followed by a number, always. If you are looking for a series, you can specify the season and episode numbers. Example: `tt5370118:1:2` *should* give results for Konosuba Season 1 Episode 2
   - `TMDB ID`: starts with "tmdb:", followed by a number, always. You can specify a season and episode number if you want. Example: `tmdb:65844:1:2` *should* give results for Konosuba Season 1 Episode 2
   - `kitsu ID`: starts with "kitsu:", followed by a number, always. You can specify an episode number if you want. Example: `kitsu:10941:2` *should* give results for Konosuba (Season 1 was specified with the kitsu ID) Episode 2
   - `AniList ID`: starts with "anilist:", followed by a number, always. You can specify an episode number if you want. Example: `anilist:21202:2` *should* give results for Konosuba (Season 1 was specified with the AniList ID) Episode 2
   - `MyAnimeList ID`: starts with "mal:", followed by a number, always. You can specify an episode number if you want. Example: `mal:30831:2` *should* give results for Konosuba (Season 1 was specified with the AniList ID) Episode 2
   - `aniDB ID`: starts with "anidb:", followed by a number, always. You can specify an episode number if you want. Example: `anidb:11261:2` *should* give results for Konosuba (Season 1 was specified with the AniList ID) Episode 2

You can add some configuration before the call. Right now, the only available config is:
  - `externalStreams`: adds external streams (they open on a browser) to the bottom of the results (values other than true are considered false `/externalStreams=true/stream/...`)

## Run locally
> [!IMPORTANT]
> 0. Previous steps/requirements:
>  - This project runs on Node.js, so install both Node.js and the npm (Node Package Manager)
>  - You'll need to get all necessary API keys. Right now you only need to get keys for the TMDB API [^API], which is free. This addon uses the AniList API and <https://relations.yuna.moe/api/v2> too, but those don't need a key/authentication for publicly accessible data
> [^API]: Because of how it works, you can *probably* (I have not tested this) get away with not setting these keys, and you'll just won't be able to process IMDB ID (starting with "tt") or TMDB ID ("tmdb:") based items.
>  - Enter your parameters inside a .env file like this: [^dotenv]
> [^dotenv]: You just need to make a file inside the top level repository folder, enter the required information and rename it ".env". You don't need to install the **dotenv** npm package manually, the next steps will take care of project dependencies.
>    ```
>    TMDB_API_READ_TOKEN = yourTMDBAPIReadToken
>    TMDB_API_KEY = yourTMDBAPIkey
>    ```
1. Clone the repo/dowload the code on your machine however you like, and navigate to the project's directory (where `package.json` resides)
2. Run the following command to install all necessary dependencies based on `package.json`:
```bash
npm install
```
3. Run a local instance of the server
> [!TIP]
> You can run a convenient instance of the project that will restart itself when you make changes to the files (after saving) using `nodemon`, with the preprogrammed devStartWeb command (`nodemon index.js` under the hood) with:
> ```bash
> npm run devStartWeb
> ```
5. Make requests to the app on localhost:3000 (or the port set in an environment variable if it exists) or by using Stremio, in which case you'll need to install the addon (just provide Stremio the manifest url: "https://localhost:3000/manifest.json", for example)
> [!TIP]
> When running locally, your IP and the server's IP are the same, so you can uncomment [the code on `streamParsing.js`](lib/streamParsing.js#L30) that extracts StreamTape, Streamwish, Okru, Mixdrop & Voe links and they should work inside of Stremio (see [TO DO](#to-do)).

## If a site blocks the server
Some sites block whole IP ranges: JKAnime answers 403 to datacenter IPs such as GitHub's runners while working for users. If that happens to your server, route the requests through a proxy without changing any code (Node 22.21+ or 24.5+):
```bash
NODE_USE_ENV_PROXY=1 HTTPS_PROXY=http://user:password@proxy-host:port npm start
```
Add `NO_PROXY=api.themoviedb.org,graphql.anilist.co` to keep the metadata APIs on the direct connection.

## Acknowledgements:
> [!NOTE]
> <p align="center"><img src="https://animeav1.com/img/logo-dark.svg" alt="AnimeAV1 logo" width="256"/></p>
> This application/addon uses AnimeAV1 but is not endorsed, certified, or otherwise approved by AnimeAV1.
>
> <p align="center"><img src="https://i.imgur.com/cE0mosE.png" alt="Henaojara logo" width="256"/></p>
> This application/addon uses Henaojara but is not endorsed, certified, or otherwise approved by Henaojara.
>
> <p align="center"><img src="https://tioanime.com/assets/img/logo-dark.png" alt="Henaojara logo" width="256"/></p>
> This application/addon uses TioAnime but is not endorsed, certified, or otherwise approved by TioAnime.
>
> <p align="center"><img src="https://latanime.org/img/logito.png" alt="Latanime logo" width="256"/></p>
> This application/addon uses Latanime but is not endorsed, certified, or otherwise approved by Latanime.
>
> <p align="center"><img src="https://apotoxinfansub.com/images/isologo.svg" alt="Apotoxin Fansub logo" width="256"/></p>
> This application/addon uses Apotoxin Fansub but is not endorsed, certified, or otherwise approved by Apotoxin Fansub.
>
> <p align="center"><img src="https://porygonsubs.com/assets/img/logo-2.png" alt="PorygonSubs logo" width="256"/></p>
> This application/addon uses PorygonSubs but is not endorsed, certified, or otherwise approved by PorygonSubs.
>
<!-- > <p align="center"><img src="https://animegratis.net/icons/logo_animegratis_web_desktop.webp" alt="AnimeGratis logo" width="256"/></p>
> This application/addon uses AnimeGratis but is not endorsed, certified, or otherwise approved by AnimeGratis.
> -->
<!-- > <p align="center"><img src="https://www3.animeflv.net/assets/animeflv/img/logo.png?v=2.3" alt="AnimeFLV logo" width="256"/></p>
> This application/addon uses AnimeFLV but is not endorsed, certified, or otherwise approved by AnimeFLV.
> -->
<!-- > <p align="center"><img src="https://animejara.com/wp-content/uploads/2025/11/ANIMEJARA_INICIO3.png" alt="AnimeJara logo" width="300"/></p>
> This application/addon uses AnimeJara but is not endorsed, certified, or otherwise approved by AnimeJara.
> -->
<!-- > <p align="center"><img src="https://cdn.jkdesa.com/assets3/css/img/jkanimenet-dark.png?v=2.0.184" alt="JKAnime logo" width="256"/></p>
> This application/addon uses JKAnime but is not endorsed, certified, or otherwise approved by JKAnime.
> -->
<!-- > [The unofficial AnimeFLV API](https://animeflv.ahmedrangel.com/api)
> This application/addon uses the unofficial AnimeFLV API (or its adapted code) but is not endorsed, certified, or otherwise approved by it.
> -->
> ![The Movie DataBase logo](https://www.themoviedb.org/assets/2/v4/logos/v2/blue_long_2-9665a76b1ae401a510ec1e0ca40ddcb3b0cfe45f1d51b77a308fea0845885648.svg)
> This application/addon uses TMDB and the TMDB API but is not endorsed, certified, or otherwise approved by TMDB.
>
> In case TMDB doesn't work, the [Cinemeta Stremio Addon](https://v3-cinemeta.strem.io/) will be used to get the item's metadata.

## TO DO:
- [X] Publish to Stremio Addon Catalog (not on Beam Up, because the beamup tool is not working for me)
- [X] Implement Stremio's `skip` extra argument functionality for pagination (each query outputs 24 results)
- [ ] Research how to get the files directly to Stremio instead of having to send an external link (Streamtape, Streamwish, Okru, Mixdrop & Voe streams are IP bound 😞) For now, these services work inside Stremio also on the public instance:
  - [X] YourUpload
  - [X] MP4Upload
  - [X] Uqload

### Enhancements/new features
- [X] Support MyAnimeList, AniDB, AniList and kitsu ID's and thus the kitsu and MALSync Stremio addons via <https://relations.yuna.moe/api/v2>
- [X] Offer "On Air" catalog and searchable catalog
- [X] Make catalog searchable by genre. Up to 4 can be queried at once
  - [ ] Stremio doesn't reflect a multiple genre search on the UI so only one genre can be queried through the app so it doesn't appear buggy
- [X] Support Metadata requests
   - [X] Get upcoming episodes with correct dates
     - [X] Get Stremio to show `UPCOMING` tags on upcoming episodes and show them on the calendar (undocumented, but reverse engineered)
   - [X] Get and display the item's related entries (prequels/sequels, spinoffs, alternative retellings...)
   - [X] Get episode thumbnails
   - [X] Get series background images
   - [ ] Get series logos
   - [ ] Get episode overviews
- [X] Touch up the views (the homepage, mainly)
- [ ] Investigate Stremio API

## Documentation used:
- [Stremio Addon guide](https://stremio.github.io/stremio-addon-guide/basics)
- [Stremio Addon docs](https://github.com/Stremio/stremio-addon-sdk/tree/master/docs)
- [TMDB API](https://developer.themoviedb.org/docs/getting-started)
- Node.js docs
- Express.js docs
- [MDN docs](https://developer.mozilla.org/en-US/docs/Web)
- [JSDoc docs](https://jsdoc.app/)
