window.D6_GAME_DATA = {
version: "2.3",
names: [
  "Bramwell Thorne", "Sera Vance", "Orrin Ash", "Mirella Fen", "Garrick Cole",
  "Tamsin Reed", "Corwin Hale", "Pippa Briar", "Aldric Stone", "Vespera Crowe",
  "Kaelen Ward", "Lyra Finch", "Dorian Pike", "Bess Holloway"
],

traits: [
  { id: "Swift", text: "+1 to Movement Speed (MV)." },
  { id: "Alert", text: "+1 Mind bonus to detecting hidden enemies." },
  { id: "Without Honor", text: "+1 Reflexes to flee battle or lie, but regarded poorly by many." },
  { id: "Sneaky", text: "+1 Reflexes bonus when attempting to hide or sneak." },
  { id: "Agile", text: "Once per combat, make a Reflexes check to dodge an attack that would otherwise hit." },
  { id: "Lucky", text: "Once per session, re-roll a failed check." },
  { id: "Silver Tongue", text: "+1 Spirit bonus to bargain or persuade." }
],

trinketEffects: [
  { id: "m0", type: "mundane", name: "Mundane Valuable", desc: "No magical properties. Safe to wear or sell for gold." },
  { id: "b1", type: "boon", name: "Boon of Vitality", hpMod: 2, desc: "+2 Max HP while equipped." },
  { id: "b2", type: "boon", name: "Boon of Fleetness", mvMod: 1, desc: "+1 Movement Speed (MV) while equipped." },
  { id: "b3", type: "boon", name: "Boon of Clarity", attrMod: { Mind: 1 }, desc: "+1 Mind while equipped." },
  { id: "b4", type: "boon", name: "Boon of Might", attrMod: { Body: 1 }, desc: "+1 Body while equipped." },
  { id: "b5", type: "boon", name: "Boon of Grace", attrMod: { Reflexes: 1 }, desc: "+1 Reflexes while equipped." },
  { id: "b6", type: "boon", name: "Boon of Resolve", attrMod: { Spirit: 1 }, desc: "+1 Spirit while equipped." },
  { id: "c1", type: "curse", cursed: true, name: "Bloodthirsty Curse", dmgMod: 1, attrMod: { Spirit: -2 }, desc: "CURSED: +1 weapon dmg, but -2 Spirit. Cannot unequip until cleansed (Holy Water or 50 gp)." },
  { id: "c2", type: "curse", cursed: true, name: "Lead-Footed Curse", mvMod: -1, desc: "CURSED: -2 MV. Cannot unequip until cleansed (Holy Water or 50 gp)." },
  { id: "c3", type: "curse", cursed: true, name: "Clouded Mind Curse", attrMod: { Mind: -2, Body: 1 }, desc: "CURSED: +1 Body, but -2 Mind. Cannot unequip until cleansed (Holy Water or 50 gp)." },
  { id: "c4", type: "curse", cursed: true, name: "Jinxed Curse", jinxed: true, desc: "CURSED: Critical Success on 3-6, Critical Failure 15-18, until cleansed (Holy Water or 50 gp)." }
],

catalog: [
  // Armors & Shield
  { id: "arm_hat", cat: "armor", alwaysStocked: false, shopPool: true, title: "Tattered Hat", slots: 1, hits: 0, mvMod: 0, price: 3, desc: "Provides no protection against anything but the sun." },
  { id: "arm_light", cat: "armor", alwaysStocked: true, shopPool: true, title: "Light Armor", slots: 1, hits: 1, mvMod: 0, price: 25, desc: "Stops 1 hit. Repair at blacksmith when broken (5 gp/hit)." },
  { id: "arm_med", cat: "armor", shopPool: true, title: "Medium Armor", slots: 2, hits: 2, mvMod: 0, price: 40, desc: "Stops 2 hits. Repair at blacksmith when broken (5 gp/hit)." },
  { id: "arm_heavy", cat: "armor", shopPool: true, title: "Heavy Armor", slots: 2, hits: 3, mvMod: -1, price: 75, desc: "Stops 3 hits (-1 MV). Repair at blacksmith when broken (5 gp/hit)." },
  { id: "shield", cat: "armor", alwaysStocked: true, shopPool: true, title: "Shield", slots: 1, hits: 1, mvMod: 0, price: 25, desc: "Stops 1 hit (requires 1 free hand)." },

  // Weapons
  { id: "w_dagger", cat: "weapon", alwaysStocked: true, shopPool: true, title: "Dagger (Light)", slots: 1, hands: 1, wType: "melee", dmg: "1d6", price: 15, desc: "Light Melee: 1d6 dmg (Body). 1-handed; concealable & throwable." },
  { id: "w_shortsword", cat: "weapon", alwaysStocked: true, shopPool: true, title: "Shortsword (Light)", slots: 1, hands: 1, wType: "melee", dmg: "1d6", price: 15, desc: "Light Melee: 1d6 dmg (Body). 1-handed blade." },
  { id: "w_shortbow", cat: "weapon", alwaysStocked: true, shopPool: true, title: "Shortbow (Light Ranged)", slots: 1, hands: 2, wType: "ranged_light", dmg: "1d6", price: 15, desc: "Light Ranged: 1d6 dmg (Reflexes). 2-handed." },
  { id: "w_longsword", cat: "weapon", shopPool: true, title: "Longsword (Medium)", slots: 2, hands: 1, wType: "melee", dmg: "1d6+1", price: 25, desc: "Medium Melee: 1d6+1 dmg (Body). 1-handed." },
  { id: "w_mace", cat: "weapon", shopPool: true, title: "Mace / Flail (Medium)", slots: 2, hands: 1, wType: "melee", dmg: "1d6+1", price: 25, desc: "Medium Melee: 1d6+1 dmg (Body). 1-handed." },
  { id: "w_longbow", cat: "weapon", shopPool: true, title: "Longbow (Medium Ranged)", slots: 2, hands: 2, wType: "ranged_med", dmg: "1d6+1", price: 25, desc: "Medium Ranged: 1d6+1 dmg (Reflexes). 2-handed." },
  { id: "w_crossbow", cat: "weapon", shopPool: true, title: "Crossbow (Medium Ranged)", slots: 2, hands: 2, wType: "ranged_med", dmg: "1d6+1", price: 25, desc: "Medium Ranged: 1d6+1 dmg (Reflexes). 2-handed." },
  { id: "w_greatsword", cat: "weapon", shopPool: true, title: "Greatsword (Heavy)", slots: 2, hands: 2, wType: "melee", dmg: "1d6+2", price: 40, desc: "Heavy Melee: 1d6+2 dmg (Body). 2-handed." },
  { id: "w_warhammer", cat: "weapon", shopPool: true, title: "Warhammer (Heavy)", slots: 2, hands: 2, wType: "melee", dmg: "1d6+2", price: 40, desc: "Heavy Melee: 1d6+2 dmg (Body). 2-handed." },
  { id: "w_ench_sword", cat: "weapon", shopPool: false, title: "Enchanted Longsword", slots: 2, hands: 1, wType: "melee", dmg: "1d6+2", price: 150, desc: "Magic Medium Melee: 1d6+2 dmg (Body). 1-handed; harms Unholy foes." },

  // Basic Spell Scrolls (Level 1+ — Casts/day = Level)
  { id: "sp_heal", cat: "spell", school: "heal", minLevel: 1, shopPool: true, spellKind: "heal", healDice: "1d6+1", title: "Scroll: Heal Wounds", slots: 1, price: 80, desc: "Mind check: Restores 1d6+1 HP to a touched target." },
  { id: "sp_mendflesh", cat: "spell", school: "heal", minLevel: 1, shopPool: true, spellKind: "heal", healDice: "1d6", title: "Scroll: Mend Flesh", slots: 1, price: 80, desc: "Mind check: Cures 1 poison/disease on a touched target and restores 1d6 HP." },
  { id: "sp_lightning", cat: "spell", school: "off", minLevel: 1, shopPool: true, spellKind: "attack", spellDmg: "1d6+1", title: "Scroll: Lightning Bolt", slots: 1, price: 80, desc: "Mind check: Target within 7 sq (35 ft) takes 1d6+1 lightning dmg." },
  { id: "sp_burning", cat: "spell", school: "off", minLevel: 1, shopPool: true, spellKind: "attack", spellDmg: "1d6-1", title: "Scroll: Burning Touch", slots: 1, price: 80, desc: "Mind check: Touch deals 1d6-1 fire dmg and ignites target (1 dmg/turn until Action spent to douse)." },
  { id: "sp_shadowdart", cat: "spell", school: "off", minLevel: 1, shopPool: true, spellKind: "attack", spellDmg: "1d6-1", title: "Scroll: Shadow Dart", slots: 1, price: 80, desc: "Mind check: Fires 2 darts within 8 sq (40 ft) for 1d6-1 dmg each." },
  { id: "sp_pacify", cat: "spell", school: "off", minLevel: 1, shopPool: true, duration: "1d6+1", effectLabel: "Pacify Other", title: "Scroll: Pacify Other", slots: 1, price: 80, desc: "Spirit check: Target within 6 sq (30 ft) passes Mind check or becomes passive for 1d6+1 turns." },
  { id: "sp_bless", cat: "spell", school: "off", minLevel: 1, shopPool: true, duration: 3, effectLabel: "Bless Weapon (+Undead)", title: "Scroll: Bless Weapon", slots: 1, price: 80, desc: "Spirit check: Touched weapon deals +2 (+Lvl, max +6) dmg vs. Undead/Spirits for 3 turns." },
  { id: "sp_ward", cat: "spell", school: "util", minLevel: 1, shopPool: true, duration: 3, effectLabel: "Circle of Protection", title: "Scroll: Circle of Protection", slots: 1, price: 80, desc: "Spirit check: 2 sq (10 ft) radius ward for 3 turns. Breaks if caster moves, takes dmg, or ally attacks out." },
  { id: "sp_transform", cat: "spell", school: "util", minLevel: 1, shopPool: true, duration: "1d6", effectLabel: "Transformed (Object)", title: "Scroll: Transform Self", slots: 1, price: 80, desc: "Mind check: Become a Small/Medium object for up to 1d6 turns. Revert early anytime; forced if hit for ≥ Lvl dmg." },
  { id: "sp_gust", cat: "spell", school: "util", minLevel: 1, shopPool: true, title: "Scroll: Gust of Wind", slots: 1, price: 80, desc: "Mind check: 4 sq (20 ft) line; targets pass Body check or are pushed 2 sq (10 ft) and torches blow out." },
  { id: "sp_detect", cat: "spell", school: "util", minLevel: 1, shopPool: true, title: "Scroll: Detect Magic", slots: 1, price: 80, desc: "Mind check: Sense magical auras and identify unequipped trinkets within 10 sq (50 ft)." },
  { id: "sp_haste", cat: "spell", school: "util", minLevel: 1, shopPool: true, duration: 3, effectKey: "haste", effectLabel: "Haste (3× MV)", title: "Scroll: Haste", slots: 1, price: 80, desc: "Mind check: Caster or touched ally triples Movement Speed (3× MV) for 3 turns." },
  { id: "sp_darksight", cat: "spell", school: "util", minLevel: 1, shopPool: true, duration: 7, grantsVision: true, effectLabel: "Darksight (9 sq)", title: "Scroll: Darksight", slots: 1, price: 80, desc: "Mind check: See in pitch darkness up to 9 sq (45 ft) for 7 turns." },
  { id: "sp_light", cat: "spell", school: "util", minLevel: 1, shopPool: true, duration: 10, grantsVision: true, effectLabel: "Ball of Light (7 sq)", title: "Scroll: Ball of Light", slots: 1, price: 80, desc: "Mind check: Floating orb illuminates a 7 sq (35 ft) radius around caster for 10 turns." },
  { id: "sp_dead", cat: "spell", school: "util", minLevel: 1, shopPool: true, title: "Scroll: Speak with Dead", slots: 1, price: 80, desc: "Spirit check: Ask an intact corpse within 2 sq (10 ft) up to 3 questions." },
  
  // Master Spell Scrolls (Level 3+ Only — Casts/day = floor(Level / 2))
  { id: "sp_fireball", cat: "spell", school: "off", minLevel: 3, shopPool: true, spellKind: "attack", spellDmg: "2d6+1", title: "Scroll: Fireball (Lvl 3+)", slots: 1, price: 160, desc: "Mind check (Master): 3 sq (15 ft) radius blast within 10 sq (50 ft) deals 2d6+1 fire dmg (Spirit check for half)." },
  { id: "sp_massmend", cat: "spell", school: "heal", minLevel: 3, shopPool: true, spellKind: "heal", healDice: "1d6+2", title: "Scroll: Mass Mend (Lvl 3+)", slots: 1, price: 160, desc: "Mind check (Master): Restores 1d6+2 HP to you and up to 3 allies within 3 sq (15 ft)." },
  { id: "sp_phasestep", cat: "spell", school: "util", minLevel: 3, shopPool: true, title: "Scroll: Phase Step (Lvl 3+)", slots: 1, price: 160, desc: "Mind check (Master): Teleport up to 5 sq (25 ft) to a visible space, passing through bars or thin walls." },

  // Stackable Staples, Light Sources, General Store & Potions
  { id: "sh_torches", cat: "shop", alwaysStocked: true, shopPool: true, stackable: true, defaultQty: 3, maxStack: 10, isHeldLight: true, isTorch: true, hands: 1, title: "Torches", slots: 1, price: 3, desc: "Illuminates 4 sq (20 ft) radius for 12 turns. Hold in 1 hand or Drop Lit." },
  { id: "sh_rope", cat: "shop", alwaysStocked: true, shopPool: true, title: "Rope (5 sq / 25 ft)", slots: 1, price: 5, desc: "5 sq (25 ft) coil of sturdy hemp climbing rope." },
  { id: "sh_flint", cat: "shop", alwaysStocked: true, shopPool: true, title: "Flint and Steel", slots: 1, price: 5, desc: "Start campfires and light torches." },
  { id: "sh_shovel", cat: "shop", alwaysStocked: true, shopPool: true, title: "Shovel", slots: 1, price: 6, desc: "Digging and prying tool." },
  { id: "sh_tarp", cat: "shop", alwaysStocked: true, shopPool: true, title: "Camp Tarp & Waterskin", slots: 1, price: 7, desc: "5×4 ft shelter tarp and travel waterskin." },
  { id: "sh_rations", cat: "shop", alwaysStocked: true, shopPool: true, stackable: true, defaultQty: 3, maxStack: 10, isRation: true, title: "Rations", slots: 1, price: 10, desc: "Eat 1 ration once per day to restore HP equal to Level." },
  { id: "sh_arrows", cat: "shop", alwaysStocked: true, shopPool: true, stackable: true, defaultQty: 12, maxStack: 12, isAmmo: true, title: "Arrows / Bolts", slots: 1, price: 16, desc: "Quiver of ranged ammunition (max 12 per slot)." },
  { id: "sh_lantern", cat: "shop", alwaysStocked: true, shopPool: true, isHeldLight: true, hands: 1, title: "Lantern & Oil Flask", slots: 1, price: 16, desc: "Illuminates 6 sq (30 ft) radius in 1 hand (lasts 1 full delve)." },
  { id: "sh_parchment", cat: "shop", shopPool: true, title: "Parchment, Quill & Ink", slots: 1, price: 17, desc: "5 sheets of parchment with writing kit." },

  { id: "sh_antidote", cat: "shop", shopPool: true, consumableType: "antidote", title: "Antidote", slots: 1, price: 25, desc: "Drink: Clears Poison and grants +2 Spirit vs. poison for 5 turns." },
  { id: "sh_holy_water", cat: "shop", stackable: true, defaultQty: 1, maxStack: 6, isHolyWater: true, title: "Holy Water", slots: 1, price: 25, desc: "Ranged/thrown attack using Spirit (instead of Reflexes) vs. Unholy/Undead (2d6 dmg, half on miss) or cleanses a curse." },
  { id: "sh_potion", cat: "shop", shopPool: true, consumableType: "heal", title: "Healing Potion", slots: 1, price: 75, desc: "Drink: Restores 1d6+1 HP." },
  { id: "pot_venom", cat: "shop", shopPool: false, consumableType: "venom", title: "Blade Venom", slots: 1, price: 35, desc: "Coat weapon: Next 3 weapon hits deal +2 poison dmg." },
  { id: "pot_nightvis", cat: "shop", shopPool: true, consumableType: "nightvis", grantsVision: true, title: "Night Vision Tonic", slots: 1, price: 80, desc: "Drink: See in pitch darkness up to 9 sq (45 ft) for 10 turns." },
  { id: "pot_spiritward", cat: "shop", shopPool: false, consumableType: "spiritward", title: "Spirit Ward Elixir", slots: 1, price: 50, desc: "Drink: +2 Spirit and immune to possession for 10 turns." },
  { id: "pot_swiftness", cat: "shop", shopPool: false, consumableType: "swiftness", title: "Draught of Swiftness", slots: 1, price: 65, desc: "Drink: +2 MV for 3 turns." },
  { id: "pot_bloodthirst", cat: "shop", shopPool: false, consumableType: "bloodthirst", title: "Bloodthirst Potion", slots: 1, price: 35, desc: "Gives +1 dmg and -2 Spirit for 4 turns." },
  { id: "pot_volatile", cat: "shop", shopPool: false, consumableType: "volatile", title: "Volatile Flask", slots: 1, price: 25, desc: "Throw within 4 sq (20 ft) (Reflexes check): Explodes for 1d6+1 fire/acid dmg." },

  // Alchemy Ingredients & Organic Drops
  { id: "ing_alch", cat: "shop", shopPool: true, isIngredient: true, title: "Alchemical Ingredient", slots: 1, price: 6, desc: "Dried herbs & reagents. Combine 2 ingredients to brew a potion." },
  { id: "ing_meat", cat: "shop", shopPool: false, isRawMeat: true, title: "Cookable Beast Meat", slots: 1, price: 7, desc: "Fresh beast cut. Cook at camp to produce 1d3 Rations." },
  { id: "ing_mushroom", cat: "shop", shopPool: true, isIngredient: true, title: "Cave Mushroom", slots: 1, price: 8, desc: "Bioluminescent fungus. Combine 2 ingredients to brew a potion." },
  { id: "ing_blood", cat: "shop", shopPool: false, isIngredient: true, title: "Vial of Animal Blood", slots: 1, price: 9, desc: "Thick beast blood. Combine 2 ingredients to brew a potion." },
  { id: "ing_bone", cat: "shop", shopPool: false, isIngredient: true, title: "Glowing Bone", slots: 1, price: 16, desc: "Faintly humming spirit-bone. Combine 2 ingredients to brew a potion." },
  { id: "ing_ectoplasm", cat: "shop", shopPool: false, isIngredient: true, title: "Jar of Ectoplasm", slots: 1, price: 38, desc: "Cold spectral residue. Combine 2 ingredients to brew a potion." },
  { id: "ing_dust", cat: "shop", shopPool: true, isIngredient: true, title: "Pouch of Magical Dust", slots: 1, price: 60, desc: "Shimmering arcane powder. Combine 2 ingredients to brew a potion." },
  { id: "ing_fang", cat: "misc", shopPool: false, isIngredient: true, title: "Monster Fang", slots: 1, price: 4, desc: "Sharp animal fang. Combine 2 ingredients to brew a potion." },
  
  // Equippable Trinkets
  { id: "tr_locket_c", cat: "trinket", shopPool: false, title: "Corroded Locket", slots: 1, price: 14, desc: "Tarnished locket found in the dark." },
  { id: "tr_bracelet", cat: "trinket", shopPool: false, title: "Copper Bracelet", slots: 1, price: 14, desc: "Engraved with worn geometric runes." },
  { id: "tr_totem", cat: "trinket", shopPool: false, title: "Animal Totem", slots: 1, price: 15, desc: "Carved bone charm smelling of pine and smoke." },
  { id: "tr_holy_neck", cat: "trinket", shopPool: true, title: "Holy Symbol Necklace", slots: 1, price: 18, desc: "Silver sun-crest worn on a chain." },
  { id: "tr_ring_shad", cat: "trinket", shopPool: false, title: "Ring of Shadows", slots: 1, price: 25, desc: "Cold iron band that drinks in torchlight." },
  { id: "tr_locket_s", cat: "trinket", shopPool: false, title: "Silver Locket", slots: 1, price: 26, desc: "Fine silver filigree locket." },
  { id: "tr_orb", cat: "trinket", shopPool: true, title: "Crystal Orb", slots: 1, price: 40, desc: "Swirling mist shifts lazily inside the glass." },
  { id: "tr_veil", cat: "trinket", shopPool: false, title: "Mourning Veil", slots: 1, price: 40, desc: "Whisper-thin black silk veil." },
  { id: "tr_gold_neck", cat: "trinket", shopPool: false, title: "Golden Necklace", slots: 1, price: 125, desc: "Heavy royal gold chain set with garnet." },

  // Non-equipable Loot
  { id: "misc_map_loot", cat: "misc", shopPool: false, title: "Loot Map", slots: 1, price: 35, desc: "Map of a beach that says there is a burried pirate chest."},
  { id: "misc_map_local", cat: "misc", shopPool: false, title: "Local Map", slots: 1, price: 40, desc: "A map of one of the local towns, but the markings are in a code."},
  { id: "misc_map_great", cat: "misc", shopPool: false, title: "Old Map", slots: 1, price: 100, desc: "An old tattered map that says it leads to a great treasure."},
  { id: "misc_key_iron", cat: "misc", shopPool: false, title: "Iron Key", slots: 1, price: 17, desc: "A keyring with a single iron key on it. What's it for?" },
  { id: "misc_key_gold", cat: "misc", shopPool: false, title: "Gold Key", slots: 1, price: 43, desc: "Fancy key made of Gold with a small gem on the handle." },
  { id: "misc_feathers_hide", cat: "misc", shopPool: false, title: "Bundle of Feathers / Hide", slots: 1, price: 11, desc: "Feathers and hide gathered from a beast." }
],
  
alchemyRecipes: [
  { id: "rec_heal", isStarter: true, ingredients: ["ing_alch", "ing_mushroom"], resultId: "sh_potion", name: "Healing Potion (1d6+1 HP)" },
  { id: "rec_venom", isStarter: false, ingredients: ["ing_alch", "ing_blood"], resultId: "pot_venom", name: "Blade Venom (+2 dmg, 3 hits)" },
  { id: "rec_night", isStarter: false, ingredients: ["ing_ectoplasm", "ing_dust"], resultId: "pot_nightvis", name: "Night Vision Tonic (9 sq, 10t)" },
  { id: "rec_ward", isStarter: false, ingredients: ["sh_holy_water", "ing_bone"], resultId: "pot_spiritward", name: "Spirit Ward Elixir (+2 Spirit, 10t)" },
  { id: "rec_swift", isStarter: false, ingredients: ["ing_dust", "ing_mushroom"], resultId: "pot_swiftness", name: "Draught of Swiftness (+2 MV, 3t)" },
  { id: "rec_blood", isStarter: false, ingredients: ["ing_fang", "ing_blood"], resultId: "pot_bloodthirst", name: "Bloodthirst Potion (+1 dmg, -2 Spirit, 4t)" },
],

traps: [
  { kind: "normal_chest", title: "📦 Normal Chest", checkAttr: null, dmgExpr: null, bonusGP: 15, xp: 0, desc: "Untrapped chest. Adds ~15 gp bonus stash to Hidden Loot when opened." },
  { kind: "locked_chest", title: "🔐 Locked Chest", checkAttr: "Mind / Body", dmgExpr: null, bonusGP: 30, xp: 0, desc: "Sturdy lock guarding ~30 gp bonus stash. Mind check to pick or Body check to force." },
  { kind: "locked_door", title: "🚪 Locked Door", checkAttr: "Mind / Body", dmgExpr: null, bonusGP: 0, xp: 0, desc: "Heavy locked door/gate. Unlock with Mind check (or key) or force open with Body check." },
  { kind: "symbol_door", title: "🔒 Symbol Lock Door", checkAttr: "Mind", dmgExpr: null, bonusGP: 0, xp: 1, desc: "Sealed by glyph runes. Pass Mind check to press matching symbol (fail: lock jams or shock)." },
  { kind: "pitfall", title: "🕳️ Pitfall Trap", checkAttr: "Body", dmgExpr: "1d6", bonusGP: 0, xp: 0, desc: "Floor gives way into a sudden pit. Pass Body check to scramble clear; fail takes 1d6 fall dmg." },
  { kind: "spike_trigger", title: "🗡️ Spike / Dart Trigger", checkAttr: "Reflexes", dmgExpr: "1d6", bonusGP: 0, xp: 0, desc: "Pressure plate or tripwire fires darts/spikes. Pass Reflexes check to dodge; fail takes 1d6 dmg." },
  { kind: "trapped_chest", title: "🧰 Trapped Lockbox", checkAttr: "Reflexes", dmgExpr: "1d6-1", bonusGP: 25, xp: 1, desc: "Holds ~25 gp bonus stash, but spring-loaded needles/gas trigger on failed Reflexes check (1d6-1 dmg)." },
  { kind: "room_hazard", title: "⏳ Delayed Room-Sized Trap", checkAttr: "Reflexes", dmgExpr: "2d6", countdownTurns: 3, bonusGP: 0, xp: 2, desc: "Takes 3 turns to prime after being triggered before hitting the entire room for 2d6 dmg (Reflexes for half)." }
],

monsters: [
  { id: "pests", name: "Pests (Rats / Bats / Spiders)", tier: 1, lootStyle: "beast", hp: 4, mv: 4, dmg: "2", lootValue: 6, attackAttr: "Body", attrs: { Mind: 6, Body: 11, Spirit: 10, Reflexes: 10 } },
  { id: "lesser_beasts", name: "Lesser Beasts (Hounds / Hogs)", tier: 1, lootStyle: "beast", hp: 6, mv: 6, dmg: "1d6-1", lootValue: 10, attackAttr: "Body", attrs: { Mind: 5, Body: 11, Spirit: 8, Reflexes: 9 } },
  { id: "goblinoids", name: "Goblinoids (Goblins / Kobolds)", tier: 1, lootStyle: "humanoid", hp: 6, mv: 4, dmg: "3", lootValue: 16, attackAttr: "Body", attrs: { Mind: 6, Body: 12, Spirit: 7, Reflexes: 7 } },
  { id: "men_magical", name: "Men, Magical (Cultists / Wizards)", tier: 2, lootStyle: "caster", hp: 11, mv: 5, dmg: "1d6", lootValue: 45, attackAttr: "Mind", attrs: { Mind: 13, Body: 9, Spirit: 12, Reflexes: 9 } },
  { id: "spirits", name: "Spirits (Ghosts / Banshees)", tier: 2, lootStyle: "undead", hp: 11, mv: 5, dmg: "1d6", lootValue: 35, attackAttr: "Spirit", attrs: { Mind: 6, Body: 8, Spirit: 13, Reflexes: 12 } },
  { id: "minions", name: "Minions (Orcs / Elementals)", tier: 2, lootStyle: "humanoid", hp: 12, mv: 4, dmg: "1d6", lootValue: 30, attackAttr: "Body", attrs: { Mind: 6, Body: 12, Spirit: 8, Reflexes: 9 } },
  { id: "men_mundane", name: "Men, Mundane (Bandits / Guards)", tier: 2, lootStyle: "humanoid", hp: 14, mv: 6, dmg: "1d6", lootValue: 35, attackAttr: "Body", attrs: { Mind: 10, Body: 12, Spirit: 9, Reflexes: 11 } },
  { id: "greater_beasts", name: "Greater Beasts (Bears / Wolves)", tier: 2, lootStyle: "beast", hp: 15, mv: 6, dmg: "1d6", lootValue: 22, attackAttr: "Body", attrs: { Mind: 5, Body: 12, Spirit: 8, Reflexes: 11 } },
  { id: "undead", name: "Undead (Zombies / Skeletons)", tier: 2, lootStyle: "undead", hp: 17, mv: 4, dmg: "1d6-1", lootValue: 25, attackAttr: "Body", attrs: { Mind: 4, Body: 12, Spirit: 11, Reflexes: 8 } },
  { id: "bosses", name: "Boss (Dragon / Giant / Vampire)", tier: 3, lootStyle: "boss", hp: 44, mv: 5, dmg: "1d6+2", lootValue: 260, attackAttr: "Body", attrs: { Mind: 14, Body: 16, Spirit: 14, Reflexes: 13 } }
],

monsterTraits: [
  { id: "Night Vision", text: "Ignores darkness penalties (normals without light suffer -3 Body/Reflexes & max 2 sq (10 ft) range)." },
  { id: "Flight", text: "Players suffer a -2 Body penalty when attacking with melee weapons." },
  { id: "Regeneration", text: "May make a Spirit check to regain 1d6 HP in lieu of attacking." },
  { id: "Wanted", isWanted: true, text: "Bounty equal to 2d6 × Avg Party Level gp when defeated." },
  { id: "Venomous", text: "On hit, target passes a Spirit check or takes 1d4 poison dmg/turn for 1d6 turns." },
  { id: "Camouflage", isCamo: true, text: "Ambush: Subtracts -3 from Monster Room Initiative (non-stacking, once per room)." },
  { id: "Unholy", text: "Can only be damaged by silver, enchanted/blessed weapons, or Holy Water." },
  { id: "Brain Eater", text: "On a critical hit, target passes a Spirit check or suffers -2 Mind for 6 turns." }
],

lootTiers: {
1: [
  { text: "Monster Fang", gp: 4, kind: "misc", beastOnly: true, catalogId: "ing_fang" },
  { text: "Cookable Beast Meat", gp: 7, kind: "misc", beastOnly: true, catalogId: "ing_meat" },
  { text: "Vial of Animal Blood", gp: 9, kind: "misc", beastOnly: true, catalogId: "ing_blood" },
  { text: "Bundle of Feathers / Hide", gp: 11, kind: "misc", beastOnly: true, catalogId: "misc_feathers_hide" },
  { text: "Tattered Leather Hat", gp: 5, kind: "gear", catalogId: "arm_hat" },
  { text: "Alchemical Ingredient", gp: 6, kind: "misc", catalogId: "ing_alch" },
  { text: "Cave Mushroom", gp: 8, kind: "misc", catalogId: "ing_mushroom" },
  { text: "Corroded Locket", gp: 14, kind: "trinket", catalogId: "tr_locket_c" },
  { text: "Copper Bracelet", gp: 14, kind: "trinket", catalogId: "tr_bracelet" },
  { text: "Animal Totem", gp: 15, kind: "trinket", catalogId: "tr_totem" },
  { text: "Glowing Bone", gp: 16, kind: "misc", catalogId: "ing_bone" },
  { text: "Iron Keyring", gp: 17, kind: "misc", catalogId: "misc_key_iron" },
  { text: "Holy Symbol Necklace", gp: 18, kind: "trinket", catalogId: "tr_holy_neck" },
  { text: "Rusty Dagger", gp: 4, kind: "gear", catalogId: "w_dagger" },
  { text: "Old Wooden Shield (1 Hit)", gp: 7, kind: "gear", catalogId: "shield" },
  { text: "Rusted Shortsword", gp: 10, kind: "gear", catalogId: "w_shortsword" },
  { text: "Chipped Dagger", gp: 8, kind: "gear", catalogId: "w_dagger" }
],
2: [
  { text: "Ring of Shadows", gp: 25, kind: "trinket", catalogId: "tr_ring_shad" },
  { text: "Silver Locket", gp: 26, kind: "trinket", catalogId: "tr_locket_s" },
  { text: "Map to Buried Loot", gp: 35, kind: "misc" , catalogId: "misc_map_loot" },
  { text: "Jar of Ectoplasm", gp: 38, kind: "misc", catalogId: "ing_ectoplasm" },
  { text: "Coded Local Area Map", gp: 40, kind: "misc", catalogId: "misc_map_local" },
  { text: "Crystal Orb", gp: 40, kind: "trinket", catalogId: "tr_orb" },
  { text: "Mourning Veil", gp: 40, kind: "trinket", catalogId: "tr_veil" },
  { text: "Pouch of Magical Dust", gp: 60, kind: "misc", catalogId: "ing_dust" },
  { text: "Antidote Vial (+2 Spirit vs. Poison)", gp: 25, kind: "gear", catalogId: "sh_antidote" },
  { text: "Quiver of Arrows / Bolts (x12)", gp: 28, kind: "gear", catalogId: "sh_arrows" },
  { text: "Leather Cuirass (1 Hit)", gp: 28, kind: "gear", catalogId: "arm_light" },
  { text: "Flask of Holy Water", gp: 30, kind: "gear", catalogId: "sh_holy_water" },
  { text: "Healing Potion (1d6+1 HP)", gp: 75, kind: "gear", catalogId: "sh_potion" }
],
3: [
  { text: "Map to a Great Treasure", gp: 100, kind: "misc", catalogId: "misc_map_great" },
  { text: "Golden Necklace", gp: 125, kind: "trinket", catalogId: "tr_gold_neck" },
  { text: "Random Level 1 Spell Scroll", gp: 80, kind: "gear", randomSpell: true },
  { text: "Night Vision Tonic (9 sq, 10t)", gp: 80, kind: "gear", catalogId: "pot_nightvis" },
  { text: "Ancient & Mysterious Dagger", gp: 90, kind: "gear", catalogId: "w_dagger" },
  { text: "Enchanted Longsword (+1 dmg)", gp: 150, kind: "gear", catalogId: "w_ench_sword" },
  { text: "Random Level 3+ Spell Scroll", gp: 160, kind: "gear", randomAdvancedSpell: true }
]
}
};
