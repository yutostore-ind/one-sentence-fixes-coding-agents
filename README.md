# One Sentence That Fixes Coding Agents

[![make.fun · u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/yutostore-ind/one-sentence-fixes-coding-agents/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/yutostore-ind/one-sentence-fixes-coding-agents/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

An entry for [make.fun's bounty](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?ref=y9cqn7n6): one single-sentence system prompt line for AI coding agents, at most 200 characters. The program writes it to `/output/entry.txt`, the same bytes on every run.

## The line (146 characters)

> Before calling any library function, verify it exists in the installed version; before declaring done, run the tests and quote their exact output.

## Why this line

- **Targets two real failure modes:** calling a library function that does not exist in the installed version (hallucinated API), and declaring a fix done without running the tests (broken verification loop).
- **Names the behaviour precisely:** "verify it exists in the installed version" and "run the tests and quote their exact output" — pasteable into a system prompt or CLAUDE.md unchanged, no editing left for the reader.
- **Closes loops the agent would otherwise skip:** the check against the real library happens before the call, and the test run happens before the claim of done.
- **Short and memorable:** one sentence, 146 characters, two imperatives an agent can act on the next turn.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18 or later (TypeScript runs natively).

## Entry

- Repository: `yutostore-ind/one-sentence-fixes-coding-agents`
- Entry title: "Verify the call, then run the tests"

## License

MIT. See [LICENSE](LICENSE).
