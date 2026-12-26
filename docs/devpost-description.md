# Devpost description

## Inspiration
Many websites are hard or impossible to use with a screen reader: a button is announced only as
"button", a picture as "image". According to the
[WebAIM Million 2026](https://webaim.org/projects/million/), 95.9% of the top one million home pages
have detectable WCAG failures. Most tools list these problems and leave the work to developers.
We wanted to close that gap.

## Who it is for
Developers, small web teams and agencies who build sites and have no time or accessibility expert to fix
them one issue at a time. The people who benefit are their visitors who use a screen reader: the World
Health Organization counts at least 2.2 billion people with a near or distance vision impairment.

## What it does
AccessFix is an AI agent that finds accessibility issues on a running website, fixes them in the
source code, verifies every fix and opens a GitHub pull request for a person to review.

- Fixes seven types of issue: missing image descriptions, unnamed buttons, links, form fields and
  dropdowns, and missing page language and title
- Shows what a screen reader gets from each element, before and after
- Runs from a local web page or from the command line: searching is free, and the page shows how many
  AI calls the fixes need before you start
- Crawls a whole site and fixes all its pages in one run
- Produces a visual report with scores, screenshots and code changes
- Fails a pull request that introduces new accessibility problems

Color contrast and other findings are reported, not changed.

## How we built it
TypeScript and Node. Playwright, axe-core and Lighthouse scan the site; a small Vite plugin maps each
element to its source line; Claude writes the fix, looking at a screenshot for images. Finding and
verifying problems uses no AI, so the check never relies on the model's own opinion.
The web page runs on the developer's computer, next to the source code, and starts the same agent as the
command line. We test the page and the report with axe too.
We developed the project with Claude Code.

**Experiment: a small local model.** We also fine-tuned Qwen3.5-2B (LoRA, 659 examples, mostly synthetic) to
write the fixes without a cloud API. In our tests the base model fixed 0 of 38 issues on the demo shop, and the
fine-tuned one 38 of 38. The count is 38 instead of 37 because this version also fixes the color contrast problem.
The demo shop was part of the training data, and we added examples after seeing errors on our second site, so these
numbers do not measure unseen sites. It is not part of the main version yet.
Model and results: https://github.com/neverwinter6/accessfix-localmodel

## Real-world impact
Fixes land in the source code, so they stay after the next deploy, and each one reaches every page that
uses that component: on our demo shop, 14 edits solved 37 issues. A person reviews the pull request before
anything is merged. Automatic checks cannot find every accessibility problem, so AccessFix is a first
step and does not replace testing with real users.

## Built during the hackathon
All the code was written during ForgeHacks, starting on December 20, 2026.

## Challenges
Mapping what the browser shows back to the code; telling identical elements apart; not mistaking a
broken page for a fixed one; restoring the source files even when a run is interrupted.

## Accomplishments
On our three-page demo shop, with the real model, AccessFix fixed and verified 37 of 37 issues with 14
code edits, for about 8 cents, and raised the Lighthouse accessibility score from 60 to 96. On a second,
plain HTML site it fixed 9 of 9 and went from 66 to 100.

## What we learned
An automatic fix is only useful if it is verified, and passing a check is not the same as being
helpful: our first page title was just "Home" until we gave the model the page content.

## What's next
More issue types, support for more frameworks, a Shopify app for store owners, and turning our
experimental Chrome extension, which already verifies its fixes on the open page, into a full companion.

## Business model
Free and open source for individual developers; a paid hosted service that checks every pull request
for teams and agencies; later, a Shopify app for store owners.
