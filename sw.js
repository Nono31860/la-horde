// Réseau d'abord, cache en secours : le jeu marche hors ligne après la première visite.
const CACHE = 'rempart-v36';
const FILES = ['./', 'index.html', 'eras.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'img/logo.png', 'fonts/IMFellDWPica-Regular.ttf',
  'img/map_pi.jpg', ...['v_pi_forge', 'v_pi_remparts', 'v_pi_ecuries', 'v_pi_chapelle', 'v_pi_marche', 'v_pi_tresor', 'v_pi_caserne', 'v_pi_taverne', 'v_pi_tour', 'v_pi_banque', 'v_pi_atelier', 'v_pi_arsenal', 'v_pi_fonderie', 'v_pi_academie', 'v_pi_menagerie', 'v_pi_forge2', 'v_pi_remparts2', 'v_pi_ecuries2', 'v_pi_chapelle2', 'v_pi_marche2', 'v_pi_tresor2', 'v_pi_caserne2', 'v_pi_taverne2', 'v_pi_tour2', 'v_pi_banque2', 'v_pi_atelier2', 'v_pi_arsenal2', 'v_pi_fonderie2', 'v_pi_academie2', 'v_pi_menagerie2', 'v_pi_chateau1', 'v_pi_chateau2', 'v_pi_chateau3', 'v_pi_chateau4', 'v_pi_maison1', 'v_pi_maison2', 'v_pi_drapeau', 'a_pi_pet_bernard', 'a_pi_pet_perroquet', 'a_pi_pet_tortue', 'a_pi_pet_kraken', 'a_pi_pet_hippocampe'].map(n => `img/${n}.png`),
  ...['foret', 'champs', 'brume', 'montagne', 'ruines', 'orage', 'feu', 'nuit', 'chemin', 'cloitre', 'cave', 'royaume', 'village', 'titre', 'mine', 'bd1', 'bd2', 'bd3', 'bd4', 'mine1', 'mine2', 'mine3'].map(n => `bg/${n}.png`),
  ...['gobelin', 'loup', 'archer', 'pyro', 'pillard', 'barque', 'sanglier', 'coupebourse', 'chaman', 'squelette', 'brume', 'crapaud', 'troll',
    'rocher', 'os', 'pont', 'vexa', 'murg', 'grizzlak', 'cheval', 'vache', 'grotte', 'oeuf', 'duel', 'caisse', 'pepites', 'trophee', 'pomme',
    'ferme', 'parchemin', 'chateau', 'des', 'cible', 'coffre', 'roue', 'dragon', 'couronne', 'chapeau', 'diable', 'fete', 'potion', 'hache',
    'boule', 'carte', 'lezard', 'pieces', 'valise', 'luth', 'hibou', 'slime', 'dragonnet', 'renard', 'griffon', 'dragonpet', 'phenix', 'colporteur', 'tourinf', 'creature', 'gobelin_noel', 'renne'].map(n => `img/a_${n}.png`),
  'img/map.jpg',
  ...['pi_abysses', 'pi_brume', 'pi_cabine', 'pi_epaves', 'pi_grotte', 'pi_ile', 'pi_jungle', 'pi_lagon', 'pi_navire', 'pi_neant', 'pi_plage', 'pi_port', 'pi_royaume', 'pi_taverne', 'pi_tempete', 'pi_titre', 'pi_village'].map(n => `bg/${n}.png`),
  ...['a_pi_albatros.png', 'a_pi_ancre.png', 'a_pi_b_colosse.png', 'a_pi_b_grizzlak.png', 'a_pi_b_gruel.png', 'a_pi_b_kraknor.png', 'a_pi_b_morvenne.png', 'a_pi_b_nyxthar.png', 'a_pi_b_ondine.png', 'a_pi_b_osblanc.png', 'a_pi_b_vliche.png', 'a_pi_b_zephyra.png', 'a_pi_baudroie.png', 'a_pi_bernard.png', 'a_pi_canon.png', 'a_pi_chaloupe.png', 'a_pi_corsaire.png', 'a_pi_crabe.png', 'a_pi_elite.png', 'a_pi_esprit.png', 'a_pi_fantome.png', 'a_pi_feufollet.png', 'a_pi_galion.png', 'a_pi_lanterne.png', 'a_pi_leviathan.png', 'a_pi_meduse.png', 'a_pi_mousse.png', 'a_pi_perroquet.png', 'a_pi_pieuvre.png', 'a_pi_plante.png', 'a_pi_poissonhomme.png', 'a_pi_singe.png', 'a_pi_sirene.png', 'a_pi_squelette.png', 'a_pi_tiki.png', 'a_pi_tonneau.png', 'a_pi_trombe.png', 'p_pi_colosse.png', 'p_pi_grizzlak.png', 'p_pi_gruel.png', 'p_pi_kraknor.png', 'p_pi_morvenne.png', 'p_pi_nyxthar.png', 'p_pi_ondine.png', 'p_pi_osblanc.png', 'p_pi_vliche.png', 'p_pi_zephyra.png'].map(n => `img/${n}`),
  ...['roi_aldric', 'la_horde', 'gazette_du_royaume', 'bastien_marchand', 'rosa_la_fermiere', 'pik_espion', 'ysolde_voit_tout', 'sir_gauvin',
    'marchand_louche', 'margot_potions', 'brac_mercenaires', 'krotz_preteur', 'bourbak_les_des', 'grizzlak_roi_gobelin', 'vorthax_l_ancien',
    'skrag_hurleur', 'reine_vexa', 'grand_chaman_murg', 'bouldour'].map(n => `img/p_${n}.png`),
  ...['forge', 'remparts', 'ecuries', 'chapelle', 'marche', 'tresor', 'chateau1', 'chateau2', 'chateau3', 'chateau4', 'maison1', 'maison2',
    'ouvrier', 'drapeau', 'caserne', 'taverne', 'tour', 'banque', 'atelier', 'mine', 'wagon', 'arsenal'].map(n => `img/v_${n}.png`),
  ...['forge', 'remparts', 'ecuries', 'chapelle', 'marche', 'tresor', 'caserne', 'taverne', 'tour', 'banque', 'atelier', 'arsenal'].map(n => `img/v_${n}2.png`),
  ...['milice', 'archers', 'chevaliers', 'catapultes', 'mages'].map(n => `img/u_${n}.png`),
  // v29 : icônes pixel pirates
  ...'anchor back barrel bell bomb buoy card chili coat coral crab deer dizzy dynamite gradcap hibiscus hook jelly jolly knife lantern lobster mermaid monkey octopus palm parrot pearl pegleg pistol pointdown pointright sailboat saw ship snowman strawhat tooth tornado vest'.split(' ').map(n => `img/i_${n}.png`),
  // v18 : poissons, requin, icônes pixel restantes
  ...['carpe', 'truite', 'saumon', 'brochet', 'anguille', 'poissondore', 'requin', 'bouteille'].map(n => `img/a_${n}.png`),
  ...'volcano ruin rocket boomerang compass herb paw wind bolt pine xmas pumpkin storm rod snow lockkey unlock checker gear loupe fullmoon moon point hourglass chick cloud sun rain jump bottle puffer palette meat forge eagle bubbles dove blossom leaves down basket candy speak pray whiteflag magnet tropical warning drop lightning picture pin calendar hand owl fox clown ogem crystal bdiamond syellow sred sblue sblack swhite circle dash play up pause excl quest heart gheart bheart'.split(' ').map(n => `img/i_${n}.png`),
  // v17 : expéditions, PNJ, royaume vivant
  'bg/donjon.png', 'bg/lac.png', ...['cle', 'feu', 'mimique', 'paysan', 'paysanne', 'piege', 'poisson', 'porte', 'relique', 'voleur', 'ysalis'].map(n => `img/a_${n}.png`), 'img/p_ysalis_sorciere.png',
  // v14 : chapitres VI à X, nouveaux bâtiments, icônes pixel
  'bg/marais.png', 'bg/labyrinthe.png', 'bg/terresmortes.png', 'bg/volcan.png', 'bg/neant.png', 'img/a_morgrel.png', 'img/a_kragor.png', 'img/a_malvorn.png', 'img/a_azgal.png', 'img/a_nyxthar.png', 'img/a_moustique.png', 'img/a_croco.png', 'img/a_noye.png', 'img/a_champi.png', 'img/a_scorpion.png', 'img/a_serpent.png', 'img/a_golem.png', 'img/a_chauvesouris.png', 'img/a_spectre.png', 'img/a_vampire.png', 'img/a_cercueil.png', 'img/a_cultiste.png', 'img/a_demon.png', 'img/a_meteore.png', 'img/a_chien.png', 'img/a_forgedemon.png', 'img/a_portail.png', 'img/a_oeil.png', 'img/a_tentacule.png', 'img/a_masque.png', 'img/p_morgrel_sorciere.png', 'img/p_kragor_minotaure.png', 'img/p_malvorn_roi_liche.png', 'img/p_azgal_flammes.png', 'img/p_nyxthar_empereur.png', 'img/p_elwen_elfe.png', 'img/p_orlan_mage.png', 'img/v_fonderie.png', 'img/v_academie.png', 'img/v_menagerie.png', 'img/v_fonderie2.png', 'img/v_academie2.png', 'img/v_menagerie2.png', 'img/i_fast.png', 'img/i_note.png', 'img/i_noteoff.png', 'img/i_padlock.png', 'img/i_auto.png', 'img/i_banner.png', 'img/map2.jpg',
  ...'amulet angel angry apple axe backpack bag bank beard beer bigstar blood boar boat bone book books boom boomerang boot bow bricks bridge build cart castle check chest climb clover coin comet cow crate cross crown cycle dagger deal devil dgreen dice dive dorange dragon dred drum duel dyellow ecu egg eye farmer feather flag flame fleur flycoins fog frog gem gift gloves goblin guard hammer helmet hole horn horse house infinity key lizard lock log lute mail map medal meh mirror music mute ogre orb party phone pickaxe potion prince queen rapier rider ring rock rocket ruin run sad sandal satchel scale scream scroll shell shield shoes shop skull slot sound sparkle star swords talisman target telescope temple tophat torch trident troll trophy turtle volcano wheel wizard wolf'.split(' ').map(n => `img/i_${n}.png`)];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== 'rempart-state').map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then(r => {
    const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
// Rappels : le jeu range son état dans le cache « rempart-state », la synchro périodique vient le lire.
self.addEventListener('periodicsync', e => {
  if (e.tag !== 'rappel') return;
  e.waitUntil((async () => {
    const c = await caches.open('rempart-state'), r = await c.match('state');
    if (!r) return;
    const st = await r.json(), now = Date.now();
    if (!st.on || now - (st.seen || now) < 6 * 36e5 || now - (st.notified || 0) < 20 * 36e5) return;
    const d = new Date(), day = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
    const gift = st.gift !== day;
    await self.registration.showNotification(gift ? 'Ton cadeau du jour t\'attend !' : 'La Horde attaque ton village !', {
      body: gift ? 'Reviens le chercher avant minuit, Majesté.' : 'Tes remparts ont besoin de toi. Reviens défendre le royaume !',
      icon: 'icon-192.png', badge: 'icon-192.png', tag: 'rappel' });
    st.notified = now; await c.put('state', new Response(JSON.stringify(st)));
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => ws.length ? ws[0].focus() : self.clients.openWindow('./')));
});
