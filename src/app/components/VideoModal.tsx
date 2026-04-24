"use client";
import { motion } from "framer-motion";
import { X, Calendar, User, Wrench } from "lucide-react";
import type { Video } from "../data/videos";

interface VideoModalProps {
  video: Video;
  onClose: () => void;
}

const categoryColors: Record<string, string> = {
  Wedding: "bg-rose-500",
  YouTube: "bg-red-600",
  Ads: "bg-emerald-500",
  Cinematic: "bg-violet-500",
};

export default function VideoModal({ video, onClose }: VideoModalProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="w-full max-w-4xl bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-video">
          <iframe
            src={`${video.videoUrl}?autoplay=1`}
            title={video.title}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors z-10"
          >
            <X className="w-6 h-6" />
          </motion.button>
        </div>

        <div className="p-6">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${categoryColors[video.category]}`}
            >
              {video.category}
            </span>
            <span className="text-zinc-500 text-sm flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {video.date}
            </span>
            {video.client && (
              <span className="text-zinc-500 text-sm flex items-center gap-1">
                <User className="w-4 h-4" />
                {video.client}
              </span>
            )}
          </div>

          <h3 className="text-2xl font-bold text-white mb-3">{video.title}</h3>
          <p className="text-zinc-400 mb-4">{video.description}</p>

          <div className="flex items-center gap-2">
            <Wrench className="w-4 h-4 text-zinc-500" />
            <span className="text-zinc-500 text-sm">Tools used:</span>
            <div className="flex flex-wrap gap-2">
              {video.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1 bg-zinc-800 rounded-full text-xs text-zinc-300"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}