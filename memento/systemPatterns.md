# System Patterns

## 1. System Architecture

The scraper is designed with a modular, capability-driven architecture:
- **Orchestrator**: The main `index.ts` file acts as an orchestrator, processing sites based on their declared capabilities.
- **Configuration**: `sites.ts` defines all site-specific configurations. Each site has a `capabilities` array (e.g., `['search', 'detail']`) that determines which scrapers can run.
- **Types**: `types/site.ts` and `types/vehicle.ts` provide strong typing for configuration and data structures.
- **Services**: A `fetchHtml.ts` service handles downloading web page content.
- **Scrapers**:
  - `searchScraper.ts`: Handles standard search scraping using axios.
  - `detailScraper.ts`: Handles detail page scraping.
  - `awbBallaratBrowserSearch.ts`: A special-purpose scraper using Puppeteer for JavaScript-rendered search pages.
- **Utilities**: `xpathHelpers.ts` provides reusable functions for parsing HTML and selecting nodes.
- **Validation**: `dataValidator.ts` contains logic to check the quality of scraped data.

## 2. Key Technical Decisions

- **TypeScript**: Chosen for its strong typing, which improves code maintainability.
- **XPath**: Used for its power and flexibility in navigating complex HTML documents.
- **@xmldom/xmldom**: Selected for robust, standards-compliant server-side DOM parsing.
- **Axios**: Used for making HTTP requests to fetch static HTML content.
- **Puppeteer**: Used for headless browser automation to scrape dynamic, JavaScript-rendered content.

## 3. Design Patterns

- **Strategy Pattern**: The architecture uses a strategy pattern. The orchestrator in `index.ts` selects the scraping strategy based on a combination of the site's `capabilities` array and the `supportsSearch` boolean. This allows it to choose between:
  - Standard Search (axios) -> Detail
  - Browser-based Search (Puppeteer) -> Detail
  - Detail Only
- **Configuration-Driven**: The entire process is driven by the `sites.ts` configuration. A new `supportsSearch` flag has been repurposed to distinguish between static and dynamic search pages, guiding the strategy pattern.
- **Singleton Pattern**: A single, reusable `DOMParser` instance is used across the application to prevent memory leaks and improve performance, implemented in `xpathHelpers.ts`.