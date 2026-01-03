# Vehicle Scraper

This project is a web scraper built with TypeScript and Node.js to extract vehicle data from dealership websites. It is designed to be simple and easily adaptable for different sites by configuring XPath selectors.

## Tech Stack

- **Node.js**: JavaScript runtime for executing the scraper.
- **TypeScript**: For type safety and modern JavaScript features.
- **axios**: To perform HTTP requests and fetch website HTML.
- **@xmldom/xmldom**: To parse HTML strings into a DOM structure.
- **xpath**: To query the DOM using XPath expressions and extract data.
- **ts-node**: To execute TypeScript files directly without a separate compilation step.

## Prerequisites

Ensure you have the following software installed on your local machine:

- [Node.js](https://nodejs.org/en/) (v16 or later)
- [npm](https://www.npmjs.com/) (included with Node.js)

## Getting Started

Follow these steps to set up and run the project locally.

### 1. Clone the Repository

First, clone this repository to your local machine.

```bash
git clone <repository-url>
cd vehicle-scraper-autohousemotors
```

### 2. Install Dependencies

Install the required npm packages by running the following command in the project root:

```bash
npm install
```

## How to Run the Project

To run the scraper, execute the main script using `ts-node`. This will start the scraping process as defined in `src/index.ts`.

```bash
npx ts-node src/index.ts
```

Upon execution, the script will:
1. Scrape the search results page to find all vehicle listings.
2. Print the list of vehicles found.
3. Scrape the detail page of the first vehicle in the list.
4. Print the detailed vehicle information.
## A Note on JavaScript-Rendered Content

This section explains a key technical limitation of the current scraper implementation, particularly concerning the AWB Ballarat website.

### Server-Rendered vs. JavaScript-Rendered Pages

Web pages can be delivered to your browser in two primary ways:

1.  **Server-Side Rendering (SSR)**: The server generates the full HTML for a page, including all the content, and sends it to your browser. The content is immediately available in the initial HTML source code. Our scraper is optimized for this type of page.
2.  **Client-Side Rendering (CSR)**: The server sends a minimal HTML shell, and JavaScript code then runs in the browser to fetch data and generate the content dynamically.

### Why AWB Ballarat Search Scraping is Not Supported

The current scraping mechanism uses `axios` to fetch the HTML of a webpage and `@xmldom/xmldom` to parse it. This stack works perfectly for server-rendered (SSR) pages because the vehicle data is present in the initial HTML document.

However, the **AWB Ballarat search results page uses client-side rendering (CSR)** to load its vehicle listings. When `axios` requests the page, it receives the initial, nearly-empty HTML shell *before* the JavaScript has had a chance to run. Since our toolchain does not execute JavaScript, it cannot see the vehicle listings that are loaded dynamically after the page loads.

As a result, search scraping for AWB Ballarat is unsupported.

### Detail Scraping Still Works

Fortunately, the individual vehicle detail pages on AWB Ballarat appear to be server-rendered. If you provide a direct URL to a specific vehicle, the `detailScraper` can successfully extract its data, as the required information is present in the initial HTML source.