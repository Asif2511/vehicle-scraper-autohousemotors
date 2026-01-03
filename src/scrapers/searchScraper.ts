import { fetchHtml } from "../services/fetchHtml";
import { DEBUG } from "../config/debug";
import {
  parseHtml,
  selectAll,
  selectText,
  selectAttribute,
} from "../utils/xpathHelpers";
import { SearchVehicle } from "../types/vehicle";
import { SiteConfig } from "../types/site";

export async function scrapeSearchPage(
  site: SiteConfig,
  htmlContent?: string
): Promise<SearchVehicle[]> {
  if (!site.supportsSearch) {
    console.warn(
      `⚠️ Skipping search for ${site.name}: Search scraping is not supported.`
    );
    return [];
  }

  if (!site.searchUrl) {
    // This error should not be hit if the orchestrator logic is sound, but it's a good safeguard.
    console.error(
      `❌ Configuration error: A 'searchUrl' is required for search scraping on ${site.name}.`
    );
    return [];
  }

  const html = htmlContent ?? (await fetchHtml(site.searchUrl));
  let doc = parseHtml(html);

  if (!site.xpaths.search) {
    console.error(
      `❌ Configuration error: 'search' XPaths are required for search scraping on ${site.name}.`
    );
    return [];
  }

  const { card, url, title, price } = site.xpaths.search;

  if (!card) {
    console.error(
      `❌ Configuration error: A 'card' XPath is required for search scraping on ${site.name}.`
    );
    return [];
  }

  let cards = selectAll(doc, card);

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

  // De-reference the large objects to allow garbage collection
  doc = null as any;
  cards = null as any;

  return vehicles;
}
