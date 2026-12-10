import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Card, HeartIcon, StarIcon } from "./Card";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: "https://www.figma.com/design/IBNGwDqOCcTAnz6LTXDSgJ/Airbnb-UI-Kit--Community-?node-id=238-2378&m=dev" },
    docs: { description: { component: "Property listing card with 6 variants for different contexts." } },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DefaultCard: Story = {
  args: {
    variant: "default",
    image: <div style={{ width: "100%", height: "100%", background: "#B0B0B0" }} />,
    action: <HeartIcon />,
    children: (
      <>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <p style={{ fontWeight: 590, fontSize: 14, margin: 0, color: "#222" }}>Groveland, California</p>
          <p style={{ fontWeight: 400, fontSize: 14, margin: 0, color: "#5E5E5E" }}>Yosemite National Park</p>
          <p style={{ fontWeight: 400, fontSize: 14, margin: 0, color: "#5E5E5E" }}>Oct 23 - 28</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <StarIcon />
          <span style={{ fontSize: 14 }}>4.91</span>
          <span style={{ marginLeft: "auto", fontWeight: 590, fontSize: 14 }}>$289</span>
          <span style={{ fontSize: 14 }}> night</span>
        </div>
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
  },
};

export const SleepCard: Story = {
  args: {
    variant: "sleep",
    image: <div style={{ width: "100%", height: "100%", background: "#B0B0B0" }} />,
    children: (
      <>
        <p style={{ fontWeight: 510, fontSize: 16, margin: 0, color: "#222" }}>Bedroom 2</p>
        <p style={{ fontWeight: 400, fontSize: 14, margin: 0, color: "#5E5E5E" }}>2 single beds</p>
      </>
    ),
  },
};

export const ReservationCard: Story = {
  args: {
    variant: "reservation",
    children: (
      <div style={{ color: "white", padding: 16 }}>
        <p style={{ fontWeight: 590, fontSize: 22, margin: 0 }}>Reservation Details</p>
        <p style={{ fontSize: 14, margin: "8px 0 0 0" }}>Your booking is confirmed</p>
      </div>
    ),
  },
};

export const ConfirmationCard: Story = {
  args: {
    variant: "confirmation",
    children: (
      <div style={{ padding: 16 }}>
        <p style={{ fontWeight: 590, fontSize: 22, margin: 0, color: "#222" }}>Booking Confirmed!</p>
        <p style={{ fontSize: 14, margin: "8px 0 0 0", color: "#717171" }}>Check-in: Oct 23, 2024</p>
      </div>
    ),
  },
};

export const DiscountCard: Story = {
  args: {
    variant: "discount",
    image: <div style={{ width: "100%", height: "100%", background: "#B0B0B0" }} />,
    action: <HeartIcon />,
    children: (
      <>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontWeight: 590, fontSize: 14, color: "#008A05" }}>$120 total</span>
          <span style={{ fontSize: 14, color: "#717171", textDecoration: "line-through" }}>$289</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <StarIcon />
          <span style={{ fontSize: 14 }}>4.85</span>
          <span style={{ fontSize: 14, color: "#717171" }}>(484)</span>
        </div>
      </>
    ),
  },
};

export const MapCard: Story = {
  args: {
    variant: "map",
    image: <div style={{ width: "100%", height: "100%", background: "#B0B0B0" }} />,
    action: <HeartIcon />,
    children: (
      <>
        <p style={{ fontWeight: 590, fontSize: 16, margin: 0, color: "#222" }}>San Francisco</p>
        <p style={{ fontSize: 14, margin: "4px 0 0 0", color: "#717171" }}>Apr 17-22</p>
      </>
    ),
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
      <Card variant="default" image={<div style={{ width: "100%", height: "100%", background: "#B0B0B0" }} />} action={<HeartIcon />}>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <p style={{ fontWeight: 590, fontSize: 14, margin: 0, color: "#222" }}>Groveland, California</p>
          <p style={{ fontWeight: 400, fontSize: 14, margin: 0, color: "#5E5E5E" }}>Yosemite National Park</p>
        </div>
      </Card>
      <Card variant="sleep" image={<div style={{ width: "100%", height: "100%", background: "#B0B0B0" }} />}>
        <p style={{ fontWeight: 510, fontSize: 16, margin: 0, color: "#222" }}>Bedroom 2</p>
        <p style={{ fontWeight: 400, fontSize: 14, margin: 0, color: "#5E5E5E" }}>2 single beds</p>
      </Card>
      <Card variant="discount" image={<div style={{ width: "100%", height: "100%", background: "#B0B0B0" }} />} action={<HeartIcon />}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontWeight: 590, fontSize: 14, color: "#008A05" }}>$120 total</span>
          <span style={{ fontSize: 14, color: "#717171", textDecoration: "line-through" }}>$289</span>
        </div>
      </Card>
    </div>
  ),
};
