import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CardLayout } from "../stat-card-layout";
import { Skeleton } from "@/components/ui/skeleton";
import { SessionPlayed } from "@/lib/functions/statistics/types";
import { cn } from "@/lib/utils";

/**
 * Props for the SessionsStats component
 */
interface SessionsStatsProps {
  /** List of game sessions played by the user */
  sessions?: SessionPlayed[];
  /** Loading state for the component */
  isLoading: boolean;
}

/**
 * Formats a date string into a human-readable format
 * @param dateString - ISO date string to format
 * @returns Formatted date string (e.g., "Monday, November 30, 2024, 10:00 AM")
 */
function formatDate(dateString: string) {
  const date = new Date(dateString);
  return date.toLocaleString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
  });
}

/**
 * Renders a command item within a session
 */
function CommandItem({
  command,
}: {
  command: SessionPlayed["commandsUsed"][0];
}) {
  return (
    <div className="flex flex-col rounded-lg bg-gray-200 p-3 dark:bg-gray-800">
      <div className="flex items-center justify-between">
        <span className="text-left text-xl font-bold text-gray-900 dark:text-white">
          {command.name}
        </span>
        <span className="text-gray-500 dark:text-gray-400">
          {new Date(command.timestamp).toLocaleTimeString()}
        </span>
      </div>
      <p className="text-left text-gray-500 dark:text-gray-400">
        {command.description}
      </p>
    </div>
  );
}

/**
 * Renders a session item with its commands
 */
function SessionItem({
  session,
  index,
}: {
  session: SessionPlayed;
  index: number;
}) {
  return (
    <AccordionItem
      className="border-b border-gray-200 dark:border-gray-800"
      value={`session-${index}`}
    >
      <AccordionTrigger className="px-6 text-left hover:no-underline">
        <div className="flex flex-col space-y-1">
          <div className="text-lg font-bold">
            {formatDate(session.startTime)}
          </div>
          <div
            className="text-md text-gray-500 dark:text-gray-400"
            data-testid="session-duration"
          >
            Duration: {session.timeSpent.hours}h {session.timeSpent.minutes}m
          </div>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-6 pb-4">
        <div className="space-y-4">
          <div className="space-y-2">
            <h4 className="font-medim text-left text-lg font-bold text-gray-900 dark:text-white">
              Commands Used:
            </h4>
            {session.commandsUsed.map((command, index) => (
              <CommandItem key={index} command={command} />
            ))}
          </div>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}

/**
 * Renders loading skeleton UI
 */
function LoadingSkeleton() {
  return (
    <CardLayout>
      <div className="space-y-4 p-6">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-12 w-full bg-gray-200" />
          </div>
        ))}
      </div>
    </CardLayout>
  );
}

/**
 * SessionsStats Component
 *
 * Displays a list of game sessions in an accordion format. Each session shows:
 * - Start time and duration
 * - List of commands used during the session with timestamps
 *
 * Features:
 * - Loading state with skeletons
 * - Empty state message
 * - Expandable sessions with command details
 */
export default function SessionsStats({
  sessions,
  isLoading,
}: SessionsStatsProps) {
  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (!sessions?.length) {
    return (
      <CardLayout>
        <div className="p-6 text-center text-gray-500">No sessions found</div>
      </CardLayout>
    );
  }

  return (
    <CardLayout>
      <div className="p-0">
        <Accordion type="single" collapsible className={cn("w-full")}>
          {sessions.map((session, index) => (
            <SessionItem
              key={`session-${index}`}
              session={session}
              index={index}
            />
          ))}
        </Accordion>
      </div>
    </CardLayout>
  );
}
