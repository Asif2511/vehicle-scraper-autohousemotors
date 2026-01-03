import puppeteer from 'puppeteer';
import { SiteConfig } from '../types/site';
import { SearchVehicle } from '../types/vehicle';
import { selectAll, selectAttribute, selectText } from '../utils/xpathHelpers';
import { parseHtml } from '../utils/xpathHelpers';

/**
 * Scrapes the search page of AWB Ballarat using a headless browser (Puppeteer).
 * This function is intended for sites where search results are loaded dynamically with JavaScript,
 * making them unscrapable with simple HTTP requests.
 *
 * @param site - The site configuration for AWB Ballarat.
 * @returns A promise that resolves to an array of SearchVehicle objects.
 */
export async function scrapeAwbBallaratSearchPage(
  site: SiteConfig,
): Promise<SearchVehicle[]> {
  if (!site.searchUrl) {
    console.error(`❌ Configuration error: A 'searchUrl' is required for browser-based search on ${site.name}.`);
    return [];
  }

  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  try {
    console.log(`🚀 Launching browser and navigating to ${site.searchUrl}`);
    await page.goto(site.searchUrl, { waitUntil: 'networkidle2' });

    // Wait for the vehicle cards to be rendered by JavaScript
    const cardSelector = site.xpaths.search?.card.replace(/_#text/g, " ").replace(/\[contains\s*\(\s*@class\s*,\s*'([^']*)'\s*\)\]/g, ".$1").replace(/\[contains\s*\(\s*text\s*\(\)\s*,\s*'([^']*)'\s*\)\]/g, ":contains('$1')").replace(/\/\//g, " ").replace(/\[@([^\]]*)\]/g, "[$1]").replace(/xhtml:/g, " ");

    if (!cardSelector) {
        throw new Error("Card selector is not defined in xpaths");
    }

    console.log(`... waiting for selector: ${cardSelector}`);
    
    await page.waitForSelector(cardSelector, { timeout: 15000 });

    const htmlContent = await page.content();
    const doc = parseHtml(htmlContent);

    if (!site.xpaths.search) {
      throw new Error(`'search' XPaths are required for browser-based scraping on ${site.name}.`);
    }
    const { card, url, title, price } = site.xpaths.search;
    const cards = selectAll(doc, card);
    
    console.log(`✅ Found ${cards.length} vehicle cards on the page.`);

    const vehicles: SearchVehicle[] = [];
    for (const cardNode of cards) {
      const rawUrl = selectAttribute(cardNode, url);
      const relativeUrl = rawUrl.includes("'") ? rawUrl.split("'")[1] : rawUrl;
      
      vehicles.push({
        url: new URL(relativeUrl, site.baseUrl).toString(),
        title: selectText(cardNode, title),
        price: selectText(cardNode, price),
      });
    }
    
    return vehicles;

  } catch (error) {
    console.error(`❌ An error occurred during the browser-based scrape for ${site.name}:`, error);
    return [];
  } finally {
    await browser.close();
    console.log(`🔒 Browser closed.`);
  }
}