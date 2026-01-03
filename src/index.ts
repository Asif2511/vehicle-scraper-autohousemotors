import { scrapeSearchPage } from "./scrapers/searchScraper";
import { scrapeAwbBallaratSearchPage } from "./scrapers/awbBallaratBrowserSearch";
import { scrapeVehicleDetail } from "./scrapers/detailScraper";
import { SITES } from "./config/sites";
import { SearchVehicle, VehicleDetail } from "./types/vehicle";
import { SiteConfig } from "./types/site";

async function processSite(siteKey: string) {
  const site: SiteConfig = SITES[siteKey];
  console.log(`\n--------------------------------------------------`);
  console.log(`Processing site: ${site.name}`);
  console.log(`--------------------------------------------------`);

  let vehicleUrls: string[] = [];

  // 1. Discover URLs based on capabilities
  if (site.capabilities.includes('search')) {
    console.log("🔍 This site supports search. Discovering vehicle URLs...");
    let searchResults: SearchVehicle[] = [];
    if (site.supportsSearch) {
      searchResults = await scrapeSearchPage(site);
    } else if (site.name === "AWB Ballarat") {
      console.log("🌐 This site requires a browser for search. Using Puppeteer...");
      searchResults = await scrapeAwbBallaratSearchPage(site);
    } else {
        console.log(`ℹ️ Skipping search for ${site.name}: Site requires JavaScript rendering for search results, and no browser-based scraper is configured.`);
    }

    vehicleUrls = searchResults.map((v) => v.url);
    if (searchResults.length > 0) {
      console.log(`✅ Found ${vehicleUrls.length} vehicles from search page.`);
    } else {
      console.log(`⚠️ No vehicles found from search. Checking for predefined detail URLs...`);
      if (site.detailUrls && site.detailUrls.length > 0) {
          console.log(`... found ${site.detailUrls.length} predefined URLs. Proceeding with those.`);
          vehicleUrls = site.detailUrls;
      }
    }
  } else if (site.capabilities.includes('detail')) {
    if (site.detailUrls && site.detailUrls.length > 0) {
      console.log("ℹ️ This site only supports detail scraping. Using predefined URLs.");
      vehicleUrls = site.detailUrls;
    } else {
      console.log(`ℹ️ Skipping detail scrape for ${site.name}: No predefined URLs provided.`);
      return; // Skip processing for this site
    }
  } else {
    console.error(`❌ Configuration error: ${site.name} has no 'search' or 'detail' capability defined.`);
    return;
  }

  if (vehicleUrls.length === 0) {
    console.log("⚠️ No vehicle URLs to process.");
    return;
  }

  // 2. Scrape Details for each URL
  console.log(`\n🚗 Scraping detail pages for ${site.name}...`);
  for (const url of vehicleUrls) {
    try {
      console.log(`\n--- Scraping ${url} ---`);
      const detail: VehicleDetail = await scrapeVehicleDetail(url, site);
      console.log("✅ Scraped Details:", {
        title: detail.title,
        price: detail.price,
        odometer: detail.odometer,
        stockNumber: detail.stockNumber,
      });
    } catch (error) {
      console.error(`❌ Failed to scrape ${url}:`, error);
    }
  }
}
async function testSite(siteKey: string) {
  const site: SiteConfig = SITES[siteKey];
  if (!site.testUrls || site.testUrls.length === 0) {
    console.log(`\n--------------------------------------------------`);
    console.log(`ℹ️ No tests configured for: ${site.name}`);
    console.log(`--------------------------------------------------`);
    return;
  }

  console.log(`\n--------------------------------------------------`);
  console.log(`🧪 Running Detail Scrape Tests for: ${site.name}`);
  console.log(`--------------------------------------------------`);

  for (const url of site.testUrls) {
    try {
      console.log(`\n--- Testing ${url} ---`);
      const detail: VehicleDetail = await scrapeVehicleDetail(url, site);
      console.log("✅ Scraped Details:", {
        title: detail.title,
        price: detail.price,
        odometer: detail.odometer,
        stockNumber: detail.stockNumber,
        description: detail.description,
        images: detail.images,
      });
    } catch (error) {
      console.error(`❌ Failed to scrape ${url}:`, error);
    }
  }
}

(async () => {
  try {
    const siteKeys = Object.keys(SITES);
    console.log(`Found ${siteKeys.length} sites to process: ${siteKeys.join(', ')}`);

    for (const siteKey of siteKeys) {
      await processSite(siteKey);
    }

    console.log("\n\n✅ All sites processed. Running tests...");

    for (const siteKey of siteKeys) {
      await testSite(siteKey);
    }

    console.log("\n\n✅ All tests completed.");

  } catch (error) {
    console.error("❌ A top-level error occurred during the scraping process:", error);
  }
})();
