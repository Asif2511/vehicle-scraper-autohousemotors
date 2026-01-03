import { scrapeSearchPage } from "../scrapers/searchScraper";
import { SITES } from "../config/sites";
import { SearchVehicle } from "../types/vehicle";

/**
 * A debug script to validate the integrity of extracted vehicle URLs.
 *
 * This script runs the search scraper and performs the following checks on each URL:
 * - Ensures the URL is absolute.
 * - Verifies it starts with "http" or "https".
 */
async function validateUrls() {
  console.log("--- Starting URL Validation ---");

  const vehicles: SearchVehicle[] = await scrapeSearchPage(
    SITES.AUTOHOUSE_MOTORS
  );

  if (vehicles.length === 0) {
    console.log("⚠️ No vehicles found to validate.");
    return;
  }

  console.log(`\nFound ${vehicles.length} vehicles. Running validation...\n`);

  let invalidUrlCount = 0;

  for (const vehicle of vehicles) {
    const { url } = vehicle;
    let isValid = true;
    const reasons: string[] = [];

    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      isValid = false;
      reasons.push('Does not start with "http://" or "https://"');
    }

    try {
      new URL(url);
    } catch (error) {
      isValid = false;
      reasons.push("Not a valid absolute URL");
    }

    if (isValid) {
      console.log(`✅ PASS: ${url}`);
    } else {
      invalidUrlCount++;
      console.log(`❌ FAIL: ${url} (Reasons: ${reasons.join(", ")})`);
    }
  }

  console.log("\n--- Validation Complete ---");
  if (invalidUrlCount === 0) {
    console.log("🎉 All extracted URLs are valid.");
  } else {
    console.log(
      `🚨 Found ${invalidUrlCount} invalid URL(s). Please review the extraction logic.`
    );
  }
}

validateUrls();