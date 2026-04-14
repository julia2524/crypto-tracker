import ApexCharts from "react-apexcharts";
import { useQuery } from "react-query";
import { useLocation, useParams } from "react-router-dom";
import { fetchTickerInfo } from "../api";
import styled from "styled-components";

interface IParams {
  coinId: string;
}
interface ITicker {
  time_open: number;
  time_close: number;
  open: string;
  high: string;
  low: string;
  close: string;
  volume: string;
  market_cap: number;
}
const Container = styled.div`
  margin: 0 20px;
  height: auto;
`;
const Loader = styled.div`
  text-align: center;
`;

function Chart() {
  const { coinId } = useParams<IParams>();
  const { isLoading, data } = useQuery<ITicker[]>(["price", coinId], () =>
    fetchTickerInfo(coinId)
  );
  return (
    <>
      {isLoading ? (
        <Loader>Loading...</Loader>
      ) : (
        <Container>
          <ApexCharts
            type="candlestick"
            series={[
              {
                data:
                  data?.map((price) => ({
                    x: new Date(price.time_open * 1000),
                    y: [
                      Number(price.open),
                      Number(price.high),
                      Number(price.low),
                      Number(price.close),
                    ],
                  })) ?? [],
              },
            ]}
            options={{
              chart: {
                type: "candlestick",
                height: 500,
                toolbar: {
                  show: false,
                },
              },
              grid: {
                show: false,
              },
              xaxis: {
                type: "datetime",
                labels: {
                  show: false,
                },
                axisBorder: { show: false },
                axisTicks: { show: false },
              },
              yaxis: {
                show: false,
              },
              plotOptions: {
                candlestick: {
                  colors: {
                    upward: "#DF7D46",
                    downward: "#3C90EB",
                  },
                },
              },
              tooltip: {
                enabled: true,
                theme: "dark",
                style: {
                  fontSize: "12px",
                  fontFamily: "inherit",
                },
                // 필요하다면 y축 데이터 포맷도 정할 수 있어
                y: {
                  formatter: (value) => `$ ${value.toFixed(2)}`,
                },
              },
            }}
          />
        </Container>
      )}
    </>
  );
}

export default Chart;
