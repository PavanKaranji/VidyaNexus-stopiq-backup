import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(new URL('../web/package.json',import.meta.url));
const ts=require('typescript'),XLSX=require('xlsx');
const source=readFileSync(new URL('../web/src/services/bulkImport.ts',import.meta.url),'utf8');
const module={exports:{}};
new Function('require','module','exports',ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText)(require,module,module.exports);
const {parseImportRows,resolveImportId}=module.exports;
test('CSV ISO date and leading-zero time are preserved verbatim',()=>{
 const rows=parseImportRows(new TextEncoder().encode('Title,Date,Start,End\nHoliday,2026-09-14,09:00,10:00').buffer);
 assert.deepEqual(rows,[{Title:'Holiday',Date:'2026-09-14',Start:'09:00',End:'10:00'}]);
});
test('Excel serial dates and fractional times become date-only and HH:MM values',()=>{
 const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet([{Date:1,Start:0.375,End:0.5}]),'Import');
 assert.deepEqual(parseImportRows(XLSX.write(wb,{type:'array',bookType:'xlsx'})),[{Date:'1900-01-01',Start:'09:00',End:'12:00'}]);
});
test('ambiguous names or foreign IDs cannot be silently resolved',()=>{
 const people=[{id:'a',name:'Teacher'},{id:'b',name:'Teacher'}];assert.throws(()=>resolveImportId(people,'Teacher','Teacher'),/uniquely/);assert.throws(()=>resolveImportId(people,'foreign','Teacher'),/uniquely/);assert.equal(resolveImportId(people,'a','Teacher'),'a');
});
