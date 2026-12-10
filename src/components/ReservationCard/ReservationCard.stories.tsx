import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { ReservationCard } from "./ReservationCard";

const meta = {
  title: "Components/ReservationCard",
  component: ReservationCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: "https://www.figma.com/design/C3M4DE4NxPBXnMZ9LkZGls/testing-Airbnb-UI-Kit--Community---Copy-?node-id=424-10809&m=dev" },
    docs: { description: { component: "Reservation card for canceled bookings with status, property name, and reservation code." } },
  },
  args: {
    title: "Your reservation",
    status: "CANCELED",
    propertyName: "tiny house, tiny farm",
    reservationCode: "XMPQKAPZ6D",
  },
} satisfies Meta<typeof ReservationCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-reservation-card");
    await expect(card).toBeInTheDocument();
    await expect(canvas.getByText("Your reservation")).toBeInTheDocument();
    await expect(canvas.getByText("CANCELED")).toBeInTheDocument();
    await expect(canvas.getByText("tiny house, tiny farm")).toBeInTheDocument();
  },
};

export const CustomReservation: Story = {
  args: {
    title: "Your booking",
    status: "COMPLETED",
    propertyName: "beachfront villa",
    reservationCode: "ABC123DEF4",
  },
};

export const FourCards: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, overflowX: "auto" }}>
      <ReservationCard />
      <ReservationCard />
      <ReservationCard />
      <ReservationCard />
    </div>
  ),
};
