# Local review panel

The panel is a separate Node.js process bound to `127.0.0.1`. It is not a Next.js route and Vercel does not run it during the website build. It has no login because it is intended only for people running a local checkout. Do not expose port 3182 through a tunnel or change the bind address.

## Start it

1. Pull the latest branch and run `npm ci` if this is your first time.
2. Run `npm run dev:review`. One terminal starts both servers; press `Ctrl+C` to stop both.
3. Open the [website](http://localhost:3101/) and [panel](http://127.0.0.1:3182/). Each collaborator runs their own copy; these localhost links are not shared public links.

If the default ports are taken, set `REVIEW_SITE_PORT` and `REVIEW_PANEL_PORT` before running the command. The panel's links will use the chosen website port.

## Edit and review

- **Hero and card images:** Change the Home, About, and How it works hero backgrounds, current product categories, and other business cards. Each **View page** link opens a page that displays that image. A saved business image updates wherever that business image appears.
- **Product cards:** Change the displayed name and description of the 33 product cards, plus images where shown on the website. Each **View page** link jumps to the card. Matching individual product pages use the same display name, description and image; product URLs and internal lookup names stay stable.
- Solvents and Thinners & White Spirit category cards are text-only. The panel shows image controls for the six solvent products that also have image-bearing detail pages, with a separate link to that page. The remaining text-only cards expose name and description controls.
- Enter a path to an existing image under `/stock/`, `/materials/`, `/operations/`, or `/review-images/`, or upload a PNG, JPEG, or WebP file. Upload opens the crop window and saves the finished crop as WebP (up to 5 MB). The panel preview uses an approximate page frame, so check the result on the website. Use images that the client has approved for publication. Company logos, certification artwork, partner marks, flags, and contact icons are outside this panel.
- Press a card’s **Save changes** to save its name, description and image together, or **Save all changes** to save edits across both panel tabs at once. Drafts remain when switching tabs or searching. Refresh the open website preview if Next's development reload has not updated it already. Images fill their website frames without stretching; some edges may crop. The website reads saved changes from `lib/site-image-edits.json` and `app/products/review-edits.json`. Uploaded images are saved under `public/review-images/`.
- Upload an image or press **Adjust image** to open the crop window. Drag to reposition, use **Zoom** if needed, then press **Done**. The cropped image returns to the panel as an unsaved draft; press **Save changes** or **Save all changes** to use it on the website. The panel crops to an approximation of the page frame, so review the result on the website. Uploaded crops are saved under `public/review-images/`. Existing saved position values remain supported for older edits.
- Press **Restore original image** on any image placement or product card to use the image that shipped with the website. This saves immediately and leaves product description edits intact. It removes the image choice from the edit data, but keeps previously uploaded files in `public/review-images/` so they can be reused or reviewed later.
- Review `git diff` and any new images. Commit and push those files to a branch for a pull request. A saved change is local until committed and pushed; it does not update a live site automatically.

The panel does not edit page layout, category names, partner names, or technical product specifications. Those still require code review. Running `npm run build` builds only the public Next.js website; the panel server is never exposed as a public route.
