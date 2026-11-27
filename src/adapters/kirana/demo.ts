import type { LedgerState } from "./ledger";

/** Pre-seeded demo merchant. Phone numbers and the UPI id are fictional placeholders. */
export function createDemoLedger(): LedgerState {
  const mk = (id: string, name: string, aliases: string[], phone: string, balance: number) => ({
    id, name, aliases, phone, balance,
    reminder: { scheduled: balance > 0 },
  });
  const customers = [
    mk("c_sharma", "Sharma Ji (Corner Wale)", ["sharma ji", "sharmaji", "sharma ji corner", "corner wale", "sharma ji corner wale"], "910000000001", 320),
    mk("c_sharma_med", "Sharma Medical", ["sharma medical", "medical wale", "sharma chemist"], "910000000002", 0),
    mk("c_ramesh", "Ramesh Bhai", ["ramesh bhai", "ramesh", "ramesh bhaiya"], "910000000003", 100),
    mk("c_sunita", "Sunita Didi", ["sunita didi", "sunita", "sunita ben"], "910000000004", 540),
    mk("c_mohan", "Mohan Chacha", ["mohan chacha", "mohan", "chacha"], "910000000005", 0),
    mk("c_fatima", "Fatima Aunty", ["fatima aunty", "fatima", "fatima baji"], "910000000006", 215),
    mk("c_gurpreet", "Gurpreet Paaji", ["gurpreet paaji", "gurpreet", "gurpreet ji"], "910000000007", 0),
    mk("c_lakshmi", "Lakshmi Amma", ["lakshmi amma", "lakshmi", "laxmi amma"], "910000000008", 80),
  ];
  return {
    merchant: { id: "gupta_kirana", name: "Gupta Kirana", upi_vpa: "guptakirana@upi" },
    customers: Object.fromEntries(customers.map((c) => [c.id, c])),
    entries: [],
  };
}

/** The 5 one-tap "Play Sample" chips. Each exercises one trust behaviour. */
export const SAMPLE_UTTERANCES = [
  { id: "clean_credit", label: "Clean udhaar", transcript: "Sharma ji corner wale ko do kilo chawal, ek pao chini, 165 udhaar", expect: "verified" },
  { id: "self_correction", label: "145... nahi 165", transcript: "Sunita didi ko aadha kilo dal, ek litre tel, 145... nahi 165 udhaar", expect: "verified" },
  { id: "ambiguous_name", label: "Which Sharma?", transcript: "Sharma ko teen kilo atta, sau rupaye udhaar", expect: "draft" },
  { id: "missing_amount", label: "No amount", transcript: "Mohan chacha ko ek kilo chini aur ek packet maggi udhaar", expect: "draft" },
  { id: "payment_received", label: "Payment received", transcript: "Ramesh bhai ne sau rupaye diye", expect: "verified" },
] as const;
