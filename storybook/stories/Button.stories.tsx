import type { Meta, StoryObj } from "@storybook/react-webpack5";
import { Button } from "@components/Button/Button";

const meta = {
  title: "UI/Actions/Button",
  component: Button,
  args: {
    children: "Кнопка",
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};
