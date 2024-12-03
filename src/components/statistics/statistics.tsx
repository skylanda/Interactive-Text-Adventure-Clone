import GlobalStats from "./global/global-stats";
import PersonalStats from "./personal/personal-stats";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Stats() {
  return (
    <Tabs defaultValue="personal" className="w-full bg-gray-800">
      <TabsList className="h-fit w-full bg-gray-600 text-white">
        <TabsTrigger
          className="w-full text-lg data-[state=active]:bg-gray-800 data-[state=active]:text-white"
          value="personal"
        >
          Personal
        </TabsTrigger>
        <TabsTrigger
          className="w-full text-lg data-[state=active]:bg-gray-800 data-[state=active]:text-white"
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
