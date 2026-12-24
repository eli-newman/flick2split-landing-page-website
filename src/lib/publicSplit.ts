// Reads a split the app published to the world-readable `publicSplits` collection.
// Uses the Firestore REST API so the site does not need the Firebase SDK.
const BASE =
  "https://firestore.googleapis.com/v1/projects/abiding-envoy-448410-u4/databases/(default)/documents/publicSplits/";

export interface SplitGuest {
  name: string;
  total: number;
  subtotal: number;
  tax: number;
  tip: number;
  items: { name: string; price: number }[];
}

export interface PublicSplit {
  restaurant: string;
  currency: string;
  guests: SplitGuest[];
}

type FirestoreValue = {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: number;
  booleanValue?: boolean;
  timestampValue?: string;
  arrayValue?: { values?: FirestoreValue[] };
  mapValue?: { fields?: Record<string, FirestoreValue> };
};

function decode(value: FirestoreValue): unknown {
  if (value.integerValue !== undefined) return Number(value.integerValue);
  if (value.arrayValue) return (value.arrayValue.values ?? []).map(decode);
  if (value.mapValue) return decodeFields(value.mapValue.fields ?? {});
  return value.stringValue ?? value.doubleValue ?? value.booleanValue ?? value.timestampValue ?? null;
}

function decodeFields(fields: Record<string, FirestoreValue>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, decode(value)]));
}

/** Returns null when the link points to no split. Throws on network or server errors. */
export async function fetchPublicSplit(id: string): Promise<PublicSplit | null> {
  const response = await fetch(BASE + encodeURIComponent(id));
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Firestore responded ${response.status}`);
  const data = decodeFields((await response.json()).fields ?? {}) as Partial<PublicSplit>;
  return {
    restaurant: data.restaurant || "Bill split",
    currency: data.currency || "USD",
    guests: data.guests ?? [],
  };
}
