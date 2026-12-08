import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ConvexError } from "convex/values";
import { beforeEach, describe, expect, it, vi } from "vitest";

let mockIsNativeShell = false;
let mockStatus: Record<string, unknown> = { hasSubscription: false };
const mockCreateCheckout = vi.fn();
const mockCreatePortalSession = vi.fn();
const mockCancelSubscription = vi.fn();
const mockConfirm = vi.fn();
const mockToastError = vi.fn();

vi.mock("@/utils/platformDetection", () => ({
  canOfferPurchases: () => !mockIsNativeShell,
}));

vi.mock("../services/subscriptionApi", () => ({
  useSubscriptionStatus: () => mockStatus,
  useCreateCheckout: () => mockCreateCheckout,
  useCreatePortalSession: () => mockCreatePortalSession,
  useCancelSubscription: () => mockCancelSubscription,
}));

vi.mock("@/shared/ui/useConfirmDialog", () => ({
  useConfirmDialog: () => ({ confirm: mockConfirm, ConfirmDialogComponent: () => null }),
}));

vi.mock("@/shared/contexts/useToast", () => ({
  useToast: () => ({ error: mockToastError }),
}));

const { BillingPage } = await import("./BillingPage");

const subscriber = {
  hasSubscription: true,
  status: "active",
  interval: "month",
  amount: 1500,
  cancelAtPeriodEnd: false,
};

describe("BillingPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockIsNativeShell = false;
    mockStatus = { hasSubscription: false };
    mockConfirm.mockResolvedValue(true);
  });

  it("offers checkout on the web", () => {
    render(<BillingPage onBack={() => {}} />);

    expect(screen.getAllByRole("button", { name: "Get Started" })).toHaveLength(2);
    expect(screen.getByText("$7.50")).toBeInTheDocument();
  });

  it("shows only the free plan summary in the native app", () => {
    mockIsNativeShell = true;
    render(<BillingPage onBack={() => {}} />);

    expect(screen.getByRole("heading", { name: "Your Plan" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Free Plan" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Get Started" })).not.toBeInTheDocument();
    expect(screen.queryByText(/\$/)).not.toBeInTheDocument();
  });

  it("lets a subscriber cancel but not switch plans in the native app", () => {
    mockIsNativeShell = true;
    mockStatus = subscriber;
    render(<BillingPage onBack={() => {}} />);

    expect(screen.getByRole("button", { name: "Cancel Subscription" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Switch to/ })).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Free Plan" })).not.toBeInTheDocument();
    expect(screen.queryByText(/\$/)).not.toBeInTheDocument();
  });

  it("shows an in-app error toast when checkout fails", async () => {
    const alertSpy = vi.spyOn(window, "alert").mockImplementation(() => {});
    mockCreateCheckout.mockRejectedValueOnce(
      new ConvexError({ code: "BAD_REQUEST", message: "Billing is temporarily unavailable" })
    );
    const user = userEvent.setup();
    render(<BillingPage onBack={() => {}} />);

    await user.click(screen.getAllByRole("button", { name: "Get Started" })[0]);

    await waitFor(() =>
      expect(mockToastError).toHaveBeenCalledWith("Billing is temporarily unavailable")
    );
    expect(alertSpy).not.toHaveBeenCalled();
    alertSpy.mockRestore();
  });

  it("shows an in-app error toast when cancelling a subscription fails", async () => {
    const alertSpy = vi.spyOn(window, "alert").mockImplementation(() => {});
    mockStatus = subscriber;
    mockCancelSubscription.mockRejectedValueOnce(
      new ConvexError({ code: "NOT_FOUND", message: "Subscription not found" })
    );
    const user = userEvent.setup();
    render(<BillingPage onBack={() => {}} />);

    await user.click(screen.getByRole("button", { name: "Cancel Subscription" }));

    await waitFor(() => expect(mockToastError).toHaveBeenCalledWith("Subscription not found"));
    expect(alertSpy).not.toHaveBeenCalled();
    alertSpy.mockRestore();
  });
});
