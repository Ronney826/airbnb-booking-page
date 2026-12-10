import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Navigation } from "./Navigation";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: "https://www.figma.com/design/IBNGwDqOCcTAnz6LTXDSgJ/Airbnb-UI-Kit--Community-?node-id=8-297&m=dev" },
    docs: { description: { component: "Main navigation bar with logo, search dropdown, and user actions." } },
  },
  args: {
    onProfileClick: fn(),
    onMenuClick: fn(),
    onSearchClick: fn(),
    onRedirectClick: fn(),
    onPreviousClick: fn(),
    onNextClick: fn(),
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByTestId("ds-navigation");
    await expect(nav).toBeInTheDocument();
    
    // Test logo
    const logo = canvas.getByAltText("Airbnb");
    await expect(logo).toBeInTheDocument();
    
    // Test dropdown items
    await expect(canvas.getByText("Anywhere")).toBeInTheDocument();
    await expect(canvas.getByText("Any week")).toBeInTheDocument();
    await expect(canvas.getByText("Add guests")).toBeInTheDocument();
    
    // Test Become a Host link
    await expect(canvas.getByText("Become a Host")).toBeInTheDocument();
    
    // Test icon buttons
    const profileButton = canvas.getByLabelText("Profile");
    const menuButton = canvas.getByLabelText("Menu");
    const searchButton = canvas.getByLabelText("Search");
    const redirectButton = canvas.getByLabelText("Redirect");
    const previousButton = canvas.getByLabelText("Previous");
    const nextButton = canvas.getByLabelText("Next");
    
    await expect(profileButton).toBeInTheDocument();
    await expect(menuButton).toBeInTheDocument();
    await expect(searchButton).toBeInTheDocument();
    await expect(redirectButton).toBeInTheDocument();
    await expect(previousButton).toBeInTheDocument();
    await expect(nextButton).toBeInTheDocument();
    
    // Test button clicks
    await userEvent.click(profileButton);
    await expect(args.onProfileClick).toHaveBeenCalled();
    
    await userEvent.click(menuButton);
    await expect(args.onMenuClick).toHaveBeenCalled();
    
    await userEvent.click(redirectButton);
    await expect(args.onRedirectClick).toHaveBeenCalled();
    
    await userEvent.click(previousButton);
    await expect(args.onPreviousClick).toHaveBeenCalled();
    
    await userEvent.click(nextButton);
    await expect(args.onNextClick).toHaveBeenCalled();
  },
};

export const WithCustomLogo: Story = {
  args: {
    logo: <span style={{ fontSize: "24px", fontWeight: "bold" }}>Custom Logo</span>,
  },
};

export const WithCustomDropdown: Story = {
  args: {
    dropdown: <div>Custom dropdown content</div>,
  },
};

export const WithCustomLogin: Story = {
  args: {
    login: <div>Custom login content</div>,
  },
};
