import classNames from "classnames";
import type { ComponentProps } from "react";
import styles from "./Button.module.scss";

export type ButtonProps = ComponentProps<"button">;

export const Button = ({
  className,
  type = "button",
  ...props
}: ButtonProps) => {
  return (
    <button
      className={classNames(styles.button, className)}
      type={type}
      {...props}
    />
  );
};
