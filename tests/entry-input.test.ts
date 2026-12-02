import { describe, expect, test } from "bun:test";
import { formatEntryIdentifier, shouldAdvanceEntryField } from "../src/lib/entry-input";

const field = { value: "123.456.789-01", type: "text", autoComplete: "username", numeric: false, maxLength: -1 };

describe("preenchimento das entradas", () => {
  test("CPF recebe pontos e hífen progressivamente", () => {
    expect(formatEntryIdentifier("1234")).toBe("123.4");
    expect(formatEntryIdentifier("12345678901")).toBe("123.456.789-01");
    expect(formatEntryIdentifier("123.456.789-01")).toBe("123.456.789-01");
  });
  test("e-mail e nome de usuário não recebem máscara", () => {
    expect(formatEntryIdentifier("caio@clinica.com.br")).toBe("caio@clinica.com.br");
    expect(formatEntryIdentifier("caio.padua")).toBe("caio.padua");
  });
  test("Enter avança e Tab continua nativo", () => {
    expect(shouldAdvanceEntryField("Enter", field)).toBe(true);
    expect(shouldAdvanceEntryField("Tab", field)).toBe(false);
  });
  test("espaço avança no CPF completo, não no incompleto", () => {
    expect(shouldAdvanceEntryField(" ", field)).toBe(true);
    expect(shouldAdvanceEntryField(" ", { ...field, value: "123.456" })).toBe(false);
  });
  test("espaços são preservados em senha oculta e revelada", () => {
    expect(shouldAdvanceEntryField(" ", { ...field, type: "password" })).toBe(false);
    expect(shouldAdvanceEntryField(" ", { ...field, autoComplete: "current-password" })).toBe(false);
    expect(shouldAdvanceEntryField(" ", { ...field, autoComplete: "new-password" })).toBe(false);
  });
  test("espaços em nomes e e-mails não mudam o foco", () => {
    expect(shouldAdvanceEntryField(" ", { ...field, value: "Caio Pádua" })).toBe(false);
    expect(shouldAdvanceEntryField(" ", { ...field, type: "email", value: "caio@clinica.com.br" })).toBe(false);
  });
  test("espaço avança na data completa, não na incompleta", () => {
    expect(shouldAdvanceEntryField(" ", { ...field, autoComplete: "bday", value: "02/12/2026" })).toBe(true);
    expect(shouldAdvanceEntryField(" ", { ...field, autoComplete: "bday", value: "02/12/202" })).toBe(false);
  });
});