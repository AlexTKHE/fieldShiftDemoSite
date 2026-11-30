# Fieldshift V3

A Vite prototype for the TMP 122 modular cleat. Baseball is the initial concept, with soccer and football shown as potential future designs. The product images are ImageGen concept renders based on the team’s shared pitch deck. The proposed two-outsole kit comes from the latest deck and venture outline. Fieldshift is a working brand name.

## Run the demo

With Node.js 22 installed, open a terminal in this folder.

```sh
npm ci
npm run dev
```

Open the local URL Vite prints. In the current UCSB folder, whose name contains a colon, the demo uses a local production preview. Restart it after source edits to rebuild. Use `npm run build` to produce the static site in `dist/`, and `npm run preview` to preview that build.

## Show it to a participant

1. Start on the first screen and ask what they think the cleat does.
2. Let them explore the three outsole concepts and the swap steps.
3. Ask about their last field change, what they would need to test, and what they think of the proposed kit price.
4. The feedback button downloads a plain-text response on the demo device. The form asks for no contact information and sends no data to a server.

This is a concept test. The images illustrate the intended mechanism. The lock, dirt tolerance, weight, and on-field feel still need testing.

## Push to GitHub and deploy

Create an empty GitHub repository. In this folder, replace the example URL with the one GitHub gives you and run these commands. [GitHub push guide](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github?platform=mac)

```sh
git remote add origin https://github.com/YOUR-USERNAME/fieldshift-v2.git
git push -u origin main
```

In Vercel, choose **Add New → Project** and import that repository. Use the repository root, where `package.json` lives. `vercel.json` sets the Vite preset, installs dependencies from the lockfile, runs `npm run build`, and serves `dist`. The project uses Node.js 22 and requires no environment variables. [Vercel Git import guide](https://vercel.com/docs/git)

## Design references

- [Nike Baseball](https://www.nike.com/w/baseball-1m67gz3yaepz60uk8z99fch)
- [New Balance FuelCell 4040 v8 Molded](https://www.newbalance.com/pd/fuelcell-4040-v8-molded/PL4040C8-D-065.html)
- [adidas Adizero Impact 2.0 Molded](https://www.adidas.com/us/adizero-impact-2.0-molded-baseball-cleats/JH6755.html)

References guided the product photography, typography hierarchy, and clear options. The [image prompts](IMAGE-PROMPTS.md) document the seven concept renders.

## Updated presentation demo
The shopping section supports youth/adult sizing, optional extra outsoles, same-size replacement parts, and an in-memory demo bag. No orders or payments are processed. Proposed sizes and prices are illustrative. The customer-feedback section remains local-only. Rail alternatives are proposed research directions, not implemented or tested changes.
