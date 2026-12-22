# Ephesus Visitor Guide

Prepare for a self-guided visit to Ephesus with an admission budget, optional Terrace Houses and a checklist you can print.

[Open the interactive tool](https://muratbasar.github.io/ephesus-visitor-guide/) · [Download the project](https://github.com/muratbasar/ephesus-visitor-guide/archive/refs/heads/main.zip)

## Plan admission without double counting

Enter the current fee for visitors paying the same rate. Two visitors at a fictional €11.50 each give €23. Add a fictional €3 supplement per person to reach €29. For a combination ticket enter the combined price and a zero supplement.

Selecting the Terrace Houses adds a separate preparation task. Check current prices, eligibility, hours and access before the visit. Use a separate calculation for other admission categories and add the subtotals yourself. Print a copy before closing the page.

## Run locally

Extract the archive and open `index.html` in a browser. The tool works from the local files without a build step or a network connection. It keeps inputs in the tab and uses no analytics or external scripts. Use **Print** to save a PDF.

The calculations and interface live in `app.js`. Run `node --test test.cjs` with Node.js 20 or newer to check the logic. No packages are required.

## Planning references

These related pages on **visittoephesus.com** are part of the publisher’s travel portfolio.

- [Visit Ephesus](https://visittoephesus.com/guides/ephesus-ancient-city/) — Orient yourself before your first walk through the ruins.
- [Ephesus Travel Guide](https://visittoephesus.com/guides/) — Look up transport and other practical details.
- [Ephesus Entrance Fee](https://visittoephesus.com/guides/ephesus-entrance-fee/) — Check admission categories before entering your estimates.
