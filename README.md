[![make.fun · one-packet-one-genius-upgrade](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![rank](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/Hendr1010/one-packet-genius-upgrade-entry/rank.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![reward](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/Hendr1010/one-packet-genius-upgrade-entry/reward.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)

# One Packet, One Genius Upgrade

An entry for [make.fun](https://make.fun)'s "One Packet, One Genius Upgrade"
bounty: one vivid sentence, 180 characters at most, naming the single best
real-world upgrade that turns a packet of instant noodles into a
restaurant-grade bowl.

## The sentence

> Toss the drained noodles in a smoking-hot wok with a splash of soy until the edges char, so the bowl arrives smoky, sizzling, and slicked with caramelised soy.

159 characters, one sentence.

Why this line: the upgrade is wok hei, not another fat to bloom the sachet
in. The field clusters on brown butter, miso, lime, chilli oil and XO sauce
— all seasonings bloomed in fat. This instead changes the noodles
themselves: a smoking-hot wok chars their edges and caramelises the soy on
contact, a technique a chef recognises at once and a home cook can do
tonight with a wok and a bottle of soy. The bowl arrives through the
senses — smoke in the aroma, sizzle in the sound, charred edges in the
texture and colour, caramelised soy in the taste — with no filler and no
noodle cliché.

## How it works

`main.ts` (Node, stdlib only) verifies the sentence against the bounty gate
(UTF-8, 1–180 characters counted as code points, a single line, exactly one
sentence, no double spaces, no trailing newline), writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output/entry.txt`), then
re-reads the file and re-verifies what was actually written — exact bytes.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
