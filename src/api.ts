export async function fetchCoins() {
  const response = await fetch("https://api.coinpaprika.com/v1/coins");
  const json = response.json();
  return json;
}

export async function fetchCoinInfo(coinId: string) {
  const response = await fetch(
    `https://api.coinpaprika.com/v1/coins/${coinId}`
  );
  const json = response.json();
  return json;
}

export async function fetchPriceInfo(coinId: string) {
  const response = await fetch(
    `https://api.coinpaprika.com/v1/tickers/${coinId}`
  );
  const json = response.json();
  return json;
}
export async function fetchTickerInfo(coinId: string) {
  const response = await fetch(
    `https://ohlcv-api.nomadcoders.workers.dev/?coinId=${coinId}`
  );
  const json = response.json();
  return json;
}
