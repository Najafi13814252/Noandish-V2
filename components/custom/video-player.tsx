"use client"

import { MediaPlayer, MediaProvider } from '@vidstack/react';
import { PlyrLayout, plyrLayoutIcons } from '@vidstack/react/player/layouts/plyr';
import '@vidstack/react/player/styles/base.css';
import '@vidstack/react/player/styles/plyr/theme.css';

interface VideoPlayerProps {
    videoUrl: string
    posterUrl?: string | null
}

export default function VideoPlayer({ videoUrl, posterUrl }: VideoPlayerProps) {

    return (
        <MediaPlayer src={videoUrl}>
            <MediaProvider />
            <PlyrLayout icons={plyrLayoutIcons} />
        </MediaPlayer>
    )
}