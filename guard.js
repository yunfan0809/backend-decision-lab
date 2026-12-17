// Provider contract: generate({attempt, errors}) returns raw text or a promise.
function validate(raw) {
  let rows
  try { rows = JSON.parse(raw) } catch { return ['JSON 無法解析'] }
  if (!Array.isArray(rows) || rows.length !== 4) return ['需提供四筆班次']
  const errors = [], slots = new Set(), shifts = new Map()
  for (const [i, row] of rows.entries()) {
    if (!row || Object.keys(row).sort().join() !== 'day,shift,staff' ||
        ![1,2].includes(row.day) || !['AM','PM'].includes(row.shift) ||
        !['Aya','Bo','Kai'].includes(row.staff)) {
      errors.push('第 ' + (i+1) + ' 筆欄位或值不符規格')
      continue
    }
    const {day,shift,staff} = row
    const slot = day + shift
    if (slots.has(slot)) errors.push(slot + ' 重複排班')
    slots.add(slot)
    if (staff === 'Bo' && slot === '2AM') errors.push('Bo 在第 2 天早班請假')
    if (shifts.has(day + staff)) errors.push(staff + ' 第 ' + day + ' 天超過一班')
    shifts.set(day + staff, shift)
  }
  for (const staff of ['Aya','Bo','Kai']) {
    if (shifts.get(1 + staff) === 'PM' && shifts.get(2 + staff) === 'AM')
      errors.push(staff + ' 晚班後接早班，休息不足')
  }
  return errors
}

async function review(generate) {
  const trace = []
  let errors = []
  for (let attempt = 1; attempt <= 3; attempt++) {
    const raw = await generate({attempt, errors: [...errors]})
    errors = validate(raw)
    trace.push({attempt, errors})
    if (!errors.length) return {schedule: JSON.parse(raw), trace}
  }
  return {schedule: null, trace}
}

function sample(names) {
  return JSON.stringify(names.map((staff,i) => ({
    day: i < 2 ? 1 : 2, shift: i%2 ? 'PM' : 'AM', staff
  })))
}
if (typeof module !== 'undefined') module.exports = {review, validate, sample}
