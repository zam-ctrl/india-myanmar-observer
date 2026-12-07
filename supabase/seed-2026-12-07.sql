-- First daily summary: Monday 7 December 2026.
-- Researched from published reports (16 Nov–7 Dec 2026); every item links to its source.
-- Run in the Supabase SQL Editor AFTER schema.sql. Safe to re-run (updates the same day).
-- Crossing statuses stay 'unknown' ("To be checked"): no source gave a current open/closed status.

insert into public.posts (kind, date, title, summary, highlights, sections, sources)
values (
  'daily', '2026-12-07',
  'India restates support for Myanmar-led peace efforts after Mizoram chief minister''s mediation disclosure',
  'India''s foreign ministry said its Myanmar position is unchanged after Mizoram''s chief minister said both Myanmar''s military government and Chin armed groups had asked him to help with talks. Work continues on the Kaladan corridor''s last road link.',
  $json$[
  "MEA: foreign policy rests with the Union government; India backs Myanmar-led peace efforts (4 Dec)",
  "Mizoram CM Lalduhoma will act on mediation requests only with central clearance (2 Dec)",
  "Paletwa–Zorinpui road, the Kaladan corridor's missing link, is under way; no opening date confirmed (7 Dec)"
]$json$::jsonb,
  $json$[
  {
    "area": "political",
    "items": [
      {
        "text": "MEA spokesperson Randhir Jaiswal said at the weekly briefing that India, as Myanmar's immediate neighbour, supports Myanmar-led efforts for peace, stability and national reconciliation, and that its position is unchanged. Asked about the Mizoram chief minister's remarks, he said foreign policy is the Union government's responsibility.",
        "source": "The Tribune (ANI)",
        "url": "https://www.tribuneindia.com/news/world/india-supports-myanmar-led-efforts-for-peace-stability-national-reconciliation-mea",
        "date": "2026-12-04"
      },
      {
        "text": "Mizoram CM Lalduhoma said Myanmar's military government and Chin armed groups had both asked him to act as an intermediary, and that he would act only with clearance from the Home Ministry, Cabinet Secretariat and MEA. He said the military government was willing to consider federalism and autonomy for the Chin Hills if armed groups stay within Myanmar.",
        "source": "Assam Tribune",
        "url": "https://assamtribune.com/north-east/myanmar-junta-chin-groups-seek-lalduhomas-help-for-peace-talks-centres-nod-awaited-1623485",
        "date": "2026-12-02"
      }
    ]
  },
  {
    "area": "security",
    "items": [
      {
        "text": "Assam Rifles held a post-level meeting with Myanmar Army representatives at Longwa, Nagaland, on 30 November. Assam Rifles said the talks covered border management, illegal trafficking and trade, and drone activity.",
        "source": "Organiser",
        "url": "https://organiser.org/2026/12/05/430818/defence/assam-rifles-myanmar-army-hold-border-security-talks-in-nagaland-curbing-trafficking-facilitating-trade-gain-focus/",
        "date": "2026-12-05",
        "single_source": true
      },
      {
        "text": "DVB reports that the Myanmar military has retaken outposts along the Kalay–Tamu highway since June.",
        "source": "DVB",
        "url": "https://english.dvb.no/nearly-15000-myanmar-refugees-deported-from-india-trapped-along-border-in-sagaing-region/",
        "date": "2026-11-16",
        "single_source": true
      }
    ]
  },
  {
    "area": "economy",
    "items": [
      {
        "text": "At the 9th India–Myanmar Joint Trade Committee in Nay Pyi Taw on 21 January 2026, both sides called for the quick reopening of the Tamu–Moreh and Rhi–Zokhawthar land trade points, according to a policy analysis citing India's Department of Commerce.",
        "source": "IMPRI",
        "url": "https://www.impriindia.com/insights/unlocking-india-myanmar-trade-takeaways-and-way-forward-from-the-9th-joint-trade-committee-jtc-meeting-2026/",
        "date": "2026-12-04",
        "analysis": true
      },
      {
        "text": "Work is under way on the 109-km Paletwa–Zorinpui road, the remaining cross-border link of the Kaladan corridor. Former Mizoram CM Zoramthanga expects initial excavation and grading to finish by April or May 2027. The report says the Arakan Army, which controls Paletwa, has reportedly backed the work; no opening date has been confirmed. On the Indian side, landowners blocked the Lawngtlai–Zorinpui road in November.",
        "source": "Maritime Gateway",
        "url": "https://www.maritimegateway.com/kaladan-corridor-myanmar-road-mizoram/",
        "date": "2026-12-07"
      },
      {
        "text": "India–Myanmar trade was USD 2.15 billion in 2024–25, according to Department of Commerce figures cited in a policy analysis.",
        "source": "IMPRI",
        "url": "https://www.impriindia.com/insights/unlocking-india-myanmar-trade-takeaways-and-way-forward-from-the-9th-joint-trade-committee-jtc-meeting-2026/",
        "date": "2026-12-04",
        "analysis": true
      }
    ]
  },
  {
    "area": "refugees",
    "items": [
      {
        "text": "Lalduhoma said a peaceful settlement would allow Chin refugees sheltering in Mizoram to return home.",
        "source": "Assam Tribune",
        "url": "https://assamtribune.com/north-east/myanmar-junta-chin-groups-seek-lalduhomas-help-for-peace-talks-centres-nod-awaited-1623485",
        "date": "2026-12-02"
      },
      {
        "text": "People deported from Manipur to Tamu Township told DVB they live in an unguarded makeshift camp along the border without humanitarian aid. DVB reports that Manipur's home minister told the state assembly in September that 14,992 of 24,475 people identified as illegal immigrants from Myanmar had been deported.",
        "source": "DVB",
        "url": "https://english.dvb.no/nearly-15000-myanmar-refugees-deported-from-india-trapped-along-border-in-sagaing-region/",
        "date": "2026-11-16",
        "single_source": true
      }
    ]
  }
]$json$::jsonb,
  $json$[
  {
    "name": "The Tribune (ANI), 4 Dec 2026",
    "url": "https://www.tribuneindia.com/news/world/india-supports-myanmar-led-efforts-for-peace-stability-national-reconciliation-mea"
  },
  {
    "name": "NorthEast Now, 5 Dec 2026",
    "url": "https://nenow.in/neighbour/myanmar/myanmar-juntas-chin-peace-overture-mea-says-foreign-policy-rests-with-centre-after-mizoram-cms-disclosure.html"
  },
  {
    "name": "Assam Tribune, 2 Dec 2026",
    "url": "https://assamtribune.com/north-east/myanmar-junta-chin-groups-seek-lalduhomas-help-for-peace-talks-centres-nod-awaited-1623485"
  },
  {
    "name": "Organiser, 5 Dec 2026",
    "url": "https://organiser.org/2026/12/05/430818/defence/assam-rifles-myanmar-army-hold-border-security-talks-in-nagaland-curbing-trafficking-facilitating-trade-gain-focus/"
  },
  {
    "name": "IMPRI (analysis), 4 Dec 2026",
    "url": "https://www.impriindia.com/insights/unlocking-india-myanmar-trade-takeaways-and-way-forward-from-the-9th-joint-trade-committee-jtc-meeting-2026/"
  },
  {
    "name": "Maritime Gateway, 7 Dec 2026",
    "url": "https://www.maritimegateway.com/kaladan-corridor-myanmar-road-mizoram/"
  },
  {
    "name": "DVB, 16 Nov 2026",
    "url": "https://english.dvb.no/nearly-15000-myanmar-refugees-deported-from-india-trapped-along-border-in-sagaing-region/"
  }
]$json$::jsonb
)
on conflict (kind, date, lang) do update set
  title = excluded.title, summary = excluded.summary, highlights = excluded.highlights,
  sections = excluded.sections, sources = excluded.sources;

update public.crossings set status_note = 'Assam Rifles–Myanmar Army post-level meeting held here on 30 Nov (Organiser, 5 Dec)' where slug = 'longwa';
update public.crossings set status_note = 'Land trade point awaiting reopening, per the 9th Joint Trade Committee, Jan 2026 (IMPRI, 4 Dec)' where slug = 'moreh-tamu';
update public.crossings set status_note = 'Land trade point awaiting reopening, per the 9th Joint Trade Committee, Jan 2026 (IMPRI, 4 Dec)' where slug = 'zokhawthar-rihkhawdar';
update public.crossings set status_note = 'Road link under construction; no opening date confirmed (Maritime Gateway, 7 Dec)' where slug = 'zorinpui-paletwa';
