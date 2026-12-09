export const sample = { input: '| Name | Score | Note |\n| :--- | ---: | --- |\n| Rafi | 12 | Uses \x60x | y\x60 |\n| Era | 2 | a \\| b |\n' };
export const extension = 'md';

function cells(line) {
  const row = line.trim();
  const list = [];
  const lastTickRun = new Map();
  for (const match of row.matchAll(/\\.|`+/g)) {
    if (match[0].startsWith('`')) lastTickRun.set(match[0].length, match.index);
  }
  let field = '';
  let ticks = 0;
  for (let i = 0; i < row.length; i++) {
    const char = row[i];
    if (char === '\\' && i + 1 < row.length) {
      field += char + row[++i];
    } else if (char.charCodeAt(0) === 96) {
      let end = i + 1;
      while (row[end]?.charCodeAt(0) === 96) end++;
      const size = end - i;
      // A backtick run opens a code span only if a matching closer follows it.
      if (!ticks && lastTickRun.get(size) > i) ticks = size;
      else if (ticks === size) ticks = 0;
      field += row.slice(i, end);
      i = end - 1;
    } else if (char === '|' && !ticks) {
      list.push(field.trim());
      field = '';
    } else {
      field += char;
    }
  }
  list.push(field.trim());
  if (row.startsWith('|')) list.shift();
  if (!list.at(-1) && row.endsWith('|')) list.pop();
  return list;
}

export function run(input) {
  const rows = input.trim().split(/\r?\n/).map(cells);
  const count = rows[0].length;
  if (rows.length < 2 || !count || rows.some((row) => row.length !== count)) {
    throw new Error('Provide one table with an equal column count on each line.');
  }
  const alignment = rows[1];
  if (!alignment.every((field) => /^:?-{3,}:?$/.test(field))) throw new Error('The second line must contain Markdown alignment markers.');
  const lengths = alignment.map((marker, column) => Math.max(
    3 + Number(marker.startsWith(':')) + Number(marker.endsWith(':')),
    ...rows.filter((_, index) => index !== 1).map((row) => [...row[column]].length),
  ));
  return rows.map((row, index) => '| ' + row.map((field, column) => {
    const width = lengths[column];
    if (index !== 1) return field + ' '.repeat(width - [...field].length);
    const left = field.startsWith(':') ? ':' : '';
    const right = field.endsWith(':') ? ':' : '';
    return left + '-'.repeat(width - left.length - right.length) + right;
  }).join(' | ') + ' |').join('\n') + '\n';
}
