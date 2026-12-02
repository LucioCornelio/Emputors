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

const slugify = (s) => fold(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

// Split the document into one section per heading (#, ##, ###, ####). Code fences are respected.
export const splitSections = (md) => {
  const lines = md.split('\n');
  const sections = [];
  let cur = null;
  let fence = false;
  const stack = []; // open ancestors by level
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
        id: `${slugify(plainTitle(title))}-${sections.length}`,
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
  return sections;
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
