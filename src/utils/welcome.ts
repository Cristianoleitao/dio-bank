/**
 * Retorna a mensagem de boas-vindas exibida ao usuário após o login.
 */
export function getWelcomeMessage(emailOrName: string): string {
  const trimmed = emailOrName.trim();
  if (!trimmed) {
    return "Bem-vindo ao Next New Dio Bank!";
  }
  return `Bem-vindo, ${trimmed}!`;
}
