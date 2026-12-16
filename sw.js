// Keeps a copy of the game on the phone so it opens with no internet.
// build-web.mjs fills in the two placeholders. The version comes from the files
// themselves, so publishing a change is enough for phones to pick it up.
const CACHE = 'botnet-d498beca2182';
const FILES = [
  "./",
  "_expo/static/js/web/[id]-53590845a924fe400c11a8f72f3956bc.js",
  "_expo/static/js/web/[id]-634eaf6dc8347d67b59d1f10296b3d32.js",
  "_expo/static/js/web/__common-8c1cef959b9486805f97836e66ec2fa3.js",
  "_expo/static/js/web/__expo-metro-runtime-a75cbb0a3bb0b930e7b6db73a09a7b53.js",
  "_expo/static/js/web/_layout-07ef25c146ee70ea911baaf82f9bdb8c.js",
  "_expo/static/js/web/_layout-8ac7c10cb914e99158662ff139d05eef.js",
  "_expo/static/js/web/entry-86c088042cdbd31765858249989cbc33.js",
  "_expo/static/js/web/hustle-06e848007d0d2593f6575b0b09767c5b.js",
  "_expo/static/js/web/index-e038144111a32e3896272bab97ad3398.js",
  "_expo/static/js/web/jobs-fa01ed7faa46f47af8229819e07f4630.js",
  "_expo/static/js/web/phone-b583552872403b0918d847645f8261a6.js",
  "_expo/static/js/web/settings-c1653e9e1eeaf9b1fc3702e66ecba346.js",
  "_expo/static/js/web/study-20e58e1e98c1fa6250fa12069db437df.js",
  "_expo/static/js/web/upgrades-6c9a82718aed025600262e0f2ec1df4e.js",
  "assets/node_modules/@expo-google-fonts/courier-prime/400Regular/CourierPrime_400Regular.fba4686ed1d1b4ef05ab14db78805dbe.ttf",
  "assets/node_modules/@expo-google-fonts/courier-prime/700Bold/CourierPrime_700Bold.4acfa45d29d240044e0075a8e58f0862.ttf",
  "assets/node_modules/@expo-google-fonts/patrick-hand/400Regular/PatrickHand_400Regular.0b94e62171b862ddb28135554050f315.ttf",
  "assets/node_modules/@expo-google-fonts/vt323/400Regular/VT323_400Regular.034de38c65e202c1cc838e7d014385fd.ttf",
  "assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png",
  "assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png",
  "assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png",
  "assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png",
  "assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png",
  "assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png",
  "assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png",
  "assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png",
  "assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png",
  "assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png",
  "assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png",
  "assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png",
  "assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png",
  "assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png",
  "assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png",
  "assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png",
  "assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png",
  "assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png",
  "favicon.ico",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "manifest.json"
];

// A new version downloads in the background and takes over the next time the game is
// opened. Switching sooner would delete files the open copy may still need.
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' })))),
  );
});

// Other apps share this web address, so only ever delete caches that start with "botnet-".
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k.startsWith('botnet-') && k !== CACHE).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      // Every screen is the same page, so any address inside the game opens it.
      const hit = await cache.match(request.mode === 'navigate' ? './' : request, { ignoreSearch: true });
      return hit ?? fetch(request);
    })(),
  );
});
