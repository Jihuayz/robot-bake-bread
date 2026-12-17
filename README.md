# Robot Bake Bread

[![make.fun · u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)
[![rank](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/Jihuayz/robot-bake-bread/rank.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)
[![reward](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/Jihuayz/robot-bake-bread/reward.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)

A tiny, flour-dusted kitchen robot proudly holds a hilariously lopsided sourdough loaf bigger than its head — chef hat slipping, one arm straining, the other giving a triumphant thumbs-up. `main.ts` validates the bundled `entry.png` against the gate (whole PNG/JPEG, exactly 1024x1024, at most 1 MiB) and copies it to the output directory.

## Run

Requires Node 22+ (standard library only, no dependencies, no network):

```sh
OUTPUT_DIR=/tmp/out-robot-bake-bread node main.ts  # writes /tmp/out-robot-bake-bread/entry.png
```

The output directory defaults to `$OUTPUT_DIR`, then `$MAKEFUN_OUTPUT_DIR`, then `/output`.

## License

MIT — see [LICENSE](LICENSE).
