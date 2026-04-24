"use client";
import { motion } from "framer-motion";
import { Play, Clock } from "lucide-react";
import type { Video } from "../data/videos";

interface VideoCardProps {
  video: Video;
  onClick: () => void;
  index: number;
}

const categoryColors: Record<string, string> = {
  Wedding: "bg-rose-500",
  YouTube: "bg-red-600",
  Ads: "bg-emerald-500",
  Cinematic: "bg-violet-500",
};

export default function VideoCard({ video, onClick, index }: VideoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
    >
      <motion.article
        whileHover={{ scale: 1.02, y: -5 }}
        className="group cursor-pointer bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 hover:border-rose-500/50 transition-all shadow-lg hover:shadow-rose-500/10"
        onClick={onClick}
      >
        <div className="relative aspect-video overflow-hidden">
          <img
            src={video.thumbnail}
            alt={video.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          
          <div className="absolute top-3 left-3">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${categoryColors[video.category]}`}
            >
              {video.category}
            </span>
          </div>

          <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 rounded bg-black/70 text-white text-xs">
            <Clock className="w-3 h-3" />
            {video.duration}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-16 h-16 rounded-full bg-rose-600 flex items-center justify-center shadow-xl"
            >
              <Play className="w-7 h-7 text-white ml-1" fill="currentColor" />
            </motion.div>
          </motion.div>
        </div>

        <div className="p-4">
          <h3 className="text-lg font-semibold text-white mb-2 line-clamp-1 group-hover:text-rose-500 transition-colors">
            {video.title}
          </h3>
          <p className="text-zinc-500 text-sm line-clamp-2">{video.description}</p>
        </div>
      </motion.article>
    </motion.div>
  );
}