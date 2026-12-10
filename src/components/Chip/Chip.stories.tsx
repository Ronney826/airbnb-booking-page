import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Chip } from "./Chip";

const meta = {
  title: "Components/Chip",
  component: Chip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: "https://www.figma.com/design/C3M4DE4NxPBXnMZ9LkZGls/testing-Airbnb-UI-Kit--Community---Copy-?node-id=422-10536&m=dev" },
    docs: { description: { component: "Filter chip for stay types with selected/unselected states." } },
  },
  args: {
    children: "Hotels",
    selected: false,
    onClick: fn(),
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Unselected: Story = {
  args: {
    children: "Hotels",
    selected: false,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await expect(chip).toBeInTheDocument();
    await expect(chip).toHaveTextContent("Hotels");
    await expect(chip).not.toHaveAttribute("aria-pressed", "true");

    await userEvent.click(chip);
    await expect(args.onClick).toHaveBeenCalled();
  },
};

export const Selected: Story = {
  args: {
    children: "Hotels",
    selected: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await expect(chip).toBeInTheDocument();
    await expect(chip).toHaveAttribute("aria-pressed", "true");
  },
};

export const Motel: Story = {
  args: {
    children: "Motel",
    selected: false,
  },
};

export const Guesthouse: Story = {
  args: {
    children: "Guesthouse",
    selected: false,
  },
};

export const Resort: Story = {
  args: {
    children: "Resort",
    selected: false,
  },
};

export const AllChips: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12 }}>
      <Chip selected>Hotels</Chip>
      <Chip>Motel</Chip>
      <Chip>Guesthouse</Chip>
      <Chip>Resort</Chip>
    </div>
  ),
};
