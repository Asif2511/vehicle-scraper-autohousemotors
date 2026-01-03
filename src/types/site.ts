export type SiteConfig = {
  name: string;
  baseUrl: string;
  capabilities: ('search' | 'detail')[];
  supportsSearch: boolean;
  searchUrl?: string; // Optional: only needed if 'search' is a capability
  detailUrls?: string[]; // Optional: can be used for 'detail'-only sites
  testUrls?: string[]; // Optional: specifies URLs for testing the detail scraper
  xpaths: {
    search?: { // Optional: only needed if 'search' is a capability
      card: string;
      url: string;
      title: string;
      price: string;
    };
    detail: {
      title: string;
      price: string;
      odometer: string;
      stockNumber: string;
      description: string;
      images: string;
    };
  };
};