import { describe, expect, test } from "bun:test";
import { formatCpf, formatName, formatPhone, formatIntlPhone, validateIntlPhone } from "../src/lib/vitrine-gate";
describe("máscaras da entrada", () => {
  test("CPF progressivo", () => { expect(formatCpf("24444")).toBe("244.44"); expect(formatCpf("12345678909")).toBe("123.456.789-09"); });
  test("telefone com DDD entre parênteses", () => { expect(formatPhone("11")).toBe("(11"); expect(formatPhone("119465")).toBe("(11) 9465"); expect(formatPhone("11946554000")).toBe("(11) 94655-4000"); });
  test("nome maiúsculo sem acento", () => { expect(formatName("Caio Henrique Souza Pádua")).toBe("CAIO HENRIQUE SOUZA PADUA"); });
  test("internacional", () => { expect(formatIntlPhone("351912345678")).toBe("+351912345678"); expect(validateIntlPhone("+1234567")).toBe(false); });
});
