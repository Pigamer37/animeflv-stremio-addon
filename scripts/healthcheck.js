const assert = require("assert");
require("../lib/http.js").Install();

const animeAV1 = require("../routes/animeav1.js");
const henaojara = require("../routes/henaojara.js");
const tioanime = require("../routes/tioanime.js");
const latanime = require("../routes/latanime.js");
const porygonsubs = require("../routes/porygonsubs.js");

async function checkSource(name, fn) {
  const t0 = Date.now();
  try {
    const detail = await fn();
    console.log(`PASS [${name}] (${Date.now() - t0}ms): ${detail}`);
    return true;
  } catch (err) {
    console.error(`FAIL [${name}] (${Date.now() - t0}ms): ${err.message}`);
    return false;
  }
}

(async () => {
  const results = await Promise.all([
    checkSource("AnimeAV1", async () => {
      const [genre, onair] = await Promise.all([
        animeAV1.SearchAnimeAV1(undefined, undefined, ["accion"]),
        animeAV1.GetAiringAnimeFromWeb()
      ]);
      assert(genre.length > 0 && onair.length > 0, "empty genre or onair");
      const meta = await animeAV1.GetAnimeBySlug(genre[0].slug);
      assert(meta.name && meta.videos?.length > 0, "missing meta/videos");
      const streams = await animeAV1.GetItemStreams(genre[0].slug, false, meta.videos[0].episode || 1);
      assert(streams.length > 0, "no streams");
      return `genre=${genre.length}, onair=${onair.length}, meta="${meta.name}", streams=${streams.length}`;
    }),
    checkSource("Henaojara", async () => {
      const [genre, onair] = await Promise.all([
        henaojara.SearchHenaojara(undefined, ["accion"]),
        henaojara.GetAiringAnimeFromWeb()
      ]);
      assert(genre.length > 0 && onair.length > 0, "empty genre or onair");
      const meta = await henaojara.GetAnimeBySlug(genre[0].slug);
      assert(meta.name && meta.videos?.length > 0, "missing meta/videos");
      const streams = await henaojara.GetItemStreams(genre[0].slug, false, meta.videos[0].episode || 1);
      assert(streams.length > 0, "no streams");
      return `genre=${genre.length}, onair=${onair.length}, meta="${meta.name}", streams=${streams.length}`;
    }),
    checkSource("TioAnime", async () => {
      const [genre, onair] = await Promise.all([
        tioanime.SearchTioAnime(undefined, undefined, ["accion"]),
        tioanime.GetAiringAnimeFromWeb()
      ]);
      assert(genre.length > 0 && onair.length > 0, "empty genre or onair");
      const meta = await tioanime.GetAnimeBySlug(genre[0].slug);
      assert(meta.name && meta.videos?.length > 0, "missing meta/videos");
      const streams = await tioanime.GetItemStreams(genre[0].slug, false, meta.videos[0].episode || 1);
      assert(streams.length > 0, "no streams");
      return `genre=${genre.length}, onair=${onair.length}, meta="${meta.name}", streams=${streams.length}`;
    }),
    checkSource("Latanime", async () => {
      const [genre, onair] = await Promise.all([
        latanime.SearchLatanime(undefined, undefined, ["accion"]),
        latanime.GetAiringAnimeFromWeb()
      ]);
      assert(genre.length > 0 && onair.length > 0, "empty genre or onair");
      const meta = await latanime.GetAnimeBySlug(genre[0].slug);
      assert(meta.name && meta.videos?.length > 0, "missing meta/videos");
      const streams = await latanime.GetItemStreams(genre[0].slug, false, meta.videos[0].episode || 1, meta.name);
      assert(streams.length > 0, "no streams");
      return `genre=${genre.length}, onair=${onair.length}, meta="${meta.name}", streams=${streams.length}`;
    }),
    checkSource("PorygonSubs", async () => {
      const found = await porygonsubs.SearchPorygonSubs("Death Note");
      assert(found.length > 0, "empty search");
      const streams = await porygonsubs.GetItemStreams(found[0].slug, false, 1);
      assert(streams.length > 0, "no streams");
      return `search=${found.length}, streams=${streams.length}`;
    }),
    checkSource("Internal Extractors", async () => {
      const [av1Streams, latStreams] = await Promise.all([
        animeAV1.GetItemStreams("fullmetal-alchemist-brotherhood", true, 1),
        latanime.GetItemStreams("fullmetal-alchemist-brotherhood-latino", true, 1)
      ]);
      const all = [...av1Streams, ...latStreams];
      const missing = ["MP4Upload", "YourUpload", "Uqload"].filter(
        (host) => !all.some((s) => s.url && s.name.includes(host))
      );
      assert(missing.length === 0, `broken extractors: ${missing.join(", ")}`);
      return `MP4Upload, YourUpload, Uqload OK (${all.length} internal streams)`;
    })
  ]);

  if (results.some((ok) => !ok)) process.exit(1);
})();
