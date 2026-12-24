import { isTh } from './i18n.js?v=20261224c';
// The numbers behind a graph, as a table the reader can open. It holds only what the graph shows, never the answer.
// rows: [name, value, value, …]; a missing value shows as "?".
export const dataTable = (head, rows, note = '') => `<details class="data-table"><summary>${isTh ? 'อ่านกราฟนี้เป็นตาราง' : 'Read this graph as a table'}</summary><table class="tbl"><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([n, ...v]) => `<tr><th scope="row">${n}</th>${v.map(x => `<td>${x ?? '?'}</td>`).join('')}</tr>`).join('')}</tbody></table>${note ? `<p>${note}</p>` : ''}</details>`;
// For a question whose answer is one value read straight off the graph: the table would give it away.
export const noTable = art => art.replace(/<details class="data-table">.*?<\/details>/gs, '');
