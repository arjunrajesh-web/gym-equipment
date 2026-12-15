export const site = {
  name: "UNI sports",
  legalName: "UNI sports",
  tagline: "Home of Toorx fitness equipment",
  description:
    "UNI sports brings you Toorx fitness equipment — treadmills, exercise bikes, indoor cycles, ellipticals, rowers, multi-gyms and strength gear for home and commercial gyms, with delivery and installation.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en-US",
  currency: "USD",
  // Placeholder contact details: replace with the real ones before launch.
  email: "hello@unisports.example",
  phone: "+1 (000) 000 0000",
  address: "UNI sports showroom · address coming soon",
  logo: { src: "/brand/unisports-logo.png", width: 555, height: 452 },
  // Enquiry mode: prices are hidden and products can only be enquired about
  // (no cart or online checkout). Set to false to sell online with prices.
  enquiryMode: true,
  // The equipment brand the store promotes.
  partner: {
    name: "Toorx",
    tagline: "Fitness in Motion",
    logo: { src: "/brand/toorx-logo.png", width: 1166, height: 240 },
  },
  nav: [
    { label: "Shop", href: "/shop" },
    { label: "Machines", href: "/#machines" },
    { label: "Services", href: "/#services" },
    { label: "Consultation", href: "/consultation" },
  ],
  footer: {
    Equipment: [
      { label: "Treadmills", href: "/category/treadmills" },
      { label: "Exercise Bikes", href: "/category/exercise-bikes" },
      { label: "Indoor Cycles", href: "/category/indoor-cycles" },
      { label: "Ellipticals", href: "/category/ellipticals" },
      { label: "Multi-Gyms", href: "/category/multi-gyms" },
    ],
    Support: [
      { label: "Track an order", href: "/track" },
      { label: "Delivery & installation", href: "/shop" },
      { label: "Warranty", href: "/shop" },
      { label: "Contact", href: "/consultation" },
    ],
    Services: [
      { label: "Book a consultation", href: "/consultation" },
      { label: "Plan your home gym", href: "/consultation" },
      { label: "Commercial gym fit-outs", href: "/consultation" },
    ],
    Account: [
      { label: "Sign in", href: "/login" },
      { label: "Create account", href: "/register" },
      { label: "Orders", href: "/account/orders" },
      { label: "Wishlist", href: "/account/wishlist" },
    ],
  },
  // Links hidden while enquiryMode is on (they only make sense when selling online).
  orderOnlyLinks: ["/track", "/account/orders", "/cart", "/checkout"],
  // Commerce rules (amounts in minor units / cents)
  commerce: {
    freeShippingThreshold: 150000,
    standardShipping: 4900,
    whiteGloveShipping: 24900,
    taxRate: 0.08,
    maxQuantity: 10,
  },
} as const;
