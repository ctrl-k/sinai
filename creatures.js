// ============================================================
// Sharm El Sheikh Marine Life — Data Layer
// ============================================================

const categories = [
  { id: 'all', label: 'All Species', color: '#0ea5e9', gradient: 'linear-gradient(135deg,#0c4a6e,#0ea5e9,#38bdf8)' },
  { id: 'corals', label: 'Corals', color: '#dc2626', gradient: 'linear-gradient(135deg,#7f1d1d,#dc2626,#f87171)' },
  { id: 'reef-fish', label: 'Reef Fish', color: '#0284c7', gradient: 'linear-gradient(135deg,#0c4a6e,#0284c7,#38bdf8)' },
  { id: 'sharks', label: 'Sharks & Rays', color: '#4A6FA5', gradient: 'linear-gradient(135deg,#1e293b,#334155,#4A6FA5)' },
  { id: 'eels', label: 'Eels & Hunters', color: '#7c3aed', gradient: 'linear-gradient(135deg,#3b0764,#7c3aed,#a78bfa)' },
  { id: 'invertebrates', label: 'Invertebrates', color: '#db2777', gradient: 'linear-gradient(135deg,#831843,#db2777,#f472b6)' },
  { id: 'turtles', label: 'Turtles & Mammals', color: '#059669', gradient: 'linear-gradient(135deg,#064e3b,#059669,#34d399)' }
];

// ============================================================
// CREATURES — 56 entries
// ============================================================

const creatures = [
  // ── CORALS (9) ────────────────────────────────────────────
  {
    name: 'Fire Coral',
    scientific: 'Millepora dichotoma',
    category: 'corals',
    emoji: '🔥',
    size: 'Colonies up to 50cm',
    depth: '1–40m',
    conservation: 'Least Concern',
    description: 'Despite its name, fire coral is not a true coral but a hydrozoan more closely related to jellyfish. Contact with its surface delivers a painful, burning sting thanks to powerful nematocysts hidden among tiny pores. It forms branching, blade-like colonies that are among the first to colonise new reef surfaces in the Red Sea.',
    facts: [
      'Fire coral is not a true coral — it belongs to the class Hydrozoa, making it a closer relative of jellyfish and Portuguese man-o-war.',
      'Its sting can cause a burning rash that lasts for days, and repeated exposure may trigger increasingly severe allergic reactions.',
      'It is one of the fastest-growing reef builders in the Red Sea, capable of overgrowing and smothering slower true corals.'
    ],
    diveSites: ['Ras Mohammed National Park', 'Ras Nasrani']
  },
  {
    name: 'Brain Coral',
    scientific: 'Platygyra daedalea',
    category: 'corals',
    emoji: '🧠',
    size: 'Up to 1.8m diameter',
    depth: '1–30m',
    conservation: 'Least Concern',
    description: 'Named for its striking resemblance to a human brain, this massive coral forms rounded domes covered in meandering grooves and ridges. Each groove is a shared valley housing hundreds of tiny polyps that feed on plankton at night. Some colonies in the Red Sea are estimated to be several centuries old.',
    facts: [
      'A single large brain coral colony can be over 400 years old, making them living records of reef history.',
      'The winding grooves on its surface are called meandroid valleys, and each one contains a continuous row of interconnected polyps.',
      'Brain corals are among the most resilient to bleaching events due to their thick tissue and slow metabolism.'
    ],
    diveSites: ['Gordon Reef']
  },
  {
    name: 'Table Coral',
    scientific: 'Acropora pharaonis',
    category: 'corals',
    emoji: '🍽️',
    size: 'Up to 3m across',
    depth: '5–20m',
    conservation: 'Vulnerable',
    description: 'Table corals grow as broad, flat plates that spread horizontally to maximise light capture from the sun. Their wide canopies create shaded micro-habitats underneath that shelter dozens of fish species. They are a defining feature of healthy Red Sea reef flats, though their fragile structure makes them highly vulnerable to storms and anchor damage.',
    facts: [
      'A single table coral can shelter over 100 individual fish beneath its canopy, forming a miniature ecosystem.',
      'They grow outward at roughly 10–15 cm per year, making them one of the faster-growing stony coral forms.',
      'Table corals are classified as Vulnerable because their flat shape makes them extremely susceptible to breakage from storms, anchors, and careless divers.'
    ],
    diveSites: ['Gordon Reef', 'Ras Nasrani']
  },
  {
    name: 'Soft Tree Coral',
    scientific: 'Dendronephthya sp.',
    category: 'corals',
    emoji: '🌸',
    size: 'Up to 50cm',
    depth: '10–40m',
    conservation: 'Not Evaluated',
    description: 'These spectacular soft corals resemble underwater bouquets, blooming in vivid reds, pinks, oranges, and purples on current-swept walls. Unlike hard corals, they lack a calcium carbonate skeleton and instead inflate themselves with water to stand upright and feed. They are entirely dependent on plankton carried by currents, which is why they thrive on exposed reef walls and overhangs.',
    facts: [
      'Dendronephthya cannot photosynthesise — they lack symbiotic algae and rely completely on capturing passing plankton with their polyps.',
      'They inflate their bodies by pumping in seawater, and will deflate into a limp mass when currents stop.',
      'Their brilliant colours come from spicules — tiny glass-like calcium carbonate needles embedded in their tissue.'
    ],
    diveSites: ['Jackson Reef', 'Thomas Reef']
  },
  {
    name: 'Sea Fan',
    scientific: 'Subergorgia hicksoni',
    category: 'corals',
    emoji: '🪭',
    size: 'Up to 2m across',
    depth: '10–40m',
    conservation: 'Not Evaluated',
    description: 'Sea fans are gorgonian corals that grow as flat, intricate lattice-like structures oriented perpendicular to the prevailing current. This orientation maximises their ability to filter plankton from the water flowing through their mesh of branches. The famous giant sea fan at Ras Um Sid is one of the most photographed underwater landmarks in the Sinai.',
    facts: [
      'Sea fans orient themselves at right angles to the current, functioning like living fishing nets to trap plankton.',
      'A large sea fan can take over 100 years to reach full size, growing only a few centimetres per year.',
      'Pygmy seahorses are known to live exclusively on certain gorgonian sea fans, camouflaged to match their host perfectly.'
    ],
    diveSites: ['Jackson Reef', 'Thomas Reef', 'Ras Um Sid']
  },
  {
    name: 'Organ Pipe Coral',
    scientific: 'Tubipora musica',
    category: 'corals',
    emoji: '🎵',
    size: 'Up to 30cm',
    depth: '3–20m',
    conservation: 'Vulnerable',
    description: 'Organ pipe coral gets its name from the parallel tubes of its deep red calcium carbonate skeleton, which resemble the pipes of a church organ. When alive, the skeleton is hidden beneath a mat of feathery grey-green polyps that extend to feed. It is actually a soft coral relative that has evolved the ability to build a hard skeleton, placing it in its own unique family.',
    facts: [
      'Despite building a hard skeleton, organ pipe coral is classified as an octocoral — a relative of soft corals, not the stony corals it resembles.',
      'Its brilliant red skeleton is coloured by iron salts, and it is commonly harvested for the jewellery and curio trade.',
      'The species is listed as Vulnerable under CITES Appendix II, restricting its international trade.'
    ],
    diveSites: ['Ras Mohammed National Park', 'Ras Um Sid']
  },
  {
    name: 'Bubble Coral',
    scientific: 'Plerogyra sinuosa',
    category: 'corals',
    emoji: '🫧',
    size: 'Up to 30cm',
    depth: '3–35m',
    conservation: 'Least Concern',
    description: 'By day, bubble coral inflates grape-sized vesicles that give it a pillowy, bubble-like appearance, maximising the surface area exposed to sunlight for its symbiotic algae. At night, the bubbles retract and long sweeper tentacles emerge, reaching up to 15 cm to sting neighbouring corals and defend its territory. It is a common sight in sheltered reef areas and under overhangs throughout the Red Sea.',
    facts: [
      'The bubbles are modified tentacles called vesicles that inflate during the day to increase light absorption for photosynthetic algae.',
      'At night, it deploys sweeper tentacles armed with powerful stinging cells that can kill neighbouring corals on contact.',
      'Small crabs and shrimp are often found living among the bubbles, gaining protection while keeping the coral clean.'
    ],
    diveSites: ['Temple', 'The Tower']
  },
  {
    name: 'Pulsing Xenia',
    scientific: 'Xenia sp.',
    category: 'corals',
    emoji: '💗',
    size: 'Up to 15cm',
    depth: '1–25m',
    conservation: 'Not Evaluated',
    description: 'Pulsing xenia is one of the most mesmerising corals on the reef, with colonies of small polyps that rhythmically open and close their feathery tentacles in a continuous pulsing motion. This behaviour is thought to enhance gas exchange and photosynthesis rather than capture food. It spreads rapidly across reef surfaces and is one of the most recognisable soft corals in the Red Sea shallows.',
    facts: [
      'Scientists still debate exactly why xenia pulses — the leading theory is that it helps flush away oxygen waste products to boost photosynthesis.',
      'It is one of the fastest-spreading soft corals and can colonise bare rock surfaces within weeks after a disturbance.',
      'Pulsing xenia gets most of its nutrition from symbiotic zooxanthellae algae and barely feeds on plankton at all.'
    ],
    diveSites: ['Shark Bay', 'The Tower']
  },
  {
    name: 'Mushroom Coral',
    scientific: 'Fungia sp.',
    category: 'corals',
    emoji: '🍄',
    size: 'Up to 25cm diameter',
    depth: '1–20m',
    conservation: 'Near Threatened',
    description: 'Mushroom corals are unusual because the adults are solitary and free-living — they are not attached to the reef and can actually move slowly across the sea floor. Each disc-shaped individual is a single large polyp with radiating septa that resemble the gills of a mushroom. If flipped upside down or buried by sand, they can inflate their tissue and right themselves within hours.',
    facts: [
      'Unlike most corals, adult mushroom corals are free-living and can crawl across the sand at speeds of up to a few centimetres per day.',
      'If buried by sediment, they can inflate their tissues to push sand off and even flip themselves right-side up.',
      'Each mushroom coral is a single enormous polyp — one of the largest individual polyps of any coral species in the world.'
    ],
    diveSites: ['Gordon Reef', 'Temple']
  },

  // ── REEF FISH (18) ────────────────────────────────────────
  {
    name: 'Red Sea Clownfish',
    scientific: 'Amphiprion bicinctus',
    category: 'reef-fish',
    emoji: '🐠',
    size: 'Up to 14cm',
    depth: '1–30m',
    conservation: 'Least Concern',
    description: 'The Red Sea clownfish is endemic to the Red Sea and Gulf of Aden, making it a prized sighting for divers. It lives in a symbiotic relationship with sea anemones, protected from stings by a special mucus coating on its skin. All individuals are born male, with the dominant fish in each anemone transitioning to female — a change that is permanent and irreversible.',
    facts: [
      'This species is endemic to the Red Sea — it is found nowhere else on Earth.',
      'All Red Sea clownfish are born male; the largest dominant individual in a group changes sex to become the breeding female.',
      'Their protective mucus is acquired by carefully brushing against the anemone over time, building up a chemical disguise that prevents stinging.'
    ],
    diveSites: ['The Tower', 'Shark Bay', 'Ras Um Sid']
  },
  {
    name: 'Royal Angelfish',
    scientific: 'Pygoplites diacanthus',
    category: 'reef-fish',
    emoji: '👑',
    size: 'Up to 25cm',
    depth: '1–48m',
    conservation: 'Least Concern',
    description: 'The royal angelfish is one of the most strikingly patterned fish on the reef, with alternating vertical bands of white, orange, and blue edged in electric blue. It feeds primarily on sponges and tunicates, using its small protruding mouth to pick food from crevices. In the Red Sea, it is notably less shy than in other parts of its range, allowing divers unusually close approaches.',
    facts: [
      'Red Sea populations of royal angelfish are considered the most approachable in the world — elsewhere they are notoriously shy and camera-averse.',
      'They feed mainly on sponges, which are toxic to most other fish, giving them access to a food source with little competition.',
      'Unlike many angelfish, royal angelfish do not appear to change sex, which is unusual in the angelfish family.'
    ],
    diveSites: ['Thomas Reef', 'Ras Mohammed National Park']
  },
  {
    name: 'Common Lionfish',
    scientific: 'Pterois miles',
    category: 'reef-fish',
    emoji: '🦁',
    size: 'Up to 35cm',
    depth: '2–55m',
    conservation: 'Least Concern',
    description: 'The common lionfish is an ambush predator with elaborate, fan-like pectoral fins and venomous dorsal spines that can deliver an extremely painful sting. It hunts at dawn and dusk, cornering small fish against the reef with its outstretched fins before striking with lightning speed. This Red Sea native has become one of the most destructive invasive species in the western Atlantic and Mediterranean after escaping through the Suez Canal.',
    facts: [
      'Its dorsal spines deliver venom that causes intense pain, sweating, and respiratory distress — though stings are rarely fatal to humans.',
      'A single lionfish can reduce juvenile reef fish populations on a small patch reef by up to 79% in just five weeks.',
      'Pterois miles from the Red Sea invaded the Mediterranean via the Suez Canal and is now established as a destructive invasive species.'
    ],
    diveSites: ['The Tower', 'Ras Um Sid', 'SS Thistlegorm', 'Dunraven Wreck']
  },
  {
    name: 'Napoleon Wrasse',
    scientific: 'Cheilinus undulatus',
    category: 'reef-fish',
    emoji: '🐋',
    size: 'Up to 230cm',
    depth: '1–60m',
    conservation: 'Endangered',
    description: 'The Napoleon wrasse is the largest member of the wrasse family, instantly recognisable by the prominent hump on the forehead of adult males. It is one of the few predators capable of eating toxic reef animals like crown-of-thorns starfish, boxfish, and sea hares. Once common throughout the Indo-Pacific, it is now endangered due to overfishing for the live reef fish trade.',
    facts: [
      'It is one of the few fish that eats crown-of-thorns starfish, making it an important natural control on these coral-destroying predators.',
      'Napoleon wrasses are protogynous hermaphrodites — all begin life as females, with some later transforming into the large, humped males.',
      'They can live for over 30 years, but grow so slowly and reproduce so late that populations recover very slowly from overfishing.'
    ],
    diveSites: ['Ras Mohammed National Park', 'Shark & Yolanda Reef', 'Jackson Reef']
  },
  {
    name: 'Red Sea Bannerfish',
    scientific: 'Heniochus intermedius',
    category: 'reef-fish',
    emoji: '🏳️',
    size: 'Up to 18cm',
    depth: '1–50m',
    conservation: 'Least Concern',
    description: 'The Red Sea bannerfish is endemic to the Red Sea and western Gulf of Aden, easily identified by its bold black and white banding and elongated dorsal fin that streams behind it like a white pennant. It is almost always seen in monogamous pairs that maintain a home territory on the reef. The species feeds on zooplankton in the water column and small invertebrates picked from coral surfaces.',
    facts: [
      'This species is endemic to the Red Sea and forms lifelong monogamous pairs — partners are almost never seen apart.',
      'Its trailing dorsal fin filament can be as long as its entire body, though it often gets nibbled shorter by other fish.',
      'It is frequently confused with the similar pennant coralfish, but the Red Sea bannerfish has a distinctive yellow tint on its rear body.'
    ],
    diveSites: ['Thomas Reef', 'Ras Mohammed National Park']
  },
  {
    name: 'Lyretail Anthias',
    scientific: 'Pseudanthias squamipinnis',
    category: 'reef-fish',
    emoji: '✨',
    size: 'Up to 15cm',
    depth: '0–35m',
    conservation: 'Least Concern',
    description: 'Lyretail anthias are arguably the most abundant fish on Red Sea reefs, forming enormous shimmering clouds of orange and pink above coral heads. Males are purple-pink with an elongated dorsal spine and lyrate tail, while the far more numerous females are golden orange. They are protogynous hermaphrodites, and if the dominant male of a harem is lost, the largest female will change sex within about two weeks.',
    facts: [
      'Males maintain harems of 5 to 15 females; if the male dies, the dominant female changes sex and takes over within roughly two weeks.',
      'They form some of the densest fish aggregations on the reef — a single coral head can host hundreds of individuals.',
      'Despite their abundance, they rarely stray more than a metre or two from the shelter of their home coral, retreating instantly when threatened.'
    ],
    diveSites: ['Ras Mohammed National Park', 'Shark & Yolanda Reef', 'Jackson Reef', 'Ras Nasrani']
  },
  {
    name: 'Bluecheek Butterflyfish',
    scientific: 'Chaetodon semilarvatus',
    category: 'reef-fish',
    emoji: '🦋',
    size: 'Up to 23cm',
    depth: '3–20m',
    conservation: 'Least Concern',
    description: 'The bluecheek butterflyfish is a Red Sea endemic and one of the region\'s most iconic fish, dazzling in bright lemon yellow with a distinctive blue-grey patch behind each eye. It is commonly seen in pairs or small groups picking at coral polyps and small invertebrates. This species is a favourite of underwater photographers and appears on countless Red Sea dive guides and reef identification cards.',
    facts: [
      'It is endemic to the Red Sea and Gulf of Aden, making it one of the signature species divers travel to the region to see.',
      'Pairs are believed to mate for life and can often be seen swimming in perfect synchrony along the reef edge.',
      'Unlike most butterflyfish, it is frequently encountered in groups of up to 20 individuals, especially around large coral heads.'
    ],
    diveSites: ['Gordon Reef', 'Temple', 'Ras Nasrani']
  },
  {
    name: 'Crocodilefish',
    scientific: 'Papilloculiceps longiceps',
    category: 'reef-fish',
    emoji: '🐊',
    size: 'Up to 70cm',
    depth: '1–15m',
    conservation: 'Least Concern',
    description: 'The crocodilefish is a superbly camouflaged ambush predator that lies motionless on sandy bottoms and rubble, waiting for small fish to wander within striking range. Its flattened head and body, combined with mottled brown and grey colouring, make it almost invisible against the substrate. Look closely at its eyes — each iris has elaborate fringed lappets that break up its pupil outline and further conceal it.',
    facts: [
      'Its irises have ornate fringed flaps called lappets that break up the outline of its eye, adding an extra layer of camouflage.',
      'It can strike and swallow prey in under 15 milliseconds — one of the fastest ambush strikes of any reef fish.',
      'Despite its fearsome appearance, it is completely harmless to divers and will remain motionless even when approached very closely.'
    ],
    diveSites: ['The Tower', 'Shark Bay', 'Temple', 'SS Thistlegorm']
  },
  {
    name: 'Emperor Angelfish',
    scientific: 'Pomacanthus imperator',
    category: 'reef-fish',
    emoji: '😇',
    size: 'Up to 40cm',
    depth: '1–70m',
    conservation: 'Least Concern',
    description: 'The emperor angelfish is one of the most regal inhabitants of the reef, with adult colouring of electric blue and yellow horizontal stripes and a dark mask across the eyes. Juveniles look nothing like adults — they are dark navy with concentric white and blue circles — and were once described as a separate species entirely. The transformation from juvenile to adult colours takes about two years and involves a spectacular intermediate phase.',
    facts: [
      'Juveniles have a completely different colour pattern of concentric blue and white circles, so different they were once classified as a separate species.',
      'They make audible low-frequency thumping sounds when disturbed, which can be heard by nearby divers.',
      'Emperor angelfish are territorial and solitary, with a single adult patrolling a home range of up to 1,000 square metres of reef.'
    ],
    diveSites: ['Ras Nasrani', 'Ras Mohammed National Park']
  },
  {
    name: 'Picasso Triggerfish',
    scientific: 'Rhinecanthus assasi',
    category: 'reef-fish',
    emoji: '🎨',
    size: 'Up to 30cm',
    depth: '1–15m',
    conservation: 'Least Concern',
    description: 'The Picasso triggerfish is a Red Sea endemic named for its abstract, painted appearance of bold stripes and patches in yellow, blue, black, and white. It patrols sandy areas near the reef crest, feeding on algae, crustaceans, and sea urchins. During nesting season, females become aggressively territorial and will charge at divers who inadvertently swim over their ground nests.',
    facts: [
      'This species is endemic to the Red Sea and the closely related lagoon triggerfish occupies the same niche in the rest of the Indo-Pacific.',
      'Its name in Hawaiian (humuhumu-nukunuku-a-pua\'a) roughly translates to "triggerfish with a snout like a pig."',
      'It can lock its first dorsal spine rigidly upright using a second "trigger" spine, wedging itself immovably into crevices for protection at night.'
    ],
    diveSites: ['Ras Nasrani', 'Shark Bay']
  },
  {
    name: 'Masked Pufferfish',
    scientific: 'Arothron diadematus',
    category: 'reef-fish',
    emoji: '🎭',
    size: 'Up to 30cm',
    depth: '3–30m',
    conservation: 'Least Concern',
    description: 'The masked pufferfish is a Red Sea endemic with a distinctive dark mask pattern across its face and a grey-brown body covered in fine white spots. Like all pufferfish, it can inflate itself to several times its normal size by gulping water when threatened. Its flesh and organs contain tetrodotoxin, one of the most potent neurotoxins found in nature.',
    facts: [
      'This species is endemic to the Red Sea and is one of the most commonly encountered pufferfish in the region.',
      'It carries tetrodotoxin — a neurotoxin 1,200 times more lethal than cyanide — concentrated in its liver, ovaries, and skin.',
      'Pufferfish have fused teeth that form a powerful beak, which they use to crush hard-shelled prey like sea urchins, crabs, and molluscs.'
    ],
    diveSites: ['Shark Bay', 'The Tower']
  },
  {
    name: 'Sohal Surgeonfish',
    scientific: 'Acanthurus sohal',
    category: 'reef-fish',
    emoji: '⚔️',
    size: 'Up to 40cm',
    depth: '0–20m',
    conservation: 'Least Concern',
    description: 'The sohal surgeonfish is a Red Sea endemic and the undisputed territorial champion of the reef flat. It sports bold horizontal black and white stripes with a vivid orange scalpel-like spine on each side of its tail base, which it uses as a weapon in aggressive encounters. It fiercely defends large algae-farming territories and will attack fish many times its size — and occasionally divers.',
    facts: [
      'It is endemic to the Red Sea and is the most aggressively territorial surgeonfish species, known to chase away fish much larger than itself.',
      'The orange spine near its tail is razor-sharp and can inflict deep, bleeding cuts on rival fish or unwary divers.',
      'It actively farms algae within its territory by chasing away other herbivores, creating small algae gardens it grazes on exclusively.'
    ],
    diveSites: ['Ras Nasrani', 'Ras Um Sid']
  },
  {
    name: 'Coral Grouper',
    scientific: 'Cephalopholis miniata',
    category: 'reef-fish',
    emoji: '🔴',
    size: 'Up to 50cm',
    depth: '2–150m',
    conservation: 'Least Concern',
    description: 'The coral grouper is a stunning predator dressed in vivid vermillion red with electric blue spots scattered across its entire body. It lurks in coral caves and overhangs during the day, emerging at dawn and dusk to hunt small fish with explosive ambush strikes. It is one of the few fish species documented to engage in cooperative hunting with moray eels, using head signals to recruit them.',
    facts: [
      'Coral groupers have been scientifically documented recruiting giant moray eels to flush prey from crevices — one of the only known examples of interspecies cooperative hunting in fish.',
      'They can change colour dramatically, flushing darker or paler depending on their mood, health, and social interactions.',
      'Like most groupers, they are protogynous hermaphrodites: all start life female, with dominant individuals later becoming male.'
    ],
    diveSites: ['Ras Mohammed National Park', 'SS Thistlegorm', 'Dunraven Wreck']
  },
  {
    name: 'Longnose Hawkfish',
    scientific: 'Oxycirrhites typus',
    category: 'reef-fish',
    emoji: '🔎',
    size: 'Up to 13cm',
    depth: '10–100m',
    conservation: 'Least Concern',
    description: 'The longnose hawkfish has an elongated snout and a body cross-hatched with red lines on a white background, making it one of the reef\'s most distinctive small fish. It perches on gorgonian sea fans and black corals using its thickened pectoral fin rays, sitting motionless for long periods before darting out to snatch passing zooplankton. Its habit of sitting still on prominent perches makes it a favourite macro photography subject.',
    facts: [
      'It perches on corals using modified pectoral fin rays that lack the usual webbing between them, acting like tiny gripping fingers.',
      'Longnose hawkfish are simultaneous hermaphrodites — each individual has both male and female reproductive tissue and can function as either sex.',
      'They are almost always found sitting on gorgonian sea fans or black coral bushes, rarely venturing more than a body length from their perch.'
    ],
    diveSites: ['Temple', 'Thomas Reef']
  },
  {
    name: 'Cleaner Wrasse',
    scientific: 'Labroides dimidiatus',
    category: 'reef-fish',
    emoji: '🧹',
    size: 'Up to 14cm',
    depth: '1–40m',
    conservation: 'Least Concern',
    description: 'The cleaner wrasse operates a "cleaning station" on the reef where larger fish queue up to have parasites, dead skin, and mucus removed from their bodies, gills, and even inside their mouths. This mutualistic relationship is so valuable that client fish will travel considerable distances to visit a reliable cleaner station. The wrasse performs a distinctive dancing display to advertise its services and reassure nervous clients.',
    facts: [
      'A single cleaner wrasse can service over 2,000 client fish per day, and removal of cleaners from a reef causes client fish health to decline measurably.',
      'They occasionally "cheat" by eating a preferred bite of nutritious client mucus instead of parasites, causing the client to jolt — the wrasse then gives a soothing back rub to retain the client.',
      'Cleaner wrasses are one of the few fish species to pass the mirror self-recognition test, suggesting a level of self-awareness.'
    ],
    diveSites: ['Temple', 'Ras Mohammed National Park']
  },
  {
    name: 'Exquisite Butterflyfish',
    scientific: 'Chaetodon austriacus',
    category: 'reef-fish',
    emoji: '🌼',
    size: 'Up to 13cm',
    depth: '1–25m',
    conservation: 'Least Concern',
    description: 'The exquisite butterflyfish is a Red Sea endemic with a brilliant yellow body overlaid with a herringbone pattern of dark chevron lines and a bold black eye-bar. It is an obligate corallivore, meaning it feeds almost exclusively on live coral polyps, making it highly dependent on healthy reef systems. Like most butterflyfish, it forms monogamous pairs that patrol a defined territory along the reef.',
    facts: [
      'It is endemic to the Red Sea and feeds almost exclusively on live coral polyps, making it one of the most reef-dependent fish species.',
      'Pairs defend feeding territories and have been observed chasing away butterflyfish of other species that attempt to feed on their coral.',
      'Because it depends entirely on live coral for food, it is considered an important indicator species for reef health in the Red Sea.'
    ],
    diveSites: ['Ras Um Sid', 'Temple']
  },
  {
    name: 'Yellowtail Tang',
    scientific: 'Zebrasoma xanthurum',
    category: 'reef-fish',
    emoji: '💜',
    size: 'Up to 25cm',
    depth: '2–20m',
    conservation: 'Least Concern',
    description: 'The yellowtail tang is a visually striking surgeonfish with a deep purple-blue body and a vivid yellow tail and pectoral fins. It is found mainly in the Red Sea and western Indian Ocean, where it grazes on filamentous algae along the reef crest. Its disc-shaped body and scalpel-like tail spine are typical of the surgeonfish family, and it is highly sought after in the aquarium trade.',
    facts: [
      'It is primarily a Red Sea species and is one of the most popular and expensive marine aquarium fish in the world.',
      'Yellowtail tangs have a retractable razor-sharp spine on each side of the tail base that they can flick outward in defence.',
      'They are important reef herbivores that help prevent algae from overgrowing and smothering corals.'
    ],
    diveSites: ['Ras Um Sid', 'Ras Nasrani']
  },
  {
    name: 'Porcupinefish',
    scientific: 'Diodon hystrix',
    category: 'reef-fish',
    emoji: '🦔',
    size: 'Up to 90cm',
    depth: '2–50m',
    conservation: 'Least Concern',
    description: 'The porcupinefish is covered in long, sharp spines that lie flat against its body when relaxed but stand erect when the fish inflates itself into a spiky ball by swallowing water. This double defence mechanism — inflation plus spines — makes it nearly impossible for most predators to swallow. Its large, expressive eyes and perpetual "smile" make it one of the most endearing characters on the reef.',
    facts: [
      'When fully inflated, a porcupinefish can increase its body volume by up to three times, and its erect spines can be over 5 cm long.',
      'Its fused beak-like teeth are powerful enough to crack open sea urchins, hermit crabs, and the shells of large gastropods.',
      'Porcupinefish are one of the few fish with true spines (modified scales) rather than the inflatable stomach used by their close relatives the pufferfish.'
    ],
    diveSites: ['SS Thistlegorm', 'Dunraven Wreck']
  },

  // ── SHARKS & RAYS (8) ────────────────────────────────────
  {
    name: 'Whitetip Reef Shark',
    scientific: 'Triaenodon obesus',
    category: 'sharks',
    emoji: '🦈',
    size: 'Up to 160cm',
    depth: '8–40m',
    conservation: 'Vulnerable',
    description: 'The whitetip reef shark is a slender, grey-brown shark easily identified by the bright white tips on its dorsal and tail fins. It is the most commonly seen shark on Red Sea reefs, often found resting motionless in caves and under coral ledges during the day. Unlike most sharks, it can pump water over its gills without swimming, allowing it to lie still on the bottom for hours.',
    facts: [
      'It is one of the few shark species that can rest motionless on the sea floor by actively pumping water over its gills.',
      'Whitetip reef sharks are primarily nocturnal hunters that use their slender bodies to extract prey from tight crevices in the reef.',
      'They show strong site fidelity and may return to the same resting cave for months or even years.'
    ],
    diveSites: ['Ras Mohammed National Park', 'Shark & Yolanda Reef', 'Gordon Reef']
  },
  {
    name: 'Whale Shark',
    scientific: 'Rhincodon typus',
    category: 'sharks',
    emoji: '🐳',
    size: 'Up to 12m+',
    depth: 'Surface–1800m',
    conservation: 'Endangered',
    description: 'The whale shark is the largest fish in the ocean, a gentle filter-feeder that cruises the open sea straining plankton, fish eggs, and small fish through its enormous mouth. Its blue-grey skin is covered in a unique pattern of pale spots and stripes that is as individual as a human fingerprint. Seasonal sightings occur in the Strait of Tiran and around Ras Mohammed, drawing divers from around the world.',
    facts: [
      'Despite reaching over 12 metres in length and 20 tonnes in weight, it feeds exclusively on plankton and tiny fish by filter feeding.',
      'Each whale shark has a unique pattern of spots — researchers use photo-identification of the area behind the gills to track individuals globally.',
      'Whale sharks can dive to depths of nearly 2,000 metres and are known to cross entire ocean basins during migrations.'
    ],
    diveSites: ['Ras Mohammed National Park', 'Jackson Reef']
  },
  {
    name: 'Scalloped Hammerhead',
    scientific: 'Sphyrna lewini',
    category: 'sharks',
    emoji: '🔨',
    size: 'Up to 370cm',
    depth: '0–275m',
    conservation: 'Critically Endangered',
    description: 'The scalloped hammerhead is named for the scalloped front edge of its wide, flattened head, or cephalofoil, which functions as a sensory antenna packed with electroreceptors for detecting prey buried in sand. It is famous for forming large schools of up to several hundred individuals at seamounts and reef drop-offs during the day. The Strait of Tiran is one of the last reliable places in the northern Red Sea to encounter these critically endangered sharks.',
    facts: [
      'Its wide head is covered in electroreceptors called ampullae of Lorenzini that can detect the electrical fields generated by a stingray buried under sand.',
      'They form large daytime schools at seamounts for social and possibly thermoregulatory reasons, then disperse at night to hunt alone.',
      'Global populations have declined by over 80% in the last 50 years, earning them a Critically Endangered listing.'
    ],
    diveSites: ['Jackson Reef']
  },
  {
    name: 'Blue-spotted Ribbontail Ray',
    scientific: 'Taeniura lymma',
    category: 'sharks',
    emoji: '💎',
    size: 'Disc 35cm',
    depth: '1–30m',
    conservation: 'Least Concern',
    description: 'The blue-spotted ribbontail ray is one of the most beautiful rays on the reef, with a golden-brown disc covered in vivid electric blue spots and two blue stripes running along its whip-like tail. It is commonly found resting on sandy patches between coral heads, where it feeds on worms, shrimp, and small crabs extracted from the sand. Its tail carries two venomous spines that can deliver a painful but rarely dangerous sting.',
    facts: [
      'It has two venomous tail spines — the bright blue tail stripes may serve as a warning signal to potential predators.',
      'Unlike many rays, it does not bury itself in sand but rests openly on the bottom, relying on its beauty as a warning.',
      'At high tide, it follows the water onto shallow reef flats to feed, retreating to deeper water as the tide falls.'
    ],
    diveSites: ['Gordon Reef', 'The Tower', 'Shark Bay']
  },
  {
    name: 'Spotted Eagle Ray',
    scientific: 'Aetobatus narinari',
    category: 'sharks',
    emoji: '🦅',
    size: 'Wingspan 330cm',
    depth: '1–80m',
    conservation: 'Vulnerable',
    description: 'The spotted eagle ray is an elegant swimmer with a dark disc covered in white spots, long whip-like tail, and a distinctive duck-bill shaped snout. It cruises along reef walls and across sandy expanses, occasionally leaping completely out of the water in spectacular breaches. Its powerful plate-like teeth are adapted for crushing the shells of clams, oysters, and sea urchins.',
    facts: [
      'It can leap several metres out of the water, possibly to dislodge parasites or as part of courtship displays.',
      'Its flat dental plates are so powerful they can crush the shells of large bivalves and the tests of sea urchins with ease.',
      'Spotted eagle rays are often seen in small groups gliding in formation along reef drop-offs, a behaviour thought to reduce hydrodynamic drag.'
    ],
    diveSites: ['Gordon Reef', 'Jackson Reef', 'Ras Nasrani']
  },
  {
    name: 'Grey Reef Shark',
    scientific: 'Carcharhinus amblyrhynchos',
    category: 'sharks',
    emoji: '🦈',
    size: 'Up to 250cm',
    depth: '0–140m',
    conservation: 'Endangered',
    description: 'The grey reef shark is a medium-sized, fast-swimming requiem shark that patrols the outer edges of reef drop-offs and channels. It is known for a distinctive threat display — arching its back, lowering its pectoral fins, and swimming in exaggerated zigzag patterns — which is one of the most well-documented threat behaviours of any shark species. Divers at Ras Mohammed frequently encounter them cruising along the famous Shark Reef wall.',
    facts: [
      'It performs a well-documented threat display involving hunched posture and exaggerated swimming that warns intruders to back away.',
      'Grey reef sharks can enter a state of tonic immobility — if flipped upside down, they become temporarily paralysed and limp.',
      'They are social sharks that form aggregations during the day, often stacking in layers at different depths along a wall.'
    ],
    diveSites: ['Ras Mohammed National Park', 'Shark & Yolanda Reef']
  },
  {
    name: 'Reef Manta Ray',
    scientific: 'Mobula alfredi',
    category: 'sharks',
    emoji: '🪁',
    size: 'Wingspan up to 5m',
    depth: '0–120m',
    conservation: 'Vulnerable',
    description: 'The reef manta ray is a graceful giant that uses its horn-shaped cephalic fins to funnel plankton-rich water into its wide mouth as it glides effortlessly through the sea. Each individual has a unique pattern of spots on its belly, like a fingerprint, which researchers use to identify and track them. They are among the most intelligent fish in the ocean, with the largest brain-to-body ratio of any fish and demonstrated self-recognition abilities.',
    facts: [
      'Reef mantas have the largest brain of any fish relative to body size and are one of only a few fish species to demonstrate self-recognition in mirror tests.',
      'They regularly visit "cleaning stations" where small wrasses and butterflyfish remove parasites, sometimes hovering motionless for several minutes.',
      'Each manta has a unique belly spot pattern, and global photo-ID databases track thousands of individually identified mantas.'
    ],
    diveSites: ['Ras Mohammed National Park', 'Jackson Reef']
  },
  {
    name: 'Panther Electric Ray',
    scientific: 'Torpedo panthera',
    category: 'sharks',
    emoji: '⚡',
    size: 'Up to 100cm',
    depth: '1–110m',
    conservation: 'Data Deficient',
    description: 'The panther electric ray is a stocky, round-bodied ray with a distinctive leopard-like pattern of dark rosettes on a pale background. It possesses kidney-shaped electric organs on either side of its head that can generate powerful electric shocks of up to 200 volts to stun prey and deter predators. It is primarily nocturnal, spending the day buried in sand on reef flats and emerging at night to hunt small fish.',
    facts: [
      'It can generate electric shocks of up to 200 volts — powerful enough to stun a small fish instantly or give a diver a nasty jolt.',
      'Its electric organs are modified muscle tissue that functions like a biological battery, discharging in rapid pulses.',
      'Despite its dramatic defensive ability, very little is known about its ecology and population status, hence its Data Deficient classification.'
    ],
    diveSites: ['The Tower', 'Gordon Reef']
  },
  {
    name: 'Oceanic Whitetip Shark',
    scientific: 'Carcharhinus longimanus',
    category: 'sharks',
    emoji: '🦈',
    size: 'Up to 300cm',
    depth: 'Surface–150m',
    conservation: 'Critically Endangered',
    description: 'Once the most abundant large predator on Earth, the oceanic whitetip is an open-ocean shark unmistakable for its enormous, white-tipped, paddle-shaped pectoral and dorsal fins. It is bold and persistent, often accompanied by pilot fish, and was historically feared by shipwreck survivors more than any other species. The Red Sea remains one of the last reliable places to encounter this increasingly rare shark in the wild.',
    facts: [
      'Jacques Cousteau called it "the most dangerous of all sharks" due to its fearless, investigative approach to anything in the open ocean.',
      'Its population has declined by over 98% in the Atlantic and Pacific, making Red Sea sightings among the most valuable for conservation research.',
      'Oceanic whitetips are known to follow pods of pilot whales and dolphins, scavenging on prey driven to the surface.'
    ],
    diveSites: ['Ras Mohammed National Park', 'Jackson Reef', 'Shark & Yolanda Reef']
  },
  {
    name: 'Blacktip Reef Shark',
    scientific: 'Carcharhinus melanopterus',
    category: 'sharks',
    emoji: '🖤',
    size: 'Up to 180cm',
    depth: '0–75m',
    conservation: 'Vulnerable',
    description: 'A sleek, fast-moving shark identified by the jet-black tips on all its fins, especially the prominent first dorsal. It patrols shallow reef flats and lagoons — often in water so shallow its dorsal fin breaks the surface — making it one of the most frequently spotted sharks by snorkellers and shore divers. Despite its intimidating appearance, it is generally timid around humans and will flee at the first sign of approach.',
    facts: [
      'Blacktip reef sharks can navigate back to their home reef after being displaced, suggesting a strong internal compass or cognitive map.',
      'Females give birth to live young in shallow nursery areas, and the pups remain in these sheltered lagoons for their first few years of life.',
      'They are one of the few shark species that occasionally leap fully out of the water when hunting, spinning in mid-air like their open-ocean relatives.'
    ],
    diveSites: ['Shark Bay', 'Gordon Reef', 'Ras Nasrani', 'Ras Um Sid']
  },

  // ── EELS & HUNTERS (6) ────────────────────────────────────
  {
    name: 'Giant Moray Eel',
    scientific: 'Gymnothorax javanicus',
    category: 'eels',
    emoji: '🐍',
    size: 'Up to 300cm',
    depth: '1–50m',
    conservation: 'Least Concern',
    description: 'The giant moray is the largest moray eel in the world, a powerful predator that can reach three metres in length and weigh over 30 kilograms. It lurks in reef crevices with just its head protruding, continuously opening and closing its mouth — not as a threat, but to pump water across its gills. It possesses a unique second set of jaws in its throat (pharyngeal jaws) that shoot forward to drag prey down into its gullet, like the creature from the film Alien.',
    facts: [
      'It has a second set of jaws (pharyngeal jaws) in its throat that launch forward to grasp prey and pull it into the oesophagus — a mechanism unique to moray eels.',
      'Giant morays cooperatively hunt with coral groupers — the grouper signals with head shaking to recruit the eel, which then flushes prey from crevices.',
      'Despite its fearsome appearance, it is generally docile; most bites occur only when divers hand-feed or corner them.'
    ],
    diveSites: ['Ras Mohammed National Park', 'Shark & Yolanda Reef', 'Thomas Reef', 'SS Thistlegorm', 'Dunraven Wreck']
  },
  {
    name: 'Spotted Garden Eel',
    scientific: 'Heteroconger hassi',
    category: 'eels',
    emoji: '🌱',
    size: 'Up to 40cm',
    depth: '7–45m',
    conservation: 'Least Concern',
    description: 'Spotted garden eels live in large colonies in sandy areas, with each individual occupying its own burrow and extending its slender body into the current to pluck passing zooplankton. From a distance, a colony of hundreds of swaying eels resembles a field of grass blowing in the wind. They are extremely shy — the entire colony slowly sinks into the sand in a wave as divers approach, requiring patience and a low profile to observe closely.',
    facts: [
      'They never fully leave their burrows — their tails remain anchored in the sand at all times, and they secrete mucus to strengthen the burrow walls.',
      'Neighbouring eels sometimes stretch toward each other to fight or court, but never release their grip on their own burrow.',
      'A large colony can number over a thousand individuals, and the colony slowly retreats into the sand like a living wave as a diver approaches.'
    ],
    diveSites: ['Shark Bay']
  },
  {
    name: 'Great Barracuda',
    scientific: 'Sphyraena barracuda',
    category: 'eels',
    emoji: '⚡',
    size: 'Up to 200cm',
    depth: '0–100m',
    conservation: 'Least Concern',
    description: 'The great barracuda is a torpedo-shaped apex predator with a jutting lower jaw packed with fearsome fang-like teeth. It is capable of burst speeds exceeding 50 km/h, striking prey with devastating force. Juveniles school for protection, but adults are typically solitary and territorial, often seen hovering motionless in mid-water near reef drop-offs, watching passing divers with unsettling curiosity.',
    facts: [
      'It can accelerate from stationary to over 50 km/h in a single burst, making it one of the fastest fish on the reef.',
      'Barracuda are attracted to shiny, reflective objects that resemble fish scales — divers are advised to remove flashy jewellery before entering the water.',
      'Large adults are sometimes ciguatoxic — eating their flesh can cause ciguatera fish poisoning in humans, which has no cure and can last months.'
    ],
    diveSites: ['Ras Mohammed National Park', 'Shark & Yolanda Reef', 'SS Thistlegorm']
  },
  {
    name: 'Titan Triggerfish',
    scientific: 'Balistoides viridescens',
    category: 'eels',
    emoji: '💥',
    size: 'Up to 75cm',
    depth: '1–50m',
    conservation: 'Least Concern',
    description: 'The titan triggerfish is the largest triggerfish species and one of the most feared fish on the reef — not for venom or teeth, but for its aggressive nest-guarding behaviour. During breeding season, females excavate large craters in the sand and rubble to lay eggs, then viciously attack anything that enters the cone-shaped territory above the nest, including divers. Its powerful jaws and teeth can inflict painful bites and have been known to damage dive equipment.',
    facts: [
      'Its nesting territory is cone-shaped, expanding upward from the nest — the correct escape route is sideways, not upward.',
      'It routinely rearranges the reef, picking up and moving coral chunks and rocks to excavate its nest crater.',
      'A titan triggerfish bite can easily pierce a wetsuit and draw blood — some divers carry fins as shields during nesting season.'
    ],
    diveSites: ['Shark & Yolanda Reef', 'Ras Mohammed National Park']
  },
  {
    name: 'Snowflake Moray',
    scientific: 'Echidna nebulosa',
    category: 'eels',
    emoji: '❄️',
    size: 'Up to 100cm',
    depth: '1–48m',
    conservation: 'Least Concern',
    description: 'The snowflake moray is a smaller, more docile moray species with a striking pattern of black, white, and yellow blotches and spots that resemble snowflakes. Unlike most morays that eat fish, it specialises in crustaceans, using its rounded, pebble-like teeth to crush crab and shrimp shells. It is commonly seen poking its head from rubble and coral crevices, and is one of the most approachable moray species on the reef.',
    facts: [
      'Its blunt, molar-like teeth are adapted for crushing crustacean shells rather than gripping fish, unlike most other moray eels.',
      'It is one of the most commonly kept moray eels in home aquariums due to its manageable size and relatively docile temperament.',
      'Snowflake morays can survive short periods out of water and have been observed crawling across tidal rocks between pools to hunt crabs.'
    ],
    diveSites: ['The Tower', 'Temple']
  },
  {
    name: 'Tasseled Scorpionfish',
    scientific: 'Scorpaenopsis oxycephala',
    category: 'eels',
    emoji: '🪨',
    size: 'Up to 36cm',
    depth: '1–35m',
    conservation: 'Least Concern',
    description: 'The tasseled scorpionfish is a master of disguise that sits motionless on the reef, its lumpy body covered in fleshy tassels, algae growth, and mottled colours that make it virtually indistinguishable from the surrounding coral rubble. It is a sit-and-wait ambush predator with venomous dorsal spines that can cause intense pain if stepped on. Its enormous mouth can engulf prey nearly as large as itself in a strike that takes just six milliseconds.',
    facts: [
      'Its ambush strike takes approximately six milliseconds — it opens its mouth so fast it creates a vacuum that sucks in prey along with surrounding water.',
      'Tasseled scorpionfish periodically shed their skin in one piece, like a snake, to remove algae and parasites that accumulate on their body.',
      'Their camouflage is so effective that they are a leading cause of injuries from accidental contact by divers and reef walkers.'
    ],
    diveSites: ['The Tower', 'Temple']
  },

  // ── INVERTEBRATES (10) ────────────────────────────────────
  {
    name: 'Reef Octopus',
    scientific: 'Octopus cyanea',
    category: 'invertebrates',
    emoji: '🐙',
    size: 'Up to 80cm',
    depth: '1–40m',
    conservation: 'Least Concern',
    description: 'The reef octopus, also known as the big blue octopus or day octopus, is one of the most intelligent invertebrates in the ocean and the most commonly encountered octopus on Red Sea reefs. It can change colour, texture, and body shape in milliseconds, shifting from smooth and pale to rough and mottled dark brown in the blink of an eye. It hunts by day — unusual for octopuses — pouncing on crabs and molluscs and using its flexible arms to extract prey from crevices.',
    facts: [
      'It can change colour and skin texture in under 200 milliseconds using specialised cells called chromatophores, iridophores, and papillae.',
      'The reef octopus has been observed using coconut shells and collected debris as portable shelters — a documented example of tool use in invertebrates.',
      'It has three hearts, blue blood (copper-based hemocyanin), and a doughnut-shaped brain wrapped around its oesophagus.'
    ],
    diveSites: ['Shark Bay', 'Temple']
  },
  {
    name: 'Spanish Dancer',
    scientific: 'Hexabranchus sanguineus',
    category: 'invertebrates',
    emoji: '💃',
    size: 'Up to 60cm',
    depth: '1–50m',
    conservation: 'Not Evaluated',
    description: 'The Spanish dancer is the world\'s largest nudibranch, a spectacular crimson sea slug that gets its name from the way it swims — undulating its mantle edges in a flamenco-like dance of swirling red. It is primarily nocturnal and is most often spotted on night dives, gliding across the reef or free-swimming with its ruffled mantle spread wide. Its vivid red colour warns predators that its flesh is laced with toxic chemicals sequestered from the sponges it eats.',
    facts: [
      'It is the largest nudibranch in the world, reaching up to 60 cm in length and weighing over half a kilogram.',
      'When disturbed, it launches off the reef and "dances" through the water by undulating its mantle, resembling a flamenco dancer\'s swirling skirt.',
      'It lays its eggs in beautiful rose-shaped spirals that are also toxic, deterring most predators from eating them.'
    ],
    diveSites: ['The Tower', 'Ras Um Sid']
  },
  {
    name: 'Giant Clam',
    scientific: 'Tridacna maxima',
    category: 'invertebrates',
    emoji: '🦪',
    size: 'Up to 35cm',
    depth: '1–20m',
    conservation: 'Least Concern',
    description: 'The giant clam embeds itself into the reef with only its brilliantly coloured mantle exposed to sunlight. The mantle comes in stunning patterns of electric blue, green, gold, and brown, unique to each individual like a fingerprint. It gets most of its nutrition from symbiotic zooxanthellae algae living in its mantle tissue, which photosynthesise using the sunlight the clam carefully exposes them to.',
    facts: [
      'Up to 90% of a giant clam\'s nutrition comes from photosynthetic algae in its mantle — it is essentially a solar-powered animal.',
      'Each clam\'s mantle pattern is unique, and the iridescent colours come from iridocytes — specialised cells that focus light onto the algae below.',
      'Despite the myth, giant clams close far too slowly to trap a diver\'s hand and their shells cannot exert enough force to hold one.'
    ],
    diveSites: ['Temple', 'Gordon Reef']
  },
  {
    name: 'Crown of Thorns Starfish',
    scientific: 'Acanthaster planci',
    category: 'invertebrates',
    emoji: '⭐',
    size: 'Up to 35cm',
    depth: '1–30m',
    conservation: 'Least Concern',
    description: 'The crown of thorns starfish is a large, multi-armed sea star covered in sharp venomous spines that feeds voraciously on live coral tissue. A single individual can consume up to 10 square metres of coral per year, and population outbreaks have devastated reefs across the Indo-Pacific. In balanced ecosystems, natural predators like Napoleon wrasses and triton snails keep their numbers in check.',
    facts: [
      'A single crown of thorns can eat up to 10 square metres of living coral per year by extruding its stomach onto the coral surface and digesting it externally.',
      'During outbreaks, population densities can reach thousands per hectare, causing catastrophic coral loss that takes decades to recover.',
      'Its venomous spines can cause severe pain, nausea, and swelling in humans, and broken spine tips often remain embedded in the wound.'
    ],
    diveSites: ['Shark & Yolanda Reef']
  },
  {
    name: 'Feather Star',
    scientific: 'Crinoidea',
    category: 'invertebrates',
    emoji: '🌟',
    size: 'Arms 20cm span',
    depth: '5–40m',
    conservation: 'Not Evaluated',
    description: 'Feather stars are living fossils — echinoderms with a lineage stretching back over 450 million years, predating the dinosaurs by hundreds of millions of years. They perch on coral heads and sea fans with claw-like cirri, spreading their feathery arms into the current to trap plankton. When disturbed, they can detach and swim with graceful, alternating arm strokes — one of the most surreal sights on the reef.',
    facts: [
      'Crinoids are among the oldest animal groups still alive today, with a fossil record going back over 450 million years to the Ordovician period.',
      'They can swim by rhythmically stroking their arms in coordinated waves — an eerie, mesmerising motion that looks almost alien.',
      'Many small shrimp, squat lobsters, and clingfish live among their arms, camouflaged to perfectly match the feather star\'s colour.'
    ],
    diveSites: ['Thomas Reef', 'Dunraven Wreck']
  },
  {
    name: 'Peacock Mantis Shrimp',
    scientific: 'Odontodactylus scyllarus',
    category: 'invertebrates',
    emoji: '🦐',
    size: 'Up to 18cm',
    depth: '3–40m',
    conservation: 'Least Concern',
    description: 'The peacock mantis shrimp is a dazzling crustacean with a rainbow-coloured body and club-like appendages that strike with the acceleration of a .22 calibre bullet. Its punch is so fast it generates cavitation bubbles that produce a secondary shockwave, flash of light, and temperatures approaching the surface of the sun. It has the most complex eyes in the animal kingdom, with 16 types of colour receptors compared to humans\' three.',
    facts: [
      'Its strike accelerates at over 10,000 g-forces and reaches speeds of 23 metres per second — fast enough to shatter aquarium glass.',
      'The impact generates cavitation bubbles that collapse with a secondary shockwave, producing sonoluminescent light and temperatures near 4,700°C.',
      'Its eyes have 16 types of photoreceptor cells (humans have 3), can see ultraviolet and polarised light, and move independently like a chameleon\'s.'
    ],
    diveSites: ['The Tower', 'Temple']
  },
  {
    name: 'Banded Coral Shrimp',
    scientific: 'Stenopus hispidus',
    category: 'invertebrates',
    emoji: '🥊',
    size: 'Up to 10cm',
    depth: '1–40m',
    conservation: 'Not Evaluated',
    description: 'The banded coral shrimp, also called the boxer shrimp, is a striking cleaner shrimp with bold red and white banding and exceptionally long white antennae that it waves to advertise its cleaning services to passing fish. It lives in mated pairs within small crevices and beneath overhangs, emerging to remove parasites from fish that visit its station. The pair bond is for life, and they will violently attack any other banded coral shrimp that enters their territory.',
    facts: [
      'Mated pairs are monogamous for life and fiercely defend their crevice — they will kill any other banded coral shrimp that intrudes.',
      'They wave their long white antennae to signal to passing fish that cleaning services are available at their station.',
      'The oversized third pair of legs bears small pincers used to delicately pluck parasites off client fish without harming them.'
    ],
    diveSites: ['The Tower', 'Dunraven Wreck']
  },
  {
    name: 'Long-spined Sea Urchin',
    scientific: 'Diadema setosum',
    category: 'invertebrates',
    emoji: '🖤',
    size: 'Up to 10cm, spines 30cm',
    depth: '0–70m',
    conservation: 'Not Evaluated',
    description: 'The long-spined sea urchin bristles with jet-black spines up to 30 cm long that are thin, needle-sharp, and mildly venomous. It is one of the most important herbivores on the reef, grazing on algae that would otherwise smother corals, making it a keystone species for reef health. Divers quickly learn to watch their buoyancy around these urchins, as the brittle spines easily penetrate wetsuits and break off beneath the skin.',
    facts: [
      'Its spines are mildly venomous and extremely brittle — they penetrate skin easily and snap off, making removal difficult and painful.',
      'As a keystone herbivore, mass die-offs of Diadema urchins have directly led to catastrophic algal overgrowth and coral decline on reefs worldwide.',
      'It has a primitive form of vision — light-sensitive cells across its body surface, combined with the shadow-casting spines, allow it to detect and move toward dark shelter.'
    ],
    diveSites: ['Gordon Reef', 'The Tower']
  },
  {
    name: 'Pyjama Chromodoris',
    scientific: 'Chromodoris quadricolor',
    category: 'invertebrates',
    emoji: '🌈',
    size: 'Up to 5cm',
    depth: '1–30m',
    conservation: 'Not Evaluated',
    description: 'The pyjama chromodoris is a small but spectacularly coloured nudibranch with longitudinal stripes of black, white, orange, and blue that resemble bold pyjama patterns. It feeds exclusively on specific sponge species, from which it sequesters toxic chemicals into its own tissue for defence. It is one of the most commonly photographed nudibranchs in the Red Sea and a favourite subject for macro underwater photographers.',
    facts: [
      'Its bright stripes are aposematic colouration — a warning to predators that its flesh contains toxic compounds stolen from the sponges it eats.',
      'Like all nudibranchs, it is a hermaphrodite, and when two individuals meet they fertilise each other simultaneously.',
      'It lays its eggs in delicate, ribbon-like spirals attached to the reef surface, each containing thousands of tiny eggs.'
    ],
    diveSites: ['The Tower', 'Temple']
  },
  {
    name: 'Sea Cucumber',
    scientific: 'Bohadschia graeffei',
    category: 'invertebrates',
    emoji: '🥒',
    size: 'Up to 50cm',
    depth: '1–25m',
    conservation: 'Not Evaluated',
    description: 'Sea cucumbers are the vacuum cleaners of the reef, spending their lives slowly crawling across sand and rubble, ingesting sediment and extracting organic particles and bacteria before excreting clean sand. They play a critical role in nutrient recycling and sediment bioturbation, and a healthy reef can support hundreds per hectare. When threatened, some species can expel sticky, toxic threads called Cuvierian tubules to entangle predators.',
    facts: [
      'They breathe through their anus — rhythmically drawing water in and out of a branching respiratory tree inside their body cavity.',
      'When severely threatened, they can eviscerate — expelling their internal organs to distract predators, then regenerating them over several weeks.',
      'Sea cucumbers process enormous amounts of sediment and are considered critical for reef health, with some reefs losing calcium carbonate balance when they are over-harvested.'
    ],
    diveSites: ['Shark Bay', 'Gordon Reef']
  },

  // ── TURTLES & MAMMALS (5) ────────────────────────────────
  {
    name: 'Green Sea Turtle',
    scientific: 'Chelonia mydas',
    category: 'turtles',
    emoji: '🐢',
    size: 'Up to 150cm',
    depth: 'Surface–40m',
    conservation: 'Endangered',
    description: 'The green sea turtle is one of the most beloved marine creatures in Sharm El Sheikh, with resident individuals at Shark Bay so habituated to divers that they allow remarkably close observation. Named not for their shell colour but for the green fat beneath it (coloured by their seagrass diet), they are the only herbivorous sea turtle as adults. They can hold their breath for up to five hours while sleeping on the reef, slowing their heart rate to conserve oxygen.',
    facts: [
      'They are named for the green colour of their body fat, which is tinted by the chlorophyll in the seagrass they eat — not for their shell colour.',
      'Green sea turtles can slow their heart rate to one beat every nine minutes while resting, allowing them to stay submerged for up to five hours.',
      'They navigate across entire ocean basins using the Earth\'s magnetic field, returning to the exact beach where they hatched to lay their own eggs decades later.'
    ],
    diveSites: ['Shark Bay', 'The Tower']
  },
  {
    name: 'Hawksbill Sea Turtle',
    scientific: 'Eretmochelys imbricata',
    category: 'turtles',
    emoji: '🪶',
    size: 'Up to 90cm',
    depth: 'Surface–40m',
    conservation: 'Critically Endangered',
    description: 'The hawksbill sea turtle is a critically endangered species named for its narrow, pointed beak that resembles a raptor\'s bill. This beak is perfectly adapted for reaching into crevices and extracting sponges — its primary food source — making the hawksbill one of the few animals that can control sponge growth on reefs. Its beautiful shell of overlapping scutes has made it the target of centuries of hunting for "tortoiseshell" products, driving it to the brink of extinction.',
    facts: [
      'They feed primarily on toxic sponges that are avoided by almost all other marine animals, performing a critical role in maintaining reef biodiversity.',
      'The international "tortoiseshell" trade killed millions of hawksbills over centuries and was not fully banned until 1992 under CITES.',
      'Hawksbill populations have declined by over 80% in the last century, and they are now classified as Critically Endangered.'
    ],
    diveSites: ['Ras Mohammed National Park', 'The Tower']
  },
  {
    name: 'Bottlenose Dolphin',
    scientific: 'Tursiops truncatus',
    category: 'turtles',
    emoji: '🐬',
    size: 'Up to 380cm',
    depth: 'Surface–300m+',
    conservation: 'Least Concern',
    description: 'The bottlenose dolphin is the most recognisable cetacean in the world and a frequent sight in the waters around Sharm El Sheikh, where resident pods patrol the coast and interact with snorkellers and divers. They are highly intelligent and social, living in complex groups called pods that cooperate in hunting, child-rearing, and defence. Their echolocation system can detect a ping-pong ball-sized object from over 100 metres away.',
    facts: [
      'They sleep with one eye open and half their brain awake at a time — a strategy called unihemispheric sleep that keeps them breathing at the surface.',
      'Bottlenose dolphins use signature whistles that function as individual names, and they can remember the whistles of companions they haven\'t seen for over 20 years.',
      'Their echolocation is so precise it can distinguish between objects differing in thickness by less than a millimetre from several metres away.'
    ],
    diveSites: ['Ras Mohammed National Park', 'Shark Bay']
  },
  {
    name: 'Spinner Dolphin',
    scientific: 'Stenella longirostris',
    category: 'turtles',
    emoji: '🌀',
    size: 'Up to 235cm',
    depth: 'Surface–100m',
    conservation: 'Least Concern',
    description: 'The spinner dolphin is named for its spectacular aerial displays, launching itself out of the water and spinning up to seven times on its longitudinal axis before splashing back down. Large pods of hundreds of individuals rest in shallow bays during the day and head to deeper offshore waters at night to feed on small fish and squid. The bays near Sharm El Sheikh are important daytime resting areas for these dolphins, making responsible boat behaviour critical.',
    facts: [
      'A single leap can include up to seven full rotations along their body axis — the spinning may help dislodge remoras and parasites.',
      'They form some of the largest dolphin pods in the Red Sea, with groups sometimes numbering over a thousand individuals.',
      'Spinner dolphins are deep-sea nocturnal feeders, diving to depths of over 200 metres at night to catch lanternfish and squid in the deep scattering layer.'
    ],
    diveSites: ['Ras Mohammed National Park', 'Jackson Reef']
  },
  {
    name: 'Dugong',
    scientific: 'Dugong dugon',
    category: 'turtles',
    emoji: '🦭',
    size: 'Up to 300cm',
    depth: 'Surface–40m',
    conservation: 'Vulnerable',
    description: 'The dugong is a gentle, rotund marine mammal and the only strictly herbivorous marine mammal alive today, grazing exclusively on seagrass meadows in shallow coastal waters. It is the closest living relative of Steller\'s sea cow, which was hunted to extinction in 1768. The Red Sea supports one of the last significant populations outside Australia, and rare sightings near Marsa Alam and occasionally around Sharm El Sheikh make encounters deeply special.',
    facts: [
      'Dugongs are thought to have inspired ancient legends of mermaids and sirens, as their silhouette while nursing young can resemble a human form from a distance.',
      'A single dugong can eat up to 40 kilograms of seagrass per day, leaving distinctive grazing trails across the sea floor.',
      'They can live for over 70 years, but reproduce extremely slowly — females have their first calf at around 10 years old and only give birth every 3 to 7 years.'
    ],
    diveSites: ['Shark Bay', 'Ras Mohammed National Park']
  }
];

// ============================================================
// IMAGE MAP — Wikimedia Commons URLs
// ============================================================

const imageMap = {
  'Fire Coral': 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Millepora_fire_coral.JPG/960px-Millepora_fire_coral.JPG',
  'Brain Coral': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Coral_cerebro_%28Platygyra_daedalea%29%2C_parque_nacional_Ras_Muhammad%2C_Egipto%2C_2022-03-27%2C_DD_70.jpg/960px-Coral_cerebro_%28Platygyra_daedalea%29%2C_parque_nacional_Ras_Muhammad%2C_Egipto%2C_2022-03-27%2C_DD_70.jpg',
  'Table Coral': 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Acropora_pulchra.jpg/960px-Acropora_pulchra.jpg',
  'Soft Tree Coral': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Dendronephthya_soft_coral_at_Gilli_Lawa_Laut.JPG/960px-Dendronephthya_soft_coral_at_Gilli_Lawa_Laut.JPG',
  'Sea Fan': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Gorgonia_flabellum.jpg/640px-Gorgonia_flabellum.jpg',
  'Organ Pipe Coral': 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Tubipora_musica_Mayotte.jpg/960px-Tubipora_musica_Mayotte.jpg',
  'Bubble Coral': 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Plerogyra_sinuosa-1.jpg/960px-Plerogyra_sinuosa-1.jpg',
  'Pulsing Xenia': 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Heteroxenia_fuscescens_pulsating_xenid_2.JPG/960px-Heteroxenia_fuscescens_pulsating_xenid_2.JPG',
  'Mushroom Coral': 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Fungiafungites.jpg/960px-Fungiafungites.jpg',
  'Red Sea Clownfish': 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Pez_payaso_%28Amphiprion_bicinctus%29_en_una_an%C3%A9mona_magn%C3%ADfica_%28Heteractis_magnifica%29%2C_mar_Rojo%2C_Egipto%2C_2023-04-18%2C_DD_93.jpg/960px-Pez_payaso_%28Amphiprion_bicinctus%29_en_una_an%C3%A9mona_magn%C3%ADfica_%28Heteractis_magnifica%29%2C_mar_Rojo%2C_Egipto%2C_2023-04-18%2C_DD_93.jpg',
  'Royal Angelfish': 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Pez_%C3%A1ngel_real_%28Pygoplites_diacanthus%29%2C_parque_nacional_Ras_Muhammad%2C_Egipto%2C_2022-03-26%2C_DD_155.jpg/960px-Pez_%C3%A1ngel_real_%28Pygoplites_diacanthus%29%2C_parque_nacional_Ras_Muhammad%2C_Egipto%2C_2022-03-26%2C_DD_155.jpg',
  'Common Lionfish': 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Going_away_%2851510843964%29.jpg/960px-Going_away_%2851510843964%29.jpg',
  'Napoleon Wrasse': 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Humphead_wrasse_melb_aquarium.jpg/960px-Humphead_wrasse_melb_aquarium.jpg',
  'Red Sea Bannerfish': 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Pez_estandarte_del_mar_Rojo_%28Heniochus_intermedius%29%2C_mar_Rojo%2C_Egipto%2C_2023-04-15%2C_DD_36.jpg/960px-Pez_estandarte_del_mar_Rojo_%28Heniochus_intermedius%29%2C_mar_Rojo%2C_Egipto%2C_2023-04-15%2C_DD_36.jpg',
  'Lyretail Anthias': 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Anthias_cola_de_lira_%28Pseudanthias_squamipinnis%29%2C_parque_nacional_Ras_Muhammad%2C_Egipto%2C_2022-03-28%2C_DD_98.jpg/960px-Anthias_cola_de_lira_%28Pseudanthias_squamipinnis%29%2C_parque_nacional_Ras_Muhammad%2C_Egipto%2C_2022-03-28%2C_DD_98.jpg',
  'Bluecheek Butterflyfish': 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Peces_mariposa_del_mar_Rojo_%28Chaetodon_semilarvatus%29%2C_Temple%2C_Sharm_el-Sheij%2C_Egipto%2C_2022-03-26%2C_DD_13.jpg/960px-Peces_mariposa_del_mar_Rojo_%28Chaetodon_semilarvatus%29%2C_Temple%2C_Sharm_el-Sheij%2C_Egipto%2C_2022-03-26%2C_DD_13.jpg',
  'Crocodilefish': 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Pez_cocodrilo_%28Papilloculiceps_longiceps%29%2C_parque_nacional_Ras_Muhammad%2C_Egipto%2C_2022-03-27%2C_DD_71.jpg/960px-Pez_cocodrilo_%28Papilloculiceps_longiceps%29%2C_parque_nacional_Ras_Muhammad%2C_Egipto%2C_2022-03-27%2C_DD_71.jpg',
  'Emperor Angelfish': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Emperor_Angelfish%2C_Western_form_-_Pomacanthus_imperator_1.jpg/960px-Emperor_Angelfish%2C_Western_form_-_Pomacanthus_imperator_1.jpg',
  'Picasso Triggerfish': 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Pez_ballesta_picasso_ar%C3%A1bigo_%28Rhinecanthus_assasi%29%2C_mar_Rojo%2C_Egipto%2C_2023-04-18%2C_DD_22.jpg/960px-Pez_ballesta_picasso_ar%C3%A1bigo_%28Rhinecanthus_assasi%29%2C_mar_Rojo%2C_Egipto%2C_2023-04-18%2C_DD_22.jpg',
  'Masked Pufferfish': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Pez_globo_%28Arothron_diadematus%29%2C_mar_Rojo%2C_Egipto%2C_2023-04-17%2C_DD_19.jpg/960px-Pez_globo_%28Arothron_diadematus%29%2C_mar_Rojo%2C_Egipto%2C_2023-04-17%2C_DD_19.jpg',
  'Sohal Surgeonfish': 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Acanthurus_sohal_334315485.jpg/960px-Acanthurus_sohal_334315485.jpg',
  'Coral Grouper': 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Cierva_coral_%28Cephalopholis_miniata%29%2C_mar_Rojo%2C_Egipto%2C_2023-04-15%2C_DD_08.jpg/960px-Cierva_coral_%28Cephalopholis_miniata%29%2C_mar_Rojo%2C_Egipto%2C_2023-04-15%2C_DD_08.jpg',
  'Longnose Hawkfish': 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Longnose_Hawkfish_at_Chole_Bay_-_Zanzibar.jpeg/960px-Longnose_Hawkfish_at_Chole_Bay_-_Zanzibar.jpeg',
  'Cleaner Wrasse': 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/L%C3%A1brido_limpiador_com%C3%BAn_%28Labroides_dimidiatus%29%2C_mar_Rojo%2C_Egipto%2C_2023-04-17%2C_DD_90.jpg/960px-L%C3%A1brido_limpiador_com%C3%BAn_%28Labroides_dimidiatus%29%2C_mar_Rojo%2C_Egipto%2C_2023-04-17%2C_DD_90.jpg',
  'Exquisite Butterflyfish': 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Bep_chaetodon_austriacus_edit.jpg/960px-Bep_chaetodon_austriacus_edit.jpg',
  'Yellowtail Tang': 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Zebrasoma_xanthurum2.JPG/960px-Zebrasoma_xanthurum2.JPG',
  'Porcupinefish': 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Pez_erizo_moteado_%28Diodon_hystrix%29%2C_Cabo_Pulmo%2C_Baja_California%2C_M%C3%A9xico%2C_2024-12-19%2C_DD_23.jpg/960px-Pez_erizo_moteado_%28Diodon_hystrix%29%2C_Cabo_Pulmo%2C_Baja_California%2C_M%C3%A9xico%2C_2024-12-19%2C_DD_23.jpg',
  'Whitetip Reef Shark': 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Carcharhinus_albimarginatus-shark.jpg/960px-Carcharhinus_albimarginatus-shark.jpg',
  'Whale Shark': 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Similan_Dive_Center_-_great_whale_shark.jpg/960px-Similan_Dive_Center_-_great_whale_shark.jpg',
  'Scalloped Hammerhead': 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Scalloped_Hammerhead_Shark_Sphyrna_Lewini_%28226845659%29.jpeg/960px-Scalloped_Hammerhead_Shark_Sphyrna_Lewini_%28226845659%29.jpeg',
  'Blue-spotted Ribbontail Ray': 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Raya_de_arrecife_%28Taeniura_lymma%29%2C_mar_Rojo%2C_Egipto%2C_2023-04-14%2C_DD_64.jpg/960px-Raya_de_arrecife_%28Taeniura_lymma%29%2C_mar_Rojo%2C_Egipto%2C_2023-04-14%2C_DD_64.jpg',
  'Spotted Eagle Ray': 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Eagle_Ray_Turks_and_Caicos_Dec_15_2006.JPG/960px-Eagle_Ray_Turks_and_Caicos_Dec_15_2006.JPG',
  'Grey Reef Shark': 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Corl0207_%2828225976491%29.jpg/960px-Corl0207_%2828225976491%29.jpg',
  'Reef Manta Ray': 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Dharavandhoo_Thila_-_Manata_Black_Pearl.JPG/960px-Dharavandhoo_Thila_-_Manata_Black_Pearl.JPG',
  'Panther Electric Ray': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Torpedo_panthera.jpg/960px-Torpedo_panthera.jpg',
  'Oceanic Whitetip Shark': 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Oceanic_Whitetip_Shark_%28cropped%29.jpg/960px-Oceanic_Whitetip_Shark_%28cropped%29.jpg',
  'Blacktip Reef Shark': 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Blacktip_reef_shark_%28Carcharhinus_melanopterus%29_Moorea_5.jpg/960px-Blacktip_reef_shark_%28Carcharhinus_melanopterus%29_Moorea_5.jpg',
  'Giant Moray Eel': 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Moray_eel_komodo.jpg/960px-Moray_eel_komodo.jpg',
  'Spotted Garden Eel': 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Heteroconger_hassi_1.JPG/960px-Heteroconger_hassi_1.JPG',
  'Great Barracuda': 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Barracuda_laban.jpg/960px-Barracuda_laban.jpg',
  'Titan Triggerfish': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Titan_Triggerfish_imported_from_iNaturalist_photo_324702096_on_3_November_2024_%28edit%29.jpg/960px-Titan_Triggerfish_imported_from_iNaturalist_photo_324702096_on_3_November_2024_%28edit%29.jpg',
  'Snowflake Moray': 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Snowflake_moray_in_Kona.jpg/960px-Snowflake_moray_in_Kona.jpg',
  'Tasseled Scorpionfish': 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Scorpionfish_Nick_Hobgood.jpg/700px-Scorpionfish_Nick_Hobgood.jpg',
  'Reef Octopus': 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Octopus_cyanea_Maldives.JPG/960px-Octopus_cyanea_Maldives.JPG',
  'Spanish Dancer': 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Spanish_dancer_Dahab.jpg/960px-Spanish_dancer_Dahab.jpg',
  'Giant Clam': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Almeja_gigante_%28Tridacna_maxima%29%2C_Temple%2C_Sharm_el-Sheij%2C_Egipto%2C_2022-03-26%2C_DD_33.jpg/960px-Almeja_gigante_%28Tridacna_maxima%29%2C_Temple%2C_Sharm_el-Sheij%2C_Egipto%2C_2022-03-26%2C_DD_33.jpg',
  'Crown of Thorns Starfish': 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/CrownofThornsStarfish_Fiji_2005-10-12.jpg/960px-CrownofThornsStarfish_Fiji_2005-10-12.jpg',
  'Feather Star': 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Crinoid_on_the_reef_of_Batu_Moncho_Island.JPG/960px-Crinoid_on_the_reef_of_Batu_Moncho_Island.JPG',
  'Peacock Mantis Shrimp': 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Odontodactylus_scyllarus_R%C3%A9union.jpg/960px-Odontodactylus_scyllarus_R%C3%A9union.jpg',
  'Banded Coral Shrimp': 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Boxer_shrimp_at_Batu_Moncho.JPG/960px-Boxer_shrimp_at_Batu_Moncho.JPG',
  'Long-spined Sea Urchin': 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Diadema_setosum_Oman.JPG/960px-Diadema_setosum_Oman.JPG',
  'Pyjama Chromodoris': 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/PikiWiki_Israel_37509_Nudibranch_on_sponge.jpg/960px-PikiWiki_Israel_37509_Nudibranch_on_sponge.jpg',
  'Sea Cucumber': 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Holothuroidea_orders_collage.png/960px-Holothuroidea_orders_collage.png',
  'Green Sea Turtle': 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Green_sea_turtle_%28Chelonia_mydas%29_Moorea.jpg/960px-Green_sea_turtle_%28Chelonia_mydas%29_Moorea.jpg',
  'Hawksbill Sea Turtle': 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Eretmochelys-imbricata-K%C3%A9lonia-2.JPG/960px-Eretmochelys-imbricata-K%C3%A9lonia-2.JPG',
  'Bottlenose Dolphin': 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Tursiops_truncatus_01.jpg/960px-Tursiops_truncatus_01.jpg',
  'Spinner Dolphin': 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/A_spinner_dolphin_in_the_Red_Sea.jpg/960px-A_spinner_dolphin_in_the_Red_Sea.jpg',
  'Dugong': 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Dugong.JPG/960px-Dugong.JPG'
};

// ============================================================
// DIVE SITES — 12 entries
// ============================================================

const diveSites = [
  {
    name: 'Ras Mohammed National Park',
    type: 'Wall & Reef',
    icon: '🏛️',
    depth: '5–40m',
    level: 'All levels',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Ras_Mohammed_coral_reefs.jpg/960px-Ras_Mohammed_coral_reefs.jpg',
    desc: 'Egypt\'s first national marine park and the crown jewel of Red Sea diving, where the Gulf of Suez meets the Gulf of Aqaba at the southern tip of the Sinai Peninsula. Its sheer walls plunge hundreds of metres into the deep blue, attracting schooling pelagics, reef sharks, and clouds of anthias in some of the most fish-dense waters on Earth.',
    highlights: ['Vertical walls dropping 700m', 'Pristine coral gardens', 'Pelagic species galore'],
    creatures: ['Napoleon Wrasse', 'Lyretail Anthias', 'Whitetip Reef Shark', 'Grey Reef Shark', 'Great Barracuda', 'Giant Moray Eel', 'Coral Grouper', 'Fire Coral'],
    mapX: 395,
    mapY: 460
  },
  {
    name: 'Shark & Yolanda Reef',
    type: 'Reef & Wreck',
    icon: '🦈',
    depth: '5–35m',
    level: 'Intermediate',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Pez_%C3%A1ngel_real_%28Pygoplites_diacanthus%29%2C_parque_nacional_Ras_Muhammad%2C_Egipto%2C_2022-03-26%2C_DD_155.jpg/960px-Pez_%C3%A1ngel_real_%28Pygoplites_diacanthus%29%2C_parque_nacional_Ras_Muhammad%2C_Egipto%2C_2022-03-26%2C_DD_155.jpg',
    desc: 'Two legendary dive sites in one, connected by a saddle at the very tip of Ras Mohammed. Shark Reef features a dramatic vertical wall patrolled by grey reef sharks and Napoleon wrasses, while Yolanda Reef is strewn with the surreal cargo of a 1980s freighter — porcelain toilets and bathtubs now encrusted with coral among schools of snapper.',
    highlights: ['Shark Reef\'s dramatic drop-off', 'Yolanda wreck cargo — toilets and bathtubs on the reef', 'Schools of barracuda and jacks'],
    creatures: ['Napoleon Wrasse', 'Titan Triggerfish', 'Whitetip Reef Shark', 'Giant Moray Eel', 'Lyretail Anthias', 'Great Barracuda', 'Crown of Thorns Starfish'],
    mapX: 375,
    mapY: 448
  },
  {
    name: 'SS Thistlegorm',
    type: 'Wreck',
    icon: '🚢',
    depth: '16–32m',
    level: 'Intermediate',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Thistlegorm_train_parts_minus_red_edit.jpg/960px-Thistlegorm_train_parts_minus_red_edit.jpg',
    desc: 'A WWII British transport ship sunk by German bombers in 1941. Packed with wartime cargo: motorbikes, trucks, rifles, and locomotives — all encrusted with coral and teeming with fish.',
    highlights: ['BSA motorbikes still on the deck', 'Bedford trucks in the holds', 'Train locomotives on the sea floor', 'Massive resident groupers'],
    creatures: ['Coral Grouper', 'Porcupinefish', 'Common Lionfish', 'Crocodilefish', 'Great Barracuda', 'Giant Moray Eel'],
    mapX: 200,
    mapY: 260
  },
  {
    name: 'Jackson Reef',
    type: 'Reef & Wall',
    icon: '🌊',
    depth: '5–60m+',
    level: 'Advanced',
    image: 'https://upload.wikimedia.org/wikipedia/commons/e/e4/JacksonReefLara.jpg',
    desc: 'The northernmost and most spectacular of the four reefs in the Strait of Tiran, marked by the rusting hulk of the cargo ship Lara on its reef flat. Strong currents sweep nutrients along its walls, attracting schools of hammerhead sharks, eagle rays, and large pelagics in one of the Red Sea\'s most thrilling drift dives.',
    highlights: ['Spectacular walls with gorgonian fans', 'Regular hammerhead sightings', 'Strong currents attract pelagics'],
    creatures: ['Scalloped Hammerhead', 'Grey Reef Shark', 'Soft Tree Coral', 'Sea Fan', 'Spotted Eagle Ray', 'Napoleon Wrasse', 'Lyretail Anthias'],
    mapX: 690,
    mapY: 120
  },
  {
    name: 'Thomas Reef',
    type: 'Wall',
    icon: '🧱',
    depth: '5–40m',
    level: 'Advanced',
    image: 'https://upload.wikimedia.org/wikipedia/commons/7/74/ThomasReefCorals.jpg',
    desc: 'The smallest of the Tiran reefs but arguably the most beautiful, with sheer walls draped in kaleidoscopic soft corals, sea fans, and overhangs that create a psychedelic underwater landscape. Currents can be challenging, but the reward is some of the densest and most colourful coral growth in the entire Strait of Tiran.',
    highlights: ['Sheer walls covered in soft corals', 'Overhangs and small caves', 'Beautiful sea fan gardens'],
    creatures: ['Soft Tree Coral', 'Sea Fan', 'Giant Moray Eel', 'Feather Star', 'Royal Angelfish', 'Red Sea Bannerfish'],
    mapX: 675,
    mapY: 145
  },
  {
    name: 'Gordon Reef',
    type: 'Reef',
    icon: '⚓',
    depth: '5–25m',
    level: 'Beginner',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Gordon_Reef-Lullia.jpg/960px-Gordon_Reef-Lullia.jpg',
    desc: 'The southernmost and most accessible reef in the Strait of Tiran, marked by a rusting cargo ship perched on its northern edge. Its sheltered sandy plateau and gentle coral garden make it an ideal introduction to Tiran\'s underwater world, with resident whitetip sharks often resting beneath coral heads.',
    highlights: ['Rusting shipwreck marks the north side', 'Sandy plateau coral garden', 'Whitetip sharks under coral heads'],
    creatures: ['Whitetip Reef Shark', 'Spotted Eagle Ray', 'Blue-spotted Ribbontail Ray', 'Brain Coral', 'Table Coral', 'Bluecheek Butterflyfish'],
    mapX: 650,
    mapY: 170
  },
  {
    name: 'The Tower',
    type: 'Shore Dive',
    icon: '🗼',
    depth: '0–60m+',
    level: 'All levels',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Coral_%28Acropora_hemprichii%29%2C_Ras_Katy%2C_Sharm_el-Sheij%2C_Egipto%2C_2022-03-26%2C_DD_108.jpg/960px-Coral_%28Acropora_hemprichii%29%2C_Ras_Katy%2C_Sharm_el-Sheij%2C_Egipto%2C_2022-03-26%2C_DD_108.jpg',
    desc: 'A legendary shore dive accessed by descending a steep metal staircase bolted into the cliff face, leading to one of the richest house reefs in the Sinai. The reef drops from a shallow coral garden into a dramatic wall teeming with nudibranchs, lionfish, scorpionfish, and the occasional Spanish dancer on night dives.',
    highlights: ['Accessed via cliff staircase', 'Rich house reef from shallow to deep', 'Nudibranchs and macro life'],
    creatures: ['Spanish Dancer', 'Pyjama Chromodoris', 'Red Sea Clownfish', 'Common Lionfish', 'Blue-spotted Ribbontail Ray', 'Crocodilefish', 'Banded Coral Shrimp'],
    mapX: 480,
    mapY: 365
  },
  {
    name: 'Shark Bay',
    type: 'Shore & Bay',
    icon: '🏖️',
    depth: '5–25m',
    level: 'Beginner',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/SharmElSheikhEgypt-SharksBay_byDanielCsorfoly.JPG/960px-SharmElSheikhEgypt-SharksBay_byDanielCsorfoly.JPG',
    desc: 'A sheltered, crescent-shaped bay famous for its resident population of green sea turtles that graze on seagrass and rest under coral ledges. The calm, shallow waters and sandy bottom dotted with coral heads make it perfect for beginners and snorkellers, while garden eel colonies and octopus hunting provide endless entertainment for experienced divers.',
    highlights: ['Resident green sea turtles', 'Garden eel colonies in sand', 'Relaxed long dives'],
    creatures: ['Green Sea Turtle', 'Spotted Garden Eel', 'Reef Octopus', 'Crocodilefish', 'Blue-spotted Ribbontail Ray', 'Red Sea Clownfish', 'Masked Pufferfish'],
    mapX: 535,
    mapY: 295
  },
  {
    name: 'Ras Nasrani',
    type: 'Reef & Drift',
    icon: '💨',
    depth: '5–30m',
    level: 'Intermediate',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/%D0%A0%D0%B0%D1%81-%D0%9D%D0%B0%D1%81%D1%80%D0%B0%D0%BD%D0%B8.jpg/960px-%D0%A0%D0%B0%D1%81-%D0%9D%D0%B0%D1%81%D1%80%D0%B0%D0%BD%D0%B8.jpg',
    desc: 'A beautiful reef at the entrance to the Gulf of Aqaba where gentle currents carry divers along coral-covered slopes bursting with reef fish. Enormous clouds of lyretail anthias hover above coral heads patrolled by territorial sohal surgeonfish and Picasso triggerfish, with occasional eagle rays cruising past in the blue.',
    highlights: ['Gentle current drifts', 'Anthias clouds over coral heads', 'Occasional eagle ray pass-bys'],
    creatures: ['Lyretail Anthias', 'Sohal Surgeonfish', 'Picasso Triggerfish', 'Table Coral', 'Fire Coral', 'Spotted Eagle Ray', 'Emperor Angelfish'],
    mapX: 600,
    mapY: 210
  },
  {
    name: 'Temple',
    type: 'Shore Dive',
    icon: '🏛️',
    depth: '5–40m',
    level: 'All levels',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/%D0%A0%D0%B8%D1%84%D1%8B_%D0%B1%D1%83%D1%85%D1%82%D1%8B_%D0%A8%D0%B0%D1%80%D0%BC-%D0%AD%D0%BB%D1%8C-%D0%9C%D0%B0%D0%B9%D1%8F.jpg/960px-%D0%A0%D0%B8%D1%84%D1%8B_%D0%B1%D1%83%D1%85%D1%82%D1%8B_%D0%A8%D0%B0%D1%80%D0%BC-%D0%AD%D0%BB%D1%8C-%D0%9C%D0%B0%D0%B9%D1%8F.jpg',
    desc: 'Named for the towering coral pillars near its entry point that resemble the columns of an ancient temple, this popular shore dive offers an exceptional mix of macro treasures and healthy hard coral. Giant clams with iridescent mantles dot the reef flat, while patient divers find nudibranchs, hawkfish, and octopuses hiding among the crevices.',
    highlights: ['Coral columns resembling temple pillars', 'Excellent macro and nudibranch diversity', 'Giant clams embedded in reef'],
    creatures: ['Giant Clam', 'Crocodilefish', 'Reef Octopus', 'Pyjama Chromodoris', 'Bluecheek Butterflyfish', 'Longnose Hawkfish', 'Cleaner Wrasse'],
    mapX: 515,
    mapY: 320
  },
  {
    name: 'Ras Um Sid',
    type: 'Reef',
    icon: '🌅',
    depth: '5–35m',
    level: 'Intermediate',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Gold_Beach_at_Ras_Um_Sid_Bay.jpg/960px-Gold_Beach_at_Ras_Um_Sid_Bay.jpg',
    desc: 'Home to one of the most photographed sea fans in the Red Sea — a massive gorgonian perched at 18 metres that has graced the covers of countless dive magazines. The reef plateau above is a vibrant patchwork of hard and soft corals, anemone fields buzzing with clownfish, and dense schools of reef fish against a backdrop of crystal-clear water.',
    highlights: ['Famous gorgonian fan at 18m', 'Beautiful reef plateau', 'Anemone city with clownfish'],
    creatures: ['Sea Fan', 'Red Sea Clownfish', 'Common Lionfish', 'Spanish Dancer', 'Sohal Surgeonfish', 'Exquisite Butterflyfish', 'Yellowtail Tang'],
    mapX: 450,
    mapY: 410
  },
  {
    name: 'Dunraven Wreck',
    type: 'Wreck',
    icon: '🏴‍☠️',
    depth: '18–28m',
    level: 'Intermediate',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Dunraven_interior_2017-04-22_14-26-24_Sinai-8046.jpg/960px-Dunraven_interior_2017-04-22_14-26-24_Sinai-8046.jpg',
    desc: 'The remains of a 19th-century British steamship that sank in 1876 after striking Sha\'ab Mahmoud reef, now lying upside down on the sandy bottom. The hull is encrusted with hard and soft corals, and the interior swarms with glassfish that create shimmering curtains of silver as divers swim through the accessible compartments.',
    highlights: ['19th-century cargo ship upside down', 'Glassfish swarm the interior', 'Coral-encrusted hull'],
    creatures: ['Coral Grouper', 'Common Lionfish', 'Porcupinefish', 'Giant Moray Eel', 'Feather Star', 'Banded Coral Shrimp'],
    mapX: 330,
    mapY: 430
  }
];

// ============================================================
// Attach image URLs to creature entries
// ============================================================

creatures.forEach(c => { c.image = imageMap[c.name] || ''; });
