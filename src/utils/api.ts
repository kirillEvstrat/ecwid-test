export const ECWID_CONFIG = {
  storeId: '108362264',
  publicToken: 'public_RiNvjTVVzKLhFNWyzR5fNY68u1GMHLEs',
  baseUrl: 'https://app.ecwid.com/api/v3',
} as const;

export const getApiUrl = (endpoint: string): string => {
  return `${ECWID_CONFIG.baseUrl}/${ECWID_CONFIG.storeId}/${endpoint}`;
};

export async function fetchFromEcwid<T, R extends Record<string, string | number | boolean> = Record<string, never>>(
  endpoint: string,
  queryParams?: R
): Promise<T> {
  const url = new URL(getApiUrl(endpoint));

  if (queryParams) {
    Object.entries(queryParams).forEach(([key, value]) => {
      url.searchParams.append(key, String(value));
    });
  }

  const response = await fetch(url.toString(), {
    headers: {
      'Authorization': `Bearer ${ECWID_CONFIG.publicToken}`,
    },
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.statusText}`);
  }

  return response.json();
}
