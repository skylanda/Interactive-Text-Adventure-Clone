import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEffect } from "react";

export function ChangeAudioSpeedBtn({
  playbackRate,
  setPlaybackRate,
}: {
  playbackRate: number;
  setPlaybackRate: React.Dispatch<React.SetStateAction<number>>;
}) {
  // temporary: only for debugging
  useEffect(() => {
    console.log("playbackRate:", playbackRate);
  }, [playbackRate]);

  return (
    <Select onValueChange={(value) => setPlaybackRate(parseFloat(value))}>
      <SelectTrigger className="border-gray-500 bg-gray-700">
        <SelectValue placeholder={`${playbackRate}x`} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="0.5">0.5x</SelectItem>
        <SelectItem value="0.75">0.75x</SelectItem>
        <SelectItem value="1">1x</SelectItem>
        <SelectItem value="1.25">1.25x</SelectItem>
        <SelectItem value="1.5">1.5x</SelectItem>
        <SelectItem value="1.75">1.75x</SelectItem>
        <SelectItem value="2">2x</SelectItem>
      </SelectContent>
    </Select>
  );
}
