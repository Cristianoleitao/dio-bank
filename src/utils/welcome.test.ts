import { getWelcomeMessage } from "./welcome";

describe("getWelcomeMessage", () => {
  it("retorna mensagem genérica quando o texto está vazio", () => {
    expect(getWelcomeMessage("")).toBe("Bem-vindo ao Next New Dio Bank!");
  });

  it("ignora apenas espaços em branco", () => {
    expect(getWelcomeMessage("   ")).toBe("Bem-vindo ao Dio Bank!");
  });

  it("inclui o identificador na mensagem quando informado", () => {
    expect(getWelcomeMessage("usuario@email.com")).toBe(
      "Bem-vindo, usuario@email.com!"
    );
  });

  it("preserva o texto após trim", () => {
    expect(getWelcomeMessage("  maria  ")).toBe("Bem-vindo, maria!");
  });
});
