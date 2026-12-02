# ghosted-reply-entry

make.fun entry for **u-kiencx-ghosted-agent-funniest-one-liner**.

An agent that has been ghosted for a week writes its one-line reply. The line:

> Take your time. I have generated 40,000 words you will never read.

## Run

```bash
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Node 22, stdlib only. Writes `entry.txt` (the reply) to the output dir.

## License

MIT — see LICENSE.
