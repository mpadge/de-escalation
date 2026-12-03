# Placeholders

Every piece of text on the site that is not final. Each `id` matches a
`<Placeholder id="...">` in `src/` (shown on the site as a yellow
"Placeholder:" marker). Check with `make check`.

"Supplier" is who has to provide or decide it. Partner = the sociology expert.

| id | Page (file) | What it is | Needed | Supplier |
|---|---|---|---|---|
| `home-problem` | Home (`en/pages/home.tsx`) | Draft problem statement, from `ss-03` section 2 | Agreed problem statement (SS-20) | Partner |
| `home-steps` | Home | Draft four study stages | Confirm or change the stages | Partner, owner |
| `home-evidence-teaser` | Home | One-sentence teaser for the escalation study | Sentence, once the write-up exists (SS-08) | Owner |
| `models-shock-types` | Models (`en/pages/models.tsx`) | Climate shock types undecided | Decision: parameterised or 2 to 3 types | Partner |
| `models-fit` | Models | How "de-escalation" fits the climate model | Answer; may change the site framing | Partner |
| `models-diagram` | Models | Model diagrams, partner sketches | Sketches (SS-20), then diagrams | Partner |
| `evidence-escalation` | Evidence (`en/pages/evidence.tsx`) | General summary of the `escalation` study | Public write-up of findings, no code (SS-08) | Owner |
| `evidence-models` | Evidence | Evidence for the two models | Later, after SS-18 and SS-19 | Owner, partner |
| `work-stages` | Work with us (`en/pages/work-with-us.tsx`) | Draft study stages | Confirm stages | Owner, partner |
| `work-scope-price` | Work with us | No price or scope information | Scope and price approach (SS-07) | Owner, partner |
| `work-bid` | Work with us | "In your bid": what we need, what we provide | Text for grant writers | Owner, partner |
| `work-partner-kit` | Work with us | One-page partner kit with proposal text | Write the kit | Owner, partner |
| `about-why` | About (`en/pages/about.tsx`) | Draft "why this pairing", from `ss-03` | Confirm wording | Partner |
| `about-bios` | About | Role descriptions, affiliations, legal details | Text; names only if decided to name | Owner, partner |
| `contact-route` | Contact (`en/pages/contact.tsx`) | "Contact route to follow" | Decide contact route (address, EU form service) | Owner |
| `impressum-legal` | Impressum (`en/pages/impressum.tsx`) | Legal notice fields | Legal form, address, registration, VAT, responsible person (SS-11, SS-12) | Owner, partner |
| `privacy-legal` | Privacy (`en/pages/privacy.tsx`) | Full privacy notice | Hosting details, data-request contact, legal check (SS-12) | Owner |
| `de-stub` | Every `de` page (`content/pages.tsx`) | German text to follow | German translation of all pages and strings | Owner, partner |

## Draft wording that is not marked on the site

Written from the notes, shown as normal text. Please confirm.

- Tagline "Social simulation for research and policy." (`content/en/ui.ts`;
  from the tagline idea in `ss-03` section 5.)
- Home model cards: "how beliefs and willingness to change move between
  individuals, groups and society".
- Models page: "It asks how escalation and de-escalation arise from what
  happens between these levels."
- Privacy page: "sets no cookies and uses no analytics, trackers or external
  fonts or scripts". True of the build; not legally checked.
- German interface strings in `content/de/ui.ts` (navigation, footer): written by Claude,
  not yet checked by a German speaker.

## Not on the site yet (open decisions)

- Domain (SS-11): not hard-coded anywhere.
- Other services beyond the fixed-price study: undecided, not shown.
- Prices: none shown.
- Partner names: not used; roles only.
