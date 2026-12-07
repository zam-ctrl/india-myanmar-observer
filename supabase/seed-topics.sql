-- Topic boxes on the home page: one chart per area and the latest updates.
-- Researched 7 December 2026. Chart counts for the political, military and economic areas
-- come from the India–Myanmar Engagement Report (Dec 2026); every update links to its source.
-- Run in the Supabase SQL Editor AFTER schema.sql. Safe to re-run.

insert into public.topic_charts (area, kind, title, unit, points, value, value_label, note, source_name, source_url, updated_on)
values ('political', 'columns', 'Contacts recorded per year', 'records', $json$[{"label": "2021", "value": 4}, {"label": "2022", "value": 9}, {"label": "2023", "value": 9}, {"label": "2024", "value": 10}, {"label": "2025", "value": 13}, {"label": "2026", "value": 28, "note": "to November"}]$json$::jsonb, '28', 'contacts in 2026 (to Nov), up from 4 in 2021', 'India''s contacts with Myanmar''s military government.', 'India–Myanmar Engagement Report, Dec 2026', null, '2026-12-01')
on conflict (area, lang) do update set kind = excluded.kind, title = excluded.title, unit = excluded.unit, points = excluded.points,
  value = excluded.value, value_label = excluded.value_label, note = excluded.note, source_name = excluded.source_name,
  source_url = excluded.source_url, updated_on = excluded.updated_on;

insert into public.topic_charts (area, kind, title, unit, points, value, value_label, note, source_name, source_url, updated_on)
values ('security', 'columns', 'Engagements recorded per year', 'records', $json$[{"label": "2021", "value": 7}, {"label": "2022", "value": 3}, {"label": "2023", "value": 13}, {"label": "2024", "value": 17}, {"label": "2025", "value": 11}, {"label": "2026", "value": 18, "note": "to November"}]$json$::jsonb, '18', 'engagements in 2026 (to Nov), the most in any year', 'Talks, exercises, arms transfers, border cooperation.', 'India–Myanmar Engagement Report, Dec 2026', null, '2026-12-01')
on conflict (area, lang) do update set kind = excluded.kind, title = excluded.title, unit = excluded.unit, points = excluded.points,
  value = excluded.value, value_label = excluded.value_label, note = excluded.note, source_name = excluded.source_name,
  source_url = excluded.source_url, updated_on = excluded.updated_on;

insert into public.topic_charts (area, kind, title, unit, points, value, value_label, note, source_name, source_url, updated_on)
values ('economy', 'columns', 'Engagements recorded per year, incl. trade and training', 'records', $json$[{"label": "2021", "value": 3}, {"label": "2022", "value": 5}, {"label": "2023", "value": 4}, {"label": "2024", "value": 16}, {"label": "2025", "value": 26}, {"label": "2026", "value": 42, "note": "to November"}]$json$::jsonb, '42', 'engagements in 2026 (to Nov), mostly grants and training', 'Trade: US$1.96bn in FY2025-26 (provisional), down from US$2.15bn (DGCI&S).', 'India–Myanmar Engagement Report, Dec 2026', null, '2026-12-01')
on conflict (area, lang) do update set kind = excluded.kind, title = excluded.title, unit = excluded.unit, points = excluded.points,
  value = excluded.value, value_label = excluded.value_label, note = excluded.note, source_name = excluded.source_name,
  source_url = excluded.source_url, updated_on = excluded.updated_on;

insert into public.topic_charts (area, kind, title, unit, points, value, value_label, note, source_name, source_url, updated_on)
values ('illicit', 'bars', 'Value seized by place, ₹ crore', '₹ crore', $json$[{"label": "Churachandpur, Manipur", "value": 22.18, "note": "18 Nov"}, {"label": "Tengnoupal, Manipur", "value": 7.2, "note": "19 Nov"}, {"label": "Champhai, Mizoram", "value": 4.69, "note": "12 Nov"}]$json$::jsonb, '₹34 crore', 'of drugs seized in three border-area operations, 12–19 Nov', 'Values as given by security forces.', 'IANS reports, 12–19 Nov 2026', null, '2026-12-07')
on conflict (area, lang) do update set kind = excluded.kind, title = excluded.title, unit = excluded.unit, points = excluded.points,
  value = excluded.value, value_label = excluded.value_label, note = excluded.note, source_name = excluded.source_name,
  source_url = excluded.source_url, updated_on = excluded.updated_on;

insert into public.topic_charts (area, kind, title, unit, points, value, value_label, note, source_name, source_url, updated_on)
values ('refugees', 'columns', 'Displaced inside Myanmar, millions', 'million people', $json$[{"label": "2021", "value": 0.67}, {"label": "2022", "value": 1.5}, {"label": "2023", "value": 2.6}, {"label": "2024", "value": 3.5}, {"label": "2025", "value": 3.6}, {"label": "Oct 2026", "value": 4.06, "note": "19 October"}]$json$::jsonb, '4.06m', 'displaced inside Myanmar, incl. 1.34m in Sagaing and 117,900 in Chin (19 Oct)', 'Includes about 234,000 displaced before Feb 2021.', 'UNHCR', 'https://www.ecoi.net/en/file/local/2146470/261019%20Myanmar%20displacement%20overview%20one%20page.pdf', '2026-10-19')
on conflict (area, lang) do update set kind = excluded.kind, title = excluded.title, unit = excluded.unit, points = excluded.points,
  value = excluded.value, value_label = excluded.value_label, note = excluded.note, source_name = excluded.source_name,
  source_url = excluded.source_url, updated_on = excluded.updated_on;

insert into public.updates (area, date, headline, source_name, source_url, single_source, analysis) values
  ('political', '2026-12-04', 'MEA says India''s Myanmar policy is unchanged and it backs Myanmar-led peace efforts.', 'The Tribune (ANI)', 'https://www.tribuneindia.com/news/world/india-supports-myanmar-led-efforts-for-peace-stability-national-reconciliation-mea', false, false),
  ('political', '2026-12-02', 'Mizoram CM says Myanmar''s military government and Chin armed groups asked him to help with talks; he awaits the Centre''s nod.', 'Assam Tribune', 'https://assamtribune.com/north-east/myanmar-junta-chin-groups-seek-lalduhomas-help-for-peace-talks-centres-nod-awaited-1623485', false, false),
  ('political', '2026-11-07', 'Myanmar''s new ambassador, U Aye Min Htwe, presented credentials to President Murmu on 6 November.', 'Global New Light of Myanmar', 'https://www.gnlm.com.mm/u-aye-min-htwe-presents-credentials-to-president-of-republic-of-india/', true, false),
  ('political', '2026-10-16', 'India and Myanmar signed MoUs in Naypyitaw for five Quick Impact Projects under Mekong–Ganga Cooperation.', 'IANS', 'https://ianslive.in/india-and-myanmar-sign-mous-on-five-quick-impact-projects-under-mekong-ganga-cooperation--20261016173009', false, false),
  ('security', '2026-12-05', 'Assam Rifles and the Myanmar Army held talks at Longwa, Nagaland, on 30 November on trafficking and drones.', 'Organiser', 'https://organiser.org/2026/12/05/430818/defence/assam-rifles-myanmar-army-hold-border-security-talks-in-nagaland-curbing-trafficking-facilitating-trade-gain-focus/', true, false),
  ('security', '2026-11-28', 'Assam Rifles chief says fencing of the 1,643-km border is progressing, with work going well in Manipur.', 'NationPress', 'https://www.nationpress.com/national/myanmar-border-fencing-advancing-assam-rifles-dg', false, false),
  ('security', '2026-11-16', 'DVB: Myanmar''s military has retaken outposts on the Kalay–Tamu highway since June.', 'DVB', 'https://english.dvb.no/nearly-15000-myanmar-refugees-deported-from-india-trapped-along-border-in-sagaing-region/', true, false),
  ('security', '2026-11-12', 'IMNEX-26, the 8th India–Myanmar naval exercise, runs 10–14 November at Visakhapatnam.', 'India Strategic', 'https://www.indiastrategic.in/8th-edition-of-india-myanmar-naval-exercise-imnex-26-commences-at-visakhapatnam', false, false),
  ('security', '2026-11-09', 'First India–Myanmar tri-service disaster-relief exercise, Rahat Mitra, held in Chennai on 5–6 November.', 'DD India (PIB)', 'https://ddindia.co.in/2026/11/india-myanmar-inaugural-tri-services-hadr-exercise-rahat-mitra-concludes-in-chennai/', false, false),
  ('economy', '2026-12-07', 'Work is under way on the Paletwa–Zorinpui road, Kaladan''s missing link; no opening date confirmed.', 'Maritime Gateway', 'https://www.maritimegateway.com/kaladan-corridor-myanmar-road-mizoram/', false, false),
  ('economy', '2026-12-04', 'January''s Joint Trade Committee called for reopening the Tamu–Moreh and Rhi–Zokhawthar trade points.', 'IMPRI', 'https://www.impriindia.com/insights/unlocking-india-myanmar-trade-takeaways-and-way-forward-from-the-9th-joint-trade-committee-jtc-meeting-2026/', false, true),
  ('economy', '2026-11-13', 'Myanmar''s Deputy Commerce Minister attended the CII summit in New Delhi on 12–13 November.', 'Embassy of India, Yangon', 'https://www.facebook.com/IndiaInMyanmar/posts/pfbid023ax8p8BeboknHUvDV2ooVsDo1fG8Au8m2tuzwwev79RT7qK19MLQUHA7nxwnmRRNl', true, false),
  ('illicit', '2026-12-03', 'Manipur destroyed about 209 acres of poppy on 1–2 December; 520 g of WY tablets found near the border in Tengnoupal.', 'Organiser', 'https://organiser.org/2026/12/03/430344/bharat/manipur/manipur-intensifies-war-on-drugs-over-200-acres-of-illicit-poppy-destroyed-520g-wy-tablets-seized/', false, false),
  ('illicit', '2026-11-19', 'Assam Rifles seized cocaine and meth tablets worth about ₹7.20 crore at Sita, Tengnoupal district.', 'IANS (Social News XYZ)', 'https://www.socialnews.xyz/2026/11/19/assam-rifles-apprehends-militant-cadre-seizes-drugs-worth-rs-7-20-crore-in-manipur/', false, false),
  ('illicit', '2026-11-18', 'Three Myanmar nationals arrested in Churachandpur with meth tablets and opium worth ₹22.18 crore.', 'IANS (Morung Express)', 'https://www.morungexpress.com/three-myanmar-nationals-arrested-in-manipur-drugs-worth-rs-2218-crore-seized', false, false),
  ('illicit', '2026-11-12', 'Assam Rifles seized 5.8 kg of meth tablets worth about ₹4.69 crore in Champhai, Mizoram.', 'IANS (Punjab Kesari)', 'https://english.punjabkesari.com/india/assam-rifles-seizes-methamphetamine-worth-rs-469-crore-from-mizoram', false, false),
  ('refugees', '2026-12-02', 'Mizoram CM says a peace settlement would let Chin refugees in Mizoram return home.', 'Assam Tribune', 'https://assamtribune.com/north-east/myanmar-junta-chin-groups-seek-lalduhomas-help-for-peace-talks-centres-nod-awaited-1623485', false, false),
  ('refugees', '2026-11-16', 'Deportees from Manipur say they live in an unguarded camp near Tamu without aid; Manipur says 14,992 were deported.', 'DVB', 'https://english.dvb.no/nearly-15000-myanmar-refugees-deported-from-india-trapped-along-border-in-sagaing-region/', true, false),
  ('refugees', '2026-10-19', 'UNHCR: 4.06 million people displaced inside Myanmar, including 1.34 million in Sagaing and 117,900 in Chin.', 'UNHCR', 'https://www.ecoi.net/en/file/local/2146470/261019%20Myanmar%20displacement%20overview%20one%20page.pdf', false, false)
on conflict (area, date, headline, lang) do nothing;
