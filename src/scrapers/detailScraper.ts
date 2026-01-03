import { fetchHtml } from "../services/fetchHtml";
import {
  parseHtml,
  selectText,
  selectAll,
  selectAttribute,
} from "../utils/xpathHelpers";
import { VehicleDetail } from "../types/vehicle";
import { SiteConfig } from "../types/site";

export async function scrapeVehicleDetail(
  url: string,
  site: SiteConfig,
  htmlContent?: string
): Promise<VehicleDetail> {
  const html = htmlContent ?? (await fetchHtml(url));
  const doc = parseHtml(html);

  const xp = site.xpaths.detail;

  const getText = (path: string): string => {
    return selectText(doc, path);
  };

  const imageNodes = selectAll(doc, xp.images) as Attr[];
  const images = imageNodes
    .map((img: Attr) => img.value)
    .filter(Boolean)
    .map((url: string) => url.startsWith("//") ? `http:${url}` : url);

  return {
    title: getText(xp.title),
    price: getText(xp.price),
    odometer: getText(xp.odometer),
    stockNumber: getText(xp.stockNumber),
    description: getText(xp.description),
    images,
  };
}
