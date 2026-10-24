import VideoPlayer from "@/components/custom/video-player"
import { Card } from "@/components/ui/card"

interface ChapterVideoProps {
  videoUrl: string
}

function ChapterVideo({ videoUrl }: ChapterVideoProps) {
  return (
    <Card className="shadow-none! p-0!">
      <VideoPlayer
        videoUrl={videoUrl}
      />
    </Card>
  )
}

export default ChapterVideo