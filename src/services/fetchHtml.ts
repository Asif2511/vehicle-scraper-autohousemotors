import axios from "axios";
import http from "http";
import https from "https";
import fs from "fs";
import path from "path";
import { DEBUG } from "../config/debug";

const MAX_RETRIES = 3;
const RETRY_DELAY = 2000; // 2 seconds
const REQUEST_TIMEOUT = 15000; // 15 seconds

const httpAgent = new http.Agent({ keepAlive: true });
const httpsAgent = new https.Agent({ keepAlive: true });

export async function fetchHtml(url: string): Promise<string> {
  let lastError: Error | null = null;

  for (let i = 0; i < MAX_RETRIES; i++) {
    try {
      const response = await axios.get(url, {
        timeout: REQUEST_TIMEOUT,
        httpAgent: url.startsWith("https:") ? undefined : httpAgent,
        httpsAgent: url.startsWith("https:") ? httpsAgent : undefined,
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/108.0.0.0 Safari/537.36",
        },
      });
      if (DEBUG) {
        console.log(`HTML length: ${response.data.length}`);
      }
      return response.data;
    } catch (error) {
      lastError = error as Error;
      console.error(`Attempt ${i + 1} failed for ${url}: ${lastError.message}`);
      if (i < MAX_RETRIES - 1) {
        await new Promise(res => setTimeout(res, RETRY_DELAY));
      }
    }
  }

  throw new Error(`Failed to fetch HTML from ${url} after ${MAX_RETRIES} attempts. Last error: ${lastError?.message || 'Unknown error'}`);
}

export function saveHtmlToFile(html: string, filename: string): void {
  const dir = path.join(process.cwd(), "debug_output");
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const filepath = path.join(dir, filename);
  fs.writeFileSync(filepath, html);
  if (DEBUG) {
    console.log(`HTML content saved to ${filepath}`);
  }
}
