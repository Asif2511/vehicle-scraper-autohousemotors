# Test Support Plan

This document outlines the plan to add test support for the AWB Ballarat detail scraper.

### Proposed Plan:

The plan is to create a more robust and scalable testing mechanism directly within the existing framework. Instead of a one-off function, a dedicated configuration for testing will be introduced.

1.  **Introduce a `testUrls` array to the `SiteConfig`**:
    Update the site configuration in `src/config/sites.ts` for `AWB_BALLARAT` to include a new `testUrls` property. This array will hold the hardcoded URL(s) specifically for testing, separating them from the existing `detailUrls` used for production scraping.

2.  **Create a Generic `testSite` Function**:
    In `src/index.ts`, replace the existing `testAwBallaratDetailScrape` function with a more versatile `testSite(siteKey)` function. This function will:
    *   Accept a `siteKey` to identify which site to test.
    *   Look for the `testUrls` array in the site's configuration.
    *   If `testUrls` are found, it will iterate over them, calling the existing `scrapeVehicleDetail` for each URL.
    *   It will log the scraped data to the console, fulfilling the requirement to verify that data fields are populated.

3.  **Update the Main Execution Flow**:
    Modify the main self-executing function at the end of `src/index.ts` to call the new `testSite('AWB_BALLARAT')` function after the main processing loop. This keeps the test execution separate from the primary scraping logic.

### Mermaid Diagram:

```mermaid
flowchart TD
    subgraph "Current State"
        A["index.ts: IIFE"] --> B{Loop All Sites}
        B --> C["processSite()"]
        C --> D["testAwBallaratDetailScrape()"]
    end

    subgraph "Proposed State"
        E["index.ts: IIFE"] --> F{Loop All Sites}
        F --> G["processSite()"]
        G --> H["testSite('AWB_BALLARAT')"]
    end
    
    subgraph "sites.ts Change"
        I[AWB_BALLARAT Config] --> J["detailUrls: [...]"]
        I -- Add --> K["testUrls: [...]"]
    end

    style D fill:#f9f,stroke:#333,stroke-width:2px
    style H fill:#ccf,stroke:#333,stroke-width:2px
    style K fill:#ccf,stroke:#333,stroke-width:2px