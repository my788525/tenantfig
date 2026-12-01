export interface MatrixProPrefill {
  amount: string;
  state: string;
  calcTitle: string;
  issueSummary: string;
  ts: number;
}

/**
 * Persist the latest calculator output to localStorage so /toolkits/#pro-suite
 * auto-populates without requiring user re-entry.
 */
export function saveProPrefill(data: Omit<MatrixProPrefill, 'ts'>) {
  if (typeof window === 'undefined') return;
  try {
    const payload: MatrixProPrefill = {
      amount: data.amount,
      state: data.state,
      calcTitle: data.calcTitle,
      issueSummary: data.issueSummary,
      ts: Date.now(),
    };
    localStorage.setItem('matrix_pro_prefill', JSON.stringify(payload));
  } catch {}
}
