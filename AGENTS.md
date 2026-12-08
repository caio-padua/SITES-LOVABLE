<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the header live logo in `PaxmedLiveLogo` using the supplied `paxter-fx` engines and CDN raster faces; this isolates official effects from the untouched hero animation.
- Keep `/login/diag` non-nested under the legacy login with `login_.diag.tsx`; the login page has no child outlet.
- Use the shared service-health rules for status summaries and HTTP probes; reachability or a rejected request must not certify service health.
- Use `PaxmedStaticLogo` for entry forms and their headers, including internal professional panel wordmarks; inherit the homepage's italic subtitle finish to keep entry branding consistent without loading the live-logo engines.
- Share entry platform branding through `EntryPlatformFooter`, a translucent full-width veil over the entry scenery using the same symbol and wordmark crops as the homepage footer to avoid visual drift; use `EntryBackdrop` for entry scenery, and entry profile selection never grants roles.
- Keep upper-band scenery treatment in `paxmed-top-veil` separate from footer treatment; scope entry feathered veils to `.parxis-login-page` and `.paxmed-entry-footer` so entry refinements never alter the approved storefront bands.
- Scope storefront contrast to its body and fixed body scenery; give storefront bands independent scenery exposures so toggling body clarity cannot change the header, footer, or entry screens.
- Use separate symbol and wordmark crops of the shared platform raster in the homepage footer so both brands can share symbol height and wordmark baseline without stretching.
- Keep `/paciente...` screens as prop-driven, network-free visual components under `src/components/paciente/`; the Manager owns real authentication and supplies the final legal term.
- Keep the owner-approved bilingual access term, explicit version and source links in `termo-nascimento.ts`; preserve `textoTermo` overrides so Manager can persist the accepted version without coupling the visual modal to network calls.
- Use `PaxcareEntryBrand` inside patient panels and patient demonstration gates only; keep `PacienteShell` and professional entry branding unchanged to separate the patient identity from the shared site header.
- Gate unapproved patient-brand presentation variants with an explicit screen prop so a single-screen review does not change the shared entry screens.
- Use `TechnicalShell` for status, login diagnostics and release history; scoped light tokens and shared explanatory rows keep operational screens readable without changing clinical entry branding or health logic.
- Keep entry finishes scoped to `.parxis-login-page` and keyboard navigation in `entry-input.ts`; native Tab and password/text spaces must survive, and masks remain presentation-only with server validation owned by Manager.
- Entry panel frames use `--entry-panel-frame-gradient` with fixed-pixel stops so tall and short panels fade at the same pace; field borders keep the percentage `--entry-frame-gradient`.
- Use `EntryPhoneMode` for mutually exclusive phone formats with square radio controls outside the phone label; preserve native label and keyboard behavior and keep patient values prop-driven.
- Share entry navigation through `EntryAccessButtons`; preserve the legacy collaborator URL as the Corporate presentation and delegate administrative authorization to Manager, never to a lead gate or browser state.
- Entry panels for Clínica, Cliente and Corporate share `.paxmed-entry-column` (one width); Corporate shows the same fields but never submits credentials — it hands off to Manager.
- Keep every backend in the external Replit/Manager services; this project ships presentation, hand-off links and probes only, and must not grow its own parallel data services or credential checks.
- Use `manager-vitrine.ts` for public contact and invitation requests to the canonical Manager origin; require explicit successful JSON acknowledgements and keep `/admin` a hand-off to Manager-owned panels so no local storage or administrative session is recreated.
- Keep the client login's compact brand lockup and field surfaces aligned with professional entry tokens; scope its panel rhythm to `pax-pac-entry-card` so other patient forms and the independent PAXCARE project remain unchanged.
