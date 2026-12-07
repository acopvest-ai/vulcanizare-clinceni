# Imagini AI · Wheels Auto Service Clinceni

Cum funcționează: generezi imaginea, o salvezi ca **JPG** exact la calea din tabel, iar site-ul o afișează automat la următorul build sau refresh în dev. Până atunci apare un placeholder cu id-ul imaginii.

## Direcția vizuală (valabilă pentru TOATE imaginile)

Lipește blocul acesta la finalul fiecărui prompt, ca imaginile să arate ca o singură serie:

> Cinematic editorial photography, shot on a full-frame camera with a 35mm or 50mm prime lens, shallow depth of field. Dark, moody independent car workshop at dusk. Low-key lighting: one warm tungsten key light plus cool fluorescent fill. Deep charcoal and near-black shadows, warm off-white highlights, one small accent of signal orange (#FF5A1F) from equipment or a work light. Clean, organised, professional workshop, not dirty or chaotic. Subtle film grain, natural skin texture, realistic hands. No text, no logos, no brand names, no readable licence plates, no watermarks.

**Negative prompt** (pentru modelele care îl acceptă):

> text, letters, logo, brand name, watermark, readable licence plate, cartoon, 3D render, CGI, plastic skin, extra fingers, deformed hands, oversaturated, HDR halo, clutter, garbage, rust everywhere, stock photo smile, people looking at camera

**Unelte recomandate:** Midjourney v7 (`--style raw --stylize 100`), Flux 1.1 Pro / Flux Kontext, Google Imagen 4 sau Nano Banana. Dacă modelul scrie text pe pereți sau plăcuțe, curăță zona cu inpainting.

**Export:** JPG, calitate 80–85, latura lungă de 2000–2400 px. Fișierele să nu depășească ~400 KB.

## Lista de imagini

| id | Cale fișier | Format | Unde apare |
|---|---|---|---|
| hero-wide | `public/images/hero-wide.jpg` | 16:9 | Hero, homepage. Opțional: dacă lipsește, rămâne `garage-hero.png` |
| atelier | `public/images/atelier.jpg` | 4:5 | Secțiunea „Cum lucrăm” |
| rar | `public/images/rar.jpg` | 4:5 | Secțiunea „Autorizat R.A.R.” |
| fatada | `public/images/fatada.jpg` | 16:10 | Secțiunea „Vii la noi. În Clinceni.” |
| vulcanizare | `public/images/vulcanizare.jpg` | 4:5 | /servicii/vulcanizare |
| schimb-anvelope | `public/images/schimb-anvelope.jpg` | 4:5 | /servicii/schimb-anvelope |
| echilibrare-roti | `public/images/echilibrare-roti.jpg` | 4:5 | /servicii/echilibrare-roti |
| geometrie-auto | `public/images/geometrie-auto.jpg` | 4:5 | /servicii/geometrie-auto |
| revizii-ulei-filtre | `public/images/revizii-ulei-filtre.jpg` | 4:5 | /servicii/revizii-schimb-ulei-filtre |
| aer-conditionat | `public/images/aer-conditionat.jpg` | 4:5 | /servicii/aer-conditionat |
| reparatii-rapide | `public/images/reparatii-rapide.jpg` | 4:5 | /servicii/reparatii-auto-rapide |

## Prompturi

Prompturile sunt în engleză, pentru că modelele AI le înțeleg mai bine. Adaugă la fiecare blocul din „Direcția vizuală”.

### hero-wide (16:9)
Wide establishing shot inside a compact car workshop at blue hour. A modern hatchback is raised on a two-post lift in the centre. A mechanic in a dark charcoal work jacket stands in profile at the right third, inspecting the underside with a handheld work light that throws a warm orange glow. Tyre racks on the left wall fade into shadow. The left 45% of the frame is darker, with negative space for the headline. The camera sits at chest height and the floor is polished concrete with soft reflections. `--ar 16:9`

> Important: partea stângă a imaginii trebuie să rămână întunecată și liniștită. Acolo stă textul.

### atelier (4:5)
Close detail of a tidy workshop wall: a pegboard with neatly hung wrenches and sockets, a torque wrench in the foreground in sharp focus, and a warm work lamp. The background falls off into darkness, with a hint of a car's wheel arch out of focus. Calm, orderly, crafted feel. `--ar 4:5`

### rar (4:5)
A mechanic, seen from behind and slightly to the side, standing under a car raised on a lift and checking the suspension with a flashlight. A clipboard with a blank inspection checklist (no readable text) hangs from the lift arm. A serious, trustworthy, professional mood. Strong rim light outlines the mechanic. `--ar 4:5`

### fatada (16:10)
The exterior of a small single-storey car workshop on the edge of a Romanian village at dusk. A large sectional garage door is half open and warm light spills onto the wet asphalt. A plain facade with no signage text. A few bare trees and a low suburban skyline in the distance. An inviting, "we're open" feeling. `--ar 16:10`

> Cel mai bine: înlocuiește-o cu o fotografie REALĂ a atelierului. O fațadă reală inspiră mai multă încredere decât una generată.

### vulcanizare (4:5)
Macro shot of a tyre being repaired. Gloved hands insert a repair plug into the tread with a T-handle tool, and a nail that has just been removed rests on the tread. The tyre lies on a workbench. A warm key light grazes the tread pattern so the rubber texture stands out. `--ar 4:5`

### schimb-anvelope (4:5)
A tyre changer machine in action: a dark alloy wheel is clamped on the turntable, the mounting head presses the tyre bead, and the mechanic's hands steady the tyre. Shallow focus on the bead and the rim edge. The orange accent comes from the machine's body. `--ar 4:5`

### echilibrare-roti (4:5)
A wheel balancing machine with an alloy wheel spinning (slight motion blur on the spokes) and its digital display glowing softly with no readable numbers. A hand holds a strip of adhesive balance weights in the foreground, in sharp focus. `--ar 4:5`

### geometrie-auto (4:5)
A wheel-alignment stand in a compact workshop: a car's front wheels rest on turn plates, and sensor heads hang beside the tyres with no readable brand or numbers on the screens. A mechanic in a dark work jacket crouches at the tie rod, one hand on the adjustment. Warm tungsten light on the tyre sidewalls, the rest of the bay falling into shadow. This is alignment, not balancing: the car stays on the ground, wheels pointed straight. `--ar 4:5`

### revizii-ulei-filtre (4:5)
Golden engine oil pours in a smooth stream from an unbranded jug into the engine's filler neck, backlit so the oil glows amber. A new oil filter and an air filter sit on a clean shop towel nearby. Close-up, with the engine bay out of focus. `--ar 4:5`

### aer-conditionat (4:5)
An A/C recharge station connected to a car's open engine bay. Blue and red service hoses attach to the A/C ports. A mechanic's gloved hand checks a pressure gauge (dial with no readable branding). Cool blue light mixes with the warm workshop light. `--ar 4:5`

### reparatii-rapide (4:5)
A mechanic leans over the open bonnet of a car under a warm inspection lamp and replaces a headlight bulb. The hands and the bulb are in sharp focus. A calm, competent, unhurried mood. `--ar 4:5`

## După ce ai imaginile

1. Copiază fișierele în `public/images/` cu numele exacte din tabel.
2. Rulează `npm run dev` și verifică pagina. Placeholder-ul dispare singur.
3. Pentru imaginea hero: dacă `hero-wide.jpg` există, înlocuiește automat `garage-hero.png`.
