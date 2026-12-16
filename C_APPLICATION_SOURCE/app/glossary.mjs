import { units } from './learning.mjs';

const entries = new Map();
for (const unit of units) {
  for (const pair of unit.vocabulary.split('•')) {
    const separator = pair.indexOf('–');
    if (separator < 0) throw new Error('Vocabulary format missing separator');
    const word = pair.slice(0,separator).trim();
    const meaning = pair.slice(separator+1).trim();
    const key = word.toLowerCase() + '\0' + meaning;
    if (!entries.has(key)) entries.set(key,{word,meaning,unitIds:[]});
    const entry = entries.get(key);
    if (!entry.unitIds.includes(unit.id)) entry.unitIds.push(unit.id);
  }
}
export const glossary = [...entries.values()].sort((a,b)=>a.word.localeCompare(b.word,'en'));
const normalize = value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
export function searchGlossary(query) {
  if (typeof query!=='string' || query.length>100) return null;
  const needle = normalize(query.trim());
  return glossary.filter(entry=>normalize(entry.word+' '+entry.meaning).includes(needle)).slice(0,100);
}
