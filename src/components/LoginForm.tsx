import { useState } from "react";
import { Input, VStack } from "@chakra-ui/react";
import { AppButton } from "./AppButton";
import { getWelcomeMessage } from "../utils/welcome";

export const LoginForm = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    alert(getWelcomeMessage(email));
  };

  return (
    <VStack spacing={4} width="100%" align="stretch">
      <Input
        type="email"
        placeholder="Email ou Nome"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Input type="password" placeholder="Senha" />
      <AppButton colorScheme="teal" width="100%" onClick={handleSubmit}>
        Entrar
      </AppButton>
    </VStack>
  );
};
