import { CommandUsageSummary } from "@/lib/functions/statistics/types";
import { Progress } from "@/components/ui/progress";
import { CardLayout } from "@/components/statistics/stat-card-layout";
import { Skeleton } from "@/components/ui/skeleton";

interface CommandsUsageSummaryProps {
  commandUsageSummary: CommandUsageSummary[] | undefined;
  isLoading: boolean;
}

/**
 * Renders loading skeleton UI for command usage summary
 */
function LoadingSkeleton() {
  return (
    <CardLayout>
      <div className="space-y-6 p-6">
        {[...Array(2)].map((_, sceneIndex) => (
          <div
            key={sceneIndex}
            className="space-y-4 rounded bg-gray-100 p-4 dark:bg-gray-700"
          >
            <Skeleton className="h-8 w-48 bg-gray-300 dark:bg-gray-600" />{" "}
            {/* Scene title */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex items-end justify-between">
                  <Skeleton className="h-12 w-32 bg-gray-300 dark:bg-gray-600" />
                  <Skeleton className="h-12 w-32 bg-gray-300 dark:bg-gray-600" />
                </div>
                <Skeleton className="h-4 w-full bg-gray-300 dark:bg-gray-600" />{" "}
                {/* Progress bar */}
              </div>
            </div>
          </div>
        ))}
      </div>
    </CardLayout>
  );
}

export default function CommandsUsageSummary({
  commandUsageSummary,
  isLoading,
}: CommandsUsageSummaryProps) {
  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (!commandUsageSummary || commandUsageSummary.length === 0) {
    return (
      <CardLayout>
        <div className="p-6 text-center text-gray-400">
          No command usage data available
        </div>
      </CardLayout>
    );
  }

  return (
    <CardLayout>
      <div className="space-y-2 divide-y-2 p-6 dark:divide-gray-600">
        {commandUsageSummary.map((scene) => {
          // Calculate total commands used in this scene
          const totalCommandsInScene = scene.commands.reduce(
            (sum, cmd) => sum + cmd.count,
            0,
          );

          // Sort commands by usage count and pair them for comparison
          const sortedCommands = [...scene.commands].sort(
            (a, b) => b.count - a.count,
          );
          const commandPairs = [];
          for (let i = 0; i < sortedCommands.length; i += 2) {
            commandPairs.push(sortedCommands.slice(i, i + 2));
          }

          return (
            <div key={scene.sceneID} className="p-4 text-left">
              <h3 className="mb-4 w-fit rounded-lg bg-gray-300 px-2 py-1 text-xl font-semibold text-gray-800 dark:bg-gray-600 dark:text-gray-200">
                Scene {scene.sceneID}
              </h3>
              <div className="space-y-8">
                {commandPairs.map((pair, index) => {
                  const command1 = pair[0];
                  const command2 = pair[1];
                  const percentage1 =
                    (command1.count / totalCommandsInScene) * 100;
                  const percentage2 = command2
                    ? (command2.count / totalCommandsInScene) * 100
                    : 0;

                  return (
                    <div key={index} className="space-y-2">
                      <div className="flex items-end justify-between">
                        <div>
                          <div className="text-2xl font-bold">
                            {command1.name}
                          </div>
                          <div className="text-lg text-gray-500 dark:text-gray-400">
                            {command1.count} times
                          </div>
                        </div>
                        {command2 && (
                          <div className="text-right">
                            <div className="text-2xl font-bold">
                              {command2.name}
                            </div>
                            <div className="text-lg text-gray-500 dark:text-gray-400">
                              {command2.count} times
                            </div>
                          </div>
                        )}
                      </div>
                      <Progress value={percentage1} />
                      <div className="text-muted-foreground flex justify-between text-sm text-gray-500 dark:text-gray-400">
                        <div>{percentage1.toFixed(1)}%</div>
                        {command2 && <div>{percentage2.toFixed(1)}%</div>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </CardLayout>
  );
}
