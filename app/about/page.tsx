import type { Metadata } from "next";
import Link from "next/link";
import { AREAS } from "@/lib/areas";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <article className="prose">
      <h1 className="serif page-title" style={{ color: "var(--ink)" }}>
        About India Myanmar Observer
      </h1>
      <p>
        India Myanmar Observer is a neutral, source-linked monitor of news across the
        India–Myanmar border, covering the Western Range of Myanmar. Each day it publishes a
        short summary of developments in five areas, with a link to every original report.
      </p>

      <h2>How it works</h2>
      <p>
        This site is an <strong>AI-powered pilot</strong>. Claude, an AI model, reads news
        newsletters from Indian, Myanmar and official sources and drafts each summary. A person
        reviews about 20–30% of the content, including drafts and every correction.
      </p>

      <h2>Topic areas</h2>
      <ul>
        {AREAS.map((a) => (
          <li key={a.key}>
            <strong>{a.name}</strong>: {a.description}
          </li>
        ))}
      </ul>

      <h2 id="charts">The charts on the home page</h2>
      <p>
        Each topic area has one key figure and a small chart; press an area to open a larger
        chart and its latest news. The diplomatic, military and economic charts count documented
        engagement between the Government of India and Myanmar&apos;s military regime since
        February 2021, from a source-by-source review of official records and media reports
        (see <Link href="/reports#india-engagement-2021-2026">Reports</Link>). A record counts only
        when a Myanmar regime body took part; India&apos;s own statements and decisions are not
        counted. The counts show what is documented in open sources, not a full census. The drugs
        chart shows seizures reported near the border, and the displacement chart uses UNHCR
        figures. Every chart names its source and date.
      </p>

      <h2 id="rules">Editorial rules</h2>
      <ol>
        <li>Neutral tone: we report what happened and who said it.</li>
        <li>Every item links to its original article or statement.</li>
        <li>We never invent or estimate numbers. A figure appears only with its source and date.</li>
        <li>
          Claims are labelled by who made them, such as the military, an armed group or Indian
          officials.
        </li>
        <li>Armed groups are named as the source names them.</li>
        <li>Places are shown at town or township level only, never exact locations.</li>
        <li>No personal names of ordinary people, refugees or staff.</li>
        <li>Statuses never rely on colour alone: each has an icon and a word.</li>
        <li>Everything is listed by date, newest first.</li>
        <li>Corrections are dated and shown at the foot of the item.</li>
      </ol>

      <h2>Border crossings board</h2>
      <p>
        Each crossing is marked <strong>Open</strong>, <strong>Restricted</strong>,{" "}
        <strong>Serious</strong> or <strong>Closed</strong>, with the date and source of the last
        check. A crossing marked <strong>To be checked</strong> has no recent sourced report.
      </p>

      <h2>Corrections and suggestions</h2>
      <p>
        If you see an error or a missing story, please <Link href="/feedback">tell us</Link>.
      </p>
    </article>
  );
}
