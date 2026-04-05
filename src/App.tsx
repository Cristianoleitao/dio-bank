import { ChakraProvider, Box, VStack } from "@chakra-ui/react";
import { Header } from "./components/header/Header";
import { Card } from "./components/Card";
import { LoginForm } from "./components/LoginForm";

function App() {
  return (
    <ChakraProvider>
      <Box minHeight="100vh" backgroundColor="teal">
        <VStack spacing={8} align="stretch" paddingBottom={8}>
          <Header />
          <Card>
            <LoginForm />
          </Card>
        </VStack>
      </Box>
    </ChakraProvider>
  );
}

export default App;
