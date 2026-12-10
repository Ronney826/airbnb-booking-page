import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { AirbnbLogo } from "./AirbnbLogo";

const meta = {
  title: "Components/AirbnbLogo",
  component: AirbnbLogo,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: "https://www.figma.com/design/IBNGwDqOCcTAnz6LTXDSgJ/Airbnb-UI-Kit--Community-?node-id=246-5957&m=dev" },
    docs: { description: { component: "Airbnb Bélo logo - static brand asset for header use." } },
  },
} satisfies Meta<typeof AirbnbLogo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    width: 120,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-airbnb-logo")).toBeInTheDocument();
  },
};

export const Small: Story = {
  args: {
    width: 80,
  },
};

export const Large: Story = {
  args: {
    width: 200,
  },
};

export const CustomDimensions: Story = {
  args: {
    width: 150,
    height: 50,
  },
};
