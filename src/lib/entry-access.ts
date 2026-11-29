export type EntryProfile = "medico" | "colaborador";
export function parseEntryProfile(value: unknown): EntryProfile {
  return value === "colaborador" ? "colaborador" : "medico";
}
export function managerEntryUrl(profile: EntryProfile): string {
  return profile === "colaborador" ? "https://paxmed.com.br/login?perfil=colaborador" : "https://paxmed.com.br/login";
}