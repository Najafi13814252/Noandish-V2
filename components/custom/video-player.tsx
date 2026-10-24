"use client"

import { useEffect, useRef, useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
    PlayIcon,
    PauseIcon,
    VolumeHighIcon,
    VolumeMuteIcon,
    FullScreenIcon,
} from "@hugeicons/core-free-icons"

interface VideoPlayerProps {
    videoUrl: string
    posterUrl?: string | null
}

const SPEEDS = [1, 1.25, 1.5, 2, 0.75]

function format(t: number) {
    if (!isFinite(t)) return "0:00"
    const m = Math.floor(t / 60)
    const s = Math.floor(t % 60).toString().padStart(2, "0")
    return `${m}:${s}`
}

export default function VideoPlayer({ videoUrl, posterUrl }: VideoPlayerProps) {
    const videoRef = useRef<HTMLVideoElement>(null)
    const wrapRef = useRef<HTMLDivElement>(null)
    const [playing, setPlaying] = useState(false)
    const [muted, setMuted] = useState(false)
    const [current, setCurrent] = useState(0)
    const [duration, setDuration] = useState(0)
    const [speedIndex, setSpeedIndex] = useState(0)

    // همگام‌سازی state با المان ویدئو (رفع مشکل رفرش / hydration)
    useEffect(() => {
        const v = videoRef.current
        if (!v) return

        const sync = () => {
            if (isFinite(v.duration)) setDuration(v.duration)
            setCurrent(v.currentTime)
            setMuted(v.muted)
            setPlaying(!v.paused)
        }

        // اگر متادیتا قبل از وصل شدن React لود شده بود
        if (v.readyState >= 1) sync()

        v.addEventListener("loadedmetadata", sync)
        v.addEventListener("durationchange", sync)
        return () => {
            v.removeEventListener("loadedmetadata", sync)
            v.removeEventListener("durationchange", sync)
        }
    }, [videoUrl])

    // ریست کردن وضعیت هنگام تغییر ویدئو
    useEffect(() => {
        setCurrent(0)
        setPlaying(false)
        setSpeedIndex(0)
        if (videoRef.current) videoRef.current.playbackRate = 1
    }, [videoUrl])

    const toggle = () => {
        const v = videoRef.current
        if (!v) return
        if (v.paused) v.play()
        else v.pause()
    }

    const toggleMute = () => {
        const v = videoRef.current
        if (!v) return
        v.muted = !v.muted
        setMuted(v.muted)
    }

    const changeSpeed = () => {
        const next = (speedIndex + 1) % SPEEDS.length
        setSpeedIndex(next)
        if (videoRef.current) videoRef.current.playbackRate = SPEEDS[next]
    }

    const seek = (e: React.ChangeEvent<HTMLInputElement>) => {
        const v = videoRef.current
        if (!v) return
        const time = Number(e.target.value)
        v.currentTime = time
        setCurrent(time)
    }

    const fullscreen = () => {
        if (document.fullscreenElement) document.exitFullscreen()
        else wrapRef.current?.requestFullscreen()
    }

    return (
        <div
            ref={wrapRef}
            dir="ltr"
            className="group relative overflow-hidden rounded-2xl bg-black shadow-lg"
        >
            <video
                ref={videoRef}
                src={videoUrl}
                poster={posterUrl ?? undefined}
                playsInline
                preload="metadata"
                onClick={toggle}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => setPlaying(false)}
                onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                onDurationChange={(e) => setDuration(e.currentTarget.duration)}
                className="aspect-video w-full cursor-pointer object-contain"
            />

            {/* دکمهٔ بزرگ پخش وسط ویدئو */}
            {!playing && (
                <button
                    onClick={toggle}
                    className="absolute inset-0 m-auto flex size-16 items-center justify-center rounded-full bg-white/90 text-black shadow-xl transition hover:scale-105"
                    aria-label="پخش"
                >
                    <HugeiconsIcon icon={PlayIcon} size={40} fill="currentColor" className="text-primary fill-primary"/>
                </button>
            )}

            {/* نوار کنترل (روی موبایل همیشه نمایان، روی دسکتاپ با hover) */}
            <div className="absolute inset-x-0 bottom-0 space-y-2 bg-linear-to-t from-black/80 to-transparent p-3 text-white transition-opacity md:opacity-0 md:group-hover:opacity-100 md:focus-within:opacity-100">
                <input
                    type="range"
                    min={0}
                    max={duration || 0}
                    step={0.1}
                    value={Math.min(current, duration || 0)}
                    onChange={seek}
                    disabled={!duration}
                    className="h-1 w-full cursor-pointer accent-primary disabled:cursor-not-allowed"
                    aria-label="نوار پیشرفت"
                />
                <div className="flex items-center gap-3">
                    <button onClick={toggle} aria-label={playing ? "توقف" : "پخش"}>
                        <HugeiconsIcon icon={playing ? PauseIcon : PlayIcon} size={24} />
                    </button>
                    <button onClick={toggleMute} aria-label="صدا">
                        <HugeiconsIcon icon={muted ? VolumeMuteIcon : VolumeHighIcon} size={24} />
                    </button>
                    <span className="text-xs tabular-nums">
                        {format(current)} / {format(duration)}
                    </span>
                    <div className="ml-auto flex items-center gap-3">
                        <button
                            onClick={changeSpeed}
                            className="rounded bg-white/20 px-2 py-0.5 font-medium"
                        >
                            {SPEEDS[speedIndex]}x
                        </button>
                        <button onClick={fullscreen} aria-label="تمام‌صفحه">
                            <HugeiconsIcon icon={FullScreenIcon} size={24} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}