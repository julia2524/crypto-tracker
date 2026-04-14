import { useQuery } from "react-query";
import {
  Link,
  Route,
  Switch,
  useHistory,
  useParams,
  useRouteMatch,
} from "react-router-dom";
import styled from "styled-components";
import { fetchCoinInfo } from "../api";
import Chart from "./Chart";
import Price from "./Price";

interface IParam {
  coinId: string;
}
interface IInfo {
  id: string;
  name: string;
  symbol: string;
  rank: number;
  description: string;
  open_source: boolean;
  started_at: string;
}

const Loader = styled.div`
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
const Tabs = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 50px;
`;
const Tab = styled.div<{ isActive: boolean | undefined }>`
  background-color: #2f3640;
  padding: 10px;
  border-radius: 15px;
  text-align: center;
  font-size: 18px;
  &:hover {
    color: ${(props) => props.theme.accentColor};
  }
  color: ${(props) => (props.isActive ? props.theme.accentColor : "white")};
`;
const Description = styled.p`
  margin: 25px;
`;
const Container = styled.div`
  margin: 25px;
`;

const Header = styled.div`
  align-items: center;
  gap: 15px;
  text-align: center;
  position: relative;
`;
const Title = styled.h1`
  text-align: center;
  color: ${(props) => props.theme.accentColor};
  font-size: 60px;
  margin: 40px;

  text-transform: uppercase;
`;
const Back = styled.button`
  position: absolute;
  left: 25px;
  top: 50%;
  transform: translateY(-50%);
  background-color: inherit;
  border: solid 1px ${(props) => props.theme.textColor};
  border-radius: 10px;
  padding: 10px;
  color: ${(props) => props.theme.textColor};
  cursor: pointer;
  &:hover {
    opacity: 0.8;
    color: ${(props) => props.theme.accentColor};
    border-color: ${(props) => props.theme.accentColor};
  }
`;

function Coin() {
  const { coinId } = useParams<IParam>();
  const { isLoading, data } = useQuery<IInfo>(["info", coinId], () =>
    fetchCoinInfo(coinId)
  );
  const history = useHistory();
  const pricePage = useRouteMatch("/:coinId/price");
  const chartPage = useRouteMatch("/:coinId/chart");

  console.log(coinId);
  return (
    <>
      <Header>
        <Back onClick={() => history.push("/")}>&larr; BACK</Back>
        <Title>{coinId}</Title>
      </Header>
      {isLoading ? (
        <Loader>Loading...</Loader>
      ) : (
        <Container>
          <Items>
            <Item>
              <span>RANK:</span>
              <span>{data?.rank}</span>
            </Item>
            <Item>
              <span>SYMBOL:</span>
              <span>${data?.symbol}</span>
            </Item>
            <Item>
              <span>STARTED AT:</span>
              <span>{data?.started_at.slice(0, 10)}</span>
            </Item>
          </Items>
          <Description>{data?.description}</Description>
          <Tabs>
            <Link to={`/${coinId}/chart`}>
              <Tab isActive={chartPage !== null}>CHART</Tab>
            </Link>
            <Link to={`/${coinId}/price`}>
              <Tab isActive={pricePage !== null}>PRICE</Tab>
            </Link>
          </Tabs>
          <Switch>
            <Route path="/:coinId/chart">
              <Chart />
            </Route>

            <Route path="/:coinId/price">
              <Price />
            </Route>
          </Switch>
        </Container>
      )}
    </>
  );
}

export default Coin;
