export const TOUR_EVENT = "thrift-hub:tour";
export const TOUR_STORAGE_KEY = "thrift-hub:home-tour:v1";

export const tourSteps = [
  { target: "market-navigation", title: "Find your way", detail: "Use search and the category navigation to discover sample listings. The Explore link opens the full catalog; Guides and Sell take you to the relevant sections." },
  { target: "marketplace", title: "Two ways to shop", detail: "Choose brand new or pre-loved. Both collections use the same marketplace experience and filter the finds below." },
  { target: "drops", title: "Make it yours", detail: "Switch the filter, inspect the sample prices and tap a heart to save a find for this visit." },
  { target: "product-lab", title: "See the detail", detail: "Switch the photo view and 3D concept to understand the research direction. The current preview is a photo simulation." },
  { target: "guides", title: "Shop with confidence", detail: "Open the buying, selling and condition guides for practical tips. You can replay this tour whenever you need." },
  { target: "sell", title: "Give good things a new home", detail: "Read the seller guide to prepare photos, details and a fair price. The listing workflow is a future milestone." },
] as const;
