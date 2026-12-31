# Two ways of leaving room

## Rare · Donkey Kong Country (SNES, 1994)

Consider the [opening in the floor of Coral Capers](https://mario.wiki.gallery/images/4/4c/Coral_Capers_SNES.png). Two ledges stop short of touching. The marks on the floor *behind* them run diagonally, at a steeper angle than the streaks near the top of the water. A little repeated detail sets a second distance even at 256 × 224. Look under the green shelves in [the descent to the crate](https://mario.wiki.gallery/images/a/ab/Coral_Capers_SNES_2.png). The dark faces of the two shelves meet in a nearly black waist. At [the exit](https://www.mariowiki.com/File:Coral_Capers_SNES_6.png) the blue runs clean out of the frame.

[Clam City](https://mario.wiki.gallery/images/6/61/Clam_City_4.png) spends much less light on the blue. Try covering the bright moving subjects with a finger. How far out into the gap would the black outlines of the plants still read? Give the busiest part of Garden a neighbor this dark.

Stills from the Super Mario Wiki galleries for [Coral Capers](https://www.mariowiki.com/Coral_Capers) and [Clam City](https://www.mariowiki.com/Clam_City). Compare the little pitted forms in Nintendo’s [manual, printed p. 21, top](https://www.nintendo.co.jp/clvs/manuals/common/pdf/CLV-P-SAALE.pdf#page=20). In [ShiryuGL’s level capture](https://www.youtube.com/watch?v=yYaDJK1OX3k), watch the blue against a projecting ledge during a pause in travel. [A player’s account](https://superadventuresingaming.blogspot.com/2024/01/donkey-kong-country-snes.html) singles out the ripple. The implementation of that effect is an open question here.

## Blizzard · Vashj’ir, World of Warcraft: Cataclysm (2010)

Three stills from the [4Fansites Shimmering Expanse gallery](https://wow.4fansites.de/karte_vashjir_schimmernde_weiten.php#Screenshots).

- [2185 · tables](https://wow.4fansites.de/screenshots/original/2185.jpg). Start at the ochre rims in the foreground. Follow the same horizontal gesture back until the blue has taken nearly everything else away. The purple branching forms cut across several shelves at once.
- [2191 · columns](https://wow.4fansites.de/screenshots/original/2191.jpg). Look between the two nearest supports. The lintel farther back is still easy to place when the detail on its face is gone. The open water at left makes the depth of the interior much easier to judge.
- [2184 · entrance](https://wow.4fansites.de/screenshots/original/2184.jpg). Cover the bright bubbles. One continuous piece of pale ground goes from green to pearl to pink between the two rocks. See the [three readings of the sand](#the-sand-in-frame-2184).

Now [look down on the Abyssal Breach](https://wow.zamimg.com/uploads/screenshots/normal/377409-vashjir-the-abyssal-breach-in-the-abyssal-depths.jpg) (Wowhead screenshot 377409). The bright ring of blue ground gets the hole for free. Cut off the ring mentally. Is there still a drop? In A Precipice we can give the eye only one side of that rim.

These are observations of finished pictures. How much of the color traveled from one object to another in the game is unknown.

### The sand in frame 2184

Read the ground across the cave mouth in [the original JPEG](https://wow.4fansites.de/screenshots/original/2184.jpg).

| From left to right | Center in pixels | Red | Green | Blue |
| --- | --- | ---: | ---: | ---: |
| By the green rock | 530, 820 | 90 | 127 | 115 |
| Short of the middle | 860, 820 | 123 | 137 | 140 |
| By the pink rock | 1350, 820 | 150 | 140 | 142 |

Each reading is the median of each encoded channel in a 41 × 41 square centered on the given pixel. Start at (0, 0) at top left of the 1920 × 1030 JPEG. Decoded with libjpeg-turbo 3.2.2, eight bits per channel, no resize. Source SHA-256 on 30 December 2026 was `6db94b9707a5896798a9a55e340c4d6804cd10e52aac7e5c4ab42aa85d034345`.

Red changes by sixty counts while green changes by thirteen. All three patches belong to one floor. These are picture values. They cannot tell us whether light bounced off a rock.

[Lighting’s pink rock test](../preproduction/lighting/#3--pink-rock)
compares one patch with and without reflected light. The differences
between places in this reference give us no target for that change.
