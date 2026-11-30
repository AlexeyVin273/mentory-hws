export function groupBy<T>(
  items: readonly T[],
  getKey: (item: T) => string
): Record<string, T[]> {
  const groupped: Record<string, T[]> = Object.create(null)

  items.forEach(item => {
    const key = getKey(item)

    if (!Object.hasOwn(groupped, key)) {
      groupped[key] = []
    }

    groupped[key].push(item)
  })

  return groupped
}
