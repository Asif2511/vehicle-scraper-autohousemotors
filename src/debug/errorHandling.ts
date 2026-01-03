import { fetchHtml } from '../services/fetchHtml';
import { scrapeSearchPage } from '../scrapers/searchScraper';
import { scrapeVehicleDetail } from '../scrapers/detailScraper';
import { SITES } from '../config/sites';
import { VehicleDetail } from '../types/vehicle';

const runTest = async (name: string, testFn: () => Promise<boolean>) => {
  console.log(`\n--- Running Test: ${name} ---`);
  try {
    const success = await testFn();
    console.log(`[${success ? '✅ PASS' : '❌ FAIL'}]: ${name}`);
    return success;
  } catch (error) {
    console.error(`[❌ FAIL]: ${name} - Unexpected error:`, error);
    return false;
  }
};

const testInvalidUrl = async (): Promise<boolean> => {
  try {
    await fetchHtml('http://this-is-not-a-valid-domain.invalid');
    return false; // Should have thrown an error
  } catch (error) {
    console.log('Caught expected error for invalid URL.');
    return true;
  }
};

const test404Response = async (): Promise<boolean> => {
  try {
    await fetchHtml('https://www.autohousemotors.com.au/this-page-does-not-exist');
    return false; // Should have thrown an error
  } catch (error) {
    console.log('Caught expected error for 404 response.');
    return true;
  }
};

const testTimeout = async (): Promise<boolean> => {
  try {
    // This IP is in a range that is not publicly routable, likely to cause a timeout.
    await fetchHtml('http://10.255.255.1');
    return false; // Should have thrown an error
  } catch (error) {
    console.log('Caught expected error for timeout.');
    return true;
  }
};

const testEmptyHtml = async (): Promise<boolean> => {
  let searchSuccess = false;
  let detailSuccess = false;

  try {
    const searchResult = await scrapeSearchPage(SITES.AUTOHOUSE_MOTORS, '');
    if (Array.isArray(searchResult) && searchResult.length === 0) {
      console.log('Search scraper handled empty HTML correctly.');
      searchSuccess = true;
    } else {
      console.error('Search scraper failed to handle empty HTML.');
    }
  } catch (error) {
    console.error('Search scraper threw an unexpected error with empty HTML:', error);
  }

  try {
    const detailResult = await scrapeVehicleDetail('mock-url', SITES.AUTOHOUSE_MOTORS, '');
    const isEmpty = Object.values(detailResult).every(val => (Array.isArray(val) ? val.length === 0 : val === ''));
    if (isEmpty) {
      console.log('Detail scraper handled empty HTML correctly.');
      detailSuccess = true;
    } else {
      console.error('Detail scraper failed to handle empty HTML. Received:', detailResult);
    }
  } catch (error) {
    console.error('Detail scraper threw an unexpected error with empty HTML:', error);
  }

  return searchSuccess && detailSuccess;
};

const main = async () => {
  console.log('--- Starting Error Handling Tests ---');
  const results = await Promise.all([
    runTest('Invalid URL', testInvalidUrl),
    runTest('404 Not Found', test404Response),
    runTest('Request Timeout', testTimeout),
    runTest('Empty HTML Content', testEmptyHtml),
  ]);

  const allPassed = results.every(Boolean);
  console.log(`\n--- Test Summary ---`);
  console.log(`All tests passed: ${allPassed ? '✅ Yes' : '❌ No'}`);
  console.log('--------------------');
};

main();