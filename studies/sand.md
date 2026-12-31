# What color is the sand?

Open [Vashj’ir, Shimmering Expanse, frame 2184](https://wow.4fansites.de/screenshots/original/2184.jpg) in the [4Fansites gallery](https://wow.4fansites.de/karte_vashjir_schimmernde_weiten.php#Screenshots). Look at the uninterrupted stretch of ground across the cave mouth. The middle seems pale enough to send a shadow across.

| From left to right | Center in pixels | Red | Green | Blue |
| --- | --- | ---: | ---: | ---: |
| By the green rock | 530, 820 | 90 | 127 | 115 |
| Short of the middle | 860, 820 | 123 | 137 | 140 |
| By the pink rock | 1350, 820 | 150 | 140 | 142 |

Each reading is the median of each encoded channel in a 41 × 41 square centered on the given pixel. Start at (0, 0) at top left of the 1920 × 1030 JPEG. Decoded with libjpeg-turbo 3.2.2, eight bits per channel, no resize. Source SHA-256 on 30 December 2026 was `6db94b9707a5896798a9a55e340c4d6804cd10e52aac7e5c4ab42aa85d034345`.

Red changes by sixty counts while green changes by thirteen. All three patches belong to one floor. These are picture values. They cannot tell us whether light bounced off a rock.

For Garden I would like to see the patch twice with the same sun and water. First let the neighboring pink table return light to the sand, then have it absorb that share instead. Keep its shadow and its appearance to the camera fixed for this deliberately artificial control. Would we miss the pink before we could point to the part of the floor that lost it?

## A first pair

In [Lighting's two prints](../preproduction/lighting/#3--pink-rock) the
same spot on a pale painting reads 144 164 169 with the pink reflection
and 140 163 168 without it. Try the switch on the
[bench](../preproduction/lighting/plates/bench.html) under **Pink rock**.
I would have a hard time picking them out of a lineup. The readings
above compare different places in somebody else's picture. They set
no target for this one.
