-- Reports listed on /reports, newest first. Run in the Supabase SQL Editor AFTER schema.sql.
-- Safe to re-run. Every finding links to an open source.

insert into public.reports (slug, title, subtitle, publisher, published_on, period, summary, findings, figures, chart, method, links)
values (
  'india-engagement-2021-2026',
  'India''s Engagement with Myanmar''s Military Regime, February 2021 – December 2026',
  'A sectoral evidence review: political and diplomatic, military and security, economic, trade and training',
  null,
  '2026-12-01',
  'Feb 2021 – Nov 2026',
  'Records contacts between the Government of India and Myanmar''s military regime in three areas. Documented engagement grew in all three, fastest after the regime''s 2025–26 election. The diplomatic, military and economic charts on this site come from its dataset.',
  $json$[
    {"area": "political", "text": "The most senior Indian official in contact with the regime rose from the Foreign Secretary in December 2021 to the Prime Minister, who hosted Min Aung Hlaing in New Delhi on 1 June 2026.", "source": "PIB", "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2267644&reg=3&lang=1"},
    {"area": "political", "text": "A Minister of State attended Min Aung Hlaing's swearing-in as President on 10 April 2026.", "source": "ThePrint", "url": "https://theprint.in/india/mos-kv-singh-delivers-pm-modis-letter-of-felicitation-to-new-myanmar-president/2901918/"},
    {"area": "security", "text": "India-based suppliers sent about US$51m in arms and related goods to the military after the coup, the UN Special Rapporteur found.", "source": "UN Special Rapporteur", "url": "https://reliefweb.int/report/myanmar/billion-dollar-death-trade-international-arms-networks-enable-human-rights-violations-myanmar-special-rapporteur-situation-human-rights-myanmar-may-2023"},
    {"area": "security", "text": "India's customs data record US$54.5m of arms and ammunition exports in FY2022-23 and US$9.5m of radar in FY2025-26.", "source": "DGCI&S", "url": "https://tradestat.commerce.gov.in/eidb/country_wise_all_commodities_export"},
    {"area": "security", "text": "Standing defence talks and exercises resumed, including the IMBAX army exercise after seven years and the Indian Navy chief's visit in May 2026.", "source": "The Tribune", "url": "https://www.tribuneindia.com/news/world/india-myanmar-bolster-maritime-partnership-discuss-expanding-defence-collaboration-during-visit-of-navy-chief-admiral-dinesh-tripathi/"},
    {"area": "security", "text": "India returned over 500 Myanmar soldiers who fled into Mizoram in 2023–24.", "source": "RFA", "url": "https://rfa.org/english/news/myanmar/india-01032024171401.html"},
    {"area": "economy", "text": "Trade rose from US$1.30bn in FY2020-21 to US$2.15bn in FY2024-25, mainly Indian imports of pulses, then fell 8.9% to US$1.96bn in FY2025-26 (provisional).", "source": "DGCI&S", "url": "https://tradestat.commerce.gov.in/eidb/country_wise_ttrade"},
    {"area": "economy", "text": "Grant projects (37) and training (25) make up more than half of the economic records; about 190 Myanmar defence personnel trained in India in FY2025-26.", "source": "MEA bilateral brief", "url": "https://www.mea.gov.in/Portal/ForeignRelation/India-Myanmar-0726.pdf"}
  ]$json$::jsonb,
  $json$[
    {"value": "238", "label": "engagement records, Feb 2021 – Nov 2026"},
    {"value": "73", "label": "political and diplomatic"},
    {"value": "69", "label": "military and security"},
    {"value": "96", "label": "economic, trade and training"}
  ]$json$::jsonb,
  $json${"title": "Engagement records per year, all three areas", "unit": "records", "points": [
    {"label": "2021", "value": 14, "note": "from February"},
    {"label": "2022", "value": 17},
    {"label": "2023", "value": 26},
    {"label": "2024", "value": 43},
    {"label": "2025", "value": 50},
    {"label": "2026", "value": 88, "note": "to November"}
  ]}$json$::jsonb,
  'Counts show what is documented in open sources, not a full census. A record counts only when a Myanmar regime body took part or the item is joint by nature, such as a signed agreement or an exercise; India''s own statements and decisions are kept as context. Each visit or operation is counted once per area.',
  $json$[
    {"name": "Full report (PDF, 24 pages, 1.5 MB)", "url": "https://indiamyanmarobserver.org/files/india-myanmar-engagement-report-2021-2026.pdf"},
    {"name": "Dataset (Excel, 390 rows, 214 KB)", "url": "https://indiamyanmarobserver.org/files/india-myanmar-engagement-dataset-2021-2026.xlsx"}
  ]$json$::jsonb
)
on conflict (slug, lang) do update set title = excluded.title, subtitle = excluded.subtitle,
  publisher = excluded.publisher, published_on = excluded.published_on, period = excluded.period,
  summary = excluded.summary, findings = excluded.findings, figures = excluded.figures,
  chart = excluded.chart, method = excluded.method, links = excluded.links, updated_at = now();

insert into public.reports (slug, title, subtitle, publisher, published_on, period, summary, findings, figures, chart, method, links)
values (
  'adaptive-continuity-2026',
  'Adaptive Continuity and Strategic Hedging: India''s Dual-Track Engagement with Post-Coup Myanmar',
  'Engagement without endorsement',
  'Progressive Grassroots Initiative, with Spring Sprouts',
  '2026-03-18',
  null,
  'Argues that India''s Myanmar policy since the 2021 coup is neither indifference nor endorsement but adaptive continuity: steady strategic aims, pursued through graduated engagement with those in power while hedging against political uncertainty. It draws on process tracing, original event data and interviews. The December 2026 review builds on it, adding exact dates and sources.',
  '[]'::jsonb,
  '[]'::jsonb,
  null,
  null,
  $json$[
    {"name": "Full report (PDF, 52 pages, 4.2 MB)", "url": "https://indiamyanmarobserver.org/files/adaptive-continuity-strategic-hedging-2026.pdf"}
  ]$json$::jsonb
)
on conflict (slug, lang) do update set title = excluded.title, subtitle = excluded.subtitle,
  publisher = excluded.publisher, published_on = excluded.published_on, period = excluded.period,
  summary = excluded.summary, findings = excluded.findings, figures = excluded.figures,
  chart = excluded.chart, method = excluded.method, links = excluded.links, updated_at = now();
