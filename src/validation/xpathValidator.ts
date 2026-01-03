import { SITES } from '../config/sites';
import { fetchHtml } from '../services/fetchHtml';
import { parseHtml, selectAll, selectText } from '../utils/xpathHelpers';
import xpath from 'xpath';

type SiteName = keyof typeof SITES;

interface ValidationResult {
  site: SiteName;
  page: 'search' | 'detail';
  xpath: string;
  expression: string;
  status: 'PASS' | 'FAIL';
  reason?: string;
  suggestion?: string;
}

const DYNAMIC_ID_REGEX = /@id=['"]\w*\d+\w*['"]/; // Look for ids with numbers

const validateXpath = (
  doc: Document,
  expression: string
): { status: 'PASS' | 'FAIL'; reason?: string; suggestion?: string } => {
  if (DYNAMIC_ID_REGEX.test(expression)) {
    return {
      status: 'FAIL',
      reason: 'XPath relies on a potentially dynamic ID.',
      suggestion: 'Use a more stable attribute, like class or a containing element.',
    };
  }

  try {
    const nodes = xpath.select(expression, doc);
    if (!Array.isArray(nodes) || nodes.length === 0) {
      return {
        status: 'FAIL',
        reason: 'XPath matched 0 nodes.',
        suggestion: 'Check the HTML structure and adjust the XPath. Consider using `contains()` for classes.',
      };
    }
  } catch (error) {
    return {
      status: 'FAIL',
      reason: `XPath evaluation failed: ${(error as Error).message}`,
      suggestion: 'Verify the XPath syntax is correct.',
    };
  }

  return { status: 'PASS' };
};

const main = async () => {
  const report: ValidationResult[] = [];

  for (const siteName in SITES) {
    const site = SITES[siteName as SiteName];
    console.log(`\nValidating site: ${siteName}...`);

    let searchDoc: Document;
    try {
      const searchHtml = await fetchHtml(site.searchUrl);
      searchDoc = parseHtml(searchHtml);
    } catch (error) {
      console.error(`Failed to fetch or process search page for ${siteName}:`, error);
      continue; // Skip to next site
    }

    // 1. Validate Search Page XPaths
    for (const key in site.xpaths.search) {
      const expression = (site.xpaths.search as any)[key];
      if (!expression) continue;

      console.log(`  - Validating search XPath for: ${key}`);
      const result = validateXpath(searchDoc, expression);
      report.push({
        site: siteName as SiteName,
        page: 'search',
        xpath: key,
        expression,
        ...result,
      });
    }

    // 2. Validate Detail Page XPaths
    let vehicleUrl: string | undefined;

    try {
      // Get first vehicle URL
      const { search } = site.xpaths;

      const searchXpaths = site.xpaths.search as { card?: string, url: string };
      if (searchXpaths.card) {
        const cardNode = xpath.select1(searchXpaths.card, searchDoc) as Node | undefined;
        if (cardNode) {
          const relativeUrl = selectText(cardNode, searchXpaths.url);
          if (relativeUrl) {
            vehicleUrl = new URL(relativeUrl, site.baseUrl).toString();
          }
        }
      } else {
        const urlNodes = selectAll(searchDoc, search.url) as Attr[];
        const rawUrl = urlNodes[0]?.value;
        if (rawUrl) {
          const relativeUrl = rawUrl.includes("window.location=")
            ? rawUrl.split("'")[1]
            : rawUrl;
          vehicleUrl = new URL(relativeUrl, site.baseUrl).toString();
        }
      }

      if (!vehicleUrl) {
        console.error(`  - Could not extract a vehicle URL for ${siteName}. Skipping detail page validation.`);
      } else {
        console.log(`  - Fetching detail page: ${vehicleUrl}`);
        const detailHtml = await fetchHtml(vehicleUrl);
        const detailDoc = parseHtml(detailHtml);

        for (const key in site.xpaths.detail) {
          const expression = (site.xpaths.detail as any)[key];
          if (!expression) continue;

          console.log(`  - Validating detail XPath for: ${key}`);
          const result = validateXpath(detailDoc, expression);
          report.push({
            site: siteName as SiteName,
            page: 'detail',
            xpath: key,
            expression,
            ...result,
          });
        }
      }
    } catch (error) {
      console.error(`  - Failed to process detail page for ${siteName}:`, error);
    }
  }

  // Generate and print the report
  console.log('\n--- XPath Validation Report ---');
  const failed = report.filter((r) => r.status === 'FAIL');

  if (failed.length === 0) {
    console.log('✅ All XPaths passed validation!');
  } else {
    failed.forEach((res) => {
      console.log(`
❌ FAIL: ${res.site} - ${res.page} - ${res.xpath}
   - XPath: ${res.expression}
   - Reason: ${res.reason}
   - Suggestion: ${res.suggestion}
      `);
    });
  }
};

main().catch(console.error);