# Delights House

A responsive React + Vite website for an online culinary education and digital cookbook business serving customers in South Africa.

## Run locally
1. Install Node.js (LTS).
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL shown by Vite.

## Build
Run `npm run build`. The production website is generated in `dist`.

## Deploy to Vercel
1. Push this project to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework preset: **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy. The included `vercel.json` supports direct navigation to inner pages.

## Important customisation before publishing
Open `src/data.js` and replace:
- Example product titles, descriptions, prices, images and checkout URLs with your real products.
- The support email and business details with your real contact details.
- The sample catalogue is demonstration content, not a claim that these products are already available.

Checkout buttons are intentionally not connected to a payment gateway. Add the real Paystack payment/checkout URL for each product in `checkoutUrl` after your Paystack account and products are configured.

The contact form opens the visitor's email application. For a hosted form, connect a form provider or your own backend.

The legal pages are editable starter templates, not legal advice. Review them against your actual business operations and South African law (including POPIA and the Consumer Protection Act) before publishing. Do not promise a refund exclusion that conflicts with mandatory consumer rights.

## Deploy to GitHub Pages
This project is configured for GitHub Pages using relative Vite asset paths and hash-based routing.

1. Push the project to the `main` branch of your GitHub repository.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Open the **Actions** tab and wait for **Deploy Delights House to GitHub Pages** to finish.
5. Open the Pages URL shown in **Settings → Pages**.

Routes use hash URLs such as `https://username.github.io/repository/#/library`. This avoids GitHub Pages refresh/404 issues on nested routes.

If your default branch is not `main`, edit `.github/workflows/deploy.yml` and replace `main` with your branch name.
