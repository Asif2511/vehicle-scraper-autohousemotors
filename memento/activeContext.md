# Active Context

## 1. Current Focus

The current focus is on integrating and verifying the new Puppeteer-based search scraper for AWB Ballarat. This scraper handles JavaScript-rendered content, which the standard axios-based scraper cannot.

## 2. Recent Changes

- **Added Puppeteer Scraper**: A new file, `src/scrapers/awbBallaratBrowserSearch.ts`, has been created to perform a browser-based search on AWB Ballarat.
- **Updated Orchestrator**: The `processSite` function in `index.ts` has been modified to conditionally invoke the new Puppeteer scraper. The logic now uses the `supportsSearch` boolean as a flag to differentiate between axios-based and browser-based scraping for sites with the 'search' capability.
- **Updated Dependencies**: `puppeteer` and `@types/puppeteer` have been added to `package.json`.
- **Configured AWB Ballarat for Search**: The `sites.ts` configuration for AWB Ballarat has been updated to include the `'search'` capability and a `searchUrl`.

## 3. Next Steps

- **Run the Scraper**: Execute `npx ts-node src/index.ts` to confirm that the new logic processes both sites correctly.
- **Validate Output**: Check the console logs to ensure AutoHouse is scraped using the standard method and AWB Ballarat is scraped using the new Puppeteer scraper.
- **Data Validation**: Run the data validation script (`npm run validate-data`) to ensure data integrity.