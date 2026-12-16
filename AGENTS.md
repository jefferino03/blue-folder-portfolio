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
- Keep folder layout and animation in ArchiveFolder and its global semantic surface tokens; a single perspective composition keeps all layers coordinated.
- Keep archive sticker offsets shared and folder stacking fixed during hover; responsive spread preserves exposed labels without raising a folder over its neighbours.
- Lock archive toggling until the stagger finishes, and remove stagger and spatial motion for reduced-motion visitors; this avoids interrupted reveal sequences.
- Keep professional records and replaceable media descriptors in browser-safe structured data; reusable Experience views remain static-hosting compatible with no service dependency.
- Use the dedicated /experience leaf and Radix modal focus management with Motion presence; preserve other section placeholders and return focus after document retraction.
- Measure Experience window and source-folder bounds for transform-based extraction; keep the Radix modal mounted through retraction so focus and scroll locking last until exit completes.
- Scope the full-bleed dark-cardstock filing dividers and cream graph-paper surface to Experience; keep folder content, tabs and the existing document viewer unchanged by visual refinements.
- Keep project entries, publication presentation and replaceable media descriptors in browser-safe structured data; the CSS 3D publication collection and shared viewers stay data-driven and static-hosting compatible.
- Apply bookshelf selection opacity and saturation only to individual book faces, never preserve-3d ancestors; ancestor compositing flattens edge-on spines and makes them disappear.
- Declare optional video-column preferences in project data and honor them in the shared gallery, so dedicated video layouts do not alter other projects.
- Keep About Me copy and replaceable photo descriptors in browser-safe structured data; the dedicated dossier route uses subtle Motion reveals and remains static-hosting compatible.
- Scope the creative desk surfaces and decorative stationery to About Me, with an upright HTML dossier above a separate rotated folder; this preserves reading order and other archive sections.
- Keep contact details in browser-safe configuration and use the shared ContactProvider/ContactWindow for both navigation and the homepage folder; preserve modal focus return and static hosting.
- Serve the original résumé from public with shared view/download configuration; load PDF.js only in the nested Contact dialog's browser effect so every page renders on mobile without a server dependency.
- Frame archive media by its declared orientation in the shared media components, so supplied vertical video and portrait photos keep their shape instead of being letterboxed.
- Render a mixed-media project's videos in declared order above a two-column photograph grid in the shared project gallery, with photographs enlarging through the same lightbox, so the layout stays data-driven.
- Keep the Photography project an immersive image-only gallery: full-width masonry of square-cornered prints with no written commentary, enlarging into a charcoal full-screen viewer; the other project viewers keep the split media-and-text layout.
- Route return transitions go through RouteTransitionProvider in __root; back links call returnToArchive so exit animation completes before navigation and archive stays open.
- Keep homepage floating records and software marks in an aria-hidden, pointer-inert layer; navigation stays in the central folder and decorative motion respects reduced motion.
- Bookshelf is full-bleed: PublicationArchive computes fillers per side to pass both viewport edges and buildShelf adds deterministic generated fillers beyond the base set; projects stay centred at preferred scale, phones show projects only.
- Bookshelf perspective lives on each .publication-item, not the stage; a shared stage perspective skews wall-to-wall edge books into visible covers.
- Derive wider desktop/tablet project spines in PublicationArchive before track layout, keeping cover and height dimensions and mobile spines unchanged; faces and stable hit targets then share the same geometry without changing selection logic.
- Keep About Me toolkit content (software, skills, languages) in src/lib/about.ts; brand marks are drawn in ToolkitIcon so no icon dependency is needed.
- School Projects entries live in a `collection` array in src/lib/projects.ts; the project's `media` is derived from them so the shared lightbox keeps working.
- Homepage archive stage keeps a fixed minimum headroom on desktop and shrinks the folder by viewport height instead; open files and floating objects rise above the stage and otherwise hit the intro on short laptop screens.
- Projects entrance lives in ProjectsArchive (closed spines, then School Projects turns forward); PublicationArchive's `locked` prop blocks selection meanwhile and hover re-arms only after a fresh pointermove, so a resting cursor never hijacks the intro.
- Book cover, spine, top page block and fore-edge stay always rendered as one preserve-3d volume (no opacity swaps), so rotation reveals thickness without gaps.
- Render the About Me laptop cutout as a separate decorative sibling beneath the kraft folder, not inside the foreground photograph layer; this keeps the folder overlap natural without changing other desk objects.
- Anchor the decorative camera to the interests section and use a negative stacking level above the kraft folder but behind the dossier; this permits folder overlap without obscuring written content.
- Rename a project panel's closing section through the optional `closingHeading` field in project data; the shared viewer stays data-driven and other projects keep their default headings.
