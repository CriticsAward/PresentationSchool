// Recognition only: these patterns identify mentions, not quality or sentiment.
const groups = [
 ['Иерархия', /\b(?:иерархи\w*|приоритет\w*|второстепенн\w*|равнозначн\w*|одинаков\w*|главн\w*\s+показател\w*|с\s+чего\s+начать|куда\s+смотреть)/u],
 ['Акценты', /\b(?:акцент\w*|фокус\w*|выдел\w*|крупн\w*|точк\w*\s+вход\w*|вынес\w*\s+выручк\w*)/u],
 ['Плотность', /\b(?:много\s+текст\w*|перегруж\w*|перегруз\w*|тесн\w*|мало\s+воздуха|тяжело\s+читать|портянк\w*)/u],
 ['Повторы', /\b(?:повтор\w*|дубли\w*|дублиру\w*|избыточност\w*|одни\s+и\s+те\s+же\s+цифр\w*)/u],
 ['Визуализация', /\b(?:диаграмм\w*|график\w*|таблиц\w*|инфографик\w*|динамик\w*|сравнен\w*)/u],
 ['Композиция', /\b(?:баланс\w*|пропорци\w*|визуальн\w*\s+вес\w*|распределени\w*\s+пространств\w*|размер\w*\s+блок\w*)/u],
 ['Структура', /\b(?:сетк\w*|выравнив\w*|отступ\w*|группиров\w*|сгруппиров\w*|смыслов\w*\s+блок\w*)/u],
 ['Цвет', /\b(?:палитр\w*|контраст\w*|син\w*\s+цвет\w*|цветов\w*\s+выделени\w*)/u]
];
// JS word boundaries are ASCII-only: map Russian letters to a same-length Latin alphabet for matching.
const letters='абвгдежзийклмнопрстуфхцчшщьыъэюя', latin='abcdefghijklmnopqrstuvwxyzABCDEF';
function encoded(s){return [...s.toLowerCase().replace(/ё/g,'е')].map(c=>{const n=letters.indexOf(c);return n<0?c:latin[n]}).join('')}
function norm(s){return s.toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]+/giu,' ').trim().replace(/\s+/g,' ')}
function compile(rx){return new RegExp(encoded(rx.source),'u')}
const patterns=groups.map(([name,rx])=>[name,compile(rx)]);
const proposal=compile(/\b(?:я\s+бы|предлага\w*|стоит|можно|нужн\w*|убра\w*|вынес\w*|сгруппиров\w*|увелич\w*|замен\w*|сохран\w*)/u);
const reason=compile(/\b(?:потому\s+что|чтобы|из\s+за|меша\w*|позвол\w*|поэтому)/u);
export function analyzeAnswer(input){const text=String(input??'').trim();if(!text)return {status:'empty',aspects:[],proposal:false,reason:false};const segments=text.split(/(?<=[.!?;])\s+|\s+(?:но|однако)\s+/iu).filter(Boolean);const found=[];for(const [name,rx] of patterns){for(const part of segments){const n=norm(part),enc=encoded(n);if(rx.test(enc)){found.push({name,excerpt:part.trim().slice(0,160)});break}}}const n=encoded(norm(text));let hasProposal=proposal.test(n);if(/^(?:не\s+надо|не\s+нужно)(?:\s|$)/u.test(norm(text)))hasProposal=false;return {status:found.length>1?'recognized':found.length===1?'partial':'uncertain',aspects:found,proposal:hasProposal,reason:reason.test(n)}}
