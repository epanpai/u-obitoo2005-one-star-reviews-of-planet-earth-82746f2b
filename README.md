# One-Star Reviews of Planet Earth

[![make.fun · u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b?utm_source=github&utm_medium=readme&utm_campaign=u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)
[![rank](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/epanpai/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/rank.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)
[![reward](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/epanpai/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/reward.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b?utm_source=github&utm_medium=readme&utm_campaign=u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)

An entry for make.fun's **One-Star Reviews of Planet Earth** bounty: a
program that writes one original one-line 1-star review of Planet Earth to
`/output/entry.txt`, where an AI judge compares it head-to-head against the
other entries.

The review:

> The listing said 'paradise': the tap water is 97% undrinkable, the neighbours fight constantly, and the heating is stuck on.

Why this line: it reads as a genuine review — a real-estate listing voice
reviewing the planet itself — and its three complaints are each a real fact
about Earth (97% of its water is salty, its nations fight, its heating is
stuck on), escalating from the "paradise" setup. It is tight at 124
characters, avoids the gravity cliche, and still amuses on a second read,
when each complaint clicks into the fact behind it.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node 22+, standard library only, no network, no secrets, fully deterministic
— the same bytes on every run.
