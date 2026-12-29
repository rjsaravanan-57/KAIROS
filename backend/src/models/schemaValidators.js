function parseDecimal(value) {
  if (value == null) return null

  const match = /^([+-]?)(?:(\d+)(?:\.(\d*))?|\.(\d+))(?:e([+-]?\d+))?$/i.exec(value.toString())
  if (!match) return null

  const integer = match[2] || ''
  const fraction = match[3] ?? match[4] ?? ''
  const digits = `${integer}${fraction}`.replace(/^0+/, '') || '0'
  const sign = match[1] === '-' ? -1n : 1n

  return {
    coefficient: BigInt(digits) * sign,
    scale: fraction.length - Number(match[5] || 0),
  }
}

export function isNonNegativeDecimal(value) {
  const parsed = parseDecimal(value)
  return parsed !== null && parsed.coefficient >= 0n
}

export function isPositiveDecimal(value) {
  const parsed = parseDecimal(value)
  return parsed !== null && parsed.coefficient > 0n
}

export function compareDecimalValues(leftValue, rightValue) {
  const left = parseDecimal(leftValue)
  const right = parseDecimal(rightValue)
  if (!left || !right) return null

  const scale = Math.max(left.scale, right.scale)
  const leftCoefficient = left.coefficient * 10n ** BigInt(scale - left.scale)
  const rightCoefficient = right.coefficient * 10n ** BigInt(scale - right.scale)

  if (leftCoefficient < rightCoefficient) return -1
  if (leftCoefficient > rightCoefficient) return 1
  return 0
}
