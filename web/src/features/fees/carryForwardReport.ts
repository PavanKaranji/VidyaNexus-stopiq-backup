import type {FeeOpeningBalanceRunReport, FeeOpeningBalanceRunStatus} from '../../services/feeApi';

export function carryForwardTotal(report: FeeOpeningBalanceRunReport | null, status: FeeOpeningBalanceRunStatus) {
  if (status !== 'processed_opening_balance' && status !== 'processed_prior_credit') return null;
  const cents = (report?.[status] ?? []).reduce((sum, entry) => sum + Math.round(Number(entry.sourceBalance ?? 0) * 100), 0);
  return cents / 100;
}
