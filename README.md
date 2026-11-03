# BuckHunter website starter

This is a custom-coded, responsive static website starter for BuckHunter. It includes:
- Home page, brand story, clothing catalog, filters, size selectors, shopping bag, and subtotal.
- A community section and story/photo/video-link submission form.
- Mobile navigation and responsive styling.

## Important before publishing
This is a front-end starter, not a live store yet. The sample products, prices, and remote photos are placeholders. Replace them with your actual designs, real product photos, confirmed prices, size charts, shipping/returns information, and contact details.

### Online checkout
The shopping bag works in the browser, but it does not take payment. For real checkout you need a payment provider and a secure integration. Stripe generally charges transaction fees; do not put secret API keys in browser code. A payment link can work for a small first catalog, but each product/size and inventory flow needs to be set up correctly.

### Story submissions
The form currently validates fields but intentionally does not upload or send anything. Connect it to a form backend before launch. For a free/low-cost start, investigate a hosted form service's current free tier or use a small serverless function. Do not invite large video uploads until storage and moderation are set up; asking for a video URL is simpler. Publish a privacy notice and clear permission terms before sharing user-submitted content publicly.

## Edit products
Open `script.js` and edit the `products` array near the top. Each product has:
- `id`, `name`, `category`, `categoryName`, `price`, `description`, `badge`, `image`

Categories used by filters are `tops`, `layers`, and `accessories`.

## Local preview
Open `index.html` in a browser. Internet is needed for Google Fonts and the remote image URLs.

## Free hosting
GitHub Pages can host the static site for free. Create a GitHub repository, upload the files in this folder, then enable Pages in the repository settings. A custom domain can usually be connected by adding the DNS records GitHub specifies and a CNAME file matching your domain. Domain registration/renewal is separate and may cost money.
