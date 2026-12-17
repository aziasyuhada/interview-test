export const LOGIN_URL = 'http://test-demo.aemenersol.com/api/account/login';
export const DASHBOARD_URL = 'http://test-demo.aemenersol.com/api/dashboard';

export interface DashboardResponse {
  chartDonut?: unknown[];
  chartbar?: unknown[];
  chartBar?: unknown[];
  tableUsers?: unknown[];
}

export interface UserRow {
  index: number;
  firstName: string;
  lastName: string;
  userName: string;
}

export interface ChartSeries {
  labels: string[];
  values: number[];
}

export function readToken(body: unknown): string {
  if (typeof body === 'string') {
    return body.trim();
  }

  if (body && typeof body === 'object') {
    const record = body as Record<string, unknown>;
    const value =
      record['token'] ??
      record['accessToken'] ??
      record['access_token'] ??
      record['bearerToken'];
    if (typeof value === 'string') {
      return value.trim();
    }
  }

  return '';
}

export function toChartSeries(rows: unknown[] | undefined): ChartSeries {
  const labels: string[] = [];
  const values: number[] = [];

  for (const [index, row] of (rows ?? []).entries()) {
    if (typeof row === 'number') {
      labels.push(String(index + 1));
      values.push(row);
      continue;
    }

    if (!row || typeof row !== 'object') {
      continue;
    }

    const record = row as Record<string, unknown>;
    const label = firstText(record, ['name', 'label', 'category', 'title', 'key']);
    const value = firstNumber(record, ['value', 'count', 'amount', 'y', 'total']);
    labels.push(label || String(index + 1));
    values.push(value);
  }

  return { labels, values };
}

export function toUserRows(rows: unknown[] | undefined): UserRow[] {
  return (rows ?? []).map((row, index) => {
    const record = row && typeof row === 'object' ? (row as Record<string, unknown>) : {};
    return {
      index: index + 1,
      firstName: firstText(record, ['firstName', 'first_name', 'FirstName']),
      lastName: firstText(record, ['lastName', 'last_name', 'LastName']),
      userName: firstText(record, ['userName', 'username', 'UserName', 'user']),
    };
  });
}

function firstText(record: Record<string, unknown>, keys: string[]): string {
  for (const key of keys) {
    const value = record[key];
    if (typeof value === 'string' && value.trim()) {
      return value;
    }
    if (typeof value === 'number') {
      return String(value);
    }
  }
  return '';
}

function firstNumber(record: Record<string, unknown>, keys: string[]): number {
  for (const key of keys) {
    const value = record[key];
    if (typeof value === 'number' && Number.isFinite(value)) {
      return value;
    }
    if (typeof value === 'string' && value.trim() && Number.isFinite(Number(value))) {
      return Number(value);
    }
  }
  return 0;
}
