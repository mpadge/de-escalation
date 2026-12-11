# Placeholders

Every piece of text on the site that is not final. Each `id` matches a
`{% placeholder "..." %}` in `src/` (shown on the site as a yellow
"Placeholder:" marker). Check with `make check`.

"Supplier" is who has to provide or decide it. Partner = the sociology expert.

| id | Page (file) | What it is | Needed | Supplier |
|---|---|---|---|---|
| `models-shock-types` | Models (`models.md`) | How climate events enter the model; options listed, none chosen | Decision: parameterised, or 2 to 3 types (SS-21) | Partner |
| `models-fit` | Models | Draft: how "de-escalation" fits the climate model | Answer; may change the site framing (SS-21) | Partner |
| `evidence-models` | Evidence | Draft reference selection for the two models | Confirm the selection | Owner, partner |
| `starter-a` | Models | Starter illustration for model 1 (one of: electoral choices and norms; network diffusion; macro crisis scenarios) | Choice and wording | Partner |
| `work-partner-kit` | Work with us | One-page partner kit (profile, work-package template, evidence-status text, deliverables) | Write the kit | Owner, partner |
| `about-bios` | About | Alexander's short bio, drafted from the shared docs (Mark's bio and the "why this pairing" text are approved by the owner and no longer marked) | Alexander approves his text and the use of his affiliation | Partner |
| `about-research` | About | Selected publications and research contexts for both partners | Alexander confirms his list and project names; owner has confirmed his own | Partner |
| `contact-route` | Contact (`contact.md`) | "Details to follow": no contact address, form or email yet | Decide the contact route (address or EU-hosted form) before the site is public | Owner |
| `impressum-address` | Impressum (`impressum.md`) | Business address (c/o co-working space) | A real, serviceable street address (not a PO box); needed before any commercial use | Owner |
| `impressum-contact` | Impressum | Role-based email plus a second direct contact | Both; needed before any commercial use | Owner |
| `impressum-vat` | Impressum | VAT ID | The number, or delete the section | Owner |
| `privacy-legal` | Privacy (`privacy.md`) | Full privacy notice | Hosting details, data-request contact, legal check (SS-12) | Owner |

## Draft wording that is not marked on the site

Written from the notes, shown as normal text. Please confirm.

- Tagline "Social simulation for research and policy." (`_data/ui/en.json`;
  kept from the earlier notes.)
- Home page, now with no marked placeholders: the problem statement, the five
  study stages, the model cards, the evidence sentence and "How we keep it
  honest" (four commitments). Written from the partner's model specifications
  and notes; the owner has approved the wording, the partner confirms it.
- Models page (except the marked placeholders): written from the partner's model
  specifications; the partner and owner confirm. This includes the two
  diagrams, redrawn from the partner's sketches, which the partner should check
  (no longer marked on the page).
- Work with us: the three route cards, the deliverables list, the "what we
  promise" list and the research-proposal section (at our own risk; roles and
  budgets depend on funding and agreement). Contact: the "what to tell us" list
  and the reply sentence. Written from the partner's notes; the owner has
  approved the wording, the partner confirms it.
- Privacy page: "sets no cookies and uses no analytics, trackers or external
  fonts or scripts". True of the build; not legally checked.
- All German text: pages in `src/de/`, interface strings in `_data/ui/de.json`,
  German status labels and meanings in `_data/status.json`, German diagrams
  (`model-*-de.svg`). Written by Claude, not yet checked by a German speaker; every German page shows a standing notice (not a placeholder, so it stays on the public site). Remove it from `layout.njk` once checked.
  The figure images keep English labels (noted in their captions).

## Not on the site yet (open decisions)

- Domain (SS-11): not hard-coded anywhere.
- Other services beyond the three neutral routes: not shown.
- Prices and scope: none shown, none planned for now. The page no longer says
  that scope and terms are agreed per project.
- Code, data and IP terms: not stated on the site; undecided.
- Partner names: to be used, with short bios and publications, once each
  person approves their own text (`about-bios`).

## Interim legal cover (remove once the Impressum is complete)

The site is live without a full Impressum, so it carries a non-commercial
prototype notice (`interimNotice` in `_data/ui/{en,de}.json`, shown under the
header by `layout.njk`) and an Impressum "Status of this site" section. Once the
address and contact are in, remove both and re-check the Work with us and
Contact pages. The notice reduces the risk; it does not replace an Impressum
where the site offers services.
