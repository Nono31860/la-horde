/* =====================================================================
   LES ÉPOQUES : après Nyx'thar, le temps se déchire.
   Chaque époque a ses chapitres, ses boss, ses décors et ses illustrations.
   La Horde revient à chaque fois sous une nouvelle forme, et chaque époque est plus dure que la précédente.
   ===================================================================== */
window.ERA_DATA = [
  null, // 0 : le Moyen Âge (les données sont dans index.html)
  {
    id: 'pirates', n: "L'Âge des Pirates", e: '🏴‍☠️', short: 'Pirates',
    desc: "Les mers du Sud, au temps des galions. La Horde est revenue en pirates maudits.",
    // décors (bg/pi_*.png)
    bg: ['pi_plage', 'pi_port', 'pi_brume', 'pi_lagon', 'pi_navire', 'pi_ile', 'pi_tempete', 'pi_epaves', 'pi_abysses', 'pi_neant'],
    scene: { orage: 'pi_tempete', feu: 'pi_plage', nuit: 'pi_taverne', chemin: 'pi_jungle', cloitre: 'pi_cabine', cave: 'pi_grotte' },
    lieux: ['le phare', 'la crique', 'le quai', 'la plantation', 'le marché aux épices', 'la capitainerie', 'le chantier naval', 'la taverne du Rhum', "l'îlot aux mouettes", 'la batterie de canons'],
    // illustrations propres à l'époque (img/a_<nom>.png), prioritaires sur celles du Moyen Âge
    art: { '🏴‍☠️': 'pi_mousse', '🦀': 'pi_crabe', '🏮': 'pi_lanterne', '🦜': 'pi_perroquet', '🧭': 'pi_corsaire', '🛶': 'pi_chaloupe', '💣': 'pi_canon',
      '🛢️': 'pi_tonneau', '💀': 'pi_squelette', '🔥': 'pi_feufollet', '⛵': 'pi_fantome', '🌫️': 'pi_brume', '🧜‍♀️': 'pi_sirene', '⚡': 'pi_anguille', '🐟': 'pi_poissonhomme',
      '🪼': 'pi_meduse', '🪝': 'pi_elite', '🚢': 'pi_galion', '🧨': 'pi_canon', '🦈': 'pi_requin', '🐒': 'pi_singe', '🌺': 'pi_plante', '🗿': 'pi_tiki', '🐍': 'pi_serpent',
      '💨': 'pi_esprit', '🌪️': 'pi_trombe', '🕊️': 'pi_albatros', '🥴': 'pi_mousse', '🧟': 'pi_noye', '⚰️': 'pi_cercueil', '🐚': 'pi_bernard', '⚓': 'pi_ancre',
      '🦑': 'pi_tentacule', '🐡': 'pi_baudroie', '🐙': 'pi_pieuvre', '🌀': 'pi_portail', '🎭': 'pi_masque', '👁️': 'pi_oeil', '🐉': 'pi_leviathan', '🫧': 'pi_kraken', '🔫': 'pi_chasseur', '🧰': 'pi_tresor', '🗺️': 'pi_carte',
      // boss
      '🦷': 'pi_b_gruel', '👒': 'pi_b_morvenne', '☠️': 'pi_b_osblanc', '🔱': 'pi_b_ondine', '👑': 'pi_b_grizzlak', '🪸': 'pi_b_colosse', '🌩️': 'pi_b_zephyra',
      '🏚️': 'pi_b_vliche', '🦞': 'pi_b_kraknor', '🌑': 'pi_b_nyxthar' },
    unlock: [0, 0, 0, 0, 0, 1, 1, 2, 2, 3],
    // bâtiments de l'époque (même effet qu'au Moyen Âge, autre nom et autre image : img/v_pi_<clé>.png)
    up: { forge: ['🗡️', 'Forge à sabres'], remparts: ['🪵', 'Palissade'], ecuries: ['⛵', 'Chantier naval'], chapelle: ['🪸', 'Sanctuaire de corail'],
      marche: ['🌶️', 'Marché aux épices'], tresor: ['💰', 'Cache au trésor'], caserne: ['🏴‍☠️', 'Quartier des boucaniers'], taverne: ['🍺', 'Taverne du Rhum'],
      tour: ['🗼', 'Phare'], banque: ['🧰', 'Coffre du gouverneur'], atelier: ['🪚', 'Atelier du charpentier'], arsenal: ['🛢️', 'Poudrière'],
      fonderie: ['💣', 'Fonderie de canons'], academie: ['🧭', 'École des corsaires'], menagerie: ['🦜', 'Volière'] },
    // objets de l'époque
    items: {
      arme: [['🗡️', 'Sabre'], ['🔪', 'Coutelas'], ['🔫', 'Pistolet à silex'], ['🔱', 'Harpon'], ['🪓', "Hache d'abordage"], ['⚓', 'Ancre de combat'], ['🦯', 'Rapière de corsaire'], ['🪝', 'Crochet']],
      bouclier: [['🛡️', 'Rondache'], ['🧥', 'Cuirasse de capitaine'], ['🐢', 'Carapace de tortue'], ['🦺', 'Gilet de cuir'], ['🛟', 'Bouée cerclée de fer'], ['🪵', 'Pavois de pont']],
      amulette: [['⚫', 'Perle noire'], ['🦷', 'Dent de requin'], ['🪙', 'Doublon maudit'], ['🧭', 'Boussole enchantée'], ['🔭', 'Longue-vue'], ['🐚', 'Conque des sirènes'], ['🦴', 'Os de kraken']],
      bottes: [['👢', 'Bottes de pont'], ['🥾', 'Bottes de capitaine'], ['🦵', 'Jambe de bois'], ['🩴', 'Sandales de corail'], ['🎩', 'Tricorne']],
    },
    sufx: ['', ' solide', ' du flibustier', ' du capitaine', ' des abysses'],
    chaps: [
      { n: 'Les naufrageurs', need: 6, diff: 0,
        intro: "Le portail t'a jeté sur une plage des mers du Sud. Des gobelins en bandana allument de faux phares pour briser les navires.",
        boss: { name: 'Gruel Dent-de-Requin', e: '🦷', h: 'pi_gruel', t: 'Gruel Dent-de-Requin, mi-pirate mi-requin, sort des vagues avec son harpon. Sa jambe de bois martèle le quai !' },
        foes: [
          { e: '🏴‍☠️', t: '{n} mousses gobelins débarquent près de {l}, sabre rouillé au poing.' },
          { e: '🦀', t: 'Des crabes géants dressés par la Horde pincent tout ce qui bouge à {l}.' },
          { e: '🏮', t: 'Un naufrageur agite une lanterne près de {l} pour attirer les navires sur les récifs.' },
          { e: '🦜', t: 'Des perroquets voleurs piquent les pièces de {l} et les rapportent aux pirates.' },
        ] },
      { n: 'Les corsaires', need: 8, diff: -6,
        intro: "Gruel a coulé. Mais la Capitaine Morvenne et ses corsaires gobelins réclament la ville au nom de la Horde.",
        boss: { name: 'la Capitaine Morvenne', e: '👒', h: 'pi_morvenne', t: 'La Capitaine Morvenne aborde le port avec 200 corsaires. Ses deux pistolets ne ratent jamais.' },
        foes: [
          { e: '🧭', t: '{n} corsaires gobelins pillent les entrepôts de {l}.' },
          { e: '🛶', t: "Une chaloupe d'abordage pleine de pirates fonce vers {l} !" },
          { e: '💣', t: 'Des canonniers pirates bombardent {l} depuis la mer.' },
          { e: '🛢️', t: 'Des contrebandiers cachés dans des tonneaux de rhum sont entrés dans {l}.' },
        ] },
      { n: 'La flotte fantôme', need: 10, diff: -12,
        intro: "Morvenne a pris la fuite. Dans la brume verte, des navires sans équipage vivant glissent vers la côte.",
        boss: { name: "l'Amiral Os-Blanc", e: '☠️', h: 'pi_osblanc', t: "L'Amiral Os-Blanc, mort depuis cent ans, commande la flotte fantôme. Son sabre traverse les boucliers." },
        foes: [
          { e: '💀', t: '{n} marins squelettes montent à l\'assaut de {l}.' },
          { e: '🔥', t: 'Des feux follets égarent les pêcheurs autour de {l}.' },
          { e: '⛵', t: 'Un navire fantôme jette l\'ancre devant {l}. Personne à bord… en apparence.' },
          { e: '🌫️', t: 'Un brouillard maudit recouvre {l}. On y entend des chants de marins morts.' },
        ] },
      { n: 'Les sirènes', need: 12, diff: -18,
        intro: "Os-Blanc est retourné au fond. Mais dans le lagon, des chants attirent les marins vers les rochers.",
        boss: { name: 'Ondine la Sirène noire', e: '🔱', h: 'pi_ondine', t: 'Ondine, reine des sirènes noires, soulève le lagon avec son trident. Ne l\'écoute surtout pas chanter.' },
        foes: [
          { e: '🧜‍♀️', t: 'Des sirènes chantent près de {l}. Les marins sautent à l\'eau un par un.' },
          { e: '⚡', t: 'Des anguilles électriques ont envahi les filets de {l}.' },
          { e: '🐟', t: '{n} hommes-poissons sortent de l\'eau avec des lances de corail à {l}.' },
          { e: '🪼', t: 'Des méduses géantes dérivent vers la plage de {l}.' },
        ] },
      { n: 'Le Capitaine Grizzlak', need: 14, diff: -24,
        intro: "Grizzlak n'était pas mort. Le temps l'a recraché ici, avec une barbe d'algues et le plus grand galion des mers.",
        boss: { name: "Grizzlak Barbe-d'Algue", e: '👑', h: 'pi_grizzlak', t: "GRIZZLAK BARBE-D'ALGUE. Le roi des gobelins est devenu roi des pirates, et son ancre écrase tout." },
        foes: [
          { e: '🪝', t: "L'équipage d'élite de Grizzlak ({n} pirates) prend d'assaut {l}." },
          { e: '🚢', t: 'Un galion de guerre noir mouille devant {l}, canons ouverts.' },
          { e: '🧨', t: '{n} canons tirent une bordée complète sur {l} !' },
          { e: '🦈', t: 'Grizzlak a lâché ses requins dressés dans le port de {l}.' },
        ] },
      // ----- Chapitres ouverts par les règnes suivants à cette époque -----
      { n: "L'île aux crânes", need: 16, diff: -30,
        intro: "Grizzlak a sombré avec son galion. Sa carte au trésor mène à une île en forme de crâne, et quelque chose de grand y dort.",
        boss: { name: 'le Colosse de corail', e: '🪸', h: 'pi_colosse', t: "Le Colosse de corail se lève du récif. Chacun de ses pas fait trembler l'île." },
        foes: [
          { e: '🐒', t: 'Des singes pirates volent les provisions de {l}.' },
          { e: '🌺', t: 'Une plante carnivore géante a poussé au milieu de {l}.' },
          { e: '🗿', t: 'Les gardiens tiki se réveillent près de {l}. Leurs yeux brillent.' },
          { e: '🐍', t: 'Des serpents de la jungle infestent {l}.' },
        ] },
      { n: 'La tempête', need: 18, diff: -36,
        intro: "Le Colosse est en miettes. Le ciel noircit : Zéphyra, la sorcière des vents, veut engloutir la flotte royale.",
        boss: { name: 'Zéphyra, sorcière des vents', e: '🌩️', h: 'pi_zephyra', t: 'Zéphyra danse au cœur de la tempête. Chaque geste de ses mains fait tomber la foudre.' },
        foes: [
          { e: '💨', t: 'Des esprits du vent arrachent les voiles de {l}.' },
          { e: '🌪️', t: 'Une trombe marine avance droit sur {l} !' },
          { e: '🕊️', t: 'Des albatros géants attaquent les vigies de {l}.' },
          { e: '🥴', t: '{n} matelots rendus fous par la tempête se mutinent à {l}.' },
        ] },
      { n: 'Le cimetière des navires', need: 20, diff: -42,
        intro: "La tempête s'est calmée. Elle t'a poussé jusqu'au cimetière des navires, où les épaves se réveillent.",
        boss: { name: 'le Vaisseau-Liche', e: '🏚️', h: 'pi_vliche', t: "Le Vaisseau-Liche, fait de cent épaves cousues ensemble, crache un feu vert par sa figure de proue." },
        foes: [
          { e: '🧟', t: '{n} noyés remontent des épaves vers {l}.' },
          { e: '⚰️', t: 'Des cercueils flottants s\'échouent sur {l}. Ils sont ouverts.' },
          { e: '🐚', t: 'Un bernard-l\'ermite géant a fait sa coquille d\'une épave près de {l}.' },
          { e: '⚓', t: 'Une ancre maudite traîne au fond et tire {l} vers les abysses.' },
        ] },
      { n: 'Les abysses', need: 22, diff: -48,
        intro: 'Le Vaisseau-Liche a coulé pour de bon. Sous lui, les abysses s\'ouvrent : Kraknor, le kraken, a faim.',
        boss: { name: 'Kraknor le Kraken', e: '🦞', h: 'pi_kraknor', t: 'Kraknor sort des abysses. Ses tentacules enserrent trois navires à la fois.' },
        foes: [
          { e: '🦑', t: 'Des tentacules sortent de l\'eau autour de {l} !' },
          { e: '🐡', t: 'Des poissons-lanternes des abysses hypnotisent les marins de {l}.' },
          { e: '🐙', t: 'Une pieuvre pirate (oui, avec un pistolet) braque {l}.' },
          { e: '🦈', t: 'Des requins des abysses tournent autour de {l}.' },
        ] },
      { n: 'Le Seigneur des Marées', need: 25, diff: -55,
        intro: "Kraknor est vaincu. Au centre de l'océan, un tourbillon noir avale les étoiles. Nyx'thar a survécu au Néant, et il règne sur les marées.",
        boss: { name: "Nyx'thar, Seigneur des Marées", e: '🌑', h: 'pi_nyxthar', t: "NYX'THAR, SEIGNEUR DES MARÉES. L'océan entier se soulève. C'est la dernière bataille des mers du Sud." },
        foes: [
          { e: '🌀', t: 'Un tourbillon du Néant s\'ouvre devant {l}.' },
          { e: '🎭', t: '{n} marins sans visage débarquent à {l} en silence.' },
          { e: '👁️', t: "L'Œil des marées flotte au-dessus de {l}." },
          { e: '🐉', t: 'Un léviathan surgit des vagues devant {l} !' },
        ] },
    ],
    foesN: [
      [['Mousses maudits', 'lache'], ['Crabes géants', 'cuirasse'], ['Naufrageurs', 'maudit'], ['Perroquets voleurs', 'rapide']],
      [['Corsaires gobelins', 'riche'], ["Chaloupe d'abordage", 'rapide'], ['Canonniers', 'enrage'], ['Contrebandiers', 'lache']],
      [['Marins squelettes', 'cuirasse'], ['Feux follets', 'maudit'], ['Navire fantôme', 'soigneur'], ['Brouillard maudit', 'maudit']],
      [['Sirènes', 'maudit'], ['Anguilles électriques', 'rapide'], ['Hommes-poissons', 'colosse'], ['Méduses géantes', 'soigneur']],
      [["Équipage d'élite", 'cuirasse'], ['Galion de guerre', 'colosse'], ['Bordée de canons', 'enrage'], ['Requins dressés', 'rapide']],
      [['Singes pirates', 'lache'], ['Plante carnivore', 'soigneur'], ['Gardiens tiki', 'cuirasse'], ['Serpents de jungle', 'rapide']],
      [['Esprits du vent', 'maudit'], ['Trombe marine', 'enrage'], ['Albatros géants', 'rapide'], ['Matelots fous', 'riche']],
      [['Noyés', 'soigneur'], ['Cercueils flottants', 'maudit'], ["Bernard-l'ermite géant", 'colosse'], ['Ancre maudite', 'cuirasse']],
      [['Tentacules', 'colosse'], ['Poissons-lanternes', 'maudit'], ['Pieuvre pirate', 'riche'], ['Requins des abysses', 'enrage']],
      [['Tourbillon du Néant', 'soigneur'], ['Marins sans visage', 'riche'], ['Œil des marées', 'maudit'], ['Léviathan', 'colosse']],
    ],
    ftype: [['pillard', 'bete', 'pillard', 'bete'], ['pillard', 'pillard', 'geant', 'pillard'], ['magie', 'magie', 'geant', 'magie'],
      ['magie', 'bete', 'bete', 'bete'], ['pillard', 'geant', 'geant', 'bete'], ['bete', 'bete', 'magie', 'bete'], ['magie', 'geant', 'bete', 'pillard'],
      ['magie', 'magie', 'geant', 'geant'], ['geant', 'magie', 'pillard', 'bete'], ['magie', 'pillard', 'magie', 'geant']],
    // histoire d'arrivée (images + légendes)
    story: [
      ['bg/pi_neant.png', "Quand Nyx'thar est tombé, le ciel s'est déchiré. Un tourbillon a aspiré ton château… et ta lignée avec."],
      ['bg/pi_plage.png', "Tes héritiers se réveillent sur une plage des mers du Sud, des siècles plus tard. Les familiers sont là. Les trophées aussi."],
      ['bg/pi_titre.png', "Mais la Horde a traversé le temps elle aussi. Les gobelins portent des bandanas et ont des canons."],
      ['bg/pi_royaume.png', "Il faut tout reconstruire : un fort, un port, une flotte. Le dernier rempart, cette fois, est face à la mer."],
    ],
  },
];
