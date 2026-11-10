import type { Metadata } from "next";
import { WorkbenchClient } from "./workbench-client";
import { presentItems } from "./present";

export const metadata: Metadata = {
  title: "Workbench | Lumino AI",
  description: "Unlisted project archive for Lumino AI work in progress.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function WorkbenchPage() {
  return <WorkbenchClient items={presentItems()} />;
}
