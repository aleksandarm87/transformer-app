export const formatTransformerName = (name: string) => {
  return name.replace(/Transformer/gi, '').trim()
}