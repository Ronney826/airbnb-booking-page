import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { ServiceIcon } from "./ServiceIcon";

const meta = {
  title: "Components/ServiceIcon",
  component: ServiceIcon,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: "https://www.figma.com/design/C3M4DE4NxPBXnMZ9LkZGls/testing-Airbnb-UI-Kit--Community---Copy-?node-id=418-3128&m=dev" },
    docs: { description: { component: "Service type icon (48×48) for service types." } },
  },
  args: { type: "all" },
  argTypes: {
    type: { control: "select", options: ["all", "homes", "hotels", "experiences", "services"] },
  },
} satisfies Meta<typeof ServiceIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const All: Story = {
  args: { type: "all" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-service-icon")).toBeInTheDocument();
  },
};

export const Homes: Story = {
  args: { type: "homes" },
};

export const Hotels: Story = {
  args: { type: "hotels" },
};

export const Experiences: Story = {
  args: { type: "experiences" },
};

export const Services: Story = {
  args: { type: "services" },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16 }}>
      <ServiceIcon type="all" />
      <ServiceIcon type="homes" />
      <ServiceIcon type="hotels" />
      <ServiceIcon type="experiences" />
      <ServiceIcon type="services" />
    </div>
  ),
};
