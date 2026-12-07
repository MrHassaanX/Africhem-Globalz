# Local review panel

The panel is a separate Node.js process bound to `127.0.0.1`. It is not a Next.js route and Vercel does not run it during the website build. It has no login because it is intended only for people running a local checkout. Do not expose port 3182 through a tunnel or change the bind address.

## Start it

1. Pull the latest branch and run `npm ci` if this is your first time.
2. Start the website with `npm run dev -- --hostname 127.0.0.1 --port 3101`.
3. In a second terminal, start the panel with `npm run review-panel`.
4. Open the [website](http://127.0.0.1:3101/) and [panel](http://127.0.0.1:3182/). Each collaborator runs their own copy; these localhost links are not shared public links. Set `REVIEW_SITE_PORT` when the website uses a different port; `REVIEW_PANEL_PORT` changes the panel port.

## Edit and review

- **Page images:** Change the shared logo and contact icon, Home, About, How it works, Industries, category artwork, other business, and partner placements. The four pillar and four category artwork placements have their own slots. One saved business, partner, or shared logo image updates wherever it appears.
- **Product cards:** Change the description and image of the 33 product cards on category pages. The matching individual product pages use the same saved description and image.
- Enter a path to an existing image under `/stock/`, `/materials/`, `/operations/`, `/certifications/`, `/partners/`, or `/review-images/`, or upload a PNG, JPEG, or WebP file up to 5 MB. The image preview fits the whole file; the website may crop it differently. Use images that the client has approved for publication.
- Press **Save changes**, then refresh the open website preview if Next's development reload has not updated it already. The panel shows the selected image immediately; the website reads saved changes from `lib/site-image-edits.json` and `app/products/review-edits.json`. Uploaded images are saved under `public/review-images/`.
- Press **Restore original image** on any image placement or product card to use the image that shipped with the website. This saves immediately and leaves product description edits intact. It removes the image choice from the edit data, but keeps previously uploaded files in `public/review-images/` so they can be reused or reviewed later.
- Review `git diff` and any new images. Commit and push those files to a branch for a pull request. A saved change is local until committed and pushed; it does not update a live site automatically.

The panel does not edit page layout, category names, partner names, or technical product specifications. Those still require code review. Running `npm run build` builds only the public Next.js website; the panel server is never exposed as a public route.
