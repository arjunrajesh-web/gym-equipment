import { site } from "@/config/site";

const all = [
  { value: "newest", label: "Newest" },
  { value: "popular", label: "Most popular" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
];

// Price sorting is hidden in enquiry mode.
export const SORT_OPTIONS = site.enquiryMode ? all.filter((o) => !o.value.startsWith("price")) : all;
