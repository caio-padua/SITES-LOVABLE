export type EntryProfile = "clinica" | "cliente" | "corporate";
export function parseEntryProfile(value: unknown): EntryProfile {
  if (value === "cliente" || value === "paciente") return "cliente";
  return value === "corporate" ? "corporate" : "clinica";
}
export function managerEntryUrl(profile: EntryProfile): string {
  return profile === "cliente" ? "https://paxmed.com.br/area" : "https://paxmed.com.br/login";
}
