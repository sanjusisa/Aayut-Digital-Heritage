# Aayut Digital Heritage

A lightweight, static starting point for documenting and sharing Aayut/Aawe language and heritage. The site uses plain HTML, CSS, and JavaScript; it does not require a build step, external services, or a server.

## Preview

Open `index.html` in a browser, or serve this directory with any static file server. For example:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## What is here

- A responsive landing page with links to language, learning, archive, literature, culture, community, and project information.
- An intentionally empty dictionary. No Aayut/Aawe vocabulary, translations, or recordings have been invented to fill it.
- A UTF-8 CSV starter template at `data/vocabulary-template.csv` for collecting entries offline.
- Notes about consent, access levels, dialect variation, and the current prototype's limitations.

The site is a static prototype: it does not store dictionary entries, accept contributions, authenticate users, upload media, or manage consent records. Do not enter private speaker information or restricted cultural knowledge into the public site. Any future collection or publication workflow should be designed with community consent and access controls.

## Vocabulary collection

Use the CSV template with a spreadsheet application that preserves UTF-8. Keep each entry's permanent ID stable, retain alternate forms and dialects rather than collapsing them into one spelling, and record only material that has been collected and reviewed with the appropriate permission. “Public” permission does not automatically grant permission for AI training or voice reuse.

The fields are a starting point, not a requirement that every word have one spelling or one meaning. Add rows for additional senses, pronunciations, examples, and recordings as appropriate, linking them to the same entry ID and recording the distinctions in the relevant notes.

## Project notes

Names, dialect labels, speaker estimates, and location information on this page reflect the project's supplied starting notes and should be confirmed with the community. The website does not make linguistic claims or imply that material has been verified.
