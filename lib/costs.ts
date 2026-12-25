export function costs([
  requests,
  input,
  output,
  inPrice,
  outPrice,
  percent,
]: number[]) {
  const inputTokens = requests * input,
    outputTokens = requests * output;
  const inputCost = (inputTokens * inPrice) / 1e6,
    outputCost = (outputTokens * outPrice) / 1e6;
  const monthly = inputCost + outputCost,
    saved = (monthly * percent) / 100;
  return {
    inputTokens,
    outputTokens,
    inputCost,
    outputCost,
    monthly,
    annual: monthly * 12,
    optimized: monthly - saved,
    saved,
    annualSavings: saved * 12,
  };
}
