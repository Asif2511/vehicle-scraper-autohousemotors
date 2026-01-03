import { scrapeSearchPage } from "../scrapers/searchScraper";
import { scrapeVehicleDetail } from "../scrapers/detailScraper";
import { SITES } from "../config/sites";
import { validateVehicleData } from "../validation/dataValidator";

(async () => {
  try {
    console.log("🚀 Starting data validation process...");

    // 1. Scrape search page to get vehicle URLs
    const vehicles = await scrapeSearchPage(SITES.AUTOHOUSE_MOTORS);
    if (!vehicles.length) {
      console.log("No vehicles found on the search page.");
      return;
    }

    // 2. Scrape the first vehicle's detail page
    const firstVehicleUrl = vehicles[0].url;
    console.log(`🔎 Scraping detail page: ${firstVehicleUrl}`);
    const vehicleDetail = await scrapeVehicleDetail(firstVehicleUrl, SITES.AUTOHOUSE_MOTORS);

    // 3. Validate the scraped data
    console.log("📊 Validating vehicle data...");
    const qualityReport = validateVehicleData(vehicleDetail);

    // 4. Print the report
    console.log("\n--- Data Quality Report ---");
    console.log("Scraped Data:", vehicleDetail);
    
    if (qualityReport.isValid) {
      console.log("\n✅ Validation Passed");
    } else {
      console.log("\n❌ Validation Failed");
    }

    if (qualityReport.errors.length) {
      console.log("\nErrors:");
      qualityReport.errors.forEach(err => console.log(`- ${err}`));
    }

    if (qualityReport.warnings.length) {
      console.log("\nWarnings:");
      qualityReport.warnings.forEach(warn => console.log(`- ${warn}`));
    }
    
    console.log("\n--- End of Report ---\n");

  } catch (error) {
    console.error("An error occurred during the validation process:", error);
  }
})();