/* Ergänzungen zu data.js: Erklärungen zu jeder Auswahl, Talente, Domänen- und Schutzherrzauber,
   abhängige Wahlen (Regeln von 2014) und Gewichte. Alle Texte sind eigene Kurzfassungen. */
(function (g) {
  'use strict';
  const I = g.I18N || require('./i18n.js'), D = g.DND || require('./data.js');
  const set = (node, key, de, en) => { Object.defineProperty(node, key, { enumerable: true, configurable: true, get: () => I.full(I.lang === 'en' ? en : de) }); };
  const loc = x => { I.localize(x); return x; };
  const each = (list, key, map) => Object.keys(map).forEach(id => { const n = D.by(list, id); if (!n) throw new Error('unbekannt: ' + id); set(n, key, map[id][0], map[id][1]); });

  each(D.skills, 'what', {
    acrobatics: ['Balancieren, abrollen, aus einem Griff winden.', 'Balancing, tumbling, slipping out of a grapple.'],
    animal: ['Tiere beruhigen, ihre Absicht erkennen, ein scheuendes Reittier halten.', 'Calming animals, reading their intent, controlling a spooked mount.'],
    arcana: ['Wissen über Zauber, magische Gegenstände, Symbole und Ebenen.', 'Knowledge of spells, magic items, symbols and planes.'],
    athletics: ['Klettern, springen, schwimmen, jemanden packen oder umstoßen.', 'Climbing, jumping, swimming, grappling or shoving someone.'],
    deception: ['Überzeugend lügen, bluffen, sich als jemand anderes ausgeben.', 'Lying convincingly, bluffing, passing yourself off as someone else.'],
    history: ['Wissen über Kriege, Königreiche, Legenden und alte Völker.', 'Knowledge of wars, kingdoms, legends and ancient peoples.'],
    insight: ['Merken, ob jemand lügt oder etwas im Schilde führt.', 'Noticing whether someone is lying or up to something.'],
    intimidation: ['Mit Drohungen oder Auftreten Druck machen.', 'Applying pressure through threats or presence.'],
    investigation: ['Spuren deuten, Verstecktes durch Nachdenken finden, Schlüsse ziehen.', 'Interpreting clues, finding hidden things by reasoning, drawing conclusions.'],
    medicine: ['Sterbende stabilisieren, Krankheiten erkennen.', 'Stabilizing the dying, diagnosing illness.'],
    nature: ['Wissen über Pflanzen, Tiere, Gelände und Wetter.', 'Knowledge of plants, animals, terrain and weather.'],
    perception: ['Sehen, hören, riechen: Hinterhalte und Geräusche bemerken. Wird am häufigsten gewürfelt.', 'Seeing, hearing, smelling: noticing ambushes and sounds. The most frequently rolled skill.'],
    performance: ['Mit Musik, Tanz oder Schauspiel ein Publikum begeistern.', 'Delighting an audience with music, dance or acting.'],
    persuasion: ['Mit Takt und guten Argumenten für dich gewinnen, verhandeln.', 'Winning people over with tact and good arguments, negotiating.'],
    religion: ['Wissen über Götter, Riten, heilige Symbole und Kulte.', 'Knowledge of gods, rites, holy symbols and cults.'],
    sleight: ['Taschendiebstahl, etwas unbemerkt zustecken, Fingertricks.', 'Picking pockets, planting something unnoticed, manual tricks.'],
    stealth: ['Schleichen, verstecken, unbemerkt entkommen.', 'Sneaking, hiding, slipping away unnoticed.'],
    survival: ['Fährten lesen, jagen, sich in der Wildnis zurechtfinden.', 'Following tracks, hunting, finding your way in the wild.']
  });
  each(D.languages, 'what', {
    common: ['Fast jeder spricht sie. Damit kommst du überall durch.', 'Almost everyone speaks it. It gets you by anywhere.'],
    dwarvish: ['Sprache der Zwerge; oft in Minen und an alten Bauwerken.', 'Language of dwarves; often found in mines and on old buildings.'],
    elvish: ['Sprache der Elfen; viele alte Lieder und Schriften.', 'Language of elves; many old songs and writings.'],
    giant: ['Sprechen Riesen und Oger.', 'Spoken by giants and ogres.'],
    gnomish: ['Sprache der Gnome; bekannt für technische und naturkundliche Bücher.', 'Language of gnomes; known for technical and nature books.'],
    goblin: ['Sprechen Goblins, Hobgoblins und Grottenschrate. In frühen Abenteuern oft nützlich.', 'Spoken by goblins, hobgoblins and bugbears. Often handy in early adventures.'],
    halfling: ['Sprache der Halblinge, selten von Fremden gelernt.', 'Language of halflings, rarely learned by outsiders.'],
    orc: ['Sprache der Orks.', 'Language of orcs.'],
    abyssal: ['Sprache der Dämonen.', 'Language of demons.'],
    celestial: ['Sprache der himmlischen Wesen.', 'Language of celestial beings.'],
    draconic: ['Sprechen Drachen, Drachenblütige und Kobolde; auch in alten Zauberschriften.', 'Spoken by dragons, dragonborn and kobolds; also in old magical texts.'],
    deep: ['Sprechen Aberrationen wie Gedankenschinder. Hat keine eigene Schrift.', 'Spoken by aberrations such as mind flayers. Has no script of its own.'],
    infernal: ['Sprache der Teufel, beliebt in Verträgen.', 'Language of devils, popular in contracts.'],
    primordial: ['Sprache der Elementarwesen.', 'Language of elementals.'],
    sylvan: ['Sprechen Feenwesen.', 'Spoken by fey creatures.'],
    undercommon: ['Handelssprache im Unterreich.', 'Trade language of the Underdark.']
  });
  D.tools.forEach(t => {
    const own = {
      thieves: ['Damit öffnest du Schlösser und entschärfst Fallen.', 'Lets you pick locks and disarm traps.'], herbalism: ['Damit stellst du Gegengift und Heiltränke her.', 'Lets you make antitoxin and healing potions.'],
      disguise: ['Damit veränderst du dein Aussehen mit Schminke und Requisiten.', 'Lets you change your looks with makeup and props.'], forgery: ['Damit fälschst du Dokumente und Siegel.', 'Lets you forge documents and seals.'],
      navigator: ['Damit bestimmst du Kurs und Position, vor allem auf See.', 'Lets you chart a course and find your position, mostly at sea.'], land: ['Du lenkst Karren und Kutschen auch in heiklen Lagen sicher.', 'You steer carts and carriages safely even in tricky situations.'], water: ['Du steuerst Boote und Schiffe auch in heiklen Lagen sicher.', 'You handle boats and ships safely even in tricky situations.']
    }[t.id];
    const cat = { art: ['Handwerk: Du stellst passende Dinge her, reparierst sie und erkennst ihre Machart. Bei Würfen damit zählt dein Übungsbonus.', 'Craft: you make and repair matching items and recognize how they were made. Your proficiency bonus applies to rolls with it.'],
      inst: ['Musikinstrument: Du spielst es gekonnt; bei Auftritten zählt dein Übungsbonus. Barden nutzen es auch als Zauberfokus.', 'Musical instrument: you play it well; your proficiency bonus applies to performances. Bards also use it as a spellcasting focus.'],
      game: ['Spiel: Dein Übungsbonus zählt, wenn du damit spielst oder um Geld wettest.', 'Game: your proficiency bonus applies when you play or gamble with it.'] }[t.cat];
    const x = own || cat; set(t, 'what', x[0], x[1]);
  });
  each(D.alignments, 'what', {
    lg: ['Tut das Richtige und hält sich an Gesetz und Ehre. Beispiel: ein gerechter Ritter.', 'Does the right thing and respects law and honor. Example: a just knight.'],
    ng: ['Hilft, so gut es geht, ob mit oder ohne Regeln.', 'Helps as best they can, with or without rules.'],
    cg: ['Folgt dem eigenen Gewissen, auch gegen das Gesetz. Beispiel: ein gutherziger Rebell.', 'Follows their conscience, even against the law. Example: a kind-hearted rebel.'],
    ln: ['Ordnung, Tradition oder ein Kodex stehen über allem.', 'Order, tradition or a code comes first.'],
    n: ['Meidet Extreme und entscheidet von Fall zu Fall.', 'Avoids extremes and decides case by case.'],
    cn: ['Die eigene Freiheit zählt am meisten.', 'Personal freedom matters most.'],
    le: ['Nimmt sich, was er will, aber innerhalb eines Kodex.', 'Takes what they want, but within a code.'],
    ne: ['Tut, was ihm nützt, solange er damit durchkommt.', 'Does whatever benefits them, as long as they get away with it.'],
    ce: ['Handelt aus Gier, Hass oder Zerstörungslust.', 'Acts out of greed, hatred or a lust for destruction.']
  });

  /* ---------- Gewichte in Pfund ---------- */
  const W = { club: 2, dagger: 1, greatclub: 10, handaxe: 2, javelin: 2, 'light-hammer': 2, mace: 4, quarterstaff: 4, sickle: 2, spear: 3, 'light-crossbow': 5, dart: 0.25, shortbow: 2, sling: 0, battleaxe: 4, flail: 2, glaive: 6, greataxe: 7, greatsword: 6, halberd: 6, lance: 6, longsword: 3, maul: 10, morningstar: 4, pike: 18, rapier: 2, scimitar: 3, shortsword: 2, trident: 4, 'war-pick': 2, warhammer: 2, whip: 3, blowgun: 1, 'hand-crossbow': 3, 'heavy-crossbow': 18, longbow: 2 };
  D.weapons.forEach(w => { w.lb = W[w.id]; });
  const A = { padded: 8, leather: 10, studded: 13, hide: 12, 'chain-shirt': 20, 'scale-mail': 45, breastplate: 20, 'half-plate': 40, 'ring-mail': 40, 'chain-mail': 55, splint: 60, plate: 65 };
  D.armor.forEach(a => { a.lb = A[a.id]; });
  const P = { burglar: 47.5, diplomat: 36, dungeoneer: 61.5, entertainer: 38, explorer: 59, priest: 24, scholar: 10.5 };
  Object.keys(P).forEach(k => { D.packs[k].lb = P[k]; });

  /* ---------- Fehlende Zauber des Spielerhandbuchs (Grad 0 und 1, auf Stufe 1 wählbar) ---------- */
  const letter = { b: 'bard', c: 'cleric', d: 'druid', s: 'sorcerer', w: 'warlock', z: 'wizard' };
  [['blade-ward', 'Blade Ward', 0, 'bswz', 'Eine Runde Resistenz gegen Waffenschaden', 'Resistance to weapon damage for one round'],
    ['friends', 'Friends', 0, 'bswz', 'Vorteil auf Charismawürfe bei einem Ziel, das dir danach böse ist', 'Advantage on Charisma checks with one target, who resents it afterwards'],
    ['thorn-whip', 'Thorn Whip', 0, 'd', 'Rankenangriff auf 9 m, 1W6 Stich, zieht das Ziel 3 m heran', 'Vine attack at 30 ft., 1d6 piercing, pulls the target 10 ft. closer'],
    ['armor-of-agathys', 'Armor of Agathys', 1, 'w', '5 temporäre Trefferpunkte; wer dich im Nahkampf trifft, nimmt 5 Kälteschaden', '5 temporary hit points; melee attackers who hit you take 5 cold damage'],
    ['arms-of-hadar', 'Arms of Hadar', 1, 'w', 'Tentakel um dich, 2W6 nekrotisch, Getroffene verlieren ihre Reaktion', 'Tendrils around you, 2d6 necrotic, those hit lose their reaction'],
    ['chromatic-orb', 'Chromatic Orb', 1, 'sz', 'Fernangriff, 3W8 einer Schadensart deiner Wahl. Braucht einen Diamanten für 50 GM', 'Ranged attack, 3d8 of a damage type you choose. Needs a diamond worth 50 gp'],
    ['dissonant-whispers', 'Dissonant Whispers', 1, 'b', '3W6 psychisch, das Ziel muss vor dir fliehen', '3d6 psychic, the target must flee from you'],
    ['divine-favor', 'Divine Favor', 1, '', 'Deine Waffentreffer machen 1W4 gleißenden Schaden zusätzlich', 'Your weapon hits deal an extra 1d4 radiant damage'],
    ['hex', 'Hex', 1, 'w', 'Verfluchtes Ziel nimmt bei jedem deiner Treffer 1W6 extra; ein Attribut von ihm hat Nachteil', 'Cursed target takes an extra 1d6 whenever you hit; checks with one of its abilities have disadvantage'],
    ['ray-of-sickness', 'Ray of Sickness', 1, 'sz', 'Fernangriff, 2W8 Gift, Ziel kann vergiftet werden', 'Ranged attack, 2d8 poison, target may be poisoned'],
    ['witch-bolt', 'Witch Bolt', 1, 'swz', 'Blitzbogen, 1W12, jede Runde erneut 1W12 solange du hältst', 'Lightning arc, 1d12, another 1d12 every round you maintain it']
  ].forEach(a => { const s = { id: a[0], en: a[1], lvl: a[2], cls: a[3].split('').filter(Boolean).map(c => letter[c]) }; set(s, 'note', a[4], a[5]); s.noteRaw = a[4]; D.spells.push(s); });
  D.spells.sort((a, b) => a.lvl - b.lvl || a.en.localeCompare(b.en));

  /* ---------- Unterklassen auf Stufe 1 ---------- */
  const cls = id => D.by(D.classes, id), optOf = (c, key) => cls(c).picks.find(p => p.key === key).options;
  const dom = (id, spells, de, en, picks, extra) => { const o = D.by(optOf('cleric', 'sub'), id); o.dom = spells; set(o, 'note', de, en); if (picks) o.picks = loc(picks); Object.assign(o, extra || {}); };
  dom('knowledge', ['command', 'identify'], 'Gelehrter Glaube: zwei zusätzliche Sprachen und zwei Wissensfertigkeiten mit doppeltem Übungsbonus. Gut für alle, die Rätsel lösen wollen.', 'Scholarly faith: two extra languages and two knowledge skills with double proficiency bonus. Good for solving mysteries.',
    [{ key: 'klang', type: 'language', n: 2, label: 'Domäne Wissen: zwei Sprachen', labelEn: 'Knowledge domain: two languages' }, { key: 'kskill', type: 'skill', expert: true, n: 2, from: ['arcana', 'history', 'nature', 'religion'], label: 'Domäne Wissen: zwei Fertigkeiten mit doppeltem Übungsbonus', labelEn: 'Knowledge domain: two skills with double proficiency bonus' }]);
  dom('life', ['bless', 'cure-wounds'], 'Der klassische Heiler: Geübt mit schwerer Rüstung, und jeder Heilzauber heilt 2 + Zaubergrad Trefferpunkte mehr. Beste Wahl für den Einstieg.', 'The classic healer: proficient with heavy armor, and every healing spell restores 2 + spell level extra hit points. The best choice for beginners.');
  dom('light', ['burning-hands', 'faerie-fire'], 'Feuer und Licht: Du beherrschst zusätzlich den Zaubertrick Light. Als Reaktion blendest du einen Angreifer und gibst ihm Nachteil (WEI-Mod. mal pro langer Rast).', 'Fire and light: you also know the cantrip Light. As a reaction you dazzle an attacker and impose disadvantage (WIS mod. times per long rest).', null, { cantrips: [{ id: 'light', ab: 'wis' }] });
  dom('nature', ['animal-friendship', 'speak-with-animals'], 'Naturpriester: Geübt mit schwerer Rüstung, dazu ein Druiden-Zaubertrick und eine Naturfertigkeit.', 'Priest of nature: proficient with heavy armor, plus one druid cantrip and one nature skill.',
    [{ key: 'ncantrip', type: 'cantrip', n: 1, cls: 'druid', ab: 'wis', label: 'Domäne Natur: ein Druiden-Zaubertrick', labelEn: 'Nature domain: one druid cantrip' }, { key: 'nskill', type: 'skill', n: 1, from: ['animal', 'nature', 'survival'], label: 'Domäne Natur: eine Fertigkeit', labelEn: 'Nature domain: one skill' }]);
  dom('tempest', ['fog-cloud', 'thunderwave'], 'Sturmpriester für die erste Reihe: Geübt mit schwerer Rüstung und Kriegswaffen. Trifft dich jemand im Nahkampf, schlägst du als Reaktion mit 2W8 Blitz oder Donner zurück.', 'Storm priest for the front line: proficient with heavy armor and martial weapons. When someone nearby hits you, you strike back as a reaction with 2d8 lightning or thunder.');
  dom('trickery', ['charm-person', 'disguise-self'], 'Glaube mit Schalk: Per Berührung gibst du einem anderen für eine Stunde Vorteil auf Heimlichkeit.', 'Faith with mischief: by touch you give another creature advantage on Stealth for one hour.');
  dom('war', ['divine-favor', 'shield-of-faith'], 'Kämpfender Priester: Geübt mit schwerer Rüstung und Kriegswaffen. WEI-Mod. mal pro langer Rast greifst du als Bonusaktion ein weiteres Mal an.', 'Fighting priest: proficient with heavy armor and martial weapons. WIS mod. times per long rest you make one more attack as a bonus action.');
  const pat = (id, list, de, en) => { const o = D.by(optOf('warlock', 'sub'), id); o.list = list; set(o, 'note', de, en); };
  pat('archfey', ['faerie-fire', 'sleep'], 'Ein mächtiges Feenwesen: Einmal pro Rast bezauberst oder ängstigst du Kreaturen neben dir. Faerie Fire und Sleep kommen auf deine Zauberliste.', 'A powerful fey: once per rest you charm or frighten creatures close to you. Faerie Fire and Sleep join your spell list.');
  pat('fiend', ['burning-hands', 'command'], 'Ein Teufel oder Dämon: Besiegst du einen Gegner, erhältst du CHA-Mod. + Stufe temporäre Trefferpunkte. Burning Hands und Command kommen auf deine Zauberliste. Robusteste Wahl.', 'A devil or demon: when you drop an enemy, you gain CHA mod. + level temporary hit points. Burning Hands and Command join your spell list. The sturdiest choice.');
  pat('goo', ['dissonant-whispers', 'tashas-hideous-laughter'], 'Ein unbegreifliches Wesen: Du sprichst in Gedanken mit jedem in 9 m, den du siehst. Dissonant Whispers und Hideous Laughter kommen auf deine Zauberliste.', 'An unfathomable being: you speak telepathically with anyone you can see within 30 ft. Dissonant Whispers and Hideous Laughter join your spell list.');
  const anc = D.by(D.races, 'dragonborn').picks[0].options;
  D.by(optOf('sorcerer', 'sub'), 'draconic').picks = loc([{ key: 'dragon', type: 'option', n: 1, label: 'Drachenahne', labelEn: 'Dragon ancestor', help: 'Bestimmt, welche Schadensart zu deiner Blutlinie gehört. Das wird ab Stufe 6 wichtig.', helpEn: 'Decides which damage type belongs to your bloodline. This matters from level 6.',
    options: anc.map(o => ({ id: o.id, de: o.deRaw, en: o.en, note: 'Deine Magie stammt von diesem Drachen.', noteEn: 'Your magic comes from this dragon.' })) }]);

  /* ---------- Waldläufer ---------- */
  const enemy = (id, de, en, langs) => { const o = D.by(optOf('ranger', 'enemy'), id); set(o, 'note', de, en); if (langs) o.picks = loc([{ key: 'elang', type: 'language', n: 1, from: langs === '*' ? undefined : langs, label: 'Sprache deines Erzfeindes', labelEn: 'Language of your favored enemy' }]); };
  enemy('aberrations', 'Fremdartige Schrecken wie Betrachter und Gedankenschinder.', 'Alien horrors such as beholders and mind flayers.', ['deep', 'undercommon']);
  enemy('beasts', 'Gewöhnliche und riesige Tiere: Wölfe, Bären, Riesenspinnen. In der Wildnis häufig.', 'Ordinary and giant animals: wolves, bears, giant spiders. Common in the wild.');
  enemy('celestials', 'Engel und andere Wesen der oberen Ebenen. Selten als Gegner.', 'Angels and other beings of the upper planes. Rare as enemies.', ['celestial']);
  enemy('constructs', 'Golems und belebte Gegenstände.', 'Golems and animated objects.');
  enemy('dragons', 'Drachen, Wyvern und ihre Verwandten.', 'Dragons, wyverns and their kin.', ['draconic']);
  enemy('elementals', 'Wesen aus Feuer, Wasser, Luft und Erde.', 'Beings of fire, water, air and earth.', ['primordial']);
  enemy('fey', 'Feenwesen wie Dryaden und Vetteln.', 'Fey such as dryads and hags.', ['sylvan', 'elvish']);
  enemy('fiends', 'Teufel und Dämonen.', 'Devils and demons.', ['abyssal', 'infernal']);
  enemy('giants', 'Riesen, Oger und Trolle.', 'Giants, ogres and trolls.', ['giant']);
  enemy('monstrosities', 'Eulenbären, Mantikore, Mimics: klassische Monster.', 'Owlbears, manticores, mimics: classic monsters.');
  enemy('oozes', 'Schleime und Gallertwürfel in Gewölben.', 'Slimes and gelatinous cubes in dungeons.');
  enemy('plants', 'Wandelnde Pflanzen und Pilzwesen.', 'Walking plants and fungus creatures.');
  enemy('undead', 'Skelette, Zombies, Vampire. In vielen Kampagnen eine sichere Wahl.', 'Skeletons, zombies, vampires. A safe choice in many campaigns.', '*');
  const hum = D.by(optOf('ranger', 'enemy'), 'humanoids');
  set(hum, 'note', 'Zwei Völker deiner Wahl, etwa Goblins und Orks. Auf niedrigen Stufen oft die nützlichste Wahl.', 'Two peoples of your choice, such as goblins and orcs. Often the most useful pick at low levels.');
  const H = [['goblins', 'Goblins', 'Goblins', 'Klein, feige, in Banden unterwegs.', 'Small, cowardly, found in gangs.'], ['hobgoblins', 'Hobgoblins', 'Hobgoblins', 'Disziplinierte Krieger.', 'Disciplined warriors.'], ['bugbears', 'Grottenschrate', 'Bugbears', 'Große, hinterhältige Goblinoide.', 'Large, sneaky goblinoids.'], ['orcs', 'Orks', 'Orcs', 'Wilde Räuber und Krieger.', 'Savage raiders and warriors.'], ['gnolls', 'Gnolle', 'Gnolls', 'Hyänenartige Plünderer.', 'Hyena-like marauders.'], ['kobolds', 'Kobolde', 'Kobolds', 'Kleine Fallensteller im Dienst von Drachen.', 'Small trappers who serve dragons.'], ['lizardfolk', 'Echsenmenschen', 'Lizardfolk', 'Sumpfbewohner.', 'Swamp dwellers.'], ['humans', 'Menschen', 'Humans', 'Banditen, Kultisten, Soldaten.', 'Bandits, cultists, soldiers.'], ['drow', 'Dunkelelfen', 'Drow', 'Elfen des Unterreichs.', 'Elves of the Underdark.'], ['duergar', 'Duergar', 'Duergar', 'Grauzwerge des Unterreichs.', 'Gray dwarves of the Underdark.']];
  hum.picks = loc([{ key: 'hum', type: 'option', n: 2, label: 'Zwei Humanoidenvölker', labelEn: 'Two humanoid races', options: H.map(h => ({ id: h[0], de: h[1], en: h[2], note: h[3], noteEn: h[4] })) },
    { key: 'elang', type: 'language', n: 1, label: 'Sprache deines Erzfeindes', labelEn: 'Language of your favored enemy' }]);
  const terr = { arctic: ['Eis und Tundra.', 'Ice and tundra.'], coast: ['Strände, Klippen und Häfen.', 'Beaches, cliffs and harbors.'], desert: ['Sand, Fels und Hitze.', 'Sand, rock and heat.'], forest: ['Wälder. Für viele Kampagnen die beste Wahl.', 'Woodland. The best choice for many campaigns.'], grassland: ['Ebenen, Felder und Straßen dazwischen.', 'Plains, fields and the roads between them.'], mountain: ['Berge, Pässe und Höhleneingänge.', 'Mountains, passes and cave mouths.'], swamp: ['Moore und Marschen.', 'Bogs and marshes.'], underdark: ['Höhlen tief unter der Erde.', 'Caverns deep below the earth.'] };
  each(optOf('ranger', 'terrain'), 'note', terr);

  /* ---------- Talente (nur für die Menschen-Variante) ---------- */
  const abil = (from) => ({ key: 'fabil', type: 'ability', n: 1, from, label: 'Talent: +1 auf ein Attribut', labelEn: 'Feat: +1 to an ability score' });
  const casters = [['bard', 'cha'], ['cleric', 'wis'], ['druid', 'wis'], ['sorcerer', 'cha'], ['warlock', 'cha'], ['wizard', 'int']];
  const clsPick = (key, mk) => ({ key, type: 'option', n: 1, label: 'Talent: Klasse, deren Zauber du lernst', labelEn: 'Feat: class whose spells you learn', options: casters.map(x => ({ id: x[0], de: cls(x[0]).deRaw, en: cls(x[0]).en, quiet: true, note: 'Gewirkt mit ' + D.by(D.abilities, x[1]).deRaw + '.', noteEn: 'Cast with ' + D.by(D.abilities, x[1]).en + '.', picks: mk(x[0], x[1]) })) });
  const F = (id, de, en, note, noteEn, o) => Object.assign({ id, de, en, note, noteEn }, o || {});
  D.feats = loc([
    F('actor', 'Schauspieler', 'Actor', '+1 Charisma. Vorteil auf Täuschen und Auftreten, wenn du dich als jemand anderes ausgibst; du ahmst Stimmen nach.', '+1 Charisma. Advantage on Deception and Performance when passing as someone else; you mimic voices.', { bonus: { cha: 1 } }),
    F('alert', 'Wachsam', 'Alert', '+5 auf Initiative. Du kannst nicht überrascht werden, solange du wach bist.', '+5 to initiative. You can\'t be surprised while conscious.', { init: 5 }),
    F('athlete', 'Athlet', 'Athlete', '+1 Stärke oder Geschicklichkeit. Schnelleres Aufstehen, Klettern und Springen.', '+1 Strength or Dexterity. Faster standing up, climbing and jumping.', { picks: [abil(['str', 'dex'])] }),
    F('charger', 'Anstürmer', 'Charger', 'Nach dem Spurten als Bonusaktion angreifen (+5 Schaden) oder stoßen (3 m weit).', 'After dashing, attack as a bonus action (+5 damage) or shove (10 ft.).'),
    F('crossbow', 'Armbrustexperte', 'Crossbow Expert', 'Du ignorierst „Laden“ bei Armbrüsten, schießt ohne Nachteil im Nahkampf und feuerst die Handarmbrust als Bonusaktion.', 'You ignore loading on crossbows, shoot without disadvantage in melee and fire a hand crossbow as a bonus action.'),
    F('defduel', 'Defensiver Duellant', 'Defensive Duelist', 'Mit einer Finessewaffe erhöhst du als Reaktion deine RK gegen einen Nahkampfangriff um den Übungsbonus.', 'With a finesse weapon you add your proficiency bonus to AC against one melee attack as a reaction.', { need: { ab: { dex: 13 } } }),
    F('dual', 'Beidhändiger Kämpfer', 'Dual Wielder', '+1 RK mit je einer Nahkampfwaffe pro Hand; die Waffen müssen dafür nicht leicht sein.', '+1 AC with a melee weapon in each hand; the weapons need not be light.', { dual: true }),
    F('delver', 'Gewölbetaucher', 'Dungeon Delver', 'Vorteil beim Finden von Geheimtüren und auf Rettungswürfe gegen Fallen, Resistenz gegen Fallenschaden.', 'Advantage on finding secret doors and on saves against traps, resistance to trap damage.'),
    F('durable', 'Unverwüstlich', 'Durable', '+1 Konstitution. Trefferwürfel heilen mindestens das Doppelte deines KON-Modifikators.', '+1 Constitution. Hit Dice heal at least twice your CON modifier.', { bonus: { con: 1 } }),
    F('elemental', 'Elementarer Meister', 'Elemental Adept', 'Deine Zauber einer Schadensart ignorieren Resistenz; eine 1 beim Schaden zählt als 2.', 'Your spells of one damage type ignore resistance; a 1 on damage counts as a 2.', { need: { spell: true }, picks: [{ key: 'felem', type: 'option', n: 1, label: 'Talent: Schadensart', labelEn: 'Feat: damage type', options: [['acid', 'Säure', 'Acid'], ['cold', 'Kälte', 'Cold'], ['fire', 'Feuer', 'Fire'], ['lightning', 'Blitz', 'Lightning'], ['thunder', 'Schall', 'Thunder']].map(x => ({ id: x[0], de: x[1], en: x[2], note: 'Gilt für alle deine Zauber mit dieser Schadensart.', noteEn: 'Applies to all your spells of this damage type.' })) }] }),
    F('grappler', 'Ringer', 'Grappler', 'Vorteil auf Angriffe gegen Gegner, die du gepackt hältst; du kannst sie festsetzen.', 'Advantage on attacks against creatures you are grappling; you can pin them.', { need: { ab: { str: 13 } } }),
    F('gwm', 'Großwaffenmeister', 'Great Weapon Master', 'Mit schweren Waffen: −5 auf den Angriff für +10 Schaden. Nach kritischem Treffer oder Sieg ein Bonusangriff.', 'With heavy weapons: −5 to hit for +10 damage. A bonus attack after a critical hit or a kill.'),
    F('healer', 'Heiler', 'Healer', 'Mit einer Heilertasche stabilisierst du auf 1 Trefferpunkt oder heilst einmal pro Rast 1W6 + 4 + Trefferwürfelzahl.', 'With a healer\'s kit you stabilize to 1 hit point or, once per rest, heal 1d6 + 4 + number of Hit Dice.'),
    F('heavarm', 'Schwer gepanzert', 'Heavily Armored', '+1 Stärke. Geübt mit schwerer Rüstung.', '+1 Strength. Proficient with heavy armor.', { bonus: { str: 1 }, armor: ['heavy'], need: { armor: 'medium' } }),
    F('ham', 'Meister schwerer Rüstung', 'Heavy Armor Master', '+1 Stärke. In schwerer Rüstung nimmst du 3 Schaden weniger von nichtmagischen Waffen.', '+1 Strength. In heavy armor you take 3 less damage from nonmagical weapons.', { bonus: { str: 1 }, need: { armor: 'heavy' } }),
    F('leader', 'Inspirierender Anführer', 'Inspiring Leader', 'Eine zehnminütige Rede gibt bis zu sechs Gefährten Stufe + CHA-Mod. temporäre Trefferpunkte.', 'A ten-minute speech gives up to six companions level + CHA mod. temporary hit points.', { need: { ab: { cha: 13 } } }),
    F('keen', 'Scharfer Verstand', 'Keen Mind', '+1 Intelligenz. Du kennst stets Norden und Uhrzeit und erinnerst dich an alles aus dem letzten Monat.', '+1 Intelligence. You always know north and the time, and recall everything from the past month.', { bonus: { int: 1 } }),
    F('lightarm', 'Leicht gepanzert', 'Lightly Armored', '+1 Stärke oder Geschicklichkeit. Geübt mit leichter Rüstung.', '+1 Strength or Dexterity. Proficient with light armor.', { armor: ['light'], picks: [abil(['str', 'dex'])] }),
    F('linguist', 'Sprachgelehrter', 'Linguist', '+1 Intelligenz, drei Sprachen, dazu eigene Geheimschriften.', '+1 Intelligence, three languages, plus your own ciphers.', { bonus: { int: 1 }, picks: [{ key: 'flang', type: 'language', n: 3, label: 'Talent: drei Sprachen', labelEn: 'Feat: three languages' }] }),
    F('lucky', 'Glück gehabt', 'Lucky', 'Drei Glückspunkte pro langer Rast: je einen zusätzlichen W20 werfen und das bessere Ergebnis nehmen. Stark und einfach.', 'Three luck points per long rest: roll an extra d20 each and choose the result. Strong and simple.'),
    F('mageslayer', 'Magierschlächter', 'Mage Slayer', 'Reaktionsangriff auf Zaubernde neben dir; Vorteil auf Rettungswürfe gegen Zauber aus nächster Nähe.', 'Reaction attack against casters next to you; advantage on saves against spells cast up close.'),
    F('initiate', 'Magischer Novize', 'Magic Initiate', 'Zwei Zaubertricks und ein Zauber des 1. Grades einer Klasse. Den Zauber wirkst du einmal pro langer Rast.', 'Two cantrips and one 1st-level spell from a class. You cast the spell once per long rest.', { picks: [clsPick('ficls', (c, ab) => [{ key: 'fican', type: 'cantrip', n: 2, cls: c, ab, label: 'Talent: zwei Zaubertricks', labelEn: 'Feat: two cantrips' }, { key: 'fispell', type: 'spell', n: 1, cls: c, label: 'Talent: ein Zauber des 1. Grades', labelEn: 'Feat: one 1st-level spell' }])] }),
    F('adept', 'Kampfkundiger', 'Martial Adept', 'Zwei Kampfmanöver und ein W6 Überlegenheitswürfel pro Rast.', 'Two combat maneuvers and one d6 superiority die per rest.', { picks: [{ key: 'fman', type: 'option', n: 2, label: 'Talent: zwei Manöver', labelEn: 'Feat: two maneuvers', options: [
      ['commander', 'Befehlsschlag', "Commander's Strike", 'Ein Verbündeter greift an deiner Stelle an.', 'An ally attacks in your place.'], ['disarm', 'Entwaffnender Angriff', 'Disarming Attack', 'Das Ziel lässt etwas fallen.', 'The target drops an item.'], ['distract', 'Ablenkender Schlag', 'Distracting Strike', 'Der nächste Verbündete greift mit Vorteil an.', 'The next ally attacks with advantage.'], ['evasive', 'Ausweichende Schritte', 'Evasive Footwork', 'Würfel auf die RK, während du dich bewegst.', 'Add the die to AC while you move.'],
      ['feint', 'Finte', 'Feinting Attack', 'Bonusaktion: Vorteil auf den nächsten Angriff.', 'Bonus action: advantage on your next attack.'], ['goad', 'Provozierender Angriff', 'Goading Attack', 'Das Ziel hat Nachteil gegen andere als dich.', 'The target has disadvantage against anyone but you.'], ['lunge', 'Ausfallschritt', 'Lunging Attack', '1,5 m mehr Reichweite für einen Angriff.', '5 ft. more reach for one attack.'], ['maneuver', 'Manövrierender Angriff', 'Maneuvering Attack', 'Ein Verbündeter bewegt sich ohne Gelegenheitsangriff.', 'An ally moves without provoking the target.'],
      ['menace', 'Bedrohlicher Angriff', 'Menacing Attack', 'Das Ziel bekommt Angst vor dir.', 'The target becomes frightened of you.'], ['parry', 'Parade', 'Parry', 'Reaktion: weniger Nahkampfschaden.', 'Reaction: reduce melee damage.'], ['precision', 'Präzisionsangriff', 'Precision Attack', 'Würfel auf den Angriffswurf addieren.', 'Add the die to an attack roll.'], ['push', 'Schubsender Angriff', 'Pushing Attack', 'Stößt das Ziel bis zu 4,5 m weg.', 'Pushes the target up to 15 ft.'],
      ['rally', 'Anspornen', 'Rally', 'Ein Verbündeter erhält temporäre Trefferpunkte.', 'An ally gains temporary hit points.'], ['riposte', 'Riposte', 'Riposte', 'Reaktion: Gegenangriff, wenn dich jemand verfehlt.', 'Reaction: counterattack when someone misses you.'], ['sweep', 'Rundumschlag', 'Sweeping Attack', 'Schaden auch an einem zweiten Gegner daneben.', 'Damage a second creature nearby.'], ['trip', 'Zu-Fall-Bringen', 'Trip Attack', 'Wirft das Ziel zu Boden.', 'Knocks the target prone.']
    ].map(x => ({ id: x[0], de: x[1], en: x[2], note: x[3], noteEn: x[4] })) }] }),
    F('mam', 'Meister mittelschwerer Rüstung', 'Medium Armor Master', 'Mittelschwere Rüstung: kein Nachteil auf Heimlichkeit und bis zu +3 statt +2 aus Geschicklichkeit.', 'Medium armor: no disadvantage on Stealth and up to +3 instead of +2 from Dexterity.', { need: { armor: 'medium' }, mam: true }),
    F('mobile', 'Beweglich', 'Mobile', '+3 m Bewegungsrate. Wen du im Nahkampf angreifst, der bekommt keinen Gelegenheitsangriff gegen dich.', '+10 ft. speed. Creatures you attack in melee get no opportunity attack against you.', { speed: 3 }),
    F('modarm', 'Mäßig gepanzert', 'Moderately Armored', '+1 Stärke oder Geschicklichkeit. Geübt mit mittelschwerer Rüstung und Schilden.', '+1 Strength or Dexterity. Proficient with medium armor and shields.', { armor: ['medium', 'shield'], need: { armor: 'light' }, picks: [abil(['str', 'dex'])] }),
    F('mounted', 'Berittener Kämpfer', 'Mounted Combatant', 'Im Sattel Vorteil gegen kleinere Gegner zu Fuß; Angriffe auf dein Reittier lenkst du auf dich.', 'Mounted, you have advantage against smaller unmounted foes; you redirect attacks on your mount to yourself.'),
    F('observant', 'Aufmerksam', 'Observant', '+1 Intelligenz oder Weisheit, +5 auf passive Wahrnehmung und passive Nachforschungen; du liest Lippen.', '+1 Intelligence or Wisdom, +5 to passive Perception and passive Investigation; you read lips.', { passive: 5, picks: [abil(['int', 'wis'])] }),
    F('polearm', 'Stangenwaffenmeister', 'Polearm Master', 'Mit Glefe, Hellebarde, Pike oder Kampfstab: Bonusangriff mit dem Schaftende (1W4) und Gelegenheitsangriff, wenn jemand in Reichweite kommt.', 'With glaive, halberd, pike or quarterstaff: bonus attack with the butt end (1d4) and an opportunity attack when someone enters your reach.'),
    F('resilient', 'Widerstandsfähig', 'Resilient', '+1 auf ein Attribut und Übung in dessen Rettungswürfen.', '+1 to an ability score and proficiency in its saving throws.', { saveFromAbil: true, picks: [abil(undefined)] }),
    F('ritual', 'Ritualwirker', 'Ritual Caster', 'Ein Ritualbuch mit zwei Ritualzaubern des 1. Grades. Rituale dauern 10 Minuten länger, kosten aber keinen Zauberplatz.', 'A ritual book with two 1st-level ritual spells. Rituals take 10 minutes longer but use no spell slot.', { need: { any: { int: 13, wis: 13 } }, picks: [clsPick('frcls', c => [{ key: 'frspell', type: 'spell', ritual: true, n: 2, cls: c, label: 'Talent: zwei Rituale', labelEn: 'Feat: two rituals' }])] }),
    F('savage', 'Wilder Angreifer', 'Savage Attacker', 'Einmal pro Zug würfelst du Nahkampfschaden neu und nimmst das bessere Ergebnis.', 'Once per turn you reroll melee damage and take the better result.'),
    F('sentinel', 'Wächter', 'Sentinel', 'Deine Gelegenheitsangriffe halten Gegner auf, und du schützt Verbündete neben dir.', 'Your opportunity attacks stop enemies in place, and you protect allies next to you.'),
    F('sharp', 'Scharfschütze', 'Sharpshooter', 'Fernkampf ohne Nachteil auf weite Entfernung, Deckung zählt nicht; −5 Angriff für +10 Schaden möglich.', 'Ranged attacks without long-range disadvantage, cover doesn\'t count; optional −5 to hit for +10 damage.'),
    F('shieldm', 'Schildmeister', 'Shield Master', 'Als Bonusaktion mit dem Schild stoßen; der Schild hilft auch bei GES-Rettungswürfen.', 'Shove with your shield as a bonus action; the shield also helps on DEX saves.'),
    F('skilled', 'Begabt', 'Skilled', 'Drei zusätzliche Fertigkeiten oder Werkzeuge.', 'Three extra skills or tools.', { picks: [{ key: 'fskilled', type: 'skilltool', n: 3, label: 'Talent: drei Fertigkeiten oder Werkzeuge', labelEn: 'Feat: three skills or tools' }] }),
    F('skulker', 'Schleicher', 'Skulker', 'Du versteckst dich schon bei leichter Verschleierung; ein verfehlter Schuss verrät dich nicht.', 'You hide when only lightly obscured; a missed shot doesn\'t reveal you.', { need: { ab: { dex: 13 } } }),
    F('sniper', 'Zauberscharfschütze', 'Spell Sniper', 'Doppelte Reichweite für Angriffszauber, Deckung zählt nicht, dazu ein Angriffs-Zaubertrick.', 'Double range for attack spells, cover doesn\'t count, plus one attack cantrip.', { need: { spell: true }, picks: [{ key: 'fsnipe', type: 'cantrip', n: 1, from: ['chill-touch', 'eldritch-blast', 'fire-bolt', 'produce-flame', 'ray-of-frost', 'shocking-grasp', 'thorn-whip'], label: 'Talent: ein Angriffs-Zaubertrick', labelEn: 'Feat: one attack cantrip' }] }),
    F('brawler', 'Kneipenschläger', 'Tavern Brawler', '+1 Stärke oder Konstitution. Geübt mit improvisierten Waffen, Fäuste machen 1W4, Packen als Bonusaktion.', '+1 Strength or Constitution. Proficient with improvised weapons, fists deal 1d4, grapple as a bonus action.', { picks: [abil(['str', 'con'])] }),
    F('tough', 'Zäh', 'Tough', '+2 Trefferpunkte pro Stufe. Immer nützlich.', '+2 hit points per level. Always useful.', { hp: 2 }),
    F('warcaster', 'Kriegszauberer', 'War Caster', 'Vorteil beim Halten der Konzentration, Zaubergesten mit vollen Händen, Zauber als Gelegenheitsangriff.', 'Advantage on keeping concentration, casting gestures with full hands, spells as opportunity attacks.', { need: { spell: true } }),
    F('weaponm', 'Waffenmeister', 'Weapon Master', '+1 Stärke oder Geschicklichkeit. Geübt mit vier Waffen deiner Wahl.', '+1 Strength or Dexterity. Proficient with four weapons of your choice.', { picks: [abil(['str', 'dex']), { key: 'fweap', type: 'weapon', n: 4, label: 'Talent: vier Waffen', labelEn: 'Feat: four weapons' }] })
  ]);
  const variant = D.by(D.by(D.races, 'human').subs, 'variant');
  variant.picks.push(loc({ key: 'feat', type: 'option', n: 1, label: 'Ein Talent (Feat)', labelEn: 'One feat', help: 'Talente sind eine Zusatzregel. Frag deine Spielleitung, ob sie erlaubt sind. Ausgegraute Talente haben eine Voraussetzung, die du nicht erfüllst.', helpEn: 'Feats are an optional rule. Ask your Dungeon Master whether they are allowed. Grayed-out feats have a requirement you don\'t meet.', options: D.feats }));
  set(variant.traits[0], 'text', 'Ein Talent deiner Wahl. Du suchst es bei den Wahlmöglichkeiten dieses Volkes aus.', 'One feat of your choice. You pick it among this race\'s options.');

  /* Metallrüstungen: Druiden tragen sie nicht. */
  D.metal = ['chain-shirt', 'scale-mail', 'breastplate', 'half-plate', 'ring-mail', 'chain-mail', 'splint', 'plate'];
})(typeof window !== 'undefined' ? window : globalThis);
