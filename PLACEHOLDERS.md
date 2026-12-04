# Placeholders

Every piece of text on the site that is not final. Each `id` matches a
`{% placeholder "..." %}` in `src/` (shown on the site as a yellow
"Placeholder:" marker). Check with `make check`.

"Supplier" is who has to provide or decide it. Partner = the sociology expert.

| id | Page (file) | What it is | Needed | Supplier |
|---|---|---|---|---|
| `home-problem` | Home (`index.md`) | Draft problem statement, from the shared docs | Partner confirms the wording (SS-20) | Partner |
| `home-steps` | Home | Draft five study stages (the list below the marker) | Confirm or change the stages | Partner, owner |
| `home-evidence-teaser` | Home | One-sentence teaser for the escalation study | Owner confirms the claim (SS-08) | Owner |
| `models-shock-types` | Models (`models.md`) | How climate events enter the model; options listed, none chosen | Decision: parameterised, or 2 to 3 types (SS-21) | Partner |
| `models-fit` | Models | Draft: how "de-escalation" fits the climate model | Answer; may change the site framing (SS-21) | Partner |
| `models-diagram` | Models | Diagrams redrawn from the partner's sketches | Partner checks both diagrams | Partner |
| `evidence-escalation` | Evidence (`evidence.md`) | Draft mechanics demonstration of the `escalation` study, from the unpublished synthesis | Owner confirms every claim and number; decision on release (SS-08) | Owner |
| `evidence-models` | Evidence | Draft reference selection for the two models | Confirm the selection | Owner, partner |
| `work-stages` | Work with us (`work-with-us.md`) | Draft five stages (the list below the marker) | Confirm the stages | Owner, partner |
| `work-scope-price` | Work with us | "Scope and terms are agreed for each project." No prices or ranges | Neutral route descriptions (SS-07) | Owner, partner |
| `work-ip` | Work with us | Code, data and IP terms | Decision on terms | Owner, partner |
| `starter-a` | Models | Starter illustration for model 1 (one of: electoral choices and norms; network diffusion; macro crisis scenarios) | Choice and wording | Partner |
| `work-bid` | Work with us | Wording on research proposals: at our own risk, roles and budgets depend on funding | Owner and partner confirm the wording | Owner, partner |
| `work-partner-kit` | Work with us | One-page partner kit (profile, work-package template, evidence-status text, deliverables) | Write the kit | Owner, partner |
| `about-bios` | About | Alexander's short bio, drafted from the shared docs (Mark's bio and the "why this pairing" text are approved by the owner and no longer marked) | Alexander approves his text and the use of his affiliation | Partner |
| `about-research` | About | Selected publications and research contexts for both partners | Alexander confirms his list and project names; owner has confirmed his own | Partner |
| `contact-route` | Contact (`contact.md`) | "Details to follow": no contact address, form or email yet | Decide the contact route (address or EU-hosted form) before the site is public | Owner |
| `impressum-legal` | Impressum (`impressum.md`) | Legal notice fields | Legal form, address, registration, VAT, responsible person (SS-11, SS-12) | Owner, partner |
| `privacy-legal` | Privacy (`privacy.md`) | Full privacy notice | Hosting details, data-request contact, legal check (SS-12) | Owner |
| `de-stub` | Every `de` page (`de/*.md`) | German text to follow | German translation of all pages and strings | Owner, partner |

## Draft wording that is not marked on the site

Written from the notes, shown as normal text. Please confirm.

- Tagline "Social simulation for research and policy." (`_data/ui/en.json`;
  kept from the earlier notes.)
- Home model cards and the whole Models page (except the marked placeholders):
  written from the partner's model specifications; the partner and owner confirm.
- Work with us: the three route cards, the deliverables list, and the "what we
  promise" list. Contact: the "what to tell us" list and the reply sentence. Written from the partner's notes; owner and
  partner confirm.
- Home "How we keep it honest": four commitments, from the partner's model
  specifications. Owner and partner confirm.
- Privacy page: "sets no cookies and uses no analytics, trackers or external
  fonts or scripts". True of the build; not legally checked.
- German interface strings in `_data/ui/de.json` (navigation, footer): written by Claude,
  not yet checked by a German speaker.

## Not on the site yet (open decisions)

- Domain (SS-11): not hard-coded anywhere.
- Other services beyond the three neutral routes: not shown.
- Prices: none shown, none planned for now.
- Partner names: to be used, with short bios and publications, once each
  person approves their own text (`about-bios`).
