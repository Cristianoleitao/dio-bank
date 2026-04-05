import { Box, Heading } from "@chakra-ui/react";

export type HeaderProps = {
  title?: string;
};

export const Header = ({ title = "Next New Dio Bank" }: HeaderProps) => {
  return (
    <Box as="header" paddingY={6} textAlign="center">
      <Heading as="h1" size="xl" color="white">
        {title}
      </Heading>
    </Box>
  );
};
