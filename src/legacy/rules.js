/* Rechenregeln: leitet aus den Entscheidungen alle Werte des Charakterbogens ab (Stufe 1). */
(function (g) {
  'use strict';
  const I = g.I18N || require('./i18n.js');
  const D = g.DND || require('./data.js');
  if (typeof require !== 'undefined' && typeof window === 'undefined') require('./more.js');
  const R = {}, L = I.L;
  const abbr = id => D.by(D.abilities, id).ab;
  const AB = D.abilities.map(a => a.id);

  R.mod = s => Math.floor((s - 10) / 2);
  R.fmt = n => (n >= 0 ? '+' : '−') + Math.abs(n);
  R.dice = s => (I.lang === 'en' ? String(s) : String(s).replace(/d/g, 'W'));
  R.m = n => (I.lang === 'en' ? Math.round(n / 1.5 * 5) + ' ft.' : String(n).replace('.', ',') + ' m');
  R.range = r => (!r || I.lang !== 'en' ? r : r.replace(' m', '').split('/').map(x => Math.round(parseFloat(x.replace(',', '.')) / 1.5 * 5)).join('/') + ' ft.');
  R.kg = lb => (I.lang === 'en' ? Math.round(lb * 10) / 10 + ' lb.' : String(Math.round(lb * 5) / 10).replace('.', ',') + ' kg');
  R.name = x => (x ? x.de : '');

  R.newChar = () => ({
    id: 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), kind: 'char', updated: Date.now(),
    name: '', player: '', race: null, sub: null, cls: null, bg: null, alignment: null,
    method: 'standard', base: { str: null, dex: null, con: null, int: null, wis: null, cha: null }, rolled: null,
    picks: {}, equip: {}, equipPicks: {}, armor: 'auto', shield: 'auto', main: 'auto', off: 'auto', ranged: 'auto', extraWeapons: [], extraItems: '',
    cantrips: [], spells: [], prepared: [], customSpells: '',
    traits: '', ideals: '', bonds: '', flaws: '', backstory: '', notes: '',
    age: '', height: '', weight: '', eyes: '', skin: '', hair: '', allies: ''
  });

  R.pointsUsed = base => AB.reduce((t, a) => t + (D.pointCost[base[a]] === undefined ? 0 : D.pointCost[base[a]]), 0);

  R.weaponsIn = cat => D.weapons.filter(w => cat === 's' ? w.cat[0] === 's' : cat === 'm' ? w.cat[0] === 'm' : w.cat === cat);

  R.parseItem = s => {
    if (s === 'shield') return { kind: 's', n: 1 };
    const m = /^(\w):(.+?)(?:\*(\d+))?$/.exec(s);
    return { kind: m[1], id: m[2], n: m[3] ? +m[3] : 1 };
  };

  /* Startausrüstung, die nur mit Übung wählbar ist (Kleriker: Kriegshammer, Kettenpanzer) */
  R.blocked = (c, d, o) => c.cls === 'cleric' && o.some(it => (it === 'w:warhammer' && !d.knowsWeapon(D.by(D.weapons, 'warhammer'))) || (it === 'a:chain-mail' && !d.armorProf.includes('heavy')));

  R.itemLabel = it => {
    if (typeof it !== 'string') return { s: L('eine einfache Waffe', 'any simple weapon'), sm: L('eine einfache Nahkampfwaffe', 'any simple melee weapon'), m: L('eine Kriegswaffe', 'any martial weapon'), mm: L('eine Kriegs-Nahkampfwaffe', 'any martial melee weapon'), inst: L('ein anderes Musikinstrument', 'any other musical instrument') }[it.any];
    const p = R.parseItem(it), pre = p.n > 1 ? p.n + ' × ' : '';
    if (p.kind === 's') return L('Schild', 'Shield');
    if (p.kind === 'w') return pre + D.by(D.weapons, p.id).de;
    if (p.kind === 'a') return D.by(D.armor, p.id).de;
    if (p.kind === 'p') return D.packs[p.id].de;
    return I.t(p.id);
  };

  R.src = c => {
    const race = D.by(D.races, c.race), cls = D.by(D.classes, c.cls), bg = D.by(D.backgrounds, c.bg);
    const sub = race && race.subs ? D.by(race.subs, c.sub) : null;
    const opt = key => {
      const def = cls && (cls.picks || []).find(p => p.key === key);
      return def ? D.by(def.options, (c.picks['c:' + key] || [])[0]) : null;
    };
    return { race, sub, cls, bg, subclass: opt('sub'), style: opt('style') };
  };

  /* Wahlen aus Volk, Klasse und Hintergrund, samt abhängiger Wahlen gewählter Optionen (Domäne, Erzfeind, Talent). */
  R.baseDefs = c => {
    const s = R.src(c), out = [];
    const push = (id, p, src, step) => {
      const def = Object.assign({}, p, { id, src, step }); out.push(def);
      if (p.type === 'option') (c.picks[id] || []).forEach(v => { const o = D.by(p.options, v); if (o && o.picks) o.picks.forEach(q => push('x:' + q.key, q, 'x', step)); });
    };
    const add = (src, step, list) => (list || []).forEach(p => push(src + ':' + p.key, p, src, step));
    if (s.race) add('r', 'race', s.race.picks);
    if (s.sub) add('s', 'race', s.sub.picks);
    if (s.cls) {
      push('c:skills', { key: 'skills', type: 'skill', n: s.cls.skillN, from: s.cls.skillFrom, label: L(s.cls.skillN + ' Fertigkeiten der Klasse', s.cls.skillN + ' class skills') }, 'c', 'class');
      add('c', 'class', s.cls.picks);
    }
    if (s.bg) add('b', 'background', s.bg.picks);
    // Sprache aus einer festen Liste entfällt, wenn der Charakter schon alle davon spricht.
    const fixed = [s.race, s.sub, s.cls, s.subclass].reduce((t, x) => t.concat((x && x.langs) || []), []);
    return out.filter(d => {
      if (d.type !== 'language' || !d.from) return true;
      const other = new Set(fixed); out.forEach(o => { if (o !== d && o.type === 'language') (c.picks[o.id] || []).forEach(v => other.add(v)); });
      return d.from.some(x => !other.has(x));
    });
  };
  /* Alle gewählten Optionen als Objekte */
  R.chosen = (c, defs) => (defs || R.baseDefs(c)).filter(d => d.type === 'option').reduce((t, d) => t.concat((c.picks[d.id] || []).map(v => D.by(d.options, v)).filter(Boolean)), []);

  R.pickDefs = c => {
    const s = R.src(c), out = R.baseDefs(c);
    if (s.bg) {
      const other = R.skillsWithoutBg(c, s, out);
      const dup = s.bg.skills.filter(x => other.has(x)).length;
      if (dup) out.push({ id: 'b:replace', key: 'replace', src: 'b', step: 'background', type: 'skill', n: dup, from: D.skills.map(x => x.id), label: L('Ersatz für doppelte Fertigkeit' + (dup > 1 ? 'en' : ''), 'Replacement for duplicate skill' + (dup > 1 ? 's' : '')), help: L('Dein Hintergrund gibt dir eine Fertigkeit, die du schon hast. Dafür darfst du eine beliebige andere wählen.', 'Your background grants a skill you already have. You may pick any other skill instead.') });
      const tools = R.toolsWithoutBg(c, s, out), dupT = s.bg.tools.filter(x => tools.has(x)).length;
      if (dupT) out.push({ id: 'b:toolrep', key: 'toolrep', src: 'b', step: 'background', type: 'tool', n: dupT, from: D.tools.map(x => x.id), label: L('Ersatz für doppeltes Werkzeug', 'Replacement for duplicate tool'), help: L('Dein Hintergrund gibt dir ein Werkzeug, mit dem du schon geübt bist. Dafür darfst du ein beliebiges anderes wählen.', 'Your background grants a tool you are already proficient with. You may pick any other tool instead.') });
    }
    return out;
  };

  const valuesOf = (c, defs, types) => defs.filter(d => types.includes(d.type)).reduce((t, d) => t.concat(c.picks[d.id] || []), []);
  R.skillsWithoutBg = (c, s, defs) => {
    const set = new Set();
    [s.race, s.sub].forEach(x => x && (x.skills || []).forEach(k => set.add(k)));
    valuesOf(c, defs, ['skill', 'skilltool']).forEach(v => { if (D.by(D.skills, v)) set.add(v); });
    return set;
  };
  R.toolsWithoutBg = (c, s, defs) => {
    const set = new Set();
    [s.sub, s.cls].forEach(x => x && (x.tools || []).forEach(k => set.add(k)));
    valuesOf(c, defs.filter(d => d.src !== 'b'), ['tool', 'skilltool']).forEach(v => { if (D.by(D.tools, v)) set.add(v); });
    return set;
  };
  /* Voraussetzung eines Talents: null, wenn erfüllt, sonst Text */
  R.unmet = (need, d) => {
    if (!need) return null;
    const nm = a => D.by(D.abilities, a).de, b = d.raw || d, sc = a => (b.score[a] == null ? 0 : b.score[a]);
    if (need.ab) for (const a of Object.keys(need.ab)) if (sc(a) < need.ab[a]) return L('braucht ', 'needs ') + nm(a) + ' ' + need.ab[a];
    if (need.any && !Object.keys(need.any).some(a => sc(a) >= need.any[a])) return L('braucht ', 'needs ') + Object.keys(need.any).map(a => nm(a) + ' ' + need.any[a]).join(L(' oder ', ' or '));
    if (need.armor && !d.armorBefore.includes(need.armor)) return L('braucht Übung mit ' + { light: 'leichter', medium: 'mittelschwerer', heavy: 'schwerer' }[need.armor] + ' Rüstung', 'needs proficiency with ' + need.armor + ' armor');
    if (need.spell && !(d.s.cls && d.s.cls.spell)) return L('braucht eine zaubernde Klasse', 'needs a spellcasting class');
    return null;
  };

  R.inventory = (c, s) => {
    const inv = { weapons: {}, armor: [], shield: false, packs: [], gear: [], raw: [], missing: [] };
    const gear = (raw, label) => { inv.gear.push(label); inv.raw.push(raw); };
    const put = (it, key) => {
      if (typeof it !== 'string') {
        const v = c.equipPicks[key];
        if (!v) { inv.missing.push(R.itemLabel(it)); return; }
        if (it.any === 'inst') { const t = D.by(D.tools, v); if (t) gear(t.deRaw, t.de); return; }
        if (D.by(D.weapons, v)) inv.weapons[v] = (inv.weapons[v] || 0) + 1;
        return;
      }
      const p = R.parseItem(it);
      if (p.kind === 's') inv.shield = true;
      else if (p.kind === 'w') inv.weapons[p.id] = (inv.weapons[p.id] || 0) + p.n;
      else if (p.kind === 'a') inv.armor.push(p.id);
      else if (p.kind === 'p') inv.packs.push(p.id);
      else gear(p.id, I.t(p.id));
    };
    if (s.cls) s.cls.equip.forEach((grp, gi) => {
      if (grp.fix) { grp.fix.forEach((it, ii) => put(it, gi + '.f.' + ii)); return; }
      const ch = c.equip[gi];
      if (ch === undefined || !grp.opts[ch]) { inv.missing.push('#' + (gi + 1)); return; }
      grp.opts[ch].forEach((it, ii) => put(it, gi + '.' + ch + '.' + ii));
    });
    (c.extraWeapons || []).forEach(id => { if (D.by(D.weapons, id)) inv.weapons[id] = (inv.weapons[id] || 0) + 1; });
    if (s.bg) (s.bg.gearRaw || s.bg.gear).forEach(x => gear(x, I.t(x)));
    return inv;
  };

  /* ---------- Im Spiel: Änderungen, Zustände, Trefferpunkte ----------
     c.play hält alles, was sich am Spieltisch ändert. Der gebaute Charakter darunter bleibt gleich; d.raw sind seine Werte ohne Änderungen. */
  R.PLAY = () => ({ hp: null, temp: 0, slots: 0, hd: 0, ok: 0, bad: 0, ex: 0, conds: [], mods: [], log: [] });
  R.play = c => Object.assign(R.PLAY(), c.play || {});
  R.STILL = ['grappled', 'restrained', 'paralyzed', 'petrified', 'stunned', 'unconscious'];
  const played = p => p.ex > 0 || p.conds.length > 0 || p.mods.some(m => !m.off) || p.hp != null || p.temp > 0;

  R.derive = (c, raw) => {
    const s = R.src(c), d = { s, prof: 2, level: 1 };
    const P = R.play(c), live = !raw && played(P), d0 = live ? R.derive(c, true) : null, on = live ? P.mods.filter(m => !m.off).reduce((t, m) => t.concat(m.ch), []) : [];
    const plus = t => on.reduce((n, x) => n + (x.t === t && x.op !== 'set' ? x.n : 0), 0);
    const eff = (t, v) => { const st = on.filter(x => x.t === t && x.op === 'set'); return (st.length ? st[st.length - 1].n : v) + plus(t); };
    d.raw = d0;
    const picks = k => c.picks[k] || [];
    const defs = R.pickDefs(c), opts = R.chosen(c, defs), vals = types => valuesOf(c, defs, types);
    d.opts = opts;
    const sum = k => opts.reduce((t, o) => t + (o[k] || 0), 0), has = k => opts.some(o => o[k]);

    // Attribute
    d.bonus = {}; AB.forEach(a => { d.bonus[a] = 0; });
    [s.race, s.sub].concat(opts).forEach(x => x && Object.keys(x.bonus || {}).forEach(a => { d.bonus[a] += x.bonus[a]; }));
    vals(['ability']).forEach(a => { if (a in d.bonus) d.bonus[a] += 1; });
    d.score = {}; d.mod = {};
    AB.forEach(a => { d.score[a] = c.base[a] == null ? null : Math.max(0, Math.min(30, eff(a, c.base[a] + d.bonus[a]))); d.mod[a] = d.score[a] == null ? 0 : R.mod(d.score[a]); });
    d.abilitiesDone = AB.every(a => c.base[a] != null);

    // Übung
    const base = defs.filter(x => x.key !== 'replace' && x.key !== 'toolrep');
    const skillSet = R.skillsWithoutBg(c, s, base);
    const dup = s.bg ? s.bg.skills.filter(k => skillSet.has(k)).length : 0;
    if (s.bg) s.bg.skills.forEach(k => skillSet.add(k));
    picks('b:replace').slice(0, dup).forEach(k => skillSet.add(k));
    const expert = new Set(picks('c:expertise').concat(...defs.filter(x => x.expert).map(x => picks(x.id))));
    d.skills = D.skills.map(k => {
      const prof = skillSet.has(k.id), ex = prof && expert.has(k.id);
      return { id: k.id, de: k.de, en: k.en, ab: k.ab, prof, expert: ex, bonus: d.mod[k.ab] + (prof ? d.prof : 0) + (ex ? d.prof : 0) + plus('checks') + plus('sk:' + k.id) };
    });
    d.skillSet = skillSet;
    d.saves = D.abilities.map(a => { const prof = (!!s.cls && s.cls.saves.includes(a.id)) || (has('saveFromAbil') && picks('x:fabil').includes(a.id)); return { id: a.id, de: a.de, prof, bonus: d.mod[a.id] + (prof ? d.prof : 0) + plus('saves') + plus('sv:' + a.id) }; });
    d.passive = 10 + d.skills.find(k => k.id === 'perception').bonus + sum('passive') + plus('passive');

    const uniq = a => Array.from(new Set(a));
    const all = (key) => [s.race, s.sub, s.cls, s.bg].concat(opts).reduce((t, x) => t.concat(x && x[key] ? x[key] : []), []);
    d.langs = uniq(all('langs').concat(vals(['language'])));
    d.armorBefore = uniq([s.cls, s.sub, s.subclass].reduce((t, x) => t.concat(x && x.armor ? x.armor : []), []));
    d.armorProf = uniq([s.cls, s.sub].concat(opts).reduce((t, x) => t.concat(x && x.armor ? x.armor : []), []));
    d.weaponProf = uniq([s.cls, s.race, s.sub].concat(opts).reduce((t, x) => t.concat(x && x.weapons ? x.weapons : []), []).concat(vals(['weapon'])));
    d.tools = uniq([s.cls, s.sub, s.bg].reduce((t, x) => t.concat(x && x.tools ? x.tools : []), []).concat(vals(['tool', 'skilltool']).filter(v => D.by(D.tools, v))));
    d.expertTools = expert.has('thieves');
    d.knowsWeapon = w => d.weaponProf.includes(w.id) || (w.cat[0] === 's' && d.weaponProf.includes('simple')) || (w.cat[0] === 'm' && d.weaponProf.includes('martial'));
    d.knowsArmor = a => d.armorProf.includes(a.cat);

    // Ausrüstung, Rüstungsklasse
    d.inv = R.inventory(c, s);
    const acWith = (armor, shield) => {
      const dex = d.mod.dex; let val, how;
      if (armor) {
        const add = armor.dex === 'full' ? dex : armor.dex === 2 ? Math.min(dex, has('mam') ? 3 : 2) : 0;
        val = armor.ac + add; how = armor.de + ' ' + armor.ac + (armor.dex ? ' + ' + abbr('dex') + ' ' + add : '');
        if (s.style && s.style.id === 'defense') { val += 1; how += L(' + Kampfstil 1', ' + fighting style 1'); }
      } else {
        val = 10 + dex; how = '10 + ' + abbr('dex') + ' ' + dex;
        if (s.cls && s.cls.id === 'barbarian' && 10 + dex + d.mod.con > val) { val = 10 + dex + d.mod.con; how = '10 + ' + abbr('dex') + ' ' + dex + ' + ' + abbr('con') + ' ' + d.mod.con; }
        if (s.cls && s.cls.id === 'monk' && !shield && 10 + dex + d.mod.wis > val) { val = 10 + dex + d.mod.wis; how = '10 + ' + abbr('dex') + ' ' + dex + ' + ' + abbr('wis') + ' ' + d.mod.wis; }
        if (s.subclass && s.subclass.ac13 && 13 + dex > val) { val = 13 + dex; how = '13 + ' + abbr('dex') + ' ' + dex + L(' (Drachenblut)', ' (draconic)'); }
      }
      if (shield) { val += 2; how += L(' + Schild 2', ' + shield 2'); }
      return { val, how };
    };
    const owned = d.inv.armor.map(id => D.by(D.armor, id));
    let worn = null;
    if (c.armor === 'auto') {
      const ok = owned.filter(a => d.knowsArmor(a));
      (ok.length ? ok : []).forEach(a => { if (!worn || acWith(a, false).val > acWith(worn, false).val) worn = a; });
      if (worn && acWith(null, false).val > acWith(worn, false).val) worn = null;
    } else if (c.armor !== 'none') worn = D.by(D.armor, c.armor);
    if (d0) worn = d0.worn; // Änderungen im Spiel ziehen nicht von selbst andere Ausrüstung an
    // Hände: Hauptwaffe, Nebenhand (Schild oder leichte Zweitwaffe), Fernkampfwaffe
    const ownW = id => (d.inv.weapons[id] ? D.by(D.weapons, id) : null);
    const isMelee = w => w.cat[1] === 'm', two = w => w.props.includes('2'), light = w => w.props.includes('l');
    const small = !!s.race && s.race.id !== 'human' && (s.race.id === 'halfling' || s.race.id === 'gnome');
    const worth = w => { const m = /^(\d+)d?(\d*)$/.exec(w.dmg), avg = m[2] ? +m[1] * (+m[2] + 1) / 2 : +m[1]; const ab = !isMelee(w) ? d.mod.dex : w.props.includes('f') || (s.cls && s.cls.id === 'monk') ? Math.max(d.mod.dex, d.mod.str) : d.mod.str; return (d.knowsWeapon(w) ? 10 : 0) + avg + ab * 1.6 - (small && w.props.includes('h') ? 6 : 0); };
    const best = list => list.slice().sort((x, y) => worth(y) - worth(x))[0] || null;
    const melee = Object.keys(d.inv.weapons).map(ownW).filter(isMelee), rangedW = Object.keys(d.inv.weapons).map(ownW).filter(w => !isMelee(w));
    let main = c.main === 'none' ? null : (c.main && c.main !== 'auto' && ownW(c.main) && isMelee(ownW(c.main))) ? ownW(c.main) : undefined;
    let shield = c.off && c.off !== 'auto' ? c.off === 'shield' : c.shield === 'auto' ? d.inv.shield && d.armorProf.includes('shield') : !!c.shield;
    if (main && two(main)) shield = false;
    if ((c.off || 'auto') === 'auto' && c.shield === 'auto' && shield && !worn && acWith(null, false).val > acWith(null, true).val) shield = false;
    if (main === undefined) main = best(shield ? melee.filter(w => !two(w)) : melee);
    let off = null;
    const offOk = w => w && isMelee(w) && !two(w) && main && !two(main) && ((light(w) && light(main)) || has('dual')) && (w.id !== main.id || d.inv.weapons[w.id] > 1);
    if (!shield && c.off !== 'none') {
      if (c.off && c.off !== 'auto' && c.off !== 'shield') { if (offOk(ownW(c.off))) off = ownW(c.off); } else if ((c.off || 'auto') === 'auto') off = best(melee.filter(offOk));
    }
    const rng = c.ranged === 'none' ? null : (c.ranged && c.ranged !== 'auto' && ownW(c.ranged) && !isMelee(ownW(c.ranged))) ? ownW(c.ranged) : d0 ? d0.hand.ranged : best(rangedW);
    if (d0) { main = d0.hand.main; off = d0.hand.off; shield = d0.hand.shield; }
    d.hand = { main, off, shield, ranged: rng }; d.offOk = offOk; d.isTwo = two;
    d.worn = worn; d.shieldOn = shield;
    const ac = acWith(worn, shield); d.ac = ac.val; d.acHow = ac.how;
    if (off && has('dual')) { d.ac += 1; d.acHow += L(' + Talent 1', ' + feat 1'); }
    { const v = eff('ac', d.ac); if (v !== d.ac) { d.acHow += L(' · im Spiel geändert von ', ' · changed in play from ') + d.ac + L(' auf ', ' to ') + v; d.ac = v; } }
    d.warn = [];
    if (worn && !d.knowsArmor(worn)) d.warn.push(L('Du bist mit ' + worn.de + ' nicht geübt: Nachteil auf viele Würfe, und du kannst nicht zaubern.', 'You are not proficient with ' + worn.de + ': disadvantage on many rolls, and you cannot cast spells.'));
    if (shield && !d.armorProf.includes('shield')) d.warn.push(L('Du bist mit Schilden nicht geübt.', 'You are not proficient with shields.'));
    if (worn && s.cls && s.cls.id === 'druid' && D.metal.includes(worn.id)) d.warn.push(L('Druiden tragen keine Rüstung aus Metall.', 'Druids don\'t wear armor made of metal.'));
    if (small && main && main.props.includes('h')) d.warn.push(L(main.de + ' ist schwer: Als kleines Volk hast du Nachteil auf Angriffe damit.', main.de + ' is heavy: as a Small creature you have disadvantage on attacks with it.'));
    if (worn && worn.stealth && !(has('mam') && worn.cat === 'medium')) d.warn.push(L(worn.de + ' gibt Nachteil auf Heimlichkeit.', worn.de + ' gives disadvantage on Stealth.'));

    d.speed = ((s.sub && s.sub.speed) || (s.race ? s.race.speed : 9)) + sum('speed');
    if (worn && worn.str && d.score.str != null && d.score.str < worn.str && !(s.race && s.race.id === 'dwarf')) { d.speed -= 3; d.warn.push(L(worn.de + ' braucht Stärke ' + worn.str + ': Bewegungsrate um 3 m gesenkt.', worn.de + ' needs Strength ' + worn.str + ': speed reduced by 10 ft.')); }
    d.speed = Math.max(0, eff('speed', d.speed));
    if (live && P.ex >= 2) d.speed = Math.floor(d.speed / 3) * 1.5; // halbiert, auf ganze Felder abgerundet
    if (live && (P.ex >= 5 || P.conds.some(x => R.STILL.includes(x)))) d.speed = 0;
    d.init = d.mod.dex + sum('init') + plus('init');
    d.hd = s.cls ? s.cls.hd : null;
    d.hp = s.cls ? Math.max(1, s.cls.hd + d.mod.con + ((s.sub && s.sub.hp) || 0) + sum('hp')) : null;
    if (d.hp != null) { d.hp = Math.max(1, eff('hpmax', d.hp)); if (live && P.ex >= 4) d.hp = Math.max(1, Math.floor(d.hp / 2)); }
    d.cur = d.hp == null ? null : raw || P.hp == null ? d.hp : Math.max(0, Math.min(P.hp, d.hp)); d.temp = raw ? 0 : P.temp;
    d.gp = s.bg ? s.bg.gp : 0;

    // Angriffe
    const monk = !!s.cls && s.cls.id === 'monk';
    d.attacks = Object.keys(d.inv.weapons).map(id => {
      const w = D.by(D.weapons, id), ranged = w.cat[1] === 'r';
      const monkW = monk && (w.id === 'shortsword' || (w.cat === 'sm' && !/[2h]/.test(w.props)));
      let ab = ranged ? 'dex' : 'str';
      if ((w.props.includes('f') || monkW) && d.mod.dex > d.mod.str) ab = 'dex';
      if ((w.props.includes('f') || monkW) && d.mod.str > d.mod.dex) ab = 'str';
      const prof = d.knowsWeapon(w), m = d.mod[ab];
      const bonus = m + (prof ? d.prof : 0) + (ranged && s.style && s.style.id === 'archery' ? 2 : 0) + plus('atk');
      const dm = (die, add) => { const t = m + (add || 0) + plus('dmg'); return R.dice(die) + (t ? (t > 0 ? '+' : '−') + Math.abs(t) : ''); };
      const duel = s.style && s.style.id === 'dueling' && !ranged && !two(w) && !off ? 2 : 0;
      return { id, name: w.de, en: I.lang === 'en' ? '' : w.en, n: d.inv.weapons[id], bonus, prof, ab, dmg: dm(w.dmg, duel) + ' ' + D.dmgTypes[w.type].de, vers: w.vers ? dm(w.vers) : null, range: R.range(w.range) || null, die: w.dmg, mod: m + duel + plus('dmg'), slot: main && main.id === id ? 'main' : off && off.id === id ? 'off' : rng && rng.id === id ? 'ranged' : null };
    }).sort((x, y) => (x.slot ? 0 : 1) - (y.slot ? 0 : 1) || y.bonus - x.bonus);
    const offMod = off ? (s.style && s.style.id === 'twf' ? (off.props.includes('f') ? Math.max(d.mod.str, d.mod.dex) : d.mod.str) : 0) + plus('dmg') : 0;
    d.twf = off ? { name: off.de, dmg: R.dice(off.dmg) + (offMod ? R.fmt(offMod) : '') } : null;
    if (monk) {
      const ab = d.mod.dex >= d.mod.str ? 'dex' : 'str', m = d.mod[ab] + plus('dmg');
      d.attacks.push({ id: 'unarmed', name: L('Waffenloser Schlag', 'Unarmed Strike'), en: 'Unarmed Strike', n: 1, bonus: d.mod[ab] + d.prof + plus('atk'), prof: true, ab, dmg: R.dice('1d4') + (m ? (m > 0 ? '+' : '−') + Math.abs(m) : '') + ' ' + D.dmgTypes.b.de, die: '1d4', mod: m });
    }

    // Zauber
    d.spell = null;
    const extra = [].concat((s.race && s.race.cantrips) || [], (s.sub && s.sub.cantrips) || []).map(x => ({ id: x.id, ab: x.ab, from: L('Volk', 'race') }));
    opts.forEach(o => (o.cantrips || []).forEach(x => extra.push({ id: x.id, ab: x.ab, from: o.de })));
    defs.filter(x => x.type === 'cantrip').forEach(x => picks(x.id).forEach(id => extra.push({ id, ab: x.ab || (x.src === 's' ? 'int' : null), from: x.src === 's' ? L('Volk', 'race') : x.key === 'ncantrip' ? L('Domäne', 'domain') : L('Talent', 'feat') })));
    d.extraCantrips = extra;
    d.domSpells = opts.reduce((t, o) => t.concat(o.dom || []), []);
    d.listPlus = opts.reduce((t, o) => t.concat(o.list || []), []);
    d.featSpells = defs.filter(x => x.type === 'spell').reduce((t, x) => t.concat(picks(x.id)), []);
    if (s.cls && s.cls.spell) {
      const sp = s.cls.spell, m = d.mod[sp.ab], m0 = d0 ? d0.mod[sp.ab] : m; // Zahl der Zauber folgt dem gebauten Charakter
      d.spell = { ab: sp.ab, mod: m, dc: 8 + d.prof + m + plus('dc'), atk: d.prof + m + plus('satk'), slots: sp.slots, pact: !!sp.pact, mode: sp.mode, cantripN: sp.cantrips,
        spellN: sp.mode === 'prepared' ? Math.max(1, m0 + 1) : sp.known, prepN: sp.mode === 'book' ? Math.max(1, m0 + 1) : 0 };
    }

    // Merkmale
    d.features = [];
    const feat = (list, from) => (list || []).forEach(f => d.features.push({ de: f.de, en: I.lang === 'en' ? '' : f.en, text: f.text, from }));
    if (s.race) feat(s.race.traits, s.race.de);
    if (s.sub) feat(s.sub.traits, s.sub.de);
    if (s.cls) feat(s.cls.features, s.cls.de);
    defs.filter(p => p.type === 'option').forEach(p => picks(p.id).forEach(v => {
      const o = D.by(p.options, v); if (o && !o.quiet) d.features.push({ de: p.label.replace(/ \(.*\)$/, '') + ': ' + o.de, en: '', text: o.note || '', from: 'pick' });
    }));
    if (s.bg) feat([s.bg.feature], s.bg.de);

    // Traglast: Stärke mal 15 Pfund
    d.load = Object.keys(d.inv.weapons).reduce((t, id) => t + D.by(D.weapons, id).lb * d.inv.weapons[id], 0) + d.inv.armor.reduce((t, id) => t + D.by(D.armor, id).lb, 0) + (d.inv.shield ? 6 : 0) + d.inv.packs.reduce((t, id) => t + D.packs[id].lb, 0);
    d.loadMax = (d.score.str || 10) * 15;

    d.todos = d0 ? d0.todos : R.todos(c, d);
    return d;
  };

  R.todos = (c, d) => {
    const s = d.s, t = [], must = (step, text) => t.push({ step, must: true, text }), can = (step, text) => t.push({ step, must: false, text });
    if (!s.race) must('race', L('Volk wählen', 'Choose a race'));
    else if (s.race.subs && !s.sub) must('race', L('Unterart wählen', 'Choose a subrace'));
    if (!s.cls) must('class', L('Klasse wählen', 'Choose a class'));
    if (!d.abilitiesDone) must('abilities', L('Alle sechs Attributswerte verteilen', 'Assign all six ability scores'));
    else if (c.method === 'pointbuy' && R.pointsUsed(c.base) > 27) must('abilities', L('Punktekauf: höchstens 27 Punkte ausgeben', 'Point buy: spend at most 27 points'));
    else if (c.method === 'pointbuy' && R.pointsUsed(c.base) < 27) can('abilities', L('Punktekauf: ' + (27 - R.pointsUsed(c.base)) + ' Punkte sind noch übrig', 'Point buy: ' + (27 - R.pointsUsed(c.base)) + ' points left'));
    if (!s.bg) must('background', L('Hintergrund wählen', 'Choose a background'));
    R.pickDefs(c).forEach(p => { const n = (c.picks[p.id] || []).length; if (n < p.n) must(p.step, L(p.label + ': noch ' + (p.n - n) + ' wählen', p.label + ': choose ' + (p.n - n) + ' more')); });
    if (!c.alignment) can('background', L('Gesinnung festlegen', 'Set an alignment'));
    if (s.cls) {
      if (d.inv.missing.length) must('equipment', L('Startausrüstung: ' + d.inv.missing.length + ' Entscheidung' + (d.inv.missing.length > 1 ? 'en' : '') + ' offen', 'Starting equipment: ' + d.inv.missing.length + ' choice' + (d.inv.missing.length > 1 ? 's' : '') + ' open'));
      if (d.spell) {
        const cn = (c.cantrips || []).length, sn = (c.spells || []).length;
        if (cn < d.spell.cantripN) must('spells', L('Zaubertricks: noch ' + (d.spell.cantripN - cn) + ' wählen', 'Cantrips: choose ' + (d.spell.cantripN - cn) + ' more'));
        if (sn < d.spell.spellN) must('spells', L((d.spell.mode === 'book' ? 'Zauberbuch' : d.spell.mode === 'prepared' ? 'Vorbereitete Zauber' : 'Zauber') + ': noch ' + (d.spell.spellN - sn) + ' wählen', (d.spell.mode === 'book' ? 'Spellbook' : d.spell.mode === 'prepared' ? 'Prepared spells' : 'Spells') + ': choose ' + (d.spell.spellN - sn) + ' more'));
        if (d.spell.mode === 'book' && (c.prepared || []).length < Math.min(d.spell.prepN, sn)) can('spells', L('Vorbereitete Zauber markieren', 'Mark your prepared spells'));
      }
    }
    if (!c.name.trim()) must('persona', L('Namen vergeben', 'Give your character a name'));
    if (!c.traits.trim()) can('persona', L('Persönlichkeitsmerkmale notieren', 'Write down personality traits'));
    if (!c.ideals.trim()) can('persona', L('Ideal notieren', 'Write down an ideal'));
    if (!c.bonds.trim()) can('persona', L('Bindung notieren', 'Write down a bond'));
    if (!c.flaws.trim()) can('persona', L('Makel notieren', 'Write down a flaw'));
    return t;
  };

  R.profText = d => {
    const armor = { light: L('leichte Rüstung', 'light armor'), medium: L('mittelschwere Rüstung', 'medium armor'), heavy: L('schwere Rüstung', 'heavy armor'), shield: L('Schilde', 'shields') }, none = L('keine', 'none');
    const wn = id => id === 'simple' ? L('einfache Waffen', 'simple weapons') : id === 'martial' ? L('Kriegswaffen', 'martial weapons') : (D.by(D.weapons, id) || {}).de;
    return {
      armor: d.armorProf.map(a => armor[a]).join(', ') || none,
      weapons: d.weaponProf.map(wn).filter(Boolean).join(', ') || none,
      tools: d.tools.map(t => (D.by(D.tools, t) || {}).de).filter(Boolean).join(', ') || none,
      langs: d.langs.map(l => (D.by(D.languages, l) || {}).de).filter(Boolean).join(', ') || none
    };
  };

  R.equipList = d => {
    const out = [];
    Object.keys(d.inv.weapons).forEach(id => out.push((d.inv.weapons[id] > 1 ? d.inv.weapons[id] + ' × ' : '') + D.by(D.weapons, id).de));
    d.inv.armor.forEach(id => out.push(D.by(D.armor, id).de));
    if (d.inv.shield) out.push(L('Schild', 'Shield'));
    d.inv.packs.forEach(id => out.push(D.packs[id].de + ' (' + D.packs[id].items + ')'));
    return out.concat(d.inv.gear);
  };

  R.spellNames = (c, d) => {
    const nm = id => (D.by(D.spells, id) || { en: id }).en;
    const own = (c.cantrips || []).map(nm), ex = d.extraCantrips.map(x => nm(x.id) + ' (' + x.from + ')');
    const fixed = (d.domSpells || []).map(id => ({ id, name: nm(id) + L(' (Domäne)', ' (domain)'), prepared: true })).concat((d.featSpells || []).map(id => ({ id, name: nm(id) + L(' (Talent)', ' (feat)'), prepared: true })));
    return { cantrips: own.concat(ex), spells: fixed.concat((c.spells || []).map(id => ({ id, name: nm(id), prepared: !d.spell || d.spell.mode !== 'book' || (c.prepared || []).includes(id) }))) };
  };

  /* Kurzfassung für den Helfer */
  R.summary = (c, d) => {
    const s = d.s, p = R.profText(d), L = [];
    L.push('Name: ' + (c.name || '(noch keiner)'));
    L.push('Volk: ' + (s.race ? s.race.de + (s.sub ? ' / ' + s.sub.de : '') : '(offen)'));
    L.push('Klasse: ' + (s.cls ? s.cls.de + ' Stufe 1' : '(offen)') + (s.subclass ? ', ' + s.subclass.de : '') + (s.style ? ', Kampfstil ' + s.style.de : ''));
    L.push('Hintergrund: ' + (s.bg ? s.bg.de : '(offen)') + '; Gesinnung: ' + (c.alignment ? D.by(D.alignments, c.alignment).de : '(offen)'));
    L.push('Attribute (inkl. Volksbonus): ' + D.abilities.map(a => a.ab + ' ' + (d.score[a.id] == null ? '?' : d.score[a.id] + ' (' + R.fmt(d.mod[a.id]) + ')')).join(', '));
    if (s.cls) L.push('TP ' + d.hp + ', RK ' + d.ac + ', Initiative ' + R.fmt(d.init) + ', Bewegungsrate ' + R.m(d.speed));
    L.push('Geübte Fertigkeiten: ' + (d.skills.filter(k => k.prof).map(k => k.de).join(', ') || 'keine'));
    L.push('Sprachen: ' + p.langs);
    if (d.attacks.length) L.push('Angriffe: ' + d.attacks.map(a => a.name + ' ' + R.fmt(a.bonus) + ' / ' + a.dmg).join('; '));
    if (d.spell) L.push('Zauber: SG ' + d.spell.dc + ', Angriff ' + R.fmt(d.spell.atk) + '; Zaubertricks: ' + (R.spellNames(c, d).cantrips.join(', ') || '-') + '; Grad 1: ' + (R.spellNames(c, d).spells.map(x => x.name).join(', ') || '-'));
    { const q = R.play(c); if (played(q)) L.push('Im Spiel: aktuelle TP ' + d.cur + ' von ' + d.hp + ', temporäre TP ' + d.temp + '; Zustände: ' + (q.conds.join(', ') || 'keine') + '; Erschöpfung ' + q.ex + '; Änderungen: ' + (q.mods.filter(m => !m.off).map(m => (m.why || 'ohne Grund') + ' (' + m.ch.map(x => x.t + (x.op === 'set' ? ' = ' : ' ') + x.n).join(', ') + ')').join('; ') || 'keine')); }
    ['traits', 'ideals', 'bonds', 'flaws', 'backstory'].forEach(k => { if (c[k]) L.push({ traits: 'Persönlichkeit', ideals: 'Ideal', bonds: 'Bindung', flaws: 'Makel', backstory: 'Geschichte' }[k] + ': ' + c[k].slice(0, 400)); });
    L.push('Noch offen (Pflicht): ' + (d.todos.filter(t => t.must).map(t => t.text).join('; ') || 'nichts'));
    return L.join('\n');
  };

  g.RULES = R;
  if (typeof module !== 'undefined') module.exports = R;
})(typeof window !== 'undefined' ? window : globalThis);
