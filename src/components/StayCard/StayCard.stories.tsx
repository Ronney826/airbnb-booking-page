import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { StayCard } from "./StayCard";

const meta = {
  title: "Components/StayCard",
  component: StayCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: "https://www.figma.com/design/C3M4DE4NxPBXnMZ9LkZGls/testing-Airbnb-UI-Kit--Community---Copy-?node-id=421-8479&m=dev" },
    docs: { description: { component: "Stay card for property listings with image, location, dates, price, and rating." } },
  },
  args: {
    location: "Groveland, California",
    description: "Yosemite National Park",
    dates: "Oct 23 - 28",
    price: "$289",
    rating: "4.91",
    favorited: false,
    onFavoriteClick: fn(),
  },
} satisfies Meta<typeof StayCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-stay-card");
    await expect(card).toBeInTheDocument();
    await expect(canvas.getByText("Groveland, California")).toBeInTheDocument();
    await expect(canvas.getByText("Yosemite National Park")).toBeInTheDocument();
    await expect(canvas.getByText("Oct 23 - 28")).toBeInTheDocument();
    await expect(canvas.getByText("$289")).toBeInTheDocument();
    await expect(canvas.getByText("4.91")).toBeInTheDocument();

    const heartButton = canvas.getByLabelText("Add to favorites");
    await userEvent.click(heartButton);
    await expect(args.onFavoriteClick).toHaveBeenCalled();
  },
};

export const Favorited: Story = {
  args: {
    favorited: true,
  },
};

export const WithoutDescription: Story = {
  args: {
    description: undefined,
  },
};

export const WithoutDates: Story = {
  args: {
    dates: undefined,
  },
};

export const WithoutRating: Story = {
  args: {
    rating: undefined,
  },
};
