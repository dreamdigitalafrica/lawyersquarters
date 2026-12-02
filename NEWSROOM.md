# Lawyers Quarters newsroom

The editor is at `/admin.html`. Username `Lawyersquarters` maps to the approved account `dreamdigitalafrica@gmail.com`. Passwords are managed by Supabase Auth, never stored in this repository. Invitation and recovery links return to the production admin page.

## Publishing

Create a story or edit an existing one, upload a JPEG/PNG/WebP cover (maximum 5 MB), preview, and save as Draft or Published. Drafts are private. Publishing updates the post listing and homepage newsroom section immediately.

## Website placement

In the editor, use Website placement to select the main slider, side highlights, Trending News, What Matters Now, Culture, Welfare, Politics, Technology, Yoruba, or magazine story highlights. A post can be assigned to several sections. Upload an optional photo for each section; blank fields use the article cover. These settings do not change article-body photos or the downloadable magazine PDF.

Lower Display order numbers appear first; ties sort by slug. Topic tiles display the first assigned published story. Side highlights show two stories, What Matters Now four, and magazine highlights three. Trending News fills existing tiles. The main slider includes all assigned published stories. Unassigned sections retain their existing editorial content. Topic-specific assignments override general Trending News assignments. Only published records are loaded on the homepage; draft placements never appear publicly. Removing all assignments restores curated content on the next page load.

Story slugs are fixed after creation to keep links stable. Existing inline article images and captions are retained when saving. Images in the public `blog-images` bucket are public even when their associated post is a draft: do not upload confidential material.

## Backend and access

## Photos within an article

Use Photos inside the article → Add article photo. Upload a JPEG, PNG or WebP (up to 5 MB), enter a caption, and select the paragraph it should follow. The paragraph dropdown includes a text preview. Blank lines separate paragraphs. Several photos may follow the same paragraph in editor order. Removing a photo removes its article placement, not the uploaded storage object. The article cover and homepage section photos are independent. Preview shows the inline photos and captions in their reading positions. If paragraph edits remove a selected position, select a valid position before saving. Existing inline photos load into these controls and are preserved unless changed or removed.

Supabase project: `itqkcgzvnzuilgadhyob`, Lawyers Quarters, Kontract organization.

- `blog_posts`: slug, status, content JSON, updated_at. Public readers see published records only.
- `blog_admins`: explicit approved Auth user IDs. Users can read only their own membership; clients cannot grant membership.
- Publishing and upload policies require an authenticated user in `blog_admins`.
- Only the publishable API key is included in the client. No service-role credentials are needed by this application.
- Concurrent edits use an updated_at check; a stale editor cannot silently overwrite a newer save.

Vercel rewrites `/stories/:slug.html` to `api/article.js`, which reads published content and renders the current title, cover and social metadata. Unknown or unpublished slugs return 404; database errors return 503 rather than stale drafts. `scripts/build-sharing.cjs` keeps legacy article pages and redirects available at build time.

## Verification and activation

Verify invitation/password setup, sign-in, draft save, image upload and publication with the account owner before considering activation complete. No administrator password is generated or shared in chat. Leaked-password protection may require a paid Supabase plan; check Auth settings before enabling a paid option.
