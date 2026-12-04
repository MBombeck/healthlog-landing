import { DemoCredentials } from "@/components/DemoCredentials";
import { TerminalBlock } from "@/components/TerminalBlock";

/**
 * Try it, then run it: the demo sign-in beside the install commands. One
 * block for the home page and the foot of the feature tour, so the two can
 * never tell a visitor different steps.
 */
export function InstallBlock() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <DemoCredentials />
      <TerminalBlock />
    </div>
  );
}
