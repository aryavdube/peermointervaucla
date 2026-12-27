let isStale = false;

export function revalidatePath() {
  isStale = true;
}
export function takeStale() {
  const wasStale = isStale;
  isStale = false;
  return wasStale;
}
