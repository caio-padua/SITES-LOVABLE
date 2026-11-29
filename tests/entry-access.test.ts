import { expect, test } from "bun:test";
import { managerEntryUrl, parseEntryProfile } from "../src/lib/entry-access";

test("PAXMED offers professional profiles, not a patient login", () => {
  expect(parseEntryProfile("medico")).toBe("medico");
  expect(parseEntryProfile("colaborador")).toBe("colaborador");
  expect(parseEntryProfile("paciente")).toBe("medico");
});
test("both professional entrances use Manager login rather than patient area", () => {
  expect(managerEntryUrl("medico")).toBe("https://paxmed.com.br/login");
  expect(managerEntryUrl("colaborador")).toBe("https://paxmed.com.br/login?perfil=colaborador");
});