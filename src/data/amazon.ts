/**
 * Amazon editions of the novel, live as of Dec 2026. Prices are Amazon's list
 * prices at that date; Amazon can change them, so the site labels them as such.
 */
export const amazonEditions = {
  paperback: {
    label: "Buy Paperback on Amazon",
    edition: "amazon_paperback",
    asin: "B0HW9G3G7F",
    price: "$14.99",
    url: "https://www.amazon.com/dp/B0HW9G3G7F",
  },
  kindle: {
    label: "Buy Kindle Edition on Amazon",
    edition: "amazon_kindle",
    asin: "B0HW9RHPPF",
    price: "$4.99",
    url: "https://www.amazon.com/dp/B0HW9RHPPF",
  },
} as const;
