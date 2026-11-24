import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/wall-revamp")({
  component: WallRevampLayout,
});

function WallRevampLayout() {
  return <Outlet />;
}
