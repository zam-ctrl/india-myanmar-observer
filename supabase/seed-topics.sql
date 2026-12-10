-- Topic boxes on the home page: one chart per area and the latest updates.
-- Researched 7 December 2026. Chart counts for the political, military and economic areas
-- come from the India–Myanmar Engagement Report (Dec 2026, see seed-reports.sql); every
-- update links to its source.
-- Run in the Supabase SQL Editor AFTER schema.sql. Safe to re-run.

insert into public.topic_charts (area, kind, title, unit, points, value, value_label, note, source_name, source_url, updated_on)
values ('political', 'columns', 'Engagement records per year', 'records', $json$[{"label": "2021", "value": 4, "note": "from February"}, {"label": "2022", "value": 9}, {"label": "2023", "value": 9}, {"label": "2024", "value": 10}, {"label": "2025", "value": 13}, {"label": "2026", "value": 28, "note": "to November"}]$json$::jsonb, '28', 'engagement records in 2026 (to Nov); 73 since Feb 2021', 'Direct contacts rose from 3 in 2021 to 24 in 2026, and the most senior Indian contact from Foreign Secretary to Prime Minister.', 'India–Myanmar Engagement Report, Dec 2026', 'https://indiamyanmarobserver.org/reports#india-engagement-2021-2026', '2026-12-01')
on conflict (area, lang) do update set kind = excluded.kind, title = excluded.title, unit = excluded.unit, points = excluded.points,
  value = excluded.value, value_label = excluded.value_label, note = excluded.note, source_name = excluded.source_name,
  source_url = excluded.source_url, updated_on = excluded.updated_on;

insert into public.topic_charts (area, kind, title, unit, points, value, value_label, note, source_name, source_url, updated_on)
values ('security', 'columns', 'Engagement records per year', 'records', $json$[{"label": "2021", "value": 7, "note": "from February"}, {"label": "2022", "value": 3}, {"label": "2023", "value": 13}, {"label": "2024", "value": 17}, {"label": "2025", "value": 11}, {"label": "2026", "value": 18, "note": "to November"}]$json$::jsonb, '18', 'engagement records in 2026 (to Nov); 69 since Feb 2021', 'Military-to-military contact rose from 1 a year in 2021–22 to 13 in 2026; arms or equipment transfers are documented every year.', 'India–Myanmar Engagement Report, Dec 2026', 'https://indiamyanmarobserver.org/reports#india-engagement-2021-2026', '2026-12-01')
on conflict (area, lang) do update set kind = excluded.kind, title = excluded.title, unit = excluded.unit, points = excluded.points,
  value = excluded.value, value_label = excluded.value_label, note = excluded.note, source_name = excluded.source_name,
  source_url = excluded.source_url, updated_on = excluded.updated_on;

insert into public.topic_charts (area, kind, title, unit, points, value, value_label, note, source_name, source_url, updated_on)
values ('economy', 'columns', 'Engagement records per year, incl. trade and training', 'records', $json$[{"label": "2021", "value": 3, "note": "from February"}, {"label": "2022", "value": 5}, {"label": "2023", "value": 4}, {"label": "2024", "value": 16}, {"label": "2025", "value": 26}, {"label": "2026", "value": 42, "note": "to November"}]$json$::jsonb, '42', 'engagement records in 2026 (to Nov); 96 since Feb 2021', 'Grants (37) and training (25) are over half. Trade: US$1.96bn in FY2025-26 (provisional), down 8.9% from US$2.15bn (DGCI&S).', 'India–Myanmar Engagement Report, Dec 2026', 'https://indiamyanmarobserver.org/reports#india-engagement-2021-2026', '2026-12-01')
on conflict (area, lang) do update set kind = excluded.kind, title = excluded.title, unit = excluded.unit, points = excluded.points,
  value = excluded.value, value_label = excluded.value_label, note = excluded.note, source_name = excluded.source_name,
  source_url = excluded.source_url, updated_on = excluded.updated_on;

insert into public.topic_charts (area, kind, title, unit, points, value, value_label, note, source_name, source_url, updated_on)
values ('illicit', 'bars', 'Value seized by place, ₹ crore', '₹ crore', $json$[{"label": "Churachandpur, Manipur", "value": 22.18, "note": "18 Nov"}, {"label": "Tengnoupal, Manipur", "value": 7.2, "note": "19 Nov"}, {"label": "Champhai, Mizoram", "value": 4.69, "note": "12 Nov"}]$json$::jsonb, '₹34 crore', 'of drugs seized in three border-area operations, 12–19 Nov', 'Values as given by security forces.', 'IANS reports, 12–19 Nov 2026', null, '2026-12-07')
on conflict (area, lang) do update set kind = excluded.kind, title = excluded.title, unit = excluded.unit, points = excluded.points,
  value = excluded.value, value_label = excluded.value_label, note = excluded.note, source_name = excluded.source_name,
  source_url = excluded.source_url, updated_on = excluded.updated_on;

insert into public.topic_charts (area, kind, title, unit, points, value, value_label, note, source_name, source_url, updated_on)
values ('refugees', 'columns', 'Myanmar refugees and asylum-seekers in India', 'people', $json$[{"label": "2020", "value": 21372}, {"label": "2021", "value": 39617}, {"label": "2022", "value": 74607}, {"label": "2023", "value": 83756}, {"label": "2024", "value": 81682}, {"label": "2025", "value": 87022}, {"label": "Oct 2026", "value": 87800, "note": "31 October"}]$json$::jsonb, '87,800', 'Myanmar refugees and asylum-seekers in India (31 Oct)', 'Year-end figures for 2020–2025 are from UNHCR refugee statistics and include people who arrived before 2021, among them Rohingya.', 'UNHCR', 'https://data.unhcr.org/en/situations/myanmar', '2026-10-31')
on conflict (area, lang) do update set kind = excluded.kind, title = excluded.title, unit = excluded.unit, points = excluded.points,
  value = excluded.value, value_label = excluded.value_label, note = excluded.note, source_name = excluded.source_name,
  source_url = excluded.source_url, updated_on = excluded.updated_on;

insert into public.updates (area, date, headline, source_name, source_url, single_source, analysis) values
  ('political', '2026-12-04', 'MEA: India''s Myanmar policy unchanged; backs Myanmar-led peace efforts', 'The Tribune (ANI)', 'https://www.tribuneindia.com/news/world/india-supports-myanmar-led-efforts-for-peace-stability-national-reconciliation-mea', false, false),
  ('political', '2026-12-02', 'Myanmar military and Chin groups seek Mizoram CM''s help with talks', 'Assam Tribune', 'https://assamtribune.com/north-east/myanmar-junta-chin-groups-seek-lalduhomas-help-for-peace-talks-centres-nod-awaited-1623485', false, false),
  ('political', '2026-11-07', 'New Myanmar ambassador presents credentials to President Murmu', 'Global New Light of Myanmar', 'https://www.gnlm.com.mm/u-aye-min-htwe-presents-credentials-to-president-of-republic-of-india/', true, false),
  ('political', '2026-10-16', 'India and Myanmar sign MoUs for five Quick Impact Projects', 'IANS', 'https://ianslive.in/india-and-myanmar-sign-mous-on-five-quick-impact-projects-under-mekong-ganga-cooperation--20261016173009', false, false),
  ('security', '2026-12-05', 'Assam Rifles and Myanmar Army discuss trafficking, drones at Longwa', 'Organiser', 'https://organiser.org/2026/12/05/430818/defence/assam-rifles-myanmar-army-hold-border-security-talks-in-nagaland-curbing-trafficking-facilitating-trade-gain-focus/', true, false),
  ('security', '2026-11-28', 'Assam Rifles chief: fencing of 1,643-km border is progressing', 'NationPress', 'https://www.nationpress.com/national/myanmar-border-fencing-advancing-assam-rifles-dg', false, false),
  ('security', '2026-11-16', 'DVB: Myanmar military retakes outposts on Kalay–Tamu highway', 'DVB', 'https://english.dvb.no/nearly-15000-myanmar-refugees-deported-from-india-trapped-along-border-in-sagaing-region/', true, false),
  ('security', '2026-11-12', 'IMNEX-26 naval exercise runs 10–14 Nov at Visakhapatnam', 'India Strategic', 'https://www.indiastrategic.in/8th-edition-of-india-myanmar-naval-exercise-imnex-26-commences-at-visakhapatnam', false, false),
  ('security', '2026-11-09', 'First India–Myanmar tri-service relief exercise held in Chennai', 'DD India (PIB)', 'https://ddindia.co.in/2026/11/india-myanmar-inaugural-tri-services-hadr-exercise-rahat-mitra-concludes-in-chennai/', false, false),
  ('economy', '2026-12-07', 'Paletwa–Zorinpui road, Kaladan''s missing link, under construction', 'Maritime Gateway', 'https://www.maritimegateway.com/kaladan-corridor-myanmar-road-mizoram/', false, false),
  ('economy', '2026-12-04', 'January trade talks urged reopening Tamu–Moreh, Rhi–Zokhawthar', 'IMPRI', 'https://www.impriindia.com/insights/unlocking-india-myanmar-trade-takeaways-and-way-forward-from-the-9th-joint-trade-committee-jtc-meeting-2026/', false, true),
  ('economy', '2026-11-13', 'Myanmar deputy commerce minister at CII summit in New Delhi', 'Embassy of India, Yangon', 'https://www.facebook.com/IndiaInMyanmar/posts/pfbid023ax8p8BeboknHUvDV2ooVsDo1fG8Au8m2tuzwwev79RT7qK19MLQUHA7nxwnmRRNl', true, false),
  ('illicit', '2026-12-03', 'Manipur destroys about 209 acres of poppy; WY tablets in Tengnoupal', 'Organiser', 'https://organiser.org/2026/12/03/430344/bharat/manipur/manipur-intensifies-war-on-drugs-over-200-acres-of-illicit-poppy-destroyed-520g-wy-tablets-seized/', false, false),
  ('illicit', '2026-11-19', 'Assam Rifles seize ₹7.2 crore of cocaine and meth in Tengnoupal', 'IANS (Social News XYZ)', 'https://www.socialnews.xyz/2026/11/19/assam-rifles-apprehends-militant-cadre-seizes-drugs-worth-rs-7-20-crore-in-manipur/', false, false),
  ('illicit', '2026-11-18', 'Three Myanmar nationals held in Churachandpur with ₹22.18 crore of drugs', 'IANS (Morung Express)', 'https://www.morungexpress.com/three-myanmar-nationals-arrested-in-manipur-drugs-worth-rs-2218-crore-seized', false, false),
  ('illicit', '2026-11-12', 'Assam Rifles seize 5.8 kg of meth worth ₹4.69 crore in Champhai', 'IANS (Punjab Kesari)', 'https://english.punjabkesari.com/india/assam-rifles-seizes-methamphetamine-worth-rs-469-crore-from-mizoram', false, false),
  ('refugees', '2026-12-02', 'Mizoram CM: peace deal would let Chin refugees return home', 'Assam Tribune', 'https://assamtribune.com/north-east/myanmar-junta-chin-groups-seek-lalduhomas-help-for-peace-talks-centres-nod-awaited-1623485', false, false),
  ('refugees', '2026-11-16', 'Manipur says 14,992 deported; deportees report no aid near Tamu', 'DVB', 'https://english.dvb.no/nearly-15000-myanmar-refugees-deported-from-india-trapped-along-border-in-sagaing-region/', true, false),
  ('refugees', '2026-10-31', 'UNHCR: 87,800 Myanmar refugees and asylum-seekers in India', 'UNHCR', 'https://data.unhcr.org/en/situations/myanmar', false, false),
  ('refugees', '2026-09-12', 'Manipur: 14,992 of 24,475 Myanmar arrivals sent back; 9,483 in camps', 'BNI (Mizzima)', 'https://www.bnionline.net/en/news/indias-manipur-state-deports-nearly-15000-myanmar-refugees-minister-says', true, false),
  ('refugees', '2026-06-04', 'Mizoram shelters 28,964 Myanmar refugees in 11 districts, minister says', 'Organiser', 'https://organiser.org/2026/06/04/356595/bharat/myanmar-refugee-influx-has-become-a-burden-on-mizoram-cm-lalduhoma-calls-it-a-burden/', true, false)
on conflict (area, date, headline, lang) do nothing;
