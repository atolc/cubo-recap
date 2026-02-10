const STORAGE_KEY = "cubo-recap-progress";

export interface RecapProgress {
  slug: string;
  completedSections: string[];
  quizScores: Record<string, boolean>;
  lastVisited: string;
  completed: boolean;
}

export interface GlobalProgress {
  recaps: Record<string, RecapProgress>;
}

function getStorage(): GlobalProgress {
  if (typeof window === "undefined") return { recaps: {} };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { recaps: {} };
  } catch {
    return { recaps: {} };
  }
}

function saveStorage(data: GlobalProgress): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function getRecapProgress(slug: string): RecapProgress | null {
  const data = getStorage();
  return data.recaps[slug] ?? null;
}

export function initRecapProgress(slug: string): RecapProgress {
  const data = getStorage();
  if (!data.recaps[slug]) {
    data.recaps[slug] = {
      slug,
      completedSections: [],
      quizScores: {},
      lastVisited: new Date().toISOString(),
      completed: false,
    };
    saveStorage(data);
  }
  return data.recaps[slug];
}

export function markSectionComplete(slug: string, sectionId: string): void {
  const data = getStorage();
  const recap = data.recaps[slug] ?? initRecapProgress(slug);
  if (!recap.completedSections.includes(sectionId)) {
    recap.completedSections.push(sectionId);
  }
  recap.lastVisited = new Date().toISOString();
  data.recaps[slug] = recap;
  saveStorage(data);
}

export function markQuizAnswer(
  slug: string,
  quizId: string,
  correct: boolean
): void {
  const data = getStorage();
  const recap = data.recaps[slug] ?? initRecapProgress(slug);
  recap.quizScores[quizId] = correct;
  recap.lastVisited = new Date().toISOString();
  data.recaps[slug] = recap;
  saveStorage(data);
}

export function markRecapComplete(slug: string): void {
  const data = getStorage();
  const recap = data.recaps[slug] ?? initRecapProgress(slug);
  recap.completed = true;
  recap.lastVisited = new Date().toISOString();
  data.recaps[slug] = recap;
  saveStorage(data);
}

export function isRecapCompleted(slug: string): boolean {
  const progress = getRecapProgress(slug);
  return progress?.completed ?? false;
}

export function getAllProgress(): GlobalProgress {
  return getStorage();
}

export function getCompletedCount(): number {
  const data = getStorage();
  return Object.values(data.recaps).filter((r) => r.completed).length;
}

export function resetProgress(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
