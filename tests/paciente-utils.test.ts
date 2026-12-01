import { describe, expect, test } from "bun:test";
import { apenasDigitos, mascaraCpf, mascaraNascimento, mascaraTelefone, regrasSenhaValidas, verificarRegrasSenha } from "../src/components/paciente/paciente.utils";

describe("máscaras visuais do paciente", () => {
  test("CPF mantém 11 dígitos e o formato 000.000.000-00", () => {
    expect(mascaraCpf("123456789012345")).toBe("123.456.789-01");
  });
  test("nascimento mantém dd/mm/aaaa e limita oito dígitos", () => {
    expect(mascaraNascimento("31121999001")).toBe("31/12/1999");
  });
  test("telefone com DDD e nove dígitos usa o formato móvel", () => {
    expect(mascaraTelefone("11987654321")).toBe("(11) 98765-4321");
  });
  test("código aceita apenas seis dígitos, inclusive ao colar texto", () => {
    expect(apenasDigitos("a12b34c56d789", 6)).toBe("123456");
  });
});

describe("regra visual provisória de nova senha", () => {
  test("exige 8 caracteres, primeira letra maiúscula, especial e confirmação igual", () => {
    const regras = verificarRegrasSenha("Clinica#2026", "Clinica#2026");
    expect(regras).toEqual({ minimo: true, maiuscula: true, especial: true, coincide: true });
    expect(regrasSenhaValidas(regras)).toBe(true);
  });
  test("primeira letra minúscula não cumpre a regra", () => {
    expect(verificarRegrasSenha("clinica#2026", "clinica#2026").maiuscula).toBe(false);
  });
  test("senhas diferentes não cumprem a confirmação", () => {
    expect(verificarRegrasSenha("Clinica#2026", "Clinica#2027").coincide).toBe(false);
  });
  test("sete caracteres não cumprem o mínimo provisório", () => {
    expect(verificarRegrasSenha("Cli#26", "Cli#26").minimo).toBe(false);
  });
});
