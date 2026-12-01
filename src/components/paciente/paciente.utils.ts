export function mascaraCpf(valor: string): string {
  const digitos = valor.replace(/\D/g, "").slice(0, 11);
  return digitos
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

export function mascaraTelefone(valor: string): string {
  const digitos = valor.replace(/\D/g, "").slice(0, 11);
  if (digitos.length <= 10) {
    return digitos.replace(/(\d{0,2})(\d{0,4})(\d{0,4})/, (_match, ddd, primeira, segunda) => {
      let resultado = ddd ? `(${ddd}${ddd.length === 2 ? ") " : ""}` : "";
      if (primeira) resultado += primeira;
      if (segunda) resultado += `-${segunda}`;
      return resultado;
    });
  }
  return digitos.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3");
}

export function mascaraNascimento(valor: string): string {
  return valor
    .replace(/\D/g, "")
    .slice(0, 8)
    .replace(/(\d{2})(\d)/, "$1/$2")
    .replace(/(\d{2}\/\d{2})(\d)/, "$1/$2");
}

export function apenasDigitos(valor: string, limite = 6): string {
  return valor.replace(/\D/g, "").slice(0, limite);
}

export type RegrasSenha = {
  minimo: boolean;
  maiuscula: boolean;
  especial: boolean;
  coincide: boolean;
};

export function verificarRegrasSenha(senha: string, confirmacao: string): RegrasSenha {
  return {
    minimo: senha.length >= 8,
    maiuscula: /^[A-ZÀ-Ý]/.test(senha),
    especial: /[^A-Za-zÀ-Ýà-ý0-9\s]/.test(senha),
    coincide: senha.length > 0 && senha === confirmacao,
  };
}

export function regrasSenhaValidas(regras: RegrasSenha): boolean {
  return regras.minimo && regras.maiuscula && regras.especial && regras.coincide;
}
