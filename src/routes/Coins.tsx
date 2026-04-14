import { useQuery } from "react-query";
import styled from "styled-components";
import { fetchCoins } from "../api";
import { Link } from "react-router-dom";

const Title = styled.h1`
  text-align: center;
  color: ${(props) => props.theme.accentColor};
  font-size: 60px;
  margin: 40px;
`;
const Loader = styled.div`
  text-align: center;
`;
const CoinWrapper = styled.div``;
interface ICoin {
  id: string;
  name: string;
  symbol: string;
  rank: number;
  is_new: boolean;
  is_active: boolean;
  type: string;
}
const Coin = styled.div`
  background-color: ${(props) => props.theme.textColor};
  color: ${(props) => props.theme.bgColor};
  margin: 10px;
  padding: 15px;
  border-radius: 15px;
  display: flex;
  align-items: center;
  &:hover {
    color: ${(props) => props.theme.accentColor};
  }
`;
const Img = styled.img`
  width: 25px;
  height: 25px;
  margin-right: 10px;
`;
function Coins() {
  const { isLoading, data } = useQuery<ICoin[]>("allCoins", fetchCoins);

  return (
    <>
      <Title>COIN</Title>
      {isLoading ? (
        <Loader>Loading...</Loader>
      ) : (
        <CoinWrapper>
          {data?.slice(0, 100).map((coin) => (
            <Link to={`/${coin.id}`}>
              <Coin key={coin.id}>
                <Img
                  src={`https://cryptoicon-api.pages.dev/api/icon/${coin.symbol.toLowerCase()}`}
                  alt={coin.name}
                />
                <span>{coin.id} &rarr;</span>
              </Coin>
            </Link>
          ))}
        </CoinWrapper>
      )}
    </>
  );
}

export default Coins;
