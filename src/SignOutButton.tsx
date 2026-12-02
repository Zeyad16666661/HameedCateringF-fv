"use client";
import { useAuthActions } from "@convex-dev/auth/react";
import { useConvexAuth } from "convex/react";

export function SignOutButton() {
  const { isAuthenticated } = useConvexAuth();
  const { signOut } = useAuthActions();

  if (!isAuthenticated) {
    return null;
  }

  return (
    <button
      className="px-4 py-2 rounded-lg font-semibold transition-all shadow-lg"
      style={{
        background: 'linear-gradient(to right, #e4c789, #d3ab64)',
        color: '#563b27',
      }}
      onClick={() => void signOut()}
    >
      Sign out
    </button>
  );
}