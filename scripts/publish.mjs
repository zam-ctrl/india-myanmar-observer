#!/usr/bin/env node
// Publishes a content draft (daily or weekly post, updates, crossing statuses, charts)
// to Supabase, and reads back what is already there.
//
//   node scripts/publish.mjs check  <draft.json>           validate only, write nothing
//   node scripts/publish.mjs publish <draft.json> [--env f] validate, then write
//   node scripts/publish.mjs recent [days] [--env f]       recent updates and posts (to avoid repeats)
//   node scripts/publish.mjs feedback [--env f]            unhandled feedback messages
//
// Writing needs the Supabase secret (service role) key. It is read from the environment or from
// the --env file (KEY=value lines, e.g. from `vercel env pull`). It is never printed or stored.

import { readFileSync } from "node:fs";

const AREAS = ["political", "security", "economy", "illicit", "refugees"];
const LANGS = ["en", "my", "hi"];
const STATUSES = ["open", "restricted", "serious", "closed", "unknown"];
const DATE = /^\d{4}-\d{2}-\d{2}$/;

function fail(msg) {
  console.error(`error: ${msg}`);
  process.exit(1);
}

function loadEnv(args) {
  const i = args.indexOf("--env");
  const env = { ...process.env };
  if (i >= 0) {
    const file = args[i + 1];
    if (!file) fail("--env needs a file path");
    for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (!m) continue;
      let v = m[2];
      if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
      env[m[1]] = v;
    }
  }
  return env;
}

function connection(env, { secret }) {
  const url = env.SUPABASE_URL || env.NEXT_PUBLIC_SUPABASE_URL;
  const key = secret
    ? env.SUPABASE_SECRET_KEY || env.SUPABASE_SERVICE_ROLE_KEY
    : env.SUPABASE_SECRET_KEY ||
      env.SUPABASE_SERVICE_ROLE_KEY ||
      env.SUPABASE_PUBLISHABLE_KEY ||
      env.SUPABASE_ANON_KEY ||
      env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url) fail("SUPABASE_URL is not set (pass --env with the file from `vercel env pull`)");
  if (!key) fail(secret ? "the Supabase secret key is not set" : "no Supabase key is set");
  const headers = { apikey: key, "Content-Type": "application/json" };
  if (key.startsWith("eyJ")) headers.Authorization = `Bearer ${key}`; // older JWT-style keys
  return { url: url.replace(/\/$/, ""), headers };
}

async function rest(conn, method, path, body, prefer) {
  const res = await fetch(`${conn.url}/rest/v1/${path}`, {
    method,
    headers: { ...conn.headers, ...(prefer ? { Prefer: prefer } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await res.text();
  if (!res.ok) fail(`${method} ${path.split("?")[0]} failed (${res.status}): ${text.slice(0, 300)}`);
  return text ? JSON.parse(text) : null;
}

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------
function isUrl(u) {
  try {
    const x = new URL(u);
    return x.protocol === "https:" || x.protocol === "http:";
  } catch {
    return false;
  }
}

function validate(draft) {
  const errors = [];
  const err = (where, msg) => errors.push(`${where}: ${msg}`);
  const lang = draft.lang ?? "en";
  if (!LANGS.includes(lang)) err("lang", `must be one of ${LANGS.join(", ")}`);

  for (const kind of ["daily", "weekly"]) {
    const p = draft[kind];
    if (!p) continue;
    const w = kind;
    if (!DATE.test(p.date ?? "")) err(w, "date must be YYYY-MM-DD");
    if (typeof p.title !== "string" || p.title.length < 3 || p.title.length > 200) err(w, "title must be 3–200 characters");
    if (p.summary != null && (typeof p.summary !== "string" || p.summary.length > 600)) err(w, "summary must be at most 600 characters");
    if (!Array.isArray(p.highlights) || p.highlights.length > 3) err(w, "highlights must be a list of up to 3 lines");
    if (!Array.isArray(p.sections) || p.sections.length === 0) err(w, "sections must be a non-empty list");
    for (const [i, s] of (p.sections ?? []).entries()) {
      if (!AREAS.includes(s.area)) err(`${w}.sections[${i}]`, `area must be one of ${AREAS.join(", ")}`);
      if (!Array.isArray(s.items) || s.items.length === 0) err(`${w}.sections[${i}]`, "items must be a non-empty list");
      for (const [j, it] of (s.items ?? []).entries()) {
        const at = `${w}.sections[${i}].items[${j}]`;
        if (typeof it.text !== "string" || it.text.length < 10) err(at, "text is missing");
        if (!it.url || !isUrl(it.url)) err(at, "every item needs an http(s) url to its source");
        if (!it.source) err(at, "source (outlet name) is missing");
        if (it.date != null && !DATE.test(it.date)) err(at, "date must be YYYY-MM-DD");
      }
    }
    if (!Array.isArray(p.sources) || p.sources.length === 0) err(w, "sources must be a non-empty list");
    for (const [i, s] of (p.sources ?? []).entries()) {
      if (!s.name || !isUrl(s.url)) err(`${w}.sources[${i}]`, "needs a name and an http(s) url");
    }
  }

  for (const [i, u] of (draft.updates ?? []).entries()) {
    const at = `updates[${i}]`;
    if (!AREAS.includes(u.area)) err(at, `area must be one of ${AREAS.join(", ")}`);
    if (!DATE.test(u.date ?? "")) err(at, "date must be YYYY-MM-DD");
    if (typeof u.headline !== "string" || u.headline.length < 10 || u.headline.length > 90) err(at, "headline must be 10–90 characters (aim for about 65)");
    if (!u.source_name || !isUrl(u.source_url)) err(at, "needs source_name and an http(s) source_url");
  }

  for (const [i, c] of (draft.crossings ?? []).entries()) {
    const at = `crossings[${i}]`;
    if (!c.slug) err(at, "slug is missing");
    if (c.status != null && !STATUSES.includes(c.status)) err(at, `status must be one of ${STATUSES.join(", ")}`);
    if (c.status != null && c.status !== "unknown" && (!c.source_name || !isUrl(c.source_url) || !DATE.test(c.checked_on ?? "")))
      err(at, "a status needs checked_on, source_name and source_url");
    if (c.status_note != null && c.status_note.length > 300) err(at, "status_note must be at most 300 characters");
  }

  for (const [i, c] of (draft.charts ?? []).entries()) {
    const at = `charts[${i}]`;
    if (!AREAS.includes(c.area)) err(at, `area must be one of ${AREAS.join(", ")}`);
    if (!["columns", "bars"].includes(c.kind)) err(at, "kind must be columns or bars");
    if (!Array.isArray(c.points) || c.points.length === 0) err(at, "points must be a non-empty list");
    for (const p of c.points ?? []) if (typeof p.label !== "string" || !Number.isFinite(p.value)) err(at, "each point needs a label and a number value");
    if (!c.value || !c.value_label || !c.title) err(at, "needs title, value and value_label");
    if (!c.source_name) err(at, "needs source_name");
  }
  return errors;
}

// ---------------------------------------------------------------------------
// Commands
// ---------------------------------------------------------------------------
async function publish(draft, env) {
  const conn = connection(env, { secret: true });
  const lang = draft.lang ?? "en";
  const done = [];

  for (const kind of ["daily", "weekly"]) {
    const p = draft[kind];
    if (!p) continue;
    const row = {
      kind,
      lang,
      date: p.date,
      title: p.title,
      summary: p.summary ?? null,
      highlights: p.highlights ?? [],
      sections: p.sections,
      sources: p.sources,
      published: p.published ?? true,
    };
    await rest(conn, "POST", "posts?on_conflict=kind,date,lang", row, "resolution=merge-duplicates,return=minimal");
    done.push(`${kind} post ${p.date}`);
  }

  if (draft.updates?.length) {
    const rows = draft.updates.map((u) => ({
      area: u.area,
      lang,
      date: u.date,
      headline: u.headline,
      source_name: u.source_name,
      source_url: u.source_url,
      single_source: Boolean(u.single_source),
      analysis: Boolean(u.analysis),
    }));
    const added = await rest(conn, "POST", "updates?on_conflict=area,date,headline,lang", rows, "resolution=ignore-duplicates,return=representation");
    done.push(`${added?.length ?? 0} new updates (${rows.length} sent)`);
  }

  for (const c of draft.crossings ?? []) {
    const patch = {};
    for (const k of ["status", "status_note", "checked_on", "source_name", "source_url"]) if (k in c) patch[k] = c[k];
    const rows = await rest(conn, "PATCH", `crossings?slug=eq.${encodeURIComponent(c.slug)}`, patch, "return=representation");
    if (!rows?.length) fail(`no crossing with slug ${c.slug}`);
    done.push(`crossing ${c.slug}`);
  }

  for (const c of draft.charts ?? []) {
    const row = { lang, ...c };
    await rest(conn, "POST", "topic_charts?on_conflict=area,lang", row, "resolution=merge-duplicates,return=minimal");
    done.push(`chart ${c.area}`);
  }

  console.log(`published: ${done.join("; ") || "nothing"}`);
}

async function recent(days, env) {
  const conn = connection(env, { secret: false });
  const since = new Date(Date.now() - days * 86400000).toISOString().slice(0, 10);
  const updates = await rest(conn, "GET", `updates?select=area,date,headline,source_url&date=gte.${since}&order=date.desc`);
  const posts = await rest(conn, "GET", `posts?select=kind,date,title,sections&date=gte.${since}&order=date.desc`);
  console.log(JSON.stringify({
    since,
    updates,
    posts: posts.map((p) => ({
      kind: p.kind,
      date: p.date,
      title: p.title,
      item_urls: (p.sections ?? []).flatMap((s) => (s.items ?? []).map((i) => i.url)),
    })),
  }, null, 1));
}

async function feedback(env) {
  const conn = connection(env, { secret: true });
  const rows = await rest(conn, "GET", "feedback?select=id,created_at,page,message&handled=eq.false&order=created_at.asc&limit=50");
  console.log(JSON.stringify(rows, null, 1));
}

const [cmd, ...rest_] = process.argv.slice(2);
const env = loadEnv(rest_);
if (cmd === "check" || cmd === "publish") {
  const envAt = rest_.indexOf("--env");
  const file = rest_.find((a, i) => !a.startsWith("--") && !(envAt >= 0 && i === envAt + 1));
  if (!file) fail(`usage: node scripts/publish.mjs ${cmd} <draft.json>`);
  let draft;
  try {
    draft = JSON.parse(readFileSync(file, "utf8"));
  } catch (e) {
    fail(`cannot read ${file}: ${e.message}`);
  }
  const errors = validate(draft);
  if (errors.length) {
    console.error(errors.map((e) => `  - ${e}`).join("\n"));
    fail(`${errors.length} problem(s) in the draft; nothing was published`);
  }
  if (cmd === "check") console.log("draft is valid");
  else await publish(draft, env);
} else if (cmd === "recent") {
  const days = Number(rest_.find((a) => /^\d+$/.test(a)) ?? 14);
  await recent(days, env);
} else if (cmd === "feedback") {
  await feedback(env);
} else {
  fail("usage: node scripts/publish.mjs check|publish <draft.json> [--env file] | recent [days] [--env file] | feedback [--env file]");
}
