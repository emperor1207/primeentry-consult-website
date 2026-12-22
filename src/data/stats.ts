import type { Stat } from '../types';

/** Historical portfolio figures supplied by PrimeEntry Consult. Always labelled "reported". */
export const stats: Stat[] = [
  { value: 328, label: 'Total reported matters' },
  { value: 303, label: 'Reported primary filings' },
  { value: 254, label: 'Reported primary approvals' },
  { value: 83.8, decimals: 1, suffix: '%', label: 'Reported primary approval rate' },
  { value: 25, label: 'Reported standalone RFE engagements' },
  { value: 19, label: 'Reported RFE approvals' },
  { value: 273, label: 'Total reported approvals' },
  { value: 83.2, decimals: 1, suffix: '%', label: 'Combined reported approval rate' },
];

export const statsWarning =
  'Historical outcomes do not guarantee future approvals. These are historical portfolio figures reported by PrimeEntry Consult and have not been independently audited on this website. Outcomes are decided by government authorities and depend on many factors outside any document preparer\u2019s control.';
