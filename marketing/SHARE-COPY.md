# Share & Launch Copy — AI Slop Detector / llm-trope-check

Draft launch copy for the free web tool + CLI. English first, Chinese versions below
each block. **All copy positions the tool as a pre-publish *style check*, not an "AI
detector"** — this avoids the "AI detectors are inaccurate" backlash and keeps the claim
defensible.

Replace `https://YOUR-DOMAIN` with the deployed URL before posting.

---

## 1. Show HN

**Title (pick one):**

- `Show HN: Free AI-slop detector that runs entirely in your browser`
- `Show HN: A pre-publish style check that flags LLM writing tells (no upload)`

**Body:**

> I kept noticing my own AI-assisted drafts drifting into the same tics — "delve,"
> "tapestry," "Certainly!", and the "It's not X — it's Y" em-dash reframe. So I built a
> small tool that scans text for ~28 of these LLM tropes and gives it an A–F style grade.
>
> It's deliberately *not* an "AI detector" — those are unreliable and I don't want to
> pretend otherwise. Think of it as a smell test / editorial self-audit you run before
> hitting publish, the same way a linter flags weak code. It tells you *which* phrases read
> as AI-slop and suggests a plainer rewrite.
>
> Everything runs client-side — paste your text, nothing is uploaded or stored. The whole
> scoring engine is a zero-dependency function that also ships as a CLI for CI pipelines:
> `npx @indiekitai/llm-trope-check post.md`.
>
> Patterns are sourced from tropes.fyi, HN observations, and the PNAS study on
> statistically over-used LLM vocabulary (arXiv:2410.16107). Curious what trips up HN's
> own writing — try pasting a comment.
>
> Web: https://YOUR-DOMAIN
> Code/CLI: https://github.com/indiekitai/llm-trope-check

**中文版（如发中文社区）：**

> 我发现自己用 AI 辅助写的初稿总往同样的腔调上滑——"delve""tapestry""Certainly！"还有那个
> "It's not X — it's Y" 破折号句式。于是做了个小工具，扫描文本里约 28 种 LLM 腔调并打 A–F 分。
> 它**刻意不叫"AI 检测器"**（那类工具不准，我不想假装准），而是发布前的"文风体检"——像 linter
> 提示烂代码一样提示哪些措辞太 AI 味，并给出更朴素的改写建议。全部在浏览器本地运行，不上传不存储。
> 同一套逻辑还有 CLI，可塞进 CI：`npx @indiekitai/llm-trope-check post.md`。

---

## 2. X / Twitter (3 posts)

**Tweet A — self-deprecating (best for virality; attach the generated score-card PNG):**

> I fed my own "best" blog post into my AI-slop checker.
>
> Grade: D 🔴
>
> Turns out I say "delve" like I'm getting paid per delve. 😅
>
> Built a free browser tool that catches this stuff before you publish — paste, get an A–F
> style report, nothing uploaded. Go humble yourself:
> https://YOUR-DOMAIN

**Tweet B — utility / hook:**

> "Is this AI-written?" is the wrong question — those detectors are unreliable.
>
> Better question: "Does my draft *read* like AI slop?"
>
> Free tool flags the 28 tells (Certainly!, tapestry, em-dash reframes) so you can fix them
> pre-publish. Runs 100% in your browser 👇
> https://YOUR-DOMAIN

**Tweet C — developer angle / CLI:**

> Added an AI-slop linter to my content pipeline:
>
> `npx @indiekitai/llm-trope-check post.md`
>
> Exit code 1 on a D/F grade → blocks AI-heavy drafts in CI, same as a failing test.
> JSON output too. Free, zero deps. Web version if you'd rather paste:
> https://YOUR-DOMAIN

**中文版（任选一条自黑式）：**

> 把自己最得意的博客喂进我写的 AI 味检测器，结果——D 🔴。
> 原来我用"delve"像按次收费一样。😅 做了个浏览器免费工具，发布前先体检，不上传。来羞辱一下自己：
> https://YOUR-DOMAIN

---

## 3. Reddit — r/writing

**Title:** `I built a free tool that flags "AI-sounding" phrasing in your drafts (style check, not an AI detector)`

**Body:**

> Like a lot of people here I sometimes use AI to help draft, and even when I write fully by
> hand I've started catching myself reaching for the same hollow phrases the models overuse —
> "delve into," "rich tapestry," "it's important to note," the "it's not X, it's Y" construction.
>
> So I made a small free tool: paste your text, it highlights those tells, grades the draft
> A–F, and suggests plainer rewrites. It's explicitly **not** an "AI detector" — I think those
> do real harm (false accusations against students/writers) and I'm not claiming to detect
> authorship. It's a *style* check, like a readability score. The point is to make your prose
> less generic, whoever wrote it.
>
> Runs entirely in your browser, nothing is uploaded. No signup. Would love feedback on which
> phrases I'm missing — writers notice this stuff better than anyone.
>
> https://YOUR-DOMAIN

---

## 4. Reddit — r/SEO

**Title:** `Free in-browser checker for "AI slop" phrasing before you publish content`

**Body:**

> With more content being AI-drafted, the giveaway phrasing ("delve," "in today's
> fast-paced world," "navigating the ever-evolving landscape," "unlock your full potential")
> is getting easier for readers — and arguably reviewers — to spot. Whatever you think about
> AI-content ranking, that boilerplate phrasing just reads badly.
>
> I built a free tool to catch it pre-publish: paste a draft, get an A–F style grade plus the
> exact phrases to rewrite. It's a *style/quality* check, not an "AI detector" (those are
> unreliable and I'm not pretending otherwise). 100% client-side — nothing uploaded.
>
> There's also a CLI (`npx @indiekitai/llm-trope-check post.md`) with JSON output and CI exit
> codes if you want to gate content at scale in a publishing pipeline.
>
> https://YOUR-DOMAIN

---

## Posting notes

- **Disclose you're the author** on HN and Reddit (both communities require it; "I built").
- HN: post early-mid US morning weekday; reply to comments fast.
- Reddit: read each sub's self-promotion rules first; r/writing is sensitive about
  AI-accusation tools, so lead hard with the "style check, not detector" framing.
- X: the self-deprecating screenshot (your own low grade + the generated PNG card) is the
  highest-leverage post. Generate the card from the web tool's "Generate share image" button.
