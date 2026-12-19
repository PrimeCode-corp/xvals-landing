// Center of the visible rope in the source PNG, sampled every 2% of its width.
const ROPE_HEIGHTS = [
  0.31511, 0.34991, 0.38132, 0.40843, 0.43854, 0.46651, 0.48982, 0.51566, 0.53749, 0.55654, 0.57604,
  0.59558, 0.61126, 0.62576, 0.64063, 0.65415, 0.66644, 0.6755, 0.68422, 0.69227, 0.69748, 0.70263,
  0.70814, 0.71359, 0.71694, 0.71952, 0.71888, 0.71275, 0.71211, 0.71382, 0.70548, 0.69986, 0.69042,
  0.68485, 0.67657, 0.66273, 0.65858, 0.64319, 0.62758, 0.61397, 0.5958, 0.57781, 0.55368, 0.53471,
  0.51095, 0.48511, 0.45687, 0.42909, 0.40096, 0.36837, 0.3357,
] as const

export function getRopeHeight(position: number) {
  const sample = Math.max(0, Math.min(100, position)) / 2
  const index = Math.min(Math.floor(sample), ROPE_HEIGHTS.length - 2)
  const fraction = sample - index
  return ROPE_HEIGHTS[index] + (ROPE_HEIGHTS[index + 1] - ROPE_HEIGHTS[index]) * fraction
}
