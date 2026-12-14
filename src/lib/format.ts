const fmt = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export const money = (n: number) => fmt.format(n);

export const discountPct = (price: number, oldPrice?: number) =>
  oldPrice && oldPrice > price ? Math.round((1 - price / oldPrice) * 100) : 0;
