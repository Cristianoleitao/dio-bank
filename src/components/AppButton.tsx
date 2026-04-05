import { Button, type ButtonProps } from "@chakra-ui/react";

export type AppButtonProps = Omit<ButtonProps, "onClick"> & {
  onClick?: () => void;
};

export const AppButton = ({
  onClick,
  children,
  ...rest
}: AppButtonProps) => {
  return (
    <Button type="button" onClick={onClick} {...rest}>
      {children}
    </Button>
  );
};
