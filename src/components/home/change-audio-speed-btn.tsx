import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useId } from "react";

export function ChangeAudioSpeedBtn({
  playbackRateOptions,
  playbackRate,
  setPlaybackRate,
}: {
  playbackRateOptions: number[];
  playbackRate: number;
  setPlaybackRate: React.Dispatch<React.SetStateAction<number>>;
}) {
  const listId = useId();

  return (
    <Select
      value={`${playbackRate}`}
      onValueChange={(value) => setPlaybackRate(parseFloat(value))}
    >
      <SelectTrigger
        className="w-[180px]"
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        data-testid="speed-select-trigger"
      >
        <SelectValue placeholder={`${playbackRate}x`} />
      </SelectTrigger>
      <SelectContent>
        <label className="mb-1 text-sm text-gray-400">Playback Speed</label>
        {playbackRateOptions.map((option) => (
          <SelectItem key={option} value={`${option}`}>
            {option}x
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
