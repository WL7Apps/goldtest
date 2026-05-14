export function calculatePremium(displayPrice, spotPricePerOz, weightOz) {
  const meltValue = spotPricePerOz * weightOz;
  const premiumDollars = displayPrice - meltValue;
  const premiumPercent = (premiumDollars / meltValue) * 100;
  const premiumPerOz = premiumDollars / weightOz;
  return { meltValue, premiumDollars, premiumPercent, premiumPerOz };
}
