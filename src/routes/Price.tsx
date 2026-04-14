import styled from "styled-components";
import { fetchPriceInfo } from "../api";
import { useParams } from "react-router-dom";
import { useQuery } from "react-query";

interface IParam {
  coinId: string;
}
interface IInfo {
  id: string;
  name: string;
  symbol: string;
  rank: number;
  total_supply: number;
  max_supply: number;
  beta_value: number;

  first_data_at: string;
  last_updated: string;
  quotes: {
    USD: {
      price: number;
      volume_24h: number;
      volume_24h_change_24h: number;
      market_cap: number;
      market_cap_change_24h: number;
      percent_change_15m: number;
      percent_change_30m: number;
      percent_change_1h: number;
      percent_change_6h: number;
      percent_change_12h: number;
      percent_change_24h: number;
      percent_change_7d: number;
      percent_change_30d: number;
      percent_change_1y: number;
      ath_price: number;
      ath_date: string;
      percent_from_price_ath: number;
    };
  };
}
const Container = styled.div`
  margin: 25px 0;
`;

const Loader = styled.div`
  margin-top: 20px;
  text-align: center;
`;

const Items = styled.div`
  background-color: #2f3640;
  padding: 20px;
  border-radius: 15px;

  display: grid;
  grid-template-columns: repeat(3, 1fr);
`;

const Item = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  span:first-child {
    font-size: 13.5px;
    font-weight: 400;
    margin-bottom: 5px;
  }
`;

function Price() {
  const { coinId } = useParams<IParam>();
  const { isLoading, data } = useQuery<IInfo>(["price", coinId], () =>
    fetchPriceInfo(coinId)
  );
  console.log(data);
  return (
    <>
      {isLoading ? (
        <Loader>Loading...</Loader>
      ) : (
        <Container>
          <Items>
            <Item>
              <span>PRICE:</span>
              <span>{data?.quotes?.USD.price.toFixed(3)}</span>
            </Item>
            <Item>
              <span>TOTAL SUPPLY:</span>
              <span>{data?.total_supply}</span>
            </Item>
            <Item>
              <span>MAX SUPPLY:</span>
              <span>{data?.max_supply}</span>
            </Item>
          </Items>
        </Container>
      )}
    </>
  );
}

export default Price;
