# Technical Context

## 1. Technologies Used

- **Language**: TypeScript 5.x
- **Runtime**: Node.js
- **Key Libraries**:
  - `@xmldom/xmldom`: For parsing HTML strings into a DOM structure.
  - `xpath`: For querying the DOM using XPath expressions.
  - `axios`: For making HTTP requests.
  - `puppeteer`: For headless browser automation to scrape dynamic content.
  - `typescript`: For compiling TypeScript to JavaScript.
  - `ts-node`: For running TypeScript files directly without pre-compilation.

## 2. Development Setup

To run the project, you need to have Node.js and npm installed. The development dependencies can be installed by running `npm install`.

The scraper can be executed by running the main `index.ts` file, for example:
```bash
npx ts-node src/index.ts
```

## 3. Technical Constraints

- **Dynamic Content**: The scraper primarily works with server-rendered HTML. However, it now includes an optional Puppeteer-based scraper to handle JavaScript-rendered content for specific, configured sites (e.g., AWB Ballarat). This is not a general solution for all dynamic sites.
- **Bot-Detection**: Some websites may have measures in place to block scrapers. The current implementation does not include any advanced techniques to bypass such measures (e.g., rotating proxies, user-agent spoofing).

## 4. Dependencies

The project's dependencies are listed in the `package.json` file. Key dependencies include `@xmldom/xmldom` for DOM parsing and `xpath` for XPath evaluation.