import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { ServiceTab } from "./ServiceTab";

const meta = {
  title: "Components/ServiceTab",
  component: ServiceTab,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: "https://www.figma.com/design/C3M4DE4NxPBXnMZ9LkZGls/testing-Airbnb-UI-Kit--Community---Copy-?node-id=418-8303&m=dev" },
    docs: { description: { component: "Service type selector tab with icon and label." } },
  },
  args: { icon: "all", label: "All", selected: false },
  argTypes: {
    icon: { control: "select", options: ["all", "homes", "hotels", "experiences", "services"] },
    label: { control: "text" },
    selected: { control: "boolean" },
  },
} satisfies Meta<typeof ServiceTab>;

export default meta;
type Story = StoryObj<typeof meta>;

export const All: Story = {
  args: { icon: "all", label: "All" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-service-tab")).toBeInTheDocument();
  },
};

export const Homes: Story = {
  args: { icon: "homes", label: "Homes" },
};

export const Hotels: Story = {
  args: { icon: "hotels", label: "Hotels" },
};

export const Experiences: Story = {
  args: { icon: "experiences", label: "Experiences" },
};

export const Services: Story = {
  args: { icon: "services", label: "Services" },
};

export const Selected: Story = {
  args: { icon: "all", label: "All", selected: true },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16 }}>
      <ServiceTab icon="all" label="All" selected />
      <ServiceTab icon="homes" label="Homes" />
      <ServiceTab icon="hotels" label="Hotels" />
      <ServiceTab icon="experiences" label="Experiences" />
      <ServiceTab icon="services" label="Services" />
    </div>
  ),
};
