import { expect, test } from "bun:test";
import { managerEntryUrl, parseEntryProfile } from "../src/lib/entry-access";

test("entradas são Clínica, Cliente e Corporate, com aliases antigos preservados", () => {
  expect(parseEntryProfile("clinica")).toBe("clinica");
  expect(parseEntryProfile("cliente")).toBe("cliente");
  expect(parseEntryProfile("corporate")).toBe("corporate");
  expect(parseEntryProfile("medico")).toBe("clinica");
  expect(parseEntryProfile("colaborador")).toBe("clinica");
  expect(parseEntryProfile("paciente")).toBe("cliente");
});
test("clínica entra no login do Manager", () => {
  expect(managerEntryUrl("clinica")).toBe("https://paxmed.com.br/login");
});
test("cliente entra na área do cliente", () => {
  expect(managerEntryUrl("cliente")).toBe("https://paxmed.com.br/area");
});
test("Corporate exige login do Manager, sem destino que conceda administração", () => {
  expect(managerEntryUrl("corporate")).toBe("https://paxmed.com.br/login");
});