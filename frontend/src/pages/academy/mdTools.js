// Helpers of the Markdown manual view: section splitting, importance tags, remark/rehype plugins.

// Lower case and without accents, used for search and tag matching
export const fold = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const IMPORTANCE_RE = /`\[Importancia:\s*([^\]`]+)\]`/;

export const importanceKey = (txt) => {
  const f = fold(txt);
  if (f.startsWith('critica')) return 'critica';
  if (f.startsWith('alta')) return 'alta';
  if (f.startsWith('media')) return 'media';
  if (f.startsWith('baja')) return 'baja';
  return null;
};

// Plain text of an inline Markdown title (for the index and the mobile selector)
export const plainTitle = (md) => md.replace(/`/g, '').replace(/\*\*?|__?/g, '').replace(/\s+/g, ' ').trim();

const slugify = (s) => fold(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Stable, shareable id of a heading. "Nivel 1: ..." or "Parte 2: ..." become #nivel-1 / #parte-2;
// any other title becomes its slug, cut at a word boundary. Repeated slugs get -2, -3 (in document order).
const LABEL_RE = /^(\p{L}+ \d+[a-z]?):\s/u;
const headingSlug = (plain) => {
  const label = LABEL_RE.exec(plain);
  let s = slugify(label ? label[1] : plain);
  if (s.length > 60) s = s.slice(0, 61).replace(/-[^-]*$/, '');
  return s || 'section';
};

// Split the document into one section per heading (#, ##, ###, ####). Code fences are respected.
export const splitSections = (md) => {
  const lines = md.split('\n');
  const sections = [];
  let cur = null;
  let fence = false;
  const stack = []; // open ancestors by level
  const used = new Map();
  const uniqueId = (base) => {
    let id = base, n = used.get(base) || 0;
    while (used.has(id)) { n += 1; id = `${base}-${n + 1}`; }
    used.set(base, n); used.set(id, used.get(id) || 0);
    return id;
  };
  const push = () => { if (cur) { cur.body = cur.bodyLines.join('\n').trim(); delete cur.bodyLines; sections.push(cur); } };

  lines.forEach((line) => {
    if (/^\s*```/.test(line)) fence = !fence;
    const m = !fence && /^(#{1,4})\s+(.*)$/.exec(line);
    if (m) {
      push();
      const level = m[1].length;
      const raw = m[2].trim();
      const tag = IMPORTANCE_RE.exec(raw);
      const title = raw.replace(IMPORTANCE_RE, '').trim();
      while (stack.length && stack[stack.length - 1].level >= level) stack.pop();
      const parent = stack[stack.length - 1] || null;
      const own = tag ? importanceKey(tag[1]) : null;
      cur = {
        id: uniqueId(headingSlug(plainTitle(title))),
        level, title, plain: plainTitle(title),
        tagText: tag ? tag[1].trim() : null,
        importance: own || (parent ? parent.importance : null),
        ancestors: parent ? [...parent.ancestors, parent.id] : [],
        bodyLines: [],
      };
      stack.push(cur);
    } else if (cur) {
      cur.bodyLines.push(line);
    }
  });
  push();
  sections.forEach(s => { s.search = fold(`${s.plain}\n${s.body}`); });
  addCodes(sections);
  return sections;
};

// ---- Cross references: "(Nivel 2.A.2)", "Parte 5.1", "1.4.B", "Drill 5" become links to that section ----
// Each heading gets a code. "Nivel 2: ...", "Parte 5: ...", "Protocolo C: ...", "Drill 5: ..." are absolute;
// "1.4.B Flanco" and "1.4 Aperturas" are absolute (dotted numbers, Team Games manual); "A.2. ...", "D.2.1. ..."
// and a single "1. ..." are relative to the nearest ancestor with a code ("Nivel 2" + "A.2" = "Nivel 2.A.2").
const ABS_LABEL_RE = /^((?:Nivel|Parte|Protocolo|Drill) [0-9A-Z][\p{L}0-9]*):\s/u;
const DOTTED_RE = /^(\d+(?:\.\d+)+(?:\.[A-Z])?)\.?\s/;
const REL_RE = /^([A-Z](?:\.\d+)*|\d+)\.\s/;

const addCodes = (sections) => {
  const byId = new Map(sections.map(s => [s.id, s]));
  sections.forEach(s => {
    let m;
    if ((m = ABS_LABEL_RE.exec(s.plain))) s.code = m[1];
    else if ((m = DOTTED_RE.exec(s.plain))) s.code = m[1];
    else if ((m = REL_RE.exec(s.plain))) {
      const parent = [...s.ancestors].reverse().map(a => byId.get(a)).find(a => a && a.code);
      s.code = parent ? `${parent.code}.${m[1]}` : m[1];
    }
  });
};

// Table code -> section id (first heading wins when two share a code)
export const refTable = (sections) => {
  const map = new Map();
  sections.forEach(s => { if (s.code && !map.has(s.code)) map.set(s.code, s.id); });
  return map;
};

// A reference in the text: optional "Sección", then a label with optional dotted parts, or a bare dotted number
const REF_RE = /(?<![\p{L}\d.])(?:[Ss]ecci[oó]n\s+)?((?:Nivel|Parte|Protocolo|Drill)\s+[0-9A-Z][\p{L}0-9]*(?:\.[0-9A-Z]+)*|\d+\.\d+(?:\.[0-9A-Z]+)*)(?![\p{L}\d]|\.\d)/gu;

// Resolve a written code: exact match, else its nearest written parent ("Nivel 6.D.3" -> "Nivel 6.D",
// "2.5.1" -> "2.5"). Bare numbers must keep at least "N.M", so "0.46" or "2.500" never link.
export const resolveRef = (table, written) => {
  const code = written.replace(/\s+/g, ' ');
  const bare = /^\d/.test(code);
  const parts = code.split('.');
  for (let n = parts.length; n >= (bare ? 2 : 1); n -= 1) {
    const id = table.get(parts.slice(0, n).join('.'));
    if (id) return { id, exact: n === parts.length };
  }
  return null;
};

// All references of a text, resolved or not (used by the links and by the audit script)
export const findRefs = (table, text) => {
  const out = [];
  for (const m of text.matchAll(REF_RE)) {
    const r = resolveRef(table, m[1]);
    out.push({ index: m.index, length: m[0].length, written: m[1], ...(r || {}) });
  }
  return out;
};

// remark plugin: wraps resolved references in links (#id, data-ref). Headings, links and code are left alone,
// and so are references to the section itself or to one that contains it ("Criterio de Graduación Nivel 1").
export const remarkRefs = (table, skip = []) => () => (tree) => {
  if (!table || !table.size) return;
  const visit = (node) => {
    if (!node.children || node.type === 'heading' || node.type === 'link' || node.type === 'linkReference') return;
    const out = [];
    let changed = false;
    node.children.forEach(c => {
      if (c.type !== 'text') { visit(c); out.push(c); return; }
      const refs = findRefs(table, c.value).filter(r => r.id && !skip.includes(r.id));
      if (!refs.length) { out.push(c); return; }
      changed = true;
      let i = 0;
      refs.forEach(r => {
        if (r.index > i) out.push({ type: 'text', value: c.value.slice(i, r.index) });
        const label = c.value.slice(r.index, r.index + r.length);
        out.push({ type: 'link', url: `#${r.id}`, data: { hProperties: { 'data-ref': r.id } }, children: [{ type: 'text', value: label }] });
        i = r.index + r.length;
      });
      if (i < c.value.length) out.push({ type: 'text', value: c.value.slice(i) });
    });
    if (changed) node.children = out;
  };
  visit(tree);
};

// ---- remark plugin: GitHub alerts, <br> in tables, $$ formulas ----
const walk = (node, fn, parent = null) => {
  fn(node, parent);
  if (node.children) [...node.children].forEach(c => walk(c, fn, node));
};

export const remarkAcademy = () => (tree) => {
  walk(tree, (node, parent) => {
    // > [!TIP] ... becomes a callout
    if (node.type === 'blockquote') {
      const p = node.children[0];
      const t = p && p.type === 'paragraph' && p.children[0];
      const m = t && t.type === 'text' && /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*/.exec(t.value);
      if (m) {
        t.value = t.value.slice(m[0].length);
        if (!t.value) p.children.shift();
        if (p.children[0] && p.children[0].type === 'break') p.children.shift();
        if (!p.children.length) node.children.shift();
        node.data = { ...(node.data || {}), hProperties: { 'data-callout': m[1].toLowerCase() } };
      }
    }
    // raw <br> (used inside table cells) becomes a line break
    if (node.type === 'html' && /^<br\s*\/?>$/i.test(node.value.trim()) && parent) {
      node.type = 'break';
      delete node.value;
    }
  });
  // $$ ... $$ inside text becomes a formula element
  walk(tree, (node) => {
    if (!node.children) return;
    const out = [];
    let changed = false;
    node.children.forEach(c => {
      if (c.type === 'text' && c.value.includes('$$')) {
        const parts = c.value.split(/\$\$([^$]+)\$\$/);
        if (parts.length > 1) {
          changed = true;
          parts.forEach((part, i) => {
            if (i % 2) out.push({ type: 'formula', data: { hName: 'span', hProperties: { 'data-math': part.trim() } }, children: [{ type: 'text', value: part.trim() }] });
            else if (part.trim()) out.push({ type: 'text', value: part });
          });
          return;
        }
      }
      out.push(c);
    });
    if (changed) node.children = out;
  });
};

// ---- rehype plugin: highlight the search term (accent and case insensitive) ----
export const rehypeHighlight = (query) => () => (tree) => {
  const q = fold(query || '').trim();
  if (q.length < 2) return;
  const visit = (node) => {
    if (!node.children) return;
    if (node.tagName === 'svg' || (node.properties && node.properties.dataMath)) return;
    const out = [];
    node.children.forEach(c => {
      if (c.type !== 'text') { visit(c); out.push(c); return; }
      const v = c.value;
      // fold char by char so positions stay aligned with the original text
      const f = Array.from(v).map(ch => fold(ch)[0] || ch).join('');
      if (f.length !== v.length || !f.includes(q)) { out.push(c); return; }
      let i = 0, k;
      while ((k = f.indexOf(q, i)) !== -1) {
        if (k > i) out.push({ type: 'text', value: v.slice(i, k) });
        out.push({ type: 'element', tagName: 'mark', properties: {}, children: [{ type: 'text', value: v.slice(k, k + q.length) }] });
        i = k + q.length;
      }
      if (i < v.length) out.push({ type: 'text', value: v.slice(i) });
    });
    node.children = out;
  };
  visit(tree);
};

// Tables: each table carries its column count (data-cols), so wide tables can use a compact style
export const rehypeTableCols = () => (tree) => {
  const walk = (node) => {
    if (!node.children) return;
    if (node.tagName === 'table') {
      let first = null;
      const find = (n) => { if (first) return; if (n.tagName === 'tr') first = n; else (n.children || []).forEach(find); };
      find(node);
      const cols = first ? first.children.filter(c => c.tagName === 'th' || c.tagName === 'td').length : 0;
      node.properties = { ...node.properties, dataCols: String(cols) };
      return;
    }
    node.children.forEach(walk);
  };
  walk(tree);
};
