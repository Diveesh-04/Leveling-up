import * as pdfjsLib from 'pdfjs-dist';
import workerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?worker&url';

// Configure PDF.js worker for Vite
pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;

/**
 * Extract plain text from a PDF File using pdfjs-dist.
 */
export async function extractTextFromPdf(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) });
  const pdf = await loadingTask.promise;

  let fullText = '';

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();
    const strings = content.items
      .map((item: any) => ('str' in item ? item.str : ''))
      .join(' ');
    fullText += '\n' + strings;
  }

  return fullText;
}

/**
 * Very simple heuristic to turn PDF text into task titles.
 * - Splits on newlines and bullet-like separators
 * - Keeps only reasonably short, non-empty lines
 */
export function extractTaskTitlesFromText(text: string): string[] {
  const rawPieces = text
    .split(/\r?\n|•|-|▪|●/g)
    .map((s) => s.trim())
    .filter(Boolean);

  const titles = rawPieces.filter((line) => {
    if (line.length < 3 || line.length > 160) return false;
    // Ignore lines that are mostly punctuation or numeric
    if (!/[A-Za-z]/.test(line)) return false;
    return true;
  });

  // De-duplicate while preserving order
  const seen = new Set<string>();
  const unique: string[] = [];
  for (const t of titles) {
    const key = t.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(t);
    }
  }

  return unique;
}

