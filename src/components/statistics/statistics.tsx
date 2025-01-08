import GlobalStats from "./global/global-stats";
import PersonalStats from "./personal/personal-stats";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Stats() {
  return (
    <Tabs defaultValue="personal" className="w-full dark:bg-gray-800">
      <TabsList className="h-fit w-full text-white dark:bg-gray-600">
        <TabsTrigger
          className="w-full text-lg text-gray-500 data-[state=active]:bg-gray-300 data-[state=active]:text-gray-900 dark:text-gray-300 dark:data-[state=active]:bg-gray-800 dark:data-[state=active]:text-white"
          value="personal"
        >
          Personal
        </TabsTrigger>
        <TabsTrigger
          className="w-full text-lg text-gray-500 data-[state=active]:bg-gray-300 data-[state=active]:text-gray-900 dark:text-gray-300 dark:data-[state=active]:bg-gray-800 dark:data-[state=active]:text-white"
          value="global"
        >
          Global
        </TabsTrigger>
      </TabsList>
      <TabsContent className="mt-4" value="personal">
        <PersonalStats />
      </TabsContent>
      <TabsContent className="mt-4" value="global">
        <GlobalStats />
      </TabsContent>
    </Tabs>
  );
}
