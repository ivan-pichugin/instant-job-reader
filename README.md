<div align="center">

<img src="extension/icons/icon128.png" width="72" height="72" alt="">

# Instant Job Reader

**The job is buried. We dig it out.**

A free Chrome extension that opens the whole job description first, in one clean card, the moment you click a job on LinkedIn.

[**▶ Try the live demo**](https://ivan-pichugin.github.io/instant-job-reader/) · [**Download**](../../releases/latest) · [Install](#install-in-2-minutes) · [Report a problem](../../issues/new/choose)

![License: MIT](https://img.shields.io/badge/license-MIT-green)
![Chrome · Edge · Brave · Arc](https://img.shields.io/badge/works%20in-Chrome%20·%20Edge%20·%20Brave%20·%20Arc-4c8bf5)
![No tracking](https://img.shields.io/badge/tracking-none-black)
![Size](https://img.shields.io/badge/size-%3C%20100%20KB-lightgrey)

<img src="docs/demo.gif" width="800" alt="On a crowded job page the description sits under a match score and an ad and is cut off at “more”. With Instant Job Reader the same job opens in a card with the full description, J moves to the next job instantly, and red flags show on top.">

<sub>Recorded on the demo board: made-up jobs, real extension code.</sub>

</div>

---

## Why

You open a job on LinkedIn and wait. Then you scroll past a match score, a Premium ad and "people you can reach out to". Then the description itself is cut off at **"…more"**. Multiply by fifty jobs a day.

Instant Job Reader skips all of that:

| On the job page | With Instant Job Reader |
| --- | --- |
| A few seconds of loading on every click | Every job in your search is loaded in the background |
| Match box, Premium ad, hiring-team card before the job | Title, the essentials, then the job |
| Description cut off at "…more" | The whole description, laid out cleanly |
| Deal-breakers buried in paragraph four | Red flags on top, and a red mark in the list |
| Mouse, scroll, click, scroll | `J` / `K` through the whole list |

## What you get

- **Description first.** The full text in one card next to the list: headings, paragraphs and lists, even when a posting arrives as one long line, with asterisks or emoji headings.
- **Instant.** The whole result list loads in the background, three jobs at a time. The job you click jumps the queue; the one under your mouse is next.
- **What matters, on top.** Experience, salary, seniority, work mode, Easy Apply, relocation — pulled out of the text.
- **Red flags.** No visa sponsorship, security clearance, citizenship required, plus your own keywords in red or green. Flagged jobs get a mark in the list.
- **Keyboard first.** `J` / `K` next and previous, `O` open, `T` theme, `F` hide.
- **Yours.** Text size, font, layout, light or dark. Drag the card anywhere and resize it.
- **Apply where you always do.** "Apply on LinkedIn" moves the card aside so the site's own Apply and Save buttons are right there.

## Install in 2 minutes

1. Download **`instant-job-reader-v….zip`** from the [latest release](../../releases/latest) and unzip it into a folder you'll keep.
2. Open `chrome://extensions` (in Edge: `edge://extensions`).
3. Turn on **Developer mode** in the top right corner.
4. Click **Load unpacked** and pick the unzipped `instant-job-reader` folder (the one with `manifest.json` in it).
5. Open [LinkedIn Jobs](https://www.linkedin.com/jobs/) and click any job.

**Updating:** download the new release, replace the files in the same folder, and press ↻ on the extension's card in `chrome://extensions`.

## Using it

Search on LinkedIn Jobs as usual and click a job: it opens in the card on the right.

| Key | Action |
| --- | --- |
| `J` / `K` | Next / previous job |
| `O` | Open the job on LinkedIn in a new tab |
| `T` | Light / dark |
| `F` | Hide or show the card |
| `Alt+J` | Open LinkedIn Jobs, or show / hide the card |

**Aa** in the card opens settings: text size, font, layout, theme and **Keywords** (words to highlight in green or flag in red).

## Privacy

- **No servers, no analytics, no tracking.** Nothing leaves your browser except the requests to linkedin.com that the page itself would make.
- **One permission:** `storage`, to remember jobs for 24 hours (up to 300) and your settings.
- Jobs load inside your own LinkedIn session, three at a time — about what you would load by clicking through the list yourself. If LinkedIn says "too many requests", the extension backs off.

## FAQ

**Is it safe for my LinkedIn account?**
It only reads job postings you could open yourself, at a human pace, and changes nothing on your account. Still, LinkedIn's User Agreement restricts browser extensions on its site, and LinkedIn can restrict accounts it believes break its terms. Decide for yourself; see the [disclaimer](#disclaimer).

**Why isn't it in the Chrome Web Store?**
It's a personal tool shared as is. Installing from the release takes two minutes and you can read every line of code first.

**It stopped working / the card is empty.**
LinkedIn changes its pages from time to time. Open **Aa → Copy page details for a bug report** and paste it into a [new issue](../../issues/new/choose). It contains only page structure (element counts and link patterns), no personal data — have a look before posting.

**Firefox?**
Not yet. It's built for Chromium browsers (Manifest V3).

## For developers

```
extension/          the extension (load this folder unpacked)
docs/               the website: index.html and the live demo
docs/demo/          a made-up job board + the extension running on it
tools/build-demo.py rebuilds docs/demo/reader.js from extension/content.js
```

After changing `extension/content.js`, run `python3 tools/build-demo.py` so the demo uses the new code. To try the website locally: `cd docs && python3 -m http.server`, then open http://localhost:8000.

## Disclaimer

Instant Job Reader is an independent, free, open-source project. It is not affiliated with, endorsed by or sponsored by LinkedIn Corporation. LinkedIn is a trademark of LinkedIn Corporation, used here only to say which website the extension works on. The demo uses a made-up job board and made-up companies.

The software is provided "as is", without warranty of any kind (see [LICENSE](LICENSE)). You are responsible for how you use it and for following the terms of the websites you visit.

## License

[MIT](LICENSE)
