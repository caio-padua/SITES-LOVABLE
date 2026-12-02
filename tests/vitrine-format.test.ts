import { describe, expect, test } from "bun:test";
import { formatCpf, formatName, formatPhone, formatIntlPhone, validateIntlPhone } from "../src/lib/vitrine-gate";
describe("máscaras da entrada", () => {
  test("CPF progressivo", () => { expect(formatCpf("24444")).toBe("244.44"); expect(formatCpf("12345678909")).toBe("123.456.789-09"); });
  test("telefone com DDD entre parênteses", () => { expect(formatPhone("11")).toBe("(11"); expect(formatPhone("119465")).toBe("(11) 9465"); expect(formatPhone("11946554000")).toBe("(11) 94655-4000"); });
  test("nome maiúsculo sem acento", () => { expect(formatName("Caio Henrique Souza Pádua")).toBe("CAIO HENRIQUE SOUZA PADUA"); });
  test("internacional", () => { expect(formatIntlPhone("351912345678")).toBe("+351912345678"); expect(validateIntlPhone("+1234567")).toBe(false); });
  test("telefone fixo brasileiro conserva quatro dígitos antes do hífen", () => { expect(formatPhone("1134567890")).toBe("(11) 3456-7890"); });
  test("internacional conserva o código informado sem impor +55", () => {
    expect(formatIntlPhone("+1 (202) 555-0123")).toBe("+12025550123");
    expect(formatIntlPhone("+351 912345678")).toBe("+351912345678");
  });
  test("nome remove acentos sem remover espaços entre palavras", () => {
    expect(formatName("João da Conceição")).toBe("JOAO DA CONCEICAO");
    expect(formatName("Érica D'Ávila")).toBe("ERICA D'AVILA");
  });
});
