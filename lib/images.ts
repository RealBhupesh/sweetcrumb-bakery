/** Builds a sized Unsplash URL so next/image never has to fetch a full-resolution original. */
export function photo(id: string, width = 1400) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=75`;
}
