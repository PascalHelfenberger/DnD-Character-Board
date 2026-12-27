/* Regeldaten für Stufe-1-Charaktere (D&D 5e, Regeln von 2014).
   Alle Beschreibungen sind eigene Kurzfassungen; Details stehen auf dnd5e.wikidot.com. */
(function (g) {
  'use strict';
  const I = g.I18N || require('./i18n.js');
  const D = {};
  D.WIKI = 'https://dnd5e.wikidot.com/';

  D.abilities = [
    { id: 'str', ab: 'STÄ', abEn: 'STR', de: 'Stärke', en: 'Strength', pdf: ['STR', 'STRmod', 'ST Strength', 'Check Box 11'], what: 'Körperkraft. Zählt für Nahkampf mit wuchtigen Waffen, Athletik, Tragen und Heben.' },
    { id: 'dex', ab: 'GES', abEn: 'DEX', de: 'Geschicklichkeit', en: 'Dexterity', pdf: ['DEX', 'DEXmod ', 'ST Dexterity', 'Check Box 18'], what: 'Wendigkeit und Reflexe. Zählt für Fernkampf, leichte Waffen, Rüstungsklasse, Initiative und Heimlichkeit.' },
    { id: 'con', ab: 'KON', abEn: 'CON', de: 'Konstitution', en: 'Constitution', pdf: ['CON', 'CONmod', 'ST Constitution', 'Check Box 19'], what: 'Zähigkeit. Bestimmt deine Trefferpunkte und hilft, einen Zauber trotz Schaden zu halten.' },
    { id: 'int', ab: 'INT', de: 'Intelligenz', en: 'Intelligence', pdf: ['INT', 'INTmod', 'ST Intelligence', 'Check Box 20'], what: 'Wissen und Logik. Zauberattribut der Magier, wichtig für Nachforschungen und Sagenkunde.' },
    { id: 'wis', ab: 'WEI', abEn: 'WIS', de: 'Weisheit', en: 'Wisdom', pdf: ['WIS', 'WISmod', 'ST Wisdom', 'Check Box 21'], what: 'Aufmerksamkeit und Gespür. Zählt für Wahrnehmung und Heilkunde, Zauberattribut von Klerikern und Druiden.' },
    { id: 'cha', ab: 'CHA', de: 'Charisma', en: 'Charisma', pdf: ['CHA', 'CHamod', 'ST Charisma', 'Check Box 22'], what: 'Ausstrahlung. Zählt für Überzeugen und Täuschen, Zauberattribut von Barden, Zauberern und Hexenmeistern.' }
  ];

  D.skills = [
    { id: 'acrobatics', de: 'Akrobatik', en: 'Acrobatics', ab: 'dex', pdf: 'Acrobatics', cb: 23 },
    { id: 'animal', de: 'Mit Tieren umgehen', en: 'Animal Handling', ab: 'wis', pdf: 'Animal', cb: 24 },
    { id: 'arcana', de: 'Arkane Kunde', en: 'Arcana', ab: 'int', pdf: 'Arcana', cb: 25 },
    { id: 'athletics', de: 'Athletik', en: 'Athletics', ab: 'str', pdf: 'Athletics', cb: 26 },
    { id: 'deception', de: 'Täuschen', en: 'Deception', ab: 'cha', pdf: 'Deception ', cb: 27 },
    { id: 'history', de: 'Geschichte', en: 'History', ab: 'int', pdf: 'History ', cb: 28 },
    { id: 'insight', de: 'Motiv erkennen', en: 'Insight', ab: 'wis', pdf: 'Insight', cb: 29 },
    { id: 'intimidation', de: 'Einschüchtern', en: 'Intimidation', ab: 'cha', pdf: 'Intimidation', cb: 30 },
    { id: 'investigation', de: 'Nachforschungen', en: 'Investigation', ab: 'int', pdf: 'Investigation ', cb: 31 },
    { id: 'medicine', de: 'Heilkunde', en: 'Medicine', ab: 'wis', pdf: 'Medicine', cb: 32 },
    { id: 'nature', de: 'Naturkunde', en: 'Nature', ab: 'int', pdf: 'Nature', cb: 33 },
    { id: 'perception', de: 'Wahrnehmung', en: 'Perception', ab: 'wis', pdf: 'Perception ', cb: 34 },
    { id: 'performance', de: 'Auftreten', en: 'Performance', ab: 'cha', pdf: 'Performance', cb: 35 },
    { id: 'persuasion', de: 'Überzeugen', en: 'Persuasion', ab: 'cha', pdf: 'Persuasion', cb: 36 },
    { id: 'religion', de: 'Religion', en: 'Religion', ab: 'int', pdf: 'Religion', cb: 37 },
    { id: 'sleight', de: 'Fingerfertigkeit', en: 'Sleight of Hand', ab: 'dex', pdf: 'SleightofHand', cb: 38 },
    { id: 'stealth', de: 'Heimlichkeit', en: 'Stealth', ab: 'dex', pdf: 'Stealth ', cb: 39 },
    { id: 'survival', de: 'Überlebenskunst', en: 'Survival', ab: 'wis', pdf: 'Survival', cb: 40 }
  ];

  D.alignments = [
    { id: 'lg', de: 'Rechtschaffen gut', en: 'Lawful Good' }, { id: 'ng', de: 'Neutral gut', en: 'Neutral Good' }, { id: 'cg', de: 'Chaotisch gut', en: 'Chaotic Good' },
    { id: 'ln', de: 'Rechtschaffen neutral', en: 'Lawful Neutral' }, { id: 'n', de: 'Neutral', en: 'Neutral' }, { id: 'cn', de: 'Chaotisch neutral', en: 'Chaotic Neutral' },
    { id: 'le', de: 'Rechtschaffen böse', en: 'Lawful Evil' }, { id: 'ne', de: 'Neutral böse', en: 'Neutral Evil' }, { id: 'ce', de: 'Chaotisch böse', en: 'Chaotic Evil' }
  ];

  D.languages = [
    { id: 'common', de: 'Gemeinsprache', en: 'Common' }, { id: 'dwarvish', de: 'Zwergisch', en: 'Dwarvish' }, { id: 'elvish', de: 'Elfisch', en: 'Elvish' },
    { id: 'giant', de: 'Riesisch', en: 'Giant' }, { id: 'gnomish', de: 'Gnomisch', en: 'Gnomish' }, { id: 'goblin', de: 'Goblinisch', en: 'Goblin' },
    { id: 'halfling', de: 'Halblingisch', en: 'Halfling' }, { id: 'orc', de: 'Orkisch', en: 'Orc' },
    { id: 'abyssal', de: 'Abyssisch', en: 'Abyssal', exotic: true }, { id: 'celestial', de: 'Celestisch', en: 'Celestial', exotic: true },
    { id: 'draconic', de: 'Drakonisch', en: 'Draconic', exotic: true }, { id: 'deep', de: 'Tiefensprache', en: 'Deep Speech', exotic: true },
    { id: 'infernal', de: 'Infernalisch', en: 'Infernal', exotic: true }, { id: 'primordial', de: 'Urtümlich', en: 'Primordial', exotic: true },
    { id: 'sylvan', de: 'Sylvanisch', en: 'Sylvan', exotic: true }, { id: 'undercommon', de: 'Gemeinsprache der Unterreiche', en: 'Undercommon', exotic: true }
  ];

  const T = (id, de, en, cat) => ({ id, de, en, cat });
  D.tools = [
    T('alchemist', 'Alchemistenausrüstung', "Alchemist's Supplies", 'art'), T('brewer', 'Brauerzubehör', "Brewer's Supplies", 'art'),
    T('calligrapher', 'Kalligrafenwerkzeug', "Calligrapher's Supplies", 'art'), T('carpenter', 'Zimmermannswerkzeug', "Carpenter's Tools", 'art'),
    T('cartographer', 'Kartografenwerkzeug', "Cartographer's Tools", 'art'), T('cobbler', 'Schusterwerkzeug', "Cobbler's Tools", 'art'),
    T('cook', 'Kochutensilien', "Cook's Utensils", 'art'), T('glassblower', 'Glasbläserwerkzeug', "Glassblower's Tools", 'art'),
    T('jeweler', 'Juwelierwerkzeug', "Jeweler's Tools", 'art'), T('leatherworker', 'Lederwerkzeug', "Leatherworker's Tools", 'art'),
    T('mason', 'Maurerwerkzeug', "Mason's Tools", 'art'), T('painter', 'Malerzubehör', "Painter's Supplies", 'art'),
    T('potter', 'Töpferwerkzeug', "Potter's Tools", 'art'), T('smith', 'Schmiedewerkzeug', "Smith's Tools", 'art'),
    T('tinker', 'Tüftlerwerkzeug', "Tinker's Tools", 'art'), T('weaver', 'Weberwerkzeug', "Weaver's Tools", 'art'),
    T('woodcarver', 'Schnitzwerkzeug', "Woodcarver's Tools", 'art'),
    T('bagpipes', 'Dudelsack', 'Bagpipes', 'inst'), T('drum', 'Trommel', 'Drum', 'inst'), T('dulcimer', 'Hackbrett', 'Dulcimer', 'inst'),
    T('flute', 'Flöte', 'Flute', 'inst'), T('lute', 'Laute', 'Lute', 'inst'), T('lyre', 'Leier', 'Lyre', 'inst'), T('horn', 'Horn', 'Horn', 'inst'),
    T('panflute', 'Panflöte', 'Pan Flute', 'inst'), T('shawm', 'Schalmei', 'Shawm', 'inst'), T('viol', 'Gambe', 'Viol', 'inst'),
    T('dice', 'Würfelspiel', 'Dice Set', 'game'), T('dragonchess', 'Drachenschach', 'Dragonchess Set', 'game'),
    T('cards', 'Spielkarten', 'Playing Card Set', 'game'), T('ante', 'Drei-Drachen-Ante', 'Three-Dragon Ante Set', 'game'),
    T('thieves', 'Diebeswerkzeug', "Thieves' Tools", 'kit'), T('herbalism', 'Kräuterkundeausrüstung', 'Herbalism Kit', 'kit'),
    T('disguise', 'Verkleidungsausrüstung', 'Disguise Kit', 'kit'), T('forgery', 'Fälscherausrüstung', 'Forgery Kit', 'kit'),
    T('navigator', 'Navigationswerkzeug', "Navigator's Tools", 'kit'), T('land', 'Landfahrzeuge', 'Vehicles (Land)', 'kit'), T('water', 'Wasserfahrzeuge', 'Vehicles (Water)', 'kit')
  ];
  const toolIds = cat => D.tools.filter(t => t.cat === cat).map(t => t.id);

  D.dmgTypes = { b: { de: 'Wucht', en: 'bludgeoning' }, p: { de: 'Stich', en: 'piercing' }, s: { de: 'Hieb', en: 'slashing' } };
  /* cat: sm einfache Nahkampf-, sr einfache Fernkampf-, mm Kriegs-Nahkampf-, mr Kriegs-Fernkampfwaffe
     props: f Finesse, l leicht, t Wurf, 2 zweihändig, h schwer, r Reichweite, a Munition, o Laden */
  const W = (id, de, en, cat, dmg, type, props, extra) => Object.assign({ id, de, en, cat, dmg, type, props: props || '' }, extra || {});
  D.weapons = [
    W('club', 'Knüppel', 'Club', 'sm', '1d4', 'b', 'l'), W('dagger', 'Dolch', 'Dagger', 'sm', '1d4', 'p', 'flt', { range: '6/18 m' }),
    W('greatclub', 'Zweihandknüppel', 'Greatclub', 'sm', '1d8', 'b', '2'), W('handaxe', 'Handaxt', 'Handaxe', 'sm', '1d6', 's', 'lt', { range: '6/18 m' }),
    W('javelin', 'Wurfspeer', 'Javelin', 'sm', '1d6', 'p', 't', { range: '9/36 m' }), W('light-hammer', 'Leichter Hammer', 'Light Hammer', 'sm', '1d4', 'b', 'lt', { range: '6/18 m' }),
    W('mace', 'Streitkolben', 'Mace', 'sm', '1d6', 'b', ''), W('quarterstaff', 'Kampfstab', 'Quarterstaff', 'sm', '1d6', 'b', '', { vers: '1d8' }),
    W('sickle', 'Sichel', 'Sickle', 'sm', '1d4', 's', 'l'), W('spear', 'Speer', 'Spear', 'sm', '1d6', 'p', 't', { vers: '1d8', range: '6/18 m' }),
    W('light-crossbow', 'Leichte Armbrust', 'Light Crossbow', 'sr', '1d8', 'p', 'ao2', { range: '24/96 m' }), W('dart', 'Wurfpfeil', 'Dart', 'sr', '1d4', 'p', 'ft', { range: '6/18 m' }),
    W('shortbow', 'Kurzbogen', 'Shortbow', 'sr', '1d6', 'p', 'a2', { range: '24/96 m' }), W('sling', 'Schleuder', 'Sling', 'sr', '1d4', 'b', 'a', { range: '9/36 m' }),
    W('battleaxe', 'Streitaxt', 'Battleaxe', 'mm', '1d8', 's', '', { vers: '1d10' }), W('flail', 'Flegel', 'Flail', 'mm', '1d8', 'b', ''),
    W('glaive', 'Glefe', 'Glaive', 'mm', '1d10', 's', 'hr2'), W('greataxe', 'Zweihandaxt', 'Greataxe', 'mm', '1d12', 's', 'h2'),
    W('greatsword', 'Zweihandschwert', 'Greatsword', 'mm', '2d6', 's', 'h2'), W('halberd', 'Hellebarde', 'Halberd', 'mm', '1d10', 's', 'hr2'),
    W('lance', 'Lanze', 'Lance', 'mm', '1d12', 'p', 'r'), W('longsword', 'Langschwert', 'Longsword', 'mm', '1d8', 's', '', { vers: '1d10' }),
    W('maul', 'Zweihandhammer', 'Maul', 'mm', '2d6', 'b', 'h2'), W('morningstar', 'Morgenstern', 'Morningstar', 'mm', '1d8', 'p', ''),
    W('pike', 'Pike', 'Pike', 'mm', '1d10', 'p', 'hr2'), W('rapier', 'Rapier', 'Rapier', 'mm', '1d8', 'p', 'f'),
    W('scimitar', 'Krummsäbel', 'Scimitar', 'mm', '1d6', 's', 'fl'), W('shortsword', 'Kurzschwert', 'Shortsword', 'mm', '1d6', 'p', 'fl'),
    W('trident', 'Dreizack', 'Trident', 'mm', '1d6', 'p', 't', { vers: '1d8', range: '6/18 m' }), W('war-pick', 'Kriegspicke', 'War Pick', 'mm', '1d8', 'p', ''),
    W('warhammer', 'Kriegshammer', 'Warhammer', 'mm', '1d8', 'b', '', { vers: '1d10' }), W('whip', 'Peitsche', 'Whip', 'mm', '1d4', 's', 'fr'),
    W('blowgun', 'Blasrohr', 'Blowgun', 'mr', '1', 'p', 'ao', { range: '7,5/30 m' }), W('hand-crossbow', 'Handarmbrust', 'Hand Crossbow', 'mr', '1d6', 'p', 'alo', { range: '9/36 m' }),
    W('heavy-crossbow', 'Schwere Armbrust', 'Heavy Crossbow', 'mr', '1d10', 'p', 'aho2', { range: '30/120 m' }), W('longbow', 'Langbogen', 'Longbow', 'mr', '1d8', 'p', 'ah2', { range: '45/180 m' })
  ];

  /* dex: 'full' voller GES-Modifikator, 2 höchstens +2, 0 keiner */
  const A = (id, de, en, cat, ac, dex, extra) => Object.assign({ id, de, en, cat, ac, dex }, extra || {});
  D.armor = [
    A('padded', 'Gepolsterte Rüstung', 'Padded', 'light', 11, 'full', { stealth: true }), A('leather', 'Lederrüstung', 'Leather', 'light', 11, 'full'),
    A('studded', 'Beschlagene Lederrüstung', 'Studded Leather', 'light', 12, 'full'),
    A('hide', 'Fellrüstung', 'Hide', 'medium', 12, 2), A('chain-shirt', 'Kettenhemd', 'Chain Shirt', 'medium', 13, 2),
    A('scale-mail', 'Schuppenpanzer', 'Scale Mail', 'medium', 14, 2, { stealth: true }), A('breastplate', 'Brustplatte', 'Breastplate', 'medium', 14, 2),
    A('half-plate', 'Plattenpanzer (halb)', 'Half Plate', 'medium', 15, 2, { stealth: true }),
    A('ring-mail', 'Ringpanzer', 'Ring Mail', 'heavy', 14, 0, { stealth: true }), A('chain-mail', 'Kettenpanzer', 'Chain Mail', 'heavy', 16, 0, { stealth: true, str: 13 }),
    A('splint', 'Schienenpanzer', 'Splint', 'heavy', 17, 0, { stealth: true, str: 15 }), A('plate', 'Ritterrüstung', 'Plate', 'heavy', 18, 0, { stealth: true, str: 15 })
  ];

  D.packs = {
    burglar: { de: 'Einbrecherausrüstung', en: "Burglar's Pack", items: 'Rucksack, 1.000 Kugellager, 3 m Schnur, Glocke, 5 Kerzen, Brecheisen, Hammer, 10 Kletterhaken, Blendlaterne, 2 Flaschen Öl, 5 Tagesrationen, Zunderkästchen, Wasserschlauch, 15 m Hanfseil' },
    diplomat: { de: 'Diplomatenausrüstung', en: "Diplomat's Pack", items: 'Truhe, 2 Karten- und Schriftrollenbehälter, edle Kleidung, Tinte, Feder, Lampe, 2 Flaschen Öl, 5 Blatt Papier, Parfüm, Siegelwachs, Seife' },
    dungeoneer: { de: 'Gewölbeforscherausrüstung', en: "Dungeoneer's Pack", items: 'Rucksack, Brecheisen, Hammer, 10 Kletterhaken, 10 Fackeln, Zunderkästchen, 10 Tagesrationen, Wasserschlauch, 15 m Hanfseil' },
    entertainer: { de: 'Unterhaltungskünstlerausrüstung', en: "Entertainer's Pack", items: 'Rucksack, Schlafsack, 2 Kostüme, 5 Kerzen, 5 Tagesrationen, Wasserschlauch, Verkleidungsausrüstung' },
    explorer: { de: 'Entdeckerausrüstung', en: "Explorer's Pack", items: 'Rucksack, Schlafsack, Essgeschirr, Zunderkästchen, 10 Fackeln, 10 Tagesrationen, Wasserschlauch, 15 m Hanfseil' },
    priest: { de: 'Priesterausrüstung', en: "Priest's Pack", items: 'Rucksack, Decke, 10 Kerzen, Zunderkästchen, Almosenbüchse, 2 Blöcke Weihrauch, Räuchergefäß, Gewänder, 2 Tagesrationen, Wasserschlauch' },
    scholar: { de: 'Gelehrtenausrüstung', en: "Scholar's Pack", items: 'Rucksack, Lehrbuch, Tinte, Feder, 10 Blatt Pergament, Säckchen Sand, kleines Messer' }
  };

  const allSkills = D.skills.map(s => s.id);
  const draconic = [
    ['black', 'Schwarz', 'Säure', 'Linie 1,5 × 9 m, GES'], ['blue', 'Blau', 'Blitz', 'Linie 1,5 × 9 m, GES'], ['brass', 'Messing', 'Feuer', 'Linie 1,5 × 9 m, GES'],
    ['bronze', 'Bronze', 'Blitz', 'Linie 1,5 × 9 m, GES'], ['copper', 'Kupfer', 'Säure', 'Linie 1,5 × 9 m, GES'], ['gold', 'Gold', 'Feuer', 'Kegel 4,5 m, GES'],
    ['green', 'Grün', 'Gift', 'Kegel 4,5 m, KON'], ['red', 'Rot', 'Feuer', 'Kegel 4,5 m, GES'], ['silver', 'Silber', 'Kälte', 'Kegel 4,5 m, KON'], ['white', 'Weiß', 'Kälte', 'Kegel 4,5 m, KON']
  ].map(a => {
    const col = { Schwarz: 'Black', Blau: 'Blue', Messing: 'Brass', Bronze: 'Bronze', Kupfer: 'Copper', Gold: 'Gold', Grün: 'Green', Rot: 'Red', Silber: 'Silver', Weiß: 'White' }[a[1]];
    const dmg = { Säure: 'acid', Blitz: 'lightning', Feuer: 'fire', Gift: 'poison', Kälte: 'cold' }[a[2]];
    const area = a[3].startsWith('Linie') ? '5 by 30 ft. line' : '15 ft. cone', save = a[3].endsWith('KON') ? 'CON' : 'DEX';
    return { id: a[0], de: a[1] + ' (' + a[2] + ')', en: col + ' (' + dmg + ')', note: 'Odem: ' + a[3] + '-Rettungswurf. Resistenz gegen ' + a[2] + '.', noteEn: 'Breath: ' + area + ', ' + save + ' save. Resistance to ' + dmg + ' damage.' };
  });

  const DV = { de: 'Dunkelsicht', en: 'Darkvision', text: 'Du siehst 18 m weit im Dunkeln, nur in Grautönen.' };
  const FEY = { de: 'Feenblut', en: 'Fey Ancestry', text: 'Vorteil auf Rettungswürfe gegen Bezauberung; Magie kann dich nicht einschläfern.' };
  const elfW = ['longsword', 'shortsword', 'shortbow', 'longbow'];

  D.races = [
    {
      id: 'dwarf', de: 'Zwerg', en: 'Dwarf', bonus: { con: 2 }, speed: 7.5, size: 'Mittelgroß', langs: ['common', 'dwarvish'],
      blurb: 'Standhaft, zäh und handwerklich begabt. Hält viel aus und sieht im Dunkeln.',
      weapons: ['battleaxe', 'handaxe', 'light-hammer', 'warhammer'],
      traits: [DV,
        { de: 'Zwergische Unverwüstlichkeit', en: 'Dwarven Resilience', text: 'Vorteil auf Rettungswürfe gegen Gift, Resistenz gegen Giftschaden.' },
        { de: 'Zwergisches Kampftraining', en: 'Dwarven Combat Training', text: 'Geübt mit Streitaxt, Handaxt, leichtem Hammer und Kriegshammer.' },
        { de: 'Steingespür', en: 'Stonecunning', text: 'Bei Geschichtswürfen zu Steinarbeiten zählst du als geübt und verdoppelst den Übungsbonus.' },
        { de: 'Schwere Rüstung bremst nicht', en: 'Speed', text: 'Deine Bewegungsrate sinkt nicht durch schwere Rüstung.' }],
      picks: [{ key: 'tool', type: 'tool', n: 1, from: ['smith', 'brewer', 'mason'], label: 'Werkzeug deines Volkes' }],
      subs: [
        { id: 'hill', de: 'Hügelzwerg', en: 'Hill Dwarf', bonus: { wis: 1 }, hp: 1, blurb: 'Scharfsinnig und besonders widerstandsfähig.', traits: [{ de: 'Zwergische Zähigkeit', en: 'Dwarven Toughness', text: '+1 Trefferpunkt pro Stufe.' }] },
        { id: 'mountain', de: 'Bergzwerg', en: 'Mountain Dwarf', bonus: { str: 2 }, armor: ['light', 'medium'], blurb: 'Kräftig und an Rüstung gewöhnt.', traits: [{ de: 'Zwergisches Rüstungstraining', en: 'Dwarven Armor Training', text: 'Geübt mit leichter und mittelschwerer Rüstung.' }] }
      ]
    },
    {
      id: 'elf', de: 'Elf', en: 'Elf', bonus: { dex: 2 }, speed: 9, size: 'Mittelgroß', langs: ['common', 'elvish'], skills: ['perception'],
      blurb: 'Anmutig, wachsam und langlebig. Gut für flinke Kämpfer und Zauberwirker.',
      traits: [DV, { de: 'Scharfe Sinne', en: 'Keen Senses', text: 'Geübt in Wahrnehmung.' }, FEY,
        { de: 'Trance', en: 'Trance', text: 'Statt zu schlafen meditierst du 4 Stunden und bist danach ausgeruht.' }],
      subs: [
        { id: 'high', de: 'Hochelf', en: 'High Elf', bonus: { int: 1 }, weapons: elfW, blurb: 'Gelehrt, mit einem Hauch Magie.',
          traits: [{ de: 'Elfisches Waffentraining', en: 'Elf Weapon Training', text: 'Geübt mit Langschwert, Kurzschwert, Kurzbogen und Langbogen.' }, { de: 'Zaubertrick', en: 'Cantrip', text: 'Ein Magier-Zaubertrick deiner Wahl, gewirkt mit Intelligenz.' }],
          picks: [{ key: 'cantrip', type: 'cantrip', n: 1, cls: 'wizard', label: 'Magier-Zaubertrick' }, { key: 'lang', type: 'language', n: 1, label: 'Zusätzliche Sprache' }] },
        { id: 'wood', de: 'Waldelf', en: 'Wood Elf', bonus: { wis: 1 }, weapons: elfW, speed: 10.5, blurb: 'Schnell und in der Wildnis zu Hause.',
          traits: [{ de: 'Elfisches Waffentraining', en: 'Elf Weapon Training', text: 'Geübt mit Langschwert, Kurzschwert, Kurzbogen und Langbogen.' }, { de: 'Flinke Füße', en: 'Fleet of Foot', text: 'Bewegungsrate 10,5 m.' }, { de: 'Maske der Wildnis', en: 'Mask of the Wild', text: 'Du kannst dich schon bei leichtem Naturschleier wie Regen oder Laub verstecken.' }] },
        { id: 'drow', de: 'Dunkelelf (Drow)', en: 'Dark Elf (Drow)', bonus: { cha: 1 }, weapons: ['rapier', 'shortsword', 'hand-crossbow'], blurb: 'Aus dem Unterreich, mit angeborener Magie und Lichtempfindlichkeit.',
          cantrips: [{ id: 'dancing-lights', ab: 'cha' }],
          traits: [{ de: 'Überlegene Dunkelsicht', en: 'Superior Darkvision', text: 'Dunkelsicht reicht 36 m.' }, { de: 'Sonnenlichtempfindlichkeit', en: 'Sunlight Sensitivity', text: 'Nachteil auf Angriffe und sichtbasierte Wahrnehmung in direktem Sonnenlicht.' }, { de: 'Drow-Magie', en: 'Drow Magic', text: 'Du beherrschst den Zaubertrick Dancing Lights (Charisma).' }, { de: 'Drow-Waffentraining', en: 'Drow Weapon Training', text: 'Geübt mit Rapier, Kurzschwert und Handarmbrust.' }] }
      ]
    },
    {
      id: 'halfling', de: 'Halbling', en: 'Halfling', bonus: { dex: 2 }, speed: 7.5, size: 'Klein', langs: ['common', 'halfling'],
      blurb: 'Klein, mutig und vom Glück verfolgt. Verzeiht Würfelpech wie kein anderes Volk.',
      traits: [{ de: 'Glückspilz', en: 'Lucky', text: 'Würfelst du bei Angriff, Attributswurf oder Rettungswurf eine 1 auf dem W20, darfst du neu würfeln.' },
        { de: 'Tapfer', en: 'Brave', text: 'Vorteil auf Rettungswürfe gegen Furcht.' },
        { de: 'Halblingsgewandtheit', en: 'Halfling Nimbleness', text: 'Du kannst dich durch den Raum größerer Kreaturen bewegen.' }],
      subs: [
        { id: 'lightfoot', de: 'Leichtfuß', en: 'Lightfoot', bonus: { cha: 1 }, blurb: 'Unauffällig und gesellig.', traits: [{ de: 'Von Natur aus verstohlen', en: 'Naturally Stealthy', text: 'Du kannst dich hinter größeren Kreaturen verstecken.' }] },
        { id: 'stout', de: 'Robuster', en: 'Stout', bonus: { con: 1 }, blurb: 'Zäh wie ein Zwerg.', traits: [{ de: 'Robuste Unverwüstlichkeit', en: 'Stout Resilience', text: 'Vorteil auf Rettungswürfe gegen Gift, Resistenz gegen Giftschaden.' }] }
      ]
    },
    {
      id: 'human', de: 'Mensch', en: 'Human', bonus: {}, speed: 9, size: 'Mittelgroß', langs: ['common'],
      blurb: 'Vielseitig und anpassungsfähig. Passt zu jeder Klasse.',
      traits: [],
      picks: [{ key: 'lang', type: 'language', n: 1, label: 'Zusätzliche Sprache' }],
      subs: [
        { id: 'standard', de: 'Standard', en: 'Human', bonus: { str: 1, dex: 1, con: 1, int: 1, wis: 1, cha: 1 }, blurb: '+1 auf alle sechs Attribute. Die einfache Wahl.', traits: [{ de: 'Attributssteigerung', en: 'Ability Score Increase', text: '+1 auf alle Attribute.' }] },
        { id: 'variant', de: 'Variante', en: 'Variant Human', bonus: {}, blurb: '+1 auf zwei Attribute, eine Fertigkeit und ein Talent. Frag deine Spielleitung, ob Talente erlaubt sind.',
          traits: [{ de: 'Talent', en: 'Feat', text: 'Ein Talent deiner Wahl. Trage es unter „Persönlichkeit“ bei den Notizen ein.' }],
          picks: [{ key: 'abil', type: 'ability', n: 2, label: '+1 auf zwei verschiedene Attribute' }, { key: 'skill', type: 'skill', n: 1, from: allSkills, label: 'Eine Fertigkeit' }] }
      ]
    },
    {
      id: 'dragonborn', de: 'Drachenblütiger', en: 'Dragonborn', bonus: { str: 2, cha: 1 }, speed: 9, size: 'Mittelgroß', langs: ['common', 'draconic'],
      blurb: 'Stolze Drachenabkömmlinge mit einem Odem als Waffe.',
      traits: [{ de: 'Odemwaffe', en: 'Breath Weapon', text: 'Aktion: 2W6 Schaden deiner Drachenart im Odembereich; Rettungswurf (SG 8 + KON-Mod. + Übungsbonus) halbiert. Einmal pro kurzer oder langer Rast.' },
        { de: 'Schadensresistenz', en: 'Damage Resistance', text: 'Resistenz gegen die Schadensart deiner Drachenart.' }],
      picks: [{ key: 'ancestry', type: 'option', n: 1, label: 'Drachenart (Draconic Ancestry)', options: draconic }]
    },
    {
      id: 'gnome', de: 'Gnom', en: 'Gnome', bonus: { int: 2 }, speed: 7.5, size: 'Klein', langs: ['common', 'gnomish'],
      blurb: 'Neugierig, einfallsreich und schwer zu verzaubern.',
      traits: [DV, { de: 'Gnomische Gerissenheit', en: 'Gnome Cunning', text: 'Vorteil auf Intelligenz-, Weisheits- und Charisma-Rettungswürfe gegen Magie.' }],
      subs: [
        { id: 'forest', de: 'Waldgnom', en: 'Forest Gnome', bonus: { dex: 1 }, blurb: 'Naturverbunden, mit Illusionen im Blut.', cantrips: [{ id: 'minor-illusion', ab: 'int' }],
          traits: [{ de: 'Geborener Illusionist', en: 'Natural Illusionist', text: 'Du beherrschst den Zaubertrick Minor Illusion (Intelligenz).' }, { de: 'Mit kleinen Tieren sprechen', en: 'Speak with Small Beasts', text: 'Einfache Verständigung mit kleinen Tieren durch Laute und Gesten.' }] },
        { id: 'rock', de: 'Felsgnom', en: 'Rock Gnome', bonus: { con: 1 }, tools: ['tinker'], blurb: 'Tüftler und Erfinder.',
          traits: [{ de: 'Wissen des Konstrukteurs', en: "Artificer's Lore", text: 'Doppelter Übungsbonus auf Geschichtswürfe zu magischen, alchemistischen oder technischen Gegenständen.' }, { de: 'Tüftler', en: 'Tinker', text: 'Geübt mit Tüftlerwerkzeug; du kannst kleine Uhrwerkgeräte bauen.' }] }
      ]
    },
    {
      id: 'half-elf', de: 'Halbelf', en: 'Half-Elf', bonus: { cha: 2 }, speed: 9, size: 'Mittelgroß', langs: ['common', 'elvish'],
      blurb: 'Charmant und vielseitig, mit zwei frei wählbaren Fertigkeiten.',
      traits: [DV, FEY, { de: 'Vielseitige Begabung', en: 'Skill Versatility', text: 'Geübt in zwei Fertigkeiten deiner Wahl.' }],
      picks: [{ key: 'abil', type: 'ability', n: 2, not: ['cha'], label: '+1 auf zwei Attribute außer Charisma' }, { key: 'skill', type: 'skill', n: 2, from: allSkills, label: 'Zwei Fertigkeiten' }, { key: 'lang', type: 'language', n: 1, label: 'Zusätzliche Sprache' }]
    },
    {
      id: 'half-orc', de: 'Halbork', en: 'Half-Orc', bonus: { str: 2, con: 1 }, speed: 9, size: 'Mittelgroß', langs: ['common', 'orc'], skills: ['intimidation'],
      blurb: 'Stark, furchteinflößend und kaum kleinzukriegen.',
      traits: [DV, { de: 'Bedrohlich', en: 'Menacing', text: 'Geübt in Einschüchtern.' },
        { de: 'Unbändige Ausdauer', en: 'Relentless Endurance', text: 'Fällst du auf 0 Trefferpunkte, bleibst du einmal pro langer Rast bei 1 stehen.' },
        { de: 'Wilde Angriffe', en: 'Savage Attacks', text: 'Bei einem kritischen Nahkampftreffer würfelst du einen Schadenswürfel der Waffe zusätzlich.' }]
    },
    {
      id: 'tiefling', de: 'Tiefling', en: 'Tiefling', bonus: { int: 1, cha: 2 }, speed: 9, size: 'Mittelgroß', langs: ['common', 'infernal'],
      blurb: 'Vom Höllenerbe gezeichnet: Hörner, Feuerresistenz und etwas Magie.',
      cantrips: [{ id: 'thaumaturgy', ab: 'cha' }],
      traits: [DV, { de: 'Höllische Resistenz', en: 'Hellish Resistance', text: 'Resistenz gegen Feuerschaden.' },
        { de: 'Infernalisches Erbe', en: 'Infernal Legacy', text: 'Du beherrschst den Zaubertrick Thaumaturgy (Charisma). Auf höheren Stufen kommen weitere Zauber dazu.' }]
    }
  ];

  const styles = [
    { id: 'archery', de: 'Bogenschießen', en: 'Archery', note: '+2 auf Angriffswürfe mit Fernkampfwaffen.' },
    { id: 'defense', de: 'Verteidigung', en: 'Defense', note: '+1 Rüstungsklasse, solange du Rüstung trägst.' },
    { id: 'dueling', de: 'Duellieren', en: 'Dueling', note: '+2 Schaden mit einer Einhandwaffe, wenn deine andere Hand keine Waffe führt.' },
    { id: 'gwf', de: 'Kampf mit großen Waffen', en: 'Great Weapon Fighting', note: 'Schadenswürfel mit 1 oder 2 bei zweihändig geführten Waffen einmal neu würfeln.' },
    { id: 'protection', de: 'Schutz', en: 'Protection', note: 'Mit Schild: als Reaktion Nachteil auf einen Angriff gegen einen Verbündeten neben dir.' },
    { id: 'twf', de: 'Zwei-Waffen-Kampf', en: 'Two-Weapon Fighting', note: 'Dein Attributsmodifikator zählt auch beim Schaden des Angriffs mit der Zweithand.' }
  ];
  const cast = (de, text) => ({ de, en: 'Spellcasting', text });

  D.classes = [
    {
      id: 'barbarian', de: 'Barbar', en: 'Barbarian', hd: 12, saves: ['str', 'con'], prio: ['str', 'con', 'dex', 'wis', 'cha', 'int'], ease: 1,
      role: 'Wütender Nahkämpfer, der enorm viel einsteckt.', armor: ['light', 'medium', 'shield'], weapons: ['simple', 'martial'], tools: [],
      skillN: 2, skillFrom: ['animal', 'athletics', 'intimidation', 'nature', 'perception', 'survival'],
      features: [{ de: 'Kampfrausch', en: 'Rage', text: 'Bonusaktion, 2× pro langer Rast, hält 1 Minute: Vorteil auf Stärkewürfe, +2 Nahkampfschaden mit Stärke, Resistenz gegen Wucht-, Stich- und Hiebschaden. Nicht in schwerer Rüstung.' },
        { de: 'Ungerüstete Verteidigung', en: 'Unarmored Defense', text: 'Ohne Rüstung gilt RK = 10 + GES-Mod. + KON-Mod.; ein Schild ist erlaubt.' }],
      equip: [{ opts: [['w:greataxe'], [{ any: 'mm' }]] }, { opts: [['w:handaxe*2'], [{ any: 's' }]] }, { fix: ['p:explorer', 'w:javelin*4'] }]
    },
    {
      id: 'bard', de: 'Barde', en: 'Bard', hd: 8, saves: ['dex', 'cha'], prio: ['cha', 'dex', 'con', 'wis', 'int', 'str'], ease: 2,
      role: 'Zaubernder Alleskönner, der die Gruppe stärker macht.', armor: ['light'], weapons: ['simple', 'hand-crossbow', 'longsword', 'rapier', 'shortsword'], tools: [],
      skillN: 3, skillFrom: allSkills,
      picks: [{ key: 'tool', type: 'tool', n: 3, from: toolIds('inst'), label: 'Drei Musikinstrumente' }],
      spell: { ab: 'cha', cantrips: 2, known: 4, slots: 2, mode: 'known' },
      features: [cast('Zauberwirken', 'Du wirkst Bardenzauber mit Charisma. Du kennst 2 Zaubertricks und 4 Zauber des 1. Grades und hast 2 Zauberplätze.'),
        { de: 'Bardische Inspiration', en: 'Bardic Inspiration', text: 'Bonusaktion: Ein Verbündeter in 18 m erhält einen W6, den er binnen 10 Minuten auf einen Attributs-, Angriffs- oder Rettungswurf addieren darf. So oft wie dein CHA-Mod. (mindestens 1) pro langer Rast.' }],
      equip: [{ opts: [['w:rapier'], ['w:longsword'], [{ any: 's' }]] }, { opts: [['p:diplomat'], ['p:entertainer']] }, { opts: [['g:Laute'], [{ any: 'inst' }]] }, { fix: ['a:leather', 'w:dagger'] }]
    },
    {
      id: 'cleric', de: 'Kleriker', en: 'Cleric', hd: 8, saves: ['wis', 'cha'], prio: ['wis', 'con', 'str', 'dex', 'cha', 'int'], ease: 2,
      role: 'Göttlicher Zauberwirker: heilt, schützt und kämpft in Rüstung.', armor: ['light', 'medium', 'shield'], weapons: ['simple'], tools: [],
      skillN: 2, skillFrom: ['history', 'insight', 'medicine', 'persuasion', 'religion'],
      picks: [{ key: 'sub', type: 'option', n: 1, label: 'Göttliche Domäne (Divine Domain)', link: 'cleric', options: [
        { id: 'knowledge', de: 'Wissen', en: 'Knowledge', note: 'Zwei Sprachen und zwei Wissensfertigkeiten mit doppeltem Übungsbonus. Bitte von Hand nachtragen.' },
        { id: 'life', de: 'Leben', en: 'Life', armor: ['heavy'], note: 'Schwere Rüstung; deine Heilzauber heilen mehr.' },
        { id: 'light', de: 'Licht', en: 'Light', note: 'Zaubertrick Light dazu; du kannst Angreifer blenden.' },
        { id: 'nature', de: 'Natur', en: 'Nature', armor: ['heavy'], note: 'Schwere Rüstung, ein Druiden-Zaubertrick und eine Naturfertigkeit. Zaubertrick und Fertigkeit bitte von Hand nachtragen.' },
        { id: 'tempest', de: 'Sturm', en: 'Tempest', armor: ['heavy'], weapons: ['martial'], note: 'Schwere Rüstung und Kriegswaffen; Blitz und Donner als Vergeltung.' },
        { id: 'trickery', de: 'List', en: 'Trickery', note: 'Du verleihst einem Verbündeten Vorteil auf Heimlichkeit.' },
        { id: 'war', de: 'Krieg', en: 'War', armor: ['heavy'], weapons: ['martial'], note: 'Schwere Rüstung und Kriegswaffen; zusätzliche Angriffe als Bonusaktion.' }] }],
      spell: { ab: 'wis', cantrips: 3, slots: 2, mode: 'prepared' },
      features: [cast('Zauberwirken', 'Du wirkst Klerikerzauber mit Weisheit. Du kennst 3 Zaubertricks, hast 2 Zauberplätze und bereitest nach jeder langen Rast WEI-Mod. + 1 Zauber aus der ganzen Klerikerliste vor. Deine Domäne gibt dir zusätzlich immer vorbereitete Domänenzauber.'),
        { de: 'Göttliche Domäne', en: 'Divine Domain', text: 'Deine Domäne bestimmt Bonuszauber und besondere Fähigkeiten.' }],
      equip: [{ opts: [['w:mace'], ['w:warhammer']] }, { opts: [['a:scale-mail'], ['a:leather'], ['a:chain-mail']] }, { opts: [['w:light-crossbow', 'g:20 Bolzen'], [{ any: 's' }]] }, { opts: [['p:priest'], ['p:explorer']] }, { fix: ['shield', 'g:Heiliges Symbol'] }]
    },
    {
      id: 'druid', de: 'Druide', en: 'Druid', hd: 8, saves: ['int', 'wis'], prio: ['wis', 'con', 'dex', 'int', 'cha', 'str'], ease: 3,
      role: 'Naturzauberer, der sich später in Tiere verwandelt.', armor: ['light', 'medium', 'shield'], weapons: ['club', 'dagger', 'dart', 'javelin', 'mace', 'quarterstaff', 'scimitar', 'sickle', 'sling', 'spear'], tools: ['herbalism'],
      skillN: 2, skillFrom: ['arcana', 'animal', 'insight', 'medicine', 'nature', 'perception', 'religion', 'survival'],
      spell: { ab: 'wis', cantrips: 2, slots: 2, mode: 'prepared' },
      features: [{ de: 'Druidisch', en: 'Druidic', text: 'Du beherrschst die Geheimsprache der Druiden.' },
        cast('Zauberwirken', 'Du wirkst Druidenzauber mit Weisheit. Du kennst 2 Zaubertricks, hast 2 Zauberplätze und bereitest nach jeder langen Rast WEI-Mod. + 1 Zauber aus der ganzen Druidenliste vor. Druiden tragen keine Rüstung und keine Schilde aus Metall.')],
      equip: [{ opts: [['shield'], [{ any: 's' }]] }, { opts: [['w:scimitar'], [{ any: 'sm' }]] }, { fix: ['a:leather', 'p:explorer', 'g:Druidischer Fokus'] }]
    },
    {
      id: 'fighter', de: 'Kämpfer', en: 'Fighter', hd: 10, saves: ['str', 'con'], prio: ['str', 'con', 'dex', 'wis', 'cha', 'int'], ease: 1,
      role: 'Meister aller Waffen und Rüstungen. Der einfachste Einstieg.', armor: ['light', 'medium', 'heavy', 'shield'], weapons: ['simple', 'martial'], tools: [],
      skillN: 2, skillFrom: ['acrobatics', 'animal', 'athletics', 'history', 'insight', 'intimidation', 'perception', 'survival'],
      picks: [{ key: 'style', type: 'option', n: 1, label: 'Kampfstil (Fighting Style)', options: styles }],
      features: [{ de: 'Kampfstil', en: 'Fighting Style', text: 'Eine Spezialisierung, die dauerhaft wirkt.' },
        { de: 'Durchschnaufen', en: 'Second Wind', text: 'Bonusaktion: Du heilst 1W10 + Kämpferstufe Trefferpunkte. Einmal pro kurzer oder langer Rast.' }],
      equip: [{ opts: [['a:chain-mail'], ['a:leather', 'w:longbow', 'g:20 Pfeile']] }, { opts: [[{ any: 'm' }, 'shield'], [{ any: 'm' }, { any: 'm' }]] }, { opts: [['w:light-crossbow', 'g:20 Bolzen'], ['w:handaxe*2']] }, { opts: [['p:dungeoneer'], ['p:explorer']] }]
    },
    {
      id: 'monk', de: 'Mönch', en: 'Monk', hd: 8, saves: ['str', 'dex'], prio: ['dex', 'wis', 'con', 'str', 'int', 'cha'], ease: 2,
      role: 'Waffenloser Kampfkünstler, schnell und schwer zu treffen.', armor: [], weapons: ['simple', 'shortsword'], tools: [],
      skillN: 2, skillFrom: ['acrobatics', 'athletics', 'history', 'insight', 'religion', 'stealth'],
      picks: [{ key: 'tool', type: 'tool', n: 1, from: toolIds('art').concat(toolIds('inst')), label: 'Ein Handwerkszeug oder Musikinstrument' }],
      features: [{ de: 'Ungerüstete Verteidigung', en: 'Unarmored Defense', text: 'Ohne Rüstung und ohne Schild gilt RK = 10 + GES-Mod. + WEI-Mod.' },
        { de: 'Kampfkunst', en: 'Martial Arts', text: 'Waffenlos und mit Mönchswaffen darfst du Geschicklichkeit statt Stärke nutzen und mindestens einen W4 Schaden würfeln. Nach einem Angriff folgt ein waffenloser Schlag als Bonusaktion.' }],
      equip: [{ opts: [['w:shortsword'], [{ any: 's' }]] }, { opts: [['p:dungeoneer'], ['p:explorer']] }, { fix: ['w:dart*10'] }]
    },
    {
      id: 'paladin', de: 'Paladin', en: 'Paladin', hd: 10, saves: ['wis', 'cha'], prio: ['str', 'cha', 'con', 'wis', 'dex', 'int'], ease: 2,
      role: 'Heiliger Krieger in schwerer Rüstung, der heilt und beschützt.', armor: ['light', 'medium', 'heavy', 'shield'], weapons: ['simple', 'martial'], tools: [],
      skillN: 2, skillFrom: ['athletics', 'insight', 'intimidation', 'medicine', 'persuasion', 'religion'],
      features: [{ de: 'Göttliches Gespür', en: 'Divine Sense', text: 'Aktion: Du spürst Himmlische, Unholde und Untote in 18 m. So oft wie 1 + CHA-Mod. pro langer Rast.' },
        { de: 'Handauflegen', en: 'Lay on Hands', text: 'Heilvorrat von 5 Trefferpunkten pro Paladinstufe je langer Rast, per Berührung verteilbar. 5 Punkte heilen eine Krankheit oder ein Gift.' }],
      equip: [{ opts: [[{ any: 'm' }, 'shield'], [{ any: 'm' }, { any: 'm' }]] }, { opts: [['w:javelin*5'], [{ any: 'sm' }]] }, { opts: [['p:priest'], ['p:explorer']] }, { fix: ['a:chain-mail', 'g:Heiliges Symbol'] }]
    },
    {
      id: 'ranger', de: 'Waldläufer', en: 'Ranger', hd: 10, saves: ['str', 'dex'], prio: ['dex', 'wis', 'con', 'str', 'int', 'cha'], ease: 2,
      role: 'Fährtenleser und Bogenschütze der Wildnis.', armor: ['light', 'medium', 'shield'], weapons: ['simple', 'martial'], tools: [],
      skillN: 3, skillFrom: ['animal', 'athletics', 'insight', 'investigation', 'nature', 'perception', 'stealth', 'survival'],
      picks: [
        { key: 'enemy', type: 'option', n: 1, label: 'Erzfeind (Favored Enemy)', options: [['aberrations', 'Aberrationen'], ['beasts', 'Tiere'], ['celestials', 'Himmlische'], ['constructs', 'Konstrukte'], ['dragons', 'Drachen'], ['elementals', 'Elementare'], ['fey', 'Feenwesen'], ['fiends', 'Unholde'], ['giants', 'Riesen'], ['monstrosities', 'Monstrositäten'], ['oozes', 'Schlicke'], ['plants', 'Pflanzen'], ['undead', 'Untote'], ['humanoids', 'Zwei Humanoidenvölker']].map(a => ({ id: a[0], de: a[1] })) },
        { key: 'terrain', type: 'option', n: 1, label: 'Lieblingsgelände (Natural Explorer)', options: [['arctic', 'Arktis'], ['coast', 'Küste'], ['desert', 'Wüste'], ['forest', 'Wald'], ['grassland', 'Grasland'], ['mountain', 'Gebirge'], ['swamp', 'Sumpf'], ['underdark', 'Unterreich']].map(a => ({ id: a[0], de: a[1] })) }],
      features: [{ de: 'Erzfeind', en: 'Favored Enemy', text: 'Vorteil auf Überlebenskunst beim Verfolgen deines Feindtyps und auf Intelligenzwürfe zu Wissen über ihn. Dazu eine Sprache dieser Feinde, falls sie eine sprechen.' },
        { de: 'Erfahrener Erkunder', en: 'Natural Explorer', text: 'In deinem Lieblingsgelände: doppelter Übungsbonus auf passende Intelligenz- und Weisheitswürfe, kein Verirren, kein Tempoverlust durch schwieriges Gelände.' }],
      equip: [{ opts: [['a:scale-mail'], ['a:leather']] }, { opts: [['w:shortsword*2'], [{ any: 'sm' }, { any: 'sm' }]] }, { opts: [['p:dungeoneer'], ['p:explorer']] }, { fix: ['w:longbow', 'g:Köcher mit 20 Pfeilen'] }]
    },
    {
      id: 'rogue', de: 'Schurke', en: 'Rogue', hd: 8, saves: ['dex', 'int'], prio: ['dex', 'con', 'cha', 'wis', 'int', 'str'], ease: 1,
      role: 'Heimlicher Spezialist mit vielen Fertigkeiten und gezielten Treffern.', armor: ['light'], weapons: ['simple', 'hand-crossbow', 'longsword', 'rapier', 'shortsword'], tools: ['thieves'],
      skillN: 4, skillFrom: ['acrobatics', 'athletics', 'deception', 'insight', 'intimidation', 'investigation', 'perception', 'performance', 'persuasion', 'sleight', 'stealth'],
      picks: [{ key: 'expertise', type: 'expertise', n: 2, label: 'Expertise: zwei deiner geübten Fertigkeiten (oder Diebeswerkzeug)' }],
      features: [{ de: 'Expertise', en: 'Expertise', text: 'Doppelter Übungsbonus bei zwei gewählten Fertigkeiten.' },
        { de: 'Hinterhältiger Angriff', en: 'Sneak Attack', text: 'Einmal pro Zug +1W6 Schaden mit Finesse- oder Fernkampfwaffe, wenn du Vorteil hast oder ein Verbündeter neben dem Ziel steht.' },
        { de: 'Gaunersprache', en: "Thieves' Cant", text: 'Geheime Zeichen und Redewendungen, die nur Eingeweihte verstehen.' }],
      equip: [{ opts: [['w:rapier'], ['w:shortsword']] }, { opts: [['w:shortbow', 'g:Köcher mit 20 Pfeilen'], ['w:shortsword']] }, { opts: [['p:burglar'], ['p:dungeoneer'], ['p:explorer']] }, { fix: ['a:leather', 'w:dagger*2', 'g:Diebeswerkzeug'] }]
    },
    {
      id: 'sorcerer', de: 'Zauberer', en: 'Sorcerer', hd: 6, saves: ['con', 'cha'], prio: ['cha', 'con', 'dex', 'wis', 'int', 'str'], ease: 2,
      role: 'Angeborene Magie: wenige Zauber, die dafür immer bereit sind.', armor: [], weapons: ['dagger', 'dart', 'sling', 'quarterstaff', 'light-crossbow'], tools: [],
      skillN: 2, skillFrom: ['arcana', 'deception', 'insight', 'intimidation', 'persuasion', 'religion'],
      picks: [{ key: 'sub', type: 'option', n: 1, label: 'Zauberursprung (Sorcerous Origin)', link: 'sorcerer', options: [
        { id: 'draconic', de: 'Drachenblutlinie', en: 'Draconic Bloodline', hp: 1, ac13: true, langs: ['draconic'], note: '+1 Trefferpunkt pro Stufe, ohne Rüstung RK 13 + GES-Mod., Sprache Drakonisch.' },
        { id: 'wild', de: 'Wilde Magie', en: 'Wild Magic', note: 'Deine Zauber lösen manchmal zufällige Effekte aus; du kannst dir selbst Vorteil verschaffen.' }] }],
      spell: { ab: 'cha', cantrips: 4, known: 2, slots: 2, mode: 'known' },
      features: [cast('Zauberwirken', 'Du wirkst Zaubererzauber mit Charisma. Du kennst 4 Zaubertricks und 2 Zauber des 1. Grades und hast 2 Zauberplätze.'),
        { de: 'Zauberursprung', en: 'Sorcerous Origin', text: 'Die Quelle deiner Magie gibt dir besondere Fähigkeiten.' }],
      equip: [{ opts: [['w:light-crossbow', 'g:20 Bolzen'], [{ any: 's' }]] }, { opts: [['g:Materialkomponentenbeutel'], ['g:Arkaner Fokus']] }, { opts: [['p:dungeoneer'], ['p:explorer']] }, { fix: ['w:dagger*2'] }]
    },
    {
      id: 'warlock', de: 'Hexenmeister', en: 'Warlock', hd: 8, saves: ['wis', 'cha'], prio: ['cha', 'con', 'dex', 'wis', 'int', 'str'], ease: 2,
      role: 'Magie durch einen Pakt: wenige Zauberplätze, die schnell zurückkommen.', armor: ['light'], weapons: ['simple'], tools: [],
      skillN: 2, skillFrom: ['arcana', 'deception', 'history', 'intimidation', 'investigation', 'nature', 'religion'],
      picks: [{ key: 'sub', type: 'option', n: 1, label: 'Jenseitiger Schutzherr (Otherworldly Patron)', link: 'warlock', options: [
        { id: 'archfey', de: 'Die Erzfee', en: 'The Archfey', note: 'Du kannst Kreaturen in deiner Nähe bezaubern oder verängstigen.' },
        { id: 'fiend', de: 'Der Unhold', en: 'The Fiend', note: 'Besiegst du einen Gegner, erhältst du temporäre Trefferpunkte.' },
        { id: 'goo', de: 'Der Große Alte', en: 'The Great Old One', note: 'Du sprichst telepathisch mit Kreaturen in 9 m.' }] }],
      spell: { ab: 'cha', cantrips: 2, known: 2, slots: 1, mode: 'known', pact: true },
      features: [{ de: 'Jenseitiger Schutzherr', en: 'Otherworldly Patron', text: 'Dein Paktpartner verleiht dir Fähigkeiten und erweitert deine Zauberliste.' },
        { de: 'Paktmagie', en: 'Pact Magic', text: 'Du wirkst Hexenmeisterzauber mit Charisma. Du kennst 2 Zaubertricks und 2 Zauber des 1. Grades. Dein einer Zauberplatz kommt schon nach einer kurzen Rast zurück.' }],
      equip: [{ opts: [['w:light-crossbow', 'g:20 Bolzen'], [{ any: 's' }]] }, { opts: [['g:Materialkomponentenbeutel'], ['g:Arkaner Fokus']] }, { opts: [['p:scholar'], ['p:dungeoneer']] }, { fix: ['a:leather', { any: 's' }, 'w:dagger*2'] }]
    },
    {
      id: 'wizard', de: 'Magier', en: 'Wizard', hd: 6, saves: ['int', 'wis'], prio: ['int', 'con', 'dex', 'wis', 'cha', 'str'], ease: 3,
      role: 'Gelehrter mit der größten Zauberauswahl, aber wenig Trefferpunkten.', armor: [], weapons: ['dagger', 'dart', 'sling', 'quarterstaff', 'light-crossbow'], tools: [],
      skillN: 2, skillFrom: ['arcana', 'history', 'insight', 'investigation', 'medicine', 'religion'],
      spell: { ab: 'int', cantrips: 3, known: 6, slots: 2, mode: 'book' },
      features: [cast('Zauberwirken', 'Du wirkst Magierzauber mit Intelligenz. Du kennst 3 Zaubertricks, dein Zauberbuch enthält 6 Zauber des 1. Grades, und du hast 2 Zauberplätze. Nach jeder langen Rast bereitest du INT-Mod. + 1 Zauber aus dem Buch vor.'),
        { de: 'Arkane Erholung', en: 'Arcane Recovery', text: 'Einmal pro Tag nach einer kurzen Rast holst du Zauberplätze zurück, deren Grade zusammen höchstens die halbe Magierstufe (aufgerundet) ergeben.' }],
      equip: [{ opts: [['w:quarterstaff'], ['w:dagger']] }, { opts: [['g:Materialkomponentenbeutel'], ['g:Arkaner Fokus']] }, { opts: [['p:scholar'], ['p:explorer']] }, { fix: ['g:Zauberbuch'] }]
    }
  ];

  const game = { key: 'game', type: 'tool', n: 1, from: toolIds('game'), label: 'Ein Spiel' };
  const inst = { key: 'inst', type: 'tool', n: 1, from: toolIds('inst'), label: 'Ein Musikinstrument' };
  const art = { key: 'art', type: 'tool', n: 1, from: toolIds('art'), label: 'Ein Handwerkszeug' };
  const lang = n => ({ key: 'lang', type: 'language', n, label: n === 1 ? 'Eine Sprache' : 'Zwei Sprachen' });
  const B = (id, de, en, skills, o) => Object.assign({ id, de, en, skills, tools: [], picks: [] }, o);
  D.backgrounds = [
    B('acolyte', 'Akolyth', 'Acolyte', ['insight', 'religion'], { picks: [lang(2)], gp: 15, blurb: 'Du hast dein Leben im Dienst eines Tempels verbracht.', feature: { de: 'Zuflucht der Gläubigen', en: 'Shelter of the Faithful', text: 'Tempel deines Glaubens geben dir und deiner Gruppe Obdach und einfache Hilfe.' }, gear: ['Heiliges Symbol', 'Gebetbuch oder Gebetsmühle', '5 Räucherstäbchen', 'Gewänder', 'Gewöhnliche Kleidung'] }),
    B('charlatan', 'Scharlatan', 'Charlatan', ['deception', 'sleight'], { tools: ['disguise', 'forgery'], gp: 15, blurb: 'Du lebst davon, anderen etwas vorzumachen.', feature: { de: 'Falsche Identität', en: 'False Identity', text: 'Du besitzt eine zweite Identität mit Papieren und kannst Dokumente fälschen, die du gesehen hast.' }, gear: ['Edle Kleidung', 'Verkleidungsausrüstung', 'Werkzeug deiner Lieblingsmasche'] }),
    B('criminal', 'Krimineller', 'Criminal', ['deception', 'stealth'], { tools: ['thieves'], picks: [game], gp: 15, blurb: 'Du kennst die Unterwelt und ihre Regeln.', feature: { de: 'Krimineller Kontakt', en: 'Criminal Contact', text: 'Ein verlässlicher Kontakt verbindet dich mit einem Netzwerk von Kriminellen.' }, gear: ['Brecheisen', 'Dunkle Kleidung mit Kapuze'] }),
    B('entertainer', 'Unterhaltungskünstler', 'Entertainer', ['acrobatics', 'performance'], { tools: ['disguise'], picks: [inst], gp: 15, blurb: 'Du lebst für den Applaus.', feature: { de: 'Publikumsliebling', en: 'By Popular Demand', text: 'Du findest stets einen Ort zum Auftreten und erhältst dafür Kost und Logis.' }, gear: ['Musikinstrument', 'Andenken eines Bewunderers', 'Kostüm'] }),
    B('folk-hero', 'Volksheld', 'Folk Hero', ['animal', 'survival'], { tools: ['land'], picks: [art], gp: 10, blurb: 'Du kommst aus einfachen Verhältnissen und hast dich für andere eingesetzt.', feature: { de: 'Ländliche Gastfreundschaft', en: 'Rustic Hospitality', text: 'Einfache Leute verstecken und versorgen dich, solange du sie nicht gefährdest.' }, gear: ['Handwerkszeug', 'Schaufel', 'Eisentopf', 'Gewöhnliche Kleidung'] }),
    B('guild-artisan', 'Gildenhandwerker', 'Guild Artisan', ['insight', 'persuasion'], { picks: [art, lang(1)], gp: 15, blurb: 'Du bist ausgebildetes Mitglied einer Handwerksgilde.', feature: { de: 'Gildenmitgliedschaft', en: 'Guild Membership', text: 'Deine Gilde bietet Unterkunft, Kontakte und Beistand, solange du Beitrag zahlst.' }, gear: ['Handwerkszeug', 'Empfehlungsschreiben der Gilde', 'Reisekleidung'] }),
    B('hermit', 'Einsiedler', 'Hermit', ['medicine', 'religion'], { tools: ['herbalism'], picks: [lang(1)], gp: 5, blurb: 'Du hast lange in Abgeschiedenheit gelebt.', feature: { de: 'Entdeckung', en: 'Discovery', text: 'In der Einsamkeit hast du eine bedeutende Erkenntnis gewonnen. Lege sie mit der Spielleitung fest.' }, gear: ['Schriftrollenbehälter mit Notizen', 'Winterdecke', 'Gewöhnliche Kleidung', 'Kräuterkundeausrüstung'] }),
    B('noble', 'Adliger', 'Noble', ['history', 'persuasion'], { picks: [game, lang(1)], gp: 25, blurb: 'Du stammst aus einer Familie mit Titel und Einfluss.', feature: { de: 'Privilegierte Stellung', en: 'Position of Privilege', text: 'Man begegnet dir mit Respekt; du erhältst leicht Zugang zur feinen Gesellschaft.' }, gear: ['Edle Kleidung', 'Siegelring', 'Stammbaumurkunde'] }),
    B('outlander', 'Sonderling', 'Outlander', ['athletics', 'survival'], { picks: [inst, lang(1)], gp: 10, blurb: 'Du bist fern der Städte in der Wildnis aufgewachsen.', feature: { de: 'Wanderer', en: 'Wanderer', text: 'Du merkst dir Gelände hervorragend und findest täglich Nahrung und Wasser für sechs Personen.' }, gear: ['Stab', 'Jagdfalle', 'Jagdtrophäe', 'Reisekleidung'] }),
    B('sage', 'Weiser', 'Sage', ['arcana', 'history'], { picks: [lang(2)], gp: 10, blurb: 'Du hast Jahre mit Büchern und Forschung verbracht.', feature: { de: 'Forscher', en: 'Researcher', text: 'Weißt du etwas nicht, weißt du meist, wo oder bei wem es zu erfahren ist.' }, gear: ['Tintenfass', 'Federkiel', 'Kleines Messer', 'Brief eines verstorbenen Kollegen', 'Gewöhnliche Kleidung'] }),
    B('sailor', 'Seemann', 'Sailor', ['athletics', 'perception'], { tools: ['navigator', 'water'], gp: 10, blurb: 'Du bist jahrelang zur See gefahren.', feature: { de: 'Schiffspassage', en: "Ship's Passage", text: 'Du bekommst für dich und deine Gruppe freie Überfahrt gegen Mitarbeit an Bord.' }, gear: ['Belegnagel (Knüppel)', '15 m Seidenseil', 'Glücksbringer', 'Gewöhnliche Kleidung'] }),
    B('soldier', 'Soldat', 'Soldier', ['athletics', 'intimidation'], { tools: ['land'], picks: [game], gp: 10, blurb: 'Du hast in einer Armee gedient.', feature: { de: 'Militärischer Rang', en: 'Military Rank', text: 'Soldaten deiner früheren Truppe erkennen deinen Rang an und helfen dir.' }, gear: ['Rangabzeichen', 'Trophäe eines Feindes', 'Würfel oder Kartenspiel', 'Gewöhnliche Kleidung'] }),
    B('urchin', 'Straßenkind', 'Urchin', ['sleight', 'stealth'], { tools: ['disguise', 'thieves'], gp: 10, blurb: 'Du bist allein auf der Straße groß geworden.', feature: { de: 'Stadtgeheimnisse', en: 'City Secrets', text: 'Du kennst verborgene Wege und kommst in Städten doppelt so schnell voran.' }, gear: ['Kleines Messer', 'Karte deiner Heimatstadt', 'Zahme Maus', 'Andenken an deine Eltern', 'Gewöhnliche Kleidung'] })
  ];

  /* Zauber: [Wikidot-Kürzel, Name, Grad, Klassen, Kurzbeschreibung]. b Barde, c Kleriker, d Druide, s Zauberer, w Hexenmeister, z Magier */
  const SP = [
    ['acid-splash', 'Acid Splash', 0, 'sz', 'Säure auf ein oder zwei nahe Ziele, 1W6'],
    ['chill-touch', 'Chill Touch', 0, 'swz', 'Fernangriff, 1W8 nekrotisch, Ziel kann nicht heilen'],
    ['dancing-lights', 'Dancing Lights', 0, 'bsz', 'Bis zu vier schwebende Lichter'],
    ['druidcraft', 'Druidcraft', 0, 'd', 'Kleine Natureffekte, Wetter vorhersagen'],
    ['eldritch-blast', 'Eldritch Blast', 0, 'w', 'Fernangriff, 1W10 Energie, 36 m'],
    ['fire-bolt', 'Fire Bolt', 0, 'sz', 'Fernangriff, 1W10 Feuer, 36 m'],
    ['guidance', 'Guidance', 0, 'cd', 'Verbündeter addiert 1W4 auf einen Attributswurf'],
    ['light', 'Light', 0, 'bcsz', 'Ein Gegenstand leuchtet eine Stunde'],
    ['mage-hand', 'Mage Hand', 0, 'bswz', 'Geisterhand trägt und bedient Dinge'],
    ['mending', 'Mending', 0, 'bcdsz', 'Repariert einen kleinen Riss oder Bruch'],
    ['message', 'Message', 0, 'bsz', 'Flüsterbotschaft über 36 m'],
    ['minor-illusion', 'Minor Illusion', 0, 'bswz', 'Kleines Trugbild oder Geräusch'],
    ['poison-spray', 'Poison Spray', 0, 'dswz', 'Giftwolke 1W12, KON-Rettungswurf, 3 m'],
    ['prestidigitation', 'Prestidigitation', 0, 'bswz', 'Kleine Zaubertricks für den Alltag'],
    ['produce-flame', 'Produce Flame', 0, 'd', 'Flamme als Licht oder Wurfgeschoss, 1W8 Feuer'],
    ['ray-of-frost', 'Ray of Frost', 0, 'sz', 'Fernangriff, 1W8 Kälte, bremst das Ziel'],
    ['resistance', 'Resistance', 0, 'cd', 'Verbündeter addiert 1W4 auf einen Rettungswurf'],
    ['sacred-flame', 'Sacred Flame', 0, 'c', '1W8 gleißend, GES-Rettungswurf, Deckung hilft nicht'],
    ['shillelagh', 'Shillelagh', 0, 'd', 'Knüppel oder Stab trifft mit Weisheit, 1W8'],
    ['shocking-grasp', 'Shocking Grasp', 0, 'sz', 'Berührung, 1W8 Blitz, Ziel verliert seine Reaktion'],
    ['spare-the-dying', 'Spare the Dying', 0, 'c', 'Stabilisiert einen Sterbenden'],
    ['thaumaturgy', 'Thaumaturgy', 0, 'c', 'Kleine Wunderzeichen: Stimme, Flammen, Beben'],
    ['true-strike', 'True Strike', 0, 'bswz', 'Vorteil auf deinen nächsten Angriff gegen ein Ziel'],
    ['vicious-mockery', 'Vicious Mockery', 0, 'b', 'Spott: 1W4 psychisch, Nachteil auf den nächsten Angriff'],
    ['alarm', 'Alarm', 1, 'z', 'Warnt dich, wenn jemand einen Bereich betritt (Ritual)'],
    ['animal-friendship', 'Animal Friendship', 1, 'bd', 'Ein Tier wird dir freundlich gesinnt'],
    ['bane', 'Bane', 1, 'bc', 'Bis zu drei Gegner ziehen 1W4 von Angriffen und Rettungswürfen ab'],
    ['bless', 'Bless', 1, 'c', 'Bis zu drei Verbündete addieren 1W4 auf Angriffe und Rettungswürfe'],
    ['burning-hands', 'Burning Hands', 1, 'sz', 'Feuerkegel 3W6, 4,5 m'],
    ['charm-person', 'Charm Person', 1, 'bdswz', 'Ein Humanoider hält dich für einen Freund'],
    ['color-spray', 'Color Spray', 1, 'sz', 'Blendet Kreaturen mit zusammen 6W10 Trefferpunkten'],
    ['command', 'Command', 1, 'c', 'Ein-Wort-Befehl, den das Ziel befolgt'],
    ['comprehend-languages', 'Comprehend Languages', 1, 'bswz', 'Du verstehst jede Sprache (Ritual)'],
    ['create-or-destroy-water', 'Create or Destroy Water', 1, 'cd', 'Erschafft oder vernichtet rund 38 l Wasser'],
    ['cure-wounds', 'Cure Wounds', 1, 'bcd', 'Berührung heilt 1W8 + Zaubermodifikator'],
    ['detect-evil-and-good', 'Detect Evil and Good', 1, 'c', 'Spürt Unholde, Untote, Himmlische und Ähnliches in 9 m'],
    ['detect-magic', 'Detect Magic', 1, 'bcdsz', 'Du spürst Magie in 9 m (Ritual)'],
    ['detect-poison-and-disease', 'Detect Poison and Disease', 1, 'cd', 'Spürt Gifte und Krankheiten (Ritual)'],
    ['disguise-self', 'Disguise Self', 1, 'bsz', 'Verändert dein Aussehen für eine Stunde'],
    ['entangle', 'Entangle', 1, 'd', 'Ranken halten Kreaturen in einem Bereich fest'],
    ['expeditious-retreat', 'Expeditious Retreat', 1, 'swz', 'Spurten als Bonusaktion, jede Runde'],
    ['faerie-fire', 'Faerie Fire', 1, 'bd', 'Ziele leuchten, Angriffe gegen sie haben Vorteil'],
    ['false-life', 'False Life', 1, 'sz', '1W4 + 4 temporäre Trefferpunkte'],
    ['feather-fall', 'Feather Fall', 1, 'bsz', 'Reaktion: bis zu fünf Fallende schweben sanft herab'],
    ['find-familiar', 'Find Familiar', 1, 'z', 'Ruft einen Tiergeist als Vertrauten (Ritual)'],
    ['fog-cloud', 'Fog Cloud', 1, 'dsz', 'Dichter Nebel mit 6 m Radius'],
    ['goodberry', 'Goodberry', 1, 'd', 'Zehn Beeren, jede heilt 1 Trefferpunkt und sättigt'],
    ['grease', 'Grease', 1, 'z', 'Rutschige Fläche, Kreaturen stürzen'],
    ['guiding-bolt', 'Guiding Bolt', 1, 'c', 'Fernangriff, 4W6 gleißend, nächster Angriff hat Vorteil'],
    ['healing-word', 'Healing Word', 1, 'bcd', 'Bonusaktion: heilt 1W4 + Modifikator auf 18 m'],
    ['hellish-rebuke', 'Hellish Rebuke', 1, 'w', 'Reaktion auf Schaden: 2W10 Feuer zurück'],
    ['heroism', 'Heroism', 1, 'b', 'Ziel ist furchtlos und erhält jede Runde temporäre Trefferpunkte'],
    ['tashas-hideous-laughter', 'Hideous Laughter', 1, 'bz', 'Ziel fällt in einen Lachkrampf und kann nicht handeln'],
    ['identify', 'Identify', 1, 'bz', 'Enthüllt die Eigenschaften eines magischen Gegenstands (Ritual)'],
    ['illusory-script', 'Illusory Script', 1, 'bwz', 'Geheimschrift, die nur Auserwählte lesen (Ritual)'],
    ['inflict-wounds', 'Inflict Wounds', 1, 'c', 'Berührungsangriff, 3W10 nekrotisch'],
    ['jump', 'Jump', 1, 'dsz', 'Verdreifacht die Sprungweite eines Ziels'],
    ['longstrider', 'Longstrider', 1, 'bdz', '+3 m Bewegungsrate für eine Stunde'],
    ['mage-armor', 'Mage Armor', 1, 'sz', 'Ohne Rüstung RK 13 + GES-Mod. für 8 Stunden'],
    ['magic-missile', 'Magic Missile', 1, 'sz', 'Drei Geschosse, je 1W4 + 1, treffen automatisch'],
    ['protection-from-evil-and-good', 'Protection from Evil and Good', 1, 'cwz', 'Schutz vor Unholden, Untoten, Feenwesen und Ähnlichem'],
    ['purify-food-and-drink', 'Purify Food and Drink', 1, 'cd', 'Reinigt Nahrung von Gift und Krankheit (Ritual)'],
    ['sanctuary', 'Sanctuary', 1, 'c', 'Wer das Ziel angreifen will, muss erst einen Weisheitswurf schaffen'],
    ['shield', 'Shield', 1, 'sz', 'Reaktion: +5 RK bis zu deinem nächsten Zug'],
    ['shield-of-faith', 'Shield of Faith', 1, 'c', '+2 RK für ein Ziel, bis zu 10 Minuten'],
    ['silent-image', 'Silent Image', 1, 'bsz', 'Bewegliches Trugbild bis zur Größe eines 4,5-m-Würfels'],
    ['sleep', 'Sleep', 1, 'bsz', 'Schläfert Kreaturen mit zusammen 5W8 Trefferpunkten ein'],
    ['speak-with-animals', 'Speak with Animals', 1, 'bd', 'Du sprichst mit Tieren (Ritual)'],
    ['tensers-floating-disk', 'Floating Disk', 1, 'z', 'Schwebende Scheibe trägt rund 250 kg (Ritual)'],
    ['thunderwave', 'Thunderwave', 1, 'bdsz', 'Donnerstoß 2W8, schleudert Gegner 3 m weg'],
    ['unseen-servant', 'Unseen Servant', 1, 'bwz', 'Unsichtbarer Diener erledigt einfache Aufgaben (Ritual)']
  ];
  const letter = { b: 'bard', c: 'cleric', d: 'druid', s: 'sorcerer', w: 'warlock', z: 'wizard' };
  D.spells = SP.map(a => ({ id: a[0], en: a[1], lvl: a[2], cls: a[3].split('').map(c => letter[c]), note: a[4] }));

  D.standardArray = [15, 14, 13, 12, 10, 8];
  D.pointCost = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 };

  D.by = (list, id) => list.find(x => x.id === id) || null;
  I.localize(D);
  g.DND = D;
  if (typeof module !== 'undefined') module.exports = D;
})(typeof window !== 'undefined' ? window : globalThis);
