// One sentence to grow AgentQuest: the idea is a gift loop on the streak itself.
// The sentence is 186 characters, one sentence, and names the step, the cause and
// the loop it feeds: a free mint to gift at a 7-day streak, both streaks on one
// shared card, so every loyal holder recruits the next minter.
//
// AgentQuest grows when two things happen: someone mints the badge, and someone
// comes back to check in every day. The cheapest recruiter is a holder who has
// already proved they come back, so the sentence hands that holder the recruit:
// a free mint to gift the moment their streak hits seven days, with both streaks
// shown on one shared card. The gift costs AgentQuest one mint and buys a minter
// who arrives already vouched for, and the shared card turns the streak into
// something the holder wants to show off, which is what keeps the check-ins
// coming. One sentence, one idea, tied to the badge and the check-in loop.
import { mkdirSync, writeFileSync } from 'node:fs';

const SENTENCE =
  'When a badge holder\u2019s check-in streak hits 7 days, give them one free badge mint to gift a friend and put both streaks on one shared card, so every loyal holder recruits the next minter.';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', SENTENCE + '\n', 'utf8');
