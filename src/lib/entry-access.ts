export type EntryProfile = "medico" | "cliente";
export function parseEntryProfile(value: unknown): EntryProfile {
  return value === "cliente" || value === "paciente" ? "cliente" : "medico";
}
export function managerEntryUrl(profile: EntryProfile): string {
  return profile === "cliente" ? "https://paxmed.com.br/area" : "https://paxmed.com.br/login";
}
