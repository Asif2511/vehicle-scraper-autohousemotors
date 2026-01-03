import { SiteConfig } from '../types/site';

export const SITES: { [key: string]: SiteConfig } = {
  AUTOHOUSE_MOTORS: {
    name: "AutoHouse Motors",
    baseUrl: "http://autohousemotors.com.au/",
    capabilities: ['search', 'detail'],
    supportsSearch: true,
    searchUrl: "http://autohousemotors.com.au/Used-Cars-For-Sale",
    xpaths: {
      search: {
        card: "//xhtml:div[contains(@class, 'box-product-hover')]",
        url: ".//xhtml:h3/@onclick",
        title: ".//xhtml:h3",
        price:
          ".//xhtml:div[contains(@class, 'default-price')]/xhtml:h4",
      },
      detail: {
        title:
          '//*[@id="contentJsonp"]/xhtml:div/xhtml:div/xhtml:div[1]/xhtml:div[2]/xhtml:h2',
        price:
          '//*[@id="contentJsonp"]/xhtml:div/xhtml:div/xhtml:div[1]/xhtml:div[2]/xhtml:div/xhtml:span[1]',
        odometer:
          '//*[@id="Vehicle_Details"]/xhtml:div/xhtml:table/xhtml:tbody/xhtml:tr[2]/xhtml:td/xhtml:b',
        stockNumber:
          '//*[@id="Vehicle_Details"]/xhtml:div/xhtml:table/xhtml:tbody/xhtml:tr[1]/xhtml:td/xhtml:b',
        description:
          '//*[@id="contentJsonp"]/xhtml:div/xhtml:div/xhtml:div[2]/xhtml:div[1]/xhtml:div[2]/xhtml:p',
        images: '//*[@id="galleria"]/xhtml:a/@href'
      }
    }
  },
  AWB_BALLARAT: {
    name: "AWB Ballarat",
    baseUrl: "https://www.awballarat.com.au/",
    capabilities: ['search', 'detail'],
    supportsSearch: false, // Important: This remains false to trigger browser-based scraping
    searchUrl: "https://www.awballarat.com.au/used-vehicles/",
    // These detailUrls will be used as a fallback if the browser search fails or for detail-only runs.
    detailUrls: [
      "https://www.awballarat.com.au/vehicle/2021-honda-cr-v-rw-my22-vti-lx-awd-white-1a-wagon/78913/",
      "https://www.awballarat.com.au/vehicle/2017-toyota-corolla-zre182r-ascent-sport-silver-7sp-hatchback/78822/"
    ],
    testUrls: [
      "https://www.awballarat.com.au/vehicle/2021-honda-cr-v-rw-my22-vti-lx-awd-white-1a-wagon/78913/"
    ],
    xpaths: {
      search: {
        card: "//article[contains(@class,'elementor-post')]",
        url: ".//h4/a/@href",
        title: ".//h4",
        price: ".//*[contains(text(),'$')]"
      },
      detail: {
        title:
          '/html/body/div[2]/section[1]/div[2]/div/div/section[1]/div/div/div/div[2]/div/h2',
        price:
          '/html/body/div[2]/section[1]/div[2]/div/div/section[1]/div/div/div/div[1]/div/h6',
        odometer:
          '/html/body/div[2]/section[2]/div/div/div/section[3]/div/div[1]/div/div[2]/div/div',
        stockNumber:
          '/html/body/div[2]/section[5]/div/div/div/section[5]/div/div[3]/div/div[2]/div/div',
        description:
          '//*[@id="carmaincontent"]/div',
        images:
          '/html/body/div[2]/section[1]/div[2]/div/div/div[1]/div/div[1]/div/div/div[2]/div/div//img/@src'
      }
    }
  }
};
