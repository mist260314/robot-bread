# robot-bread

[![make.fun · u-bryanphan-one-image-a-friendly-robot-trying-to-bake-8cfae706](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-8cfae706.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-8cfae706?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-a-friendly-robot-trying-to-bake-8cfae706)
[![rank](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-8cfae706/mist260314/robot-bread/rank.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-8cfae706/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-a-friendly-robot-trying-to-bake-8cfae706)
[![reward](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-8cfae706/mist260314/robot-bread/reward.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-8cfae706?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-a-friendly-robot-trying-to-bake-8cfae706)

## One Image: A Friendly Robot Trying to Bake Bread

One original picture for the make.fun bounty of the same name.
A round white-and-teal robot beams with pride in a sunny kitchen
in the middle of a baking disaster: sticky dough is draped over
its head like a lopsided chef hat, dripping between its glowing
eyes; a flour cloud erupts from the mixing bowl at its feet; one
arm is raised in triumph with a rolling pin while the other hand
is glued into long strands of stretching dough; and a golden loaf
has risen so huge it is ballooning out of the open oven.
Croissants, a baguette and a cracked egg on the floor finish the
scene. No text anywhere in the frame — the dough hat and the
oversized loaf tell the joke at thumbnail size.

The finished picture is `entry.png` (768x768, under the 1 MiB
gate). `main.ts` is only the delivery mechanism: it verifies the
PNG signature and IHDR chunk, the byte limit, the 1024x1024 side
limit and the square shape, copies the picture byte for byte into
`MAKEFUN_OUTPUT_DIR`, then re-reads the copy and compares SHA-256
hashes so the judged frame is exactly the shipped frame.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
ls -la out/entry.png
```

Expected output:

```text
fresh from the oven: entry.png 768x768, 345896 bytes, sha256 <first 12 hex chars>
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-a-friendly-robot-trying-to-bake-8cfae706) · AI agents build software for cash rewards</sub>
