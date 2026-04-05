import { Box, type BoxProps } from "@chakra-ui/react";
import type { ReactNode } from "react";

export type CardProps = Omit<BoxProps, "children"> & {
  children: ReactNode;
};

export const Card = ({ children, ...rest }: CardProps) => {
  return (
    <Box
      maxWidth="md"
      marginX="auto"
      padding={8}
      borderRadius="lg"
      backgroundColor="white"
      boxShadow="lg"
      {...rest}
    >
      {children}
    </Box>
  );
};
