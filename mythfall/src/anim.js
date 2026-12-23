// Which animation clip each unit uses for each thing it does. No drawing here: only picks clips from the downloaded models.
// animation clips by what they are for; names are matched without the armature prefix (e.g. 'CharacterArmature|Run')
export const CLIPS = {
  idle: [/^Idle_Sword$/, /^Swim$/, /^Idle$/, /^Man_Idle$/, /^Flying_Idle$/, /^Flying$/, /^Dragon_Flying$/],
  move: [/^Walk$/, /^Swim$/, /^Man_Walk$/, /^Fast_Flying$/, /^Flying$/, /^Dragon_Flying$/],
  run: [/^Run$/, /^Swim$/, /^Man_Run$/, /^Gallop$/, /^Fast_Flying$/, /^Walk$/, /^Flying$/],
  attack: [/^Dagger_Attack$/, /^Punch$/, /^Punch_Right$/, /^Man_Punch$/, /^Headbutt$/, /^Bite_Front$/, /^Attack_Headbutt$/, /^Attack$/],
  weapon: [/^Sword_Slash$/, /^Sword$/, /^Man_SwordSlash$/, /^Weapon$/, /^Headbutt$/, /^Bite_Front$/, /^Punch$/],
  shoot: [/^Punch_Right$/, /^Gun_Shoot$/, /^Idle_Gun_Shoot$/, /^Weapon$/, /^Punch$/],
  hit: [/HitReact/, /HitRecieve$/, /^RecieveHit$/, /^Idle_HitReact_Left$/],
  die: [/Death$/], work: [/^Interact$/, /^Man_SwordSlash$/, /^Man_Punch$/, /^Punch$/, /^Bite_InPlace$/, /^Headbutt$/, /^Eating$/],
  pray: [/^Man_Clapping$/, /^Wave$/, /^Yes$/, /^Interact$/],
  cheer: [/^Yes$/, /Dance$/, /^Wave$/, /^Man_Clapping$/],
};
export const bare = (n) => n.replace(/^.*\|/, '');
export const WEAPON = new Set(['ninja_brute', 'orc_brute', 'demon', 'mushroom_king', 'demon_blue']);
// pick a clip for every state of one unit definition
export function pickClips(animations, d) {
  const find = (list) => { for (const re of list) { const c = animations.find(a => re.test(bare(a.name))); if (c) return c; } return null; };
  const armed = d.weapon || WEAPON.has(d.model); const out = {}; const flyer = animations.some(a => /Flying_Idle$/.test(a.name));
  for (const k of Object.keys(CLIPS)) { const c = find(k === 'attack' && flyer ? [/^Headbutt$/, /^Punch$/] : k === 'attack' ? (d.ranged && d.model === 'hooded_adventurer' ? CLIPS.shoot : armed ? CLIPS.weapon : CLIPS.attack) : k === 'idle' && !armed ? CLIPS.idle.slice(1) : CLIPS[k]); if (c) out[k] = c; }
  return out;
}
