import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function ChangeAudioSpeedBtn({
  playbackRateOptions,
  playbackRate,
  setPlaybackRate,
}: {
  playbackRateOptions: number[];
  playbackRate: number;
  setPlaybackRate: React.Dispatch<React.SetStateAction<number>>;
}) {
  return (
    <Select
      value={`${playbackRate}`}
      onValueChange={(value) => setPlaybackRate(parseFloat(value))}
    >
      <SelectTrigger className="dark:border-gray-500 dark:bg-gray-700">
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
