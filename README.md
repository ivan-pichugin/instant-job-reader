# Instant Job Reader

**Read LinkedIn job posts instantly.** A small Chrome extension that preloads every job in your LinkedIn search results and shows the one you click in a clean, fast card — with a short summary on top and your keywords highlighted.

![Instant Job Reader](docs/screenshot-light.png)

> **Not affiliated with LinkedIn.** This is an independent, free, open-source tool shared as is. Using browser extensions on LinkedIn may go against LinkedIn's User Agreement, and LinkedIn can restrict accounts it believes break its terms. Decide for yourself whether to use it. See [Disclaimer](#disclaimer).

## What it does

- **Instant descriptions.** As soon as a LinkedIn Jobs page opens, every job in the list loads in the background. Clicking a job shows it right away instead of waiting for LinkedIn's slow detail pane.
- **Clean, readable text.** Every posting is laid out the same way: section headings, paragraphs and lists — even when LinkedIn sends the whole text as one long line.
- **Short summary on top.** Experience, salary, seniority, work mode, Easy Apply / Applied / Viewed and flags such as "No visa sponsorship".
- **Your keywords.** Words to highlight in green and to flag in red. Matching jobs get a green or red mark in the LinkedIn list.
- **Keyboard first.** `J` / `K` next / previous job, `O` open in a new tab, `T` light / dark, `F` hide / show.
- **Light.** No blur, animations or downloaded fonts. Nothing is sent anywhere except linkedin.com.

## Install (2 minutes)

1. Download **`instant-job-reader-v1.0.0.zip`** from the [latest release](../../releases/latest).
2. Unzip it into a folder you will keep (Chrome loads the extension from that folder, so don't delete it).
3. Open `chrome://extensions` in Chrome.
4. Turn on **Developer mode** (top right corner).
5. Click **Load unpacked** and choose the unzipped `instant-job-reader` folder (the one with `manifest.json` inside).
6. Open or reload [LinkedIn Jobs](https://www.linkedin.com/jobs/) and click any job.

Works in Chrome, Edge, Brave, Arc, Opera and other Chromium browsers (in Edge the page is `edge://extensions`).

**Updating:** download the new release, replace the files in the same folder, then press the ↻ reload button on the extension's card in `chrome://extensions`.

## How to use

Search on LinkedIn Jobs as usual. The list on the left stays LinkedIn's own. Click a job and it opens in the card on the right.

| Key | Action |
| --- | --- |
| `J` / `K` | Next / previous job |
| `O` | Open the job on LinkedIn in a new tab |
| `T` | Switch light / dark theme |
| `F` | Hide or show the card |
| `Esc` | Close the settings menu |
| `Alt+J` | Toolbar shortcut: open LinkedIn Jobs, or show / hide the card |

- **Apply on LinkedIn** moves the card aside so LinkedIn's own Apply and Save buttons are right there. Click any job in the list to bring the card back.
- **Aa** opens settings: text size, font, layout, theme and **Keywords**.
- Drag the card's header to move it, drag any edge to resize it, double-click the header to put it back.

## How it works

- Jobs are loaded from linkedin.com, inside your own browser session, 3 at a time — about what you would load by clicking through the list yourself.
- The job you click skips the queue. If LinkedIn's own pane shows it first, that text is used, so the card is never slower than LinkedIn.
- If LinkedIn says "too many requests", the extension waits and retries.
- Descriptions are kept in your browser for 24 hours (up to 300 jobs), so jobs you have opened before show instantly.
- **Privacy:** no servers, no analytics, no tracking. The only permission is `storage`, for the cache and your settings.

## If something breaks

LinkedIn changes its pages from time to time. If the card stays empty or the header says **List not found**, open **Aa → Copy page details for a bug report** and paste the result into a new [issue](../../issues). It contains only page structure (element counts and link patterns), no personal data — have a look before posting.

## Disclaimer

Instant Job Reader is an independent project. It is not affiliated with, endorsed by, or sponsored by LinkedIn Corporation. LinkedIn is a trademark of LinkedIn Corporation, used here only to describe which website the extension works on.

The software is provided "as is", without warranty of any kind (see [LICENSE](LICENSE)). You are responsible for how you use it and for following the terms of the websites you visit.

## License

[MIT](LICENSE)
