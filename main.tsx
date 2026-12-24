import { BarChart } from "ziran/charts/x-charts";
import { component, createRoot, useState } from "ziran/react";
/* The charts take their surface, divider and text colors from these tokens.
 * The dark edition flips this one constant. */
const dark = false;
const tokens = dark
  ? "color:#e6e6e6;--mui-text:#e6e6e6;--mui-surface:#1e1e1e;--mui-divider:#6c6c6c"
  : "color:#17212b;--mui-text:#17212b;--mui-surface:#ffffff;--mui-divider:#c4cdd5";

const names = ["One", "Two", "Three"];
const long =
  "A name that is much too long to stand under its own bar in any chart of this size";

/* The Moto screen is 411 by 891 dp. The layout engine sizes a flex child by its
 * text, so a wrapper of a fixed-size chart names its own width and height. */
const Chart = component((props: { title: string; width: number; body: any }) => (
  <div style={`width:${props.width + 8}px;padding:4px`}>
    <p style="margin:2px 0;font-size:13px">{props.title}</p>
    {props.body}
  </div>
));

function row(cells: any[]) {
  return <div style="display:flex;align-items:flex-start">{cells}</div>;
}

const Plain = () => <BarChart width={195} height={130} series={[{ data: [4, 3, 5] }]} xAxis={[{ data: names }]} hideLegend />;
const TwoSeries = () => <BarChart width={195} height={130} series={[{ data: [4, 3, 5] }, { data: [1, -6, 3] }]} xAxis={[{ data: names }]} hideLegend />;
const Empty = () => <BarChart width={195} height={130} series={[{ data: [] }]} xAxis={[{ data: [] }]} hideLegend />;
const Negative = () => <BarChart width={195} height={130} series={[{ data: [-4, -3.5, -5] }]} xAxis={[{ data: names }]} hideLegend />;
const Single = () => <BarChart width={195} height={130} series={[{ data: [7] }]} hideLegend />;
const LongNames = () => <BarChart width={195} height={130} series={[{ data: [4, 3, 5] }]} xAxis={[{ data: [long, "B", long] }]} hideLegend />;
const Stacked = () => (
  <BarChart width={195} height={130} series={[{ data: [4, 3, 5], stack: "a" }, { data: [1, -6, 3], stack: "a" }, { data: [2, 2, null], stack: "a" }]} xAxis={[{ data: names }]} hideLegend />
);
const Horizontal = () => (
  <BarChart width={195} height={130} layout="horizontal" series={[{ data: [4, 3, 5] }, { data: [1, -6, 3] }]} yAxis={[{ data: names }]} hideLegend />
);

const cases = [
  { title: "Plain", chart: Plain },
  { title: "Two series", chart: TwoSeries },
  { title: "Empty", chart: Empty },
  { title: "Negative", chart: Negative },
  { title: "Single value", chart: Single },
  { title: "Long names", chart: LongNames },
  { title: "Stacked", chart: Stacked },
  { title: "Horizontal", chart: Horizontal },
];

const caseRows: any[] = [];
for (let at = 0; at < cases.length; at += 2) {
  caseRows.push(
    row(
      cases.slice(at, at + 2).map((one) => (
        <Chart title={one.title} width={195} body={one.chart()} />
      ))
    )
  );
}

const sheet: any[] = [];
for (let at = 0; at < 24; at += 3) {
  const cells: any[] = [];
  for (let column = 0; column < 3; column++) {
    const i = at + column;
    cells.push(
      <div style="width:134px;padding:2px">
        <BarChart
          width={130}
          height={100}
          series={[{ data: [1 + ((i * 7) % 9), 3 + (i % 4), 5 - (i % 5)] }, { data: [i % 3, 2, 1 + (i % 2)] }]}
          xAxis={[{ data: names }]}
          hideLegend
        />
      </div>
    );
  }
  sheet.push(row(cells));
}

const Sheet = component(() => <div>{sheet}</div>);
const Cases = component(() => <div>{caseRows}</div>);

const App = component(() => {
  const [page, setPage] = useState("cases");
  return (
    <main style={tokens}>
      <div style="display:flex;gap:8px;padding:8px">
        <button onClick={() => setPage("cases")}>Cases</button>
        <button onClick={() => setPage("sheet")}>24 charts</button>
      </div>
      {page === "cases" ? <Cases /> : <Sheet />}
    </main>
  );
});

const render = createRoot(App);

export default (
  <window title="X charts" w={411} h={891} bg={dark ? "#1e1e1e" : "#ffffff"}>
    {render()}
  </window>
);
