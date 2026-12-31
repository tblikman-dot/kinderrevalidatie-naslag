// Service worker: zorgt dat de app ook zonder internet opent.
// Strategie: netwerk eerst, cache als terugval. Online krijg je dus altijd de
// nieuwste inhoud (belangrijk bij richtlijnteksten), offline de laatste versie
// die je hebt gezien.
//
// Let op bij wijzigen: verhoog CACHE_VERSIE, anders blijven oude bestanden hangen.
const CACHE_VERSIE = 'krn-v119';

const APP_BESTANDEN = [
  './',
  './index.html',
  './feedback.html',
  './kpb-supervisie.html',
  './consulent-neurologie.html',
  './indeling.js',
  './kern.js',
  './palet.js',
  './inhoud.js',
  './app.js',
  './fotos.js',
  './style.css',
  './beslisboom-heup.html',
  './gmfcs.html',
  './cp-controles.html',
  './gas-light.html',
  './heup-data.js',
  './sb-controles.html',
  './scoliose.html',
  './spasticiteit-dystonie.html',
  './doelspieren.html',
  './dosering.html',
  './rcp-spieren.html',
  './rcp-data.js',
  './epictekst.js',
  './echo-landmarks.html',
  './echo-heup-psoas.webp',
  './echo-semitendinosus.webp',
  './myotomen.html',
  './tetheredcord.html',
  './mdo-notitie.html',
  './mdo-data.js',
  './kro.html',
  './kro-data.js',
  './neurogene-blaas.html',
  './neurogene-blaas-schema.jpg',
  './zenuwen.html',
  './zenuwherstel.html',
  './hipscreen.html',
  './beenlengte.html',
  './heupdysplasie.html',
  './heupfoto.html',
  './heupecho.html',
  './rotatie.html',
  './metatarsus.html',
  './voetlijn-illustratie.png',
  './anteversie-curve.png',
  './ddh-stroomschema.html',
  './stroomschema-ddh.pdf',
  './groeisturing.html',
  './epifysiodese.html',
  './multiplier.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_VERSIE)
      .then(cache => cache.addAll(APP_BESTANDEN))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(namen => Promise.all(
        namen.filter(n => n !== CACHE_VERSIE).map(n => caches.delete(n))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;

  // Alleen gewone ophaalacties van deze site; YouTube-embeds, richtlijnlinks en
  // externe afbeeldingen laten we met rust — die horen niet in de cache en
  // werken sowieso niet offline.
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== self.location.origin) return;

  event.respondWith(
    fetch(req)
      .then(res => {
        // geslaagde ophaalactie ook bewaren voor de volgende keer
        if (res && res.status === 200 && res.type === 'basic') {
          const kopie = res.clone();
          caches.open(CACHE_VERSIE).then(cache => cache.put(req, kopie));
        }
        return res;
      })
      .catch(() => caches.match(req).then(hit => {
        if (hit) return hit;
        // onbekende pagina zonder verbinding: val terug op de startpagina
        if (req.mode === 'navigate') return caches.match('./index.html');
        return new Response('', { status: 504, statusText: 'Offline' });
      }))
  );
});
