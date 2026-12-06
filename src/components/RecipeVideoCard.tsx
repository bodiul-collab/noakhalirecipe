import React, { useState } from "react";
import { Play, ExternalLink, Video as VideoIcon, Sparkles } from "lucide-react";
import type { RecipeVideo } from "../types";

interface RecipeVideoCardProps {
  video: RecipeVideo;
  recipeTitle: string;
  inModal?: boolean;
}

export const RecipeVideoCard: React.FC<RecipeVideoCardProps> = ({
  video,
  recipeTitle,
  inModal = false,
}) => {
  const [startSeconds, setStartSeconds] = useState<number | null>(null);

  const params = new URLSearchParams({
    rel: "0",
    playsinline: "1",
  });
  if (inModal || startSeconds !== null) {
    params.set("autoplay", "1");
  }
  if (startSeconds !== null) {
    params.set("start", String(startSeconds));
  }

  const embedUrl = `https://www.youtube.com/embed/${video.youtubeVideoId}?${params.toString()}`;
  const watchUrl = video.youtubeUrl || `https://youtu.be/${video.youtubeVideoId}`;
  const displayTitle = video.videoTitle || `${recipeTitle} Video Tutorial`;

  const WrapperTag = inModal ? "div" : "section";

  return (
    <WrapperTag
      id={inModal ? undefined : "recipe-video-section"}
      aria-label={`Video Tutorial: ${displayTitle}`}
      className={
        inModal
          ? "w-full max-w-full min-w-0 overflow-hidden space-y-3 print:hidden"
          : "w-full max-w-full min-w-0 overflow-hidden bg-white rounded-xl border border-[#E6E1D8] shadow-sm p-3.5 sm:p-6 space-y-4 scroll-mt-6 print:hidden"
      }
    >
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#F3F2EE] pb-3 min-w-0">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#FFF4EA] text-[#E97520] border border-[#F8CD78]/60 max-w-full">
              <VideoIcon className="w-3 h-3 shrink-0" />
              <span>Official Video Tutorial</span>
            </span>
            <span className="text-xs text-[#77736D]">&bull; Step-by-Step Cooking</span>
          </div>
          {!inModal && (
            <h2 className="text-sm sm:text-lg font-bold text-[#242423] font-heading leading-tight break-words">
              Watch How to Cook {recipeTitle}
            </h2>
          )}
        </div>

        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs text-[#77736D] hover:text-[#E97520] transition-colors self-start sm:self-auto shrink-0 cursor-pointer"
          title="Watch directly on YouTube in new tab"
        >
          <span>Watch on YouTube</span>
          <ExternalLink className="w-3 h-3 shrink-0" />
        </a>
      </div>

      {/* 16:9 Lazy-Loaded Video Embed Container */}
      <div className="relative aspect-video w-full max-w-full rounded-lg overflow-hidden bg-[#1E1B18] border border-[#E6E1D8] shadow-inner">
        <iframe
          src={embedUrl}
          title={`${displayTitle} - Video Guide`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 w-full h-full max-w-full border-0 block"
          loading="lazy"
        />
      </div>

      {/* Chapters (if verified chapters exist) */}
      {video.videoChapters && video.videoChapters.length > 0 && (
        <div className="pt-2 border-t border-[#F3F2EE] space-y-2 min-w-0">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#77736D]">
            <Sparkles className="w-3.5 h-3.5 text-[#E97520]" />
            <span>Video Chapters</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {video.videoChapters.map((ch, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setStartSeconds(ch.seconds);
                }}
                className="inline-flex items-center gap-1.5 text-xs bg-[#FAF9F6] border border-[#E6E1D8] hover:border-[#E97520] hover:bg-[#FFF4EA] px-3 py-1.5 rounded-md text-[#30302F] transition-colors cursor-pointer max-w-full"
              >
                <Play className="w-2.5 h-2.5 text-[#E97520] fill-[#E97520] shrink-0" />
                <span className="font-semibold truncate">{ch.title}</span>
                <span className="text-[10px] text-[#77736D] shrink-0">
                  {Math.floor(ch.seconds / 60)}:{(ch.seconds % 60).toString().padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </WrapperTag>
  );
};
