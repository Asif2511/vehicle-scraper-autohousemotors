import { fetchHtml } from "../services/fetchHtml";
import { SITES } from "../config/sites";

/**
 * A temporary debug script to diagnose scraping issues.
 * 
 * This script fetches the HTML of a search URL, checks for expected keywords,
 * and provides a conclusion on whether the page is dynamically rendered.
 */
async function debugScraper() {
  console.log("--- Starting Scraper Debug ---");

  const targetSite = SITES.AUTOHOUSE_MOTORS;
  const searchUrl = targetSite.searchUrl;

  console.log(`Fetching HTML for: ${searchUrl}`);

  try {
    const html = await fetchHtml(searchUrl);
    console.log(`HTML length: ${html.length}`);

    const keywords = ["$", "Stock", "km"];
    let keywordsFound = 0;

    console.log("\n--- Keyword Analysis ---");
    keywords.forEach(keyword => {
      const found = html.toLowerCase().includes(keyword.toLowerCase());
      console.log(`- Keyword "${keyword}" found: ${found}`);
      if (found) {
        keywordsFound++;
      }
    });

    console.log("\n--- Debugging Conclusion ---");
    if (html.length < 5000 || keywordsFound < 2) {
      console.log("Result: The page appears to be JavaScript-rendered or is not returning the expected content.");
      console.log("The low HTML length and missing keywords suggest that the main content is loaded dynamically.");
      console.log("Recommendation: The current axios-based scraping approach is NOT suitable for this page. A browser-based scraper (e.g., using Puppeteer or Playwright) is recommended.");
    } else {
      console.log("Result: The page appears to be server-rendered with the expected content.");
      console.log("Recommendation: The current axios-based scraping approach is suitable for this page.");
    }

  } catch (error) {
    console.error("\n--- An Error Occurred ---");
    console.error(error);
    console.log("\nRecommendation: Verify the URL is correct and the website is accessible. If the issue persists, the site may be blocking requests.");
  } finally {
    console.log("\n--- Debug Complete ---");
  }
}

debugScraper();