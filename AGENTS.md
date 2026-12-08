<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Shared UI primitives (header, footer, lead form, project card, reveal/motion helpers) live in src/components/lux.tsx and project mock data in src/data/projects.ts; keeps all three pages on one design system.
- About uses a dedicated /about content route, shared luxury primitives and bracketed pending content in src/data/about.ts; preserves existing pages and separates unapproved claims from published facts.
- Services uses /services with scope and audience mapping in src/data/services.ts and a service-context consultation dialog; requests hand off explicitly to WhatsApp until a persistent lead destination is connected.
- Investors uses /investors with modelling assumptions and audience priorities in src/data/investors.ts; session requests use an explicit WhatsApp handoff and never imply a confirmed booking.
- Contact uses shared Zod validation and a public server function with signed challenges, honeypot and durable rate limiting; enquiries and versioned privacy choices are stored privately in Cloud, never browser-only success.
- Contact measurement remains inactive until verified provider accounts are connected; consent controls persist separate advertising/analytics evidence and never send financial enquiry contents to providers.

- Premium visual styling and page-role tokens stay in src/styles.css; shared headline emphasis, icons and project cards use lux.tsx so content and route behavior stay unchanged.
- Scroll-scrubbed and pinned moments use CSS sticky stages driven by a `--p` progress variable (useScrollVar in src/components/editorial.tsx), animating only transform, opacity and clip-path; no pin-spacers, and reduced motion falls back to static or natively scrollable layouts.
- Homepage signature pieces (seal, outline numerals, cursor, world arcs) live in src/components/editorial.tsx; lux.tsx keeps the shared header, footer, forms and cards.
- Short lead forms (LeadForm) hand off to WhatsApp with the entered details; only the Contact page stores enquiries, so no form claims delivery it cannot make.
