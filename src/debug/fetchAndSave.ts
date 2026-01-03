import { promises as fs } from "fs";
import { fetchHtml } from "../services/fetchHtml";
import { SITES } from "../config/sites";
import path from "path";

/**
 * A debug script to fetch the HTML of a site and save it to a file for inspection.
 */
async function fetchAndSave() {
  const targetSite = SITES.AUTOHOUSE_MOTORS;
  const outputDir = path.resolve(__dirname, "../../debug_output");
  const outputFile = path.join(outputDir, "autohouse_motors_search.html");

  console.log(`--- Fetching HTML for: ${targetSite.searchUrl} ---`);

  try {
    // Ensure the output directory exists
    await fs.mkdir(outputDir, { recursive: true });

    const html = await fetchHtml(targetSite.searchUrl);
    await fs.writeFile(outputFile, html);

    console.log(`✅ HTML content saved successfully to: ${outputFile}`);
    console.log("You can now inspect this file to verify the site's structure and update the XPaths if necessary.");

  } catch (error) {
    console.error("❌ Failed to fetch or save HTML:", error);
  }
}

fetchAndSave();