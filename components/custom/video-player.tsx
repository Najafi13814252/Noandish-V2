"use client"

import {
    MediaPlayer,
    MediaProvider,
    Poster,
} from "@vidstack/react"
import {
    DefaultVideoLayout,
    defaultLayoutIcons,
} from "@vidstack/react/player/layouts/default"

import "@vidstack/react/player/styles/default/theme.css"
import "@vidstack/react/player/styles/default/layouts/video.css"

interface VideoPlayerProps {
    videoUrl: string
    posterUrl?: string | null
    title?: string
}

export default function VideoPlayer({
    videoUrl,
    posterUrl,
    title,
}: VideoPlayerProps) {
    return (
        <div dir="ltr" className="overflow-hidden rounded-lg">
            <MediaPlayer
                title={title}
                src={{ src: videoUrl, type: "video/mp4" }}
                aspectRatio="16/9"
                playsInline
                crossOrigin
            >
                <MediaProvider>
                    {posterUrl && (
                        <Poster
                            className="vds-poster"
                            src={posterUrl}
                            alt={title}
                        />
                    )}
                </MediaProvider>
                <DefaultVideoLayout icons={defaultLayoutIcons} />
            </MediaPlayer>
        </div>
    )
}