import { AREAS } from "@/lib/areas";
import { getLatestUpdates, getTopicCharts } from "@/lib/data";
import { TopicExplorer, type AreaData } from "./TopicExplorer";

// The open view of each area (opened by pointing at a card or pressing it) lists this many of
// its latest updates; "See more for latest" leads to the full list on /updates/<area>.
const PER_AREA = 3;

export async function TopicBoxes() {
  const [charts, updates] = await Promise.all([getTopicCharts(), getLatestUpdates()]);
  const items: AreaData[] = AREAS.map((area) => ({
    key: area.key,
    chart: charts.find((c) => c.area === area.key) ?? null,
    updates: updates.filter((u) => u.area === area.key).slice(0, PER_AREA),
  }));

  return (
    <section aria-labelledby="areas-h">
      <div className="section-head">
        <h2 id="areas-h" className="serif h2">
          Five areas we follow
        </h2>
        <span className="muted" style={{ fontSize: 14 }}>
          Point at or press an area to open its chart and latest news
        </span>
      </div>
      <TopicExplorer items={items} />
    </section>
  );
}
