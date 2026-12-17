const {review, validate, sample} = require('./guard')
const assert = require('node:assert/strict')
const test = require('node:test')
const good = sample(['Aya','Bo','Kai','Aya'])
for (const [name, raw, reason] of [
  ['syntax','{','解析'], ['shape','{}','四筆'],
  ['unknown',good.replace('Bo','Neo'),'欄位'],
  ['duplicate',good.replace('PM','AM'),'重複'],
  ['extra',good.replace('{','{"admin":true,'),'欄位'],
  ['absence',good.replace('Kai','Bo'),'請假'],
  ['double',good.replace('Bo','Aya'),'超過'],
  ['rest',sample(['Bo','Aya','Aya','Kai']),'休息'],
  ['missing',good.replace('"staff":"Aya"','"id":1'),'欄位']
]) test(name,()=>assert.match(validate(raw).join(),new RegExp(reason)))
test('feedback then acceptance',async()=>{
  const r = await review(({errors})=>errors.length ? good : '{')
  assert.equal(r.trace.length,2)
  assert.deepEqual(r.schedule, JSON.parse(good))
})
test('manual fallback',async()=>{
  const r = await review(()=> '[]')
  assert.equal(r.trace.length,3)
  assert.equal(r.schedule,null)
})
