# Recall Cabinet

![Original library cabinet illustration](site/cabinet.svg)

Recall Cabinet is a classroom-style, independent AI-literacy practice workshop. It lets a visitor answer twelve original fictional cases, examine an explanation, and observe how a transparent spaced-review scheduler changes the return date. It is not a learning-outcome measurement, AI service, credential, curriculum certification, or hackathon submission.

## Start locally

Node 20 or newer is enough for the test suite; the website itself needs only a modern browser and HTTP static hosting. No runtime dependencies, account or personal data.

```sh
npm test
python3 -m http.server 8080 --directory site
```

Open http://localhost:8080/ in a browser. Opening index.html directly from disk is not supported because the deck is loaded using a local HTTP request.

## Walk through the cabinet

1. Choose All topics, Evidence, Privacy or Model limits.
2. The earliest due card appears first. Choose one of its three responses with a radio button, then activate Check answer.
3. Read the recommendation and reasoning. Follow the reference if you want to inspect the broader primary source, then choose Next card.
4. Undo restores the last answered card and its prior counters on the same virtual day, even if you have already moved to the following card.
5. Advance one day, or use Next due day when the topic's queue is empty. The clock uses days 0–90 and never changes automatically.
6. Inspect the current and next seven days in the return strip, and filter the index by status. Reset brings all records back to day zero.

The on-screen totals describe recorded choices in the current session, not grades, comprehension, mastery or recall probability. Refresh clears all memory.

## Why this project?

The [CMU Libraries AI Literacy Resource Hackathon](https://guides.library.cmu.edu/aihackathon) describes a collaborative educational-resource event held October 21–22, 2026. This is an independently devised related concept, not an entry, award, affiliation, endorsement or adaptation of participant work. Its original cases refer to broader public primary guidance: NIST AI 600-1 and UNESCO's AI competency framework. The IES practice guide supports exploring spacing and retrieval generally, not the exact interval model used here. Read [provenance](docs/PROVENANCE.md) before interpreting the deck.

## Architecture

```text
cards.json -> validation -> immutable state -> due queue
    |                             ^             |
    |                             |             v
    |                         answer/undo    current card
    |                         clock/reset   return strip
    +-------------------------------------> catalogue index
```

The model is a small pure ES module; the browser adapter is separate. The only runtime data request is the deck on the same origin. User choices exist only in JavaScript memory. The UI uses native inputs and buttons, a local original vector illustration, and no external fonts. The source preview contains neither an active distribution package nor a license grant.

## Documentation

- [Model and worked examples](docs/MODEL.md)
- [Content provenance and interpretation](docs/PROVENANCE.md)
- [Accessibility and test limitations](docs/ACCESSIBILITY.md)
- [Testing and operations](docs/TESTING.md)
- [Privacy and security](SECURITY.md)
- [Contribution process](CONTRIBUTING.md)
- [Support](SUPPORT.md)
- [Originality and rights notice](NOTICE.md)

This folder is an independently reconstructed implementation after prior temporary files were lost. The current bytes have not been represented as a recovery of the earlier version.
