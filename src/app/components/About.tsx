"use client";
import { motion } from "framer-motion";
import { Film, Palette, Sparkles, Clapperboard, Wand2, Zap } from "lucide-react";

const skills = [
  { name: "Video Editing", icon: Film, description: "Premiere Pro, DaVinci Resolve, Final Cut Pro" },
  { name: "Color Grading", icon: Palette, description: "Color correction, advanced color wheel workflows" },
  { name: "Motion Graphics", icon: Wand2, description: "After Effects, Cinema 4D animations" },
  { name: "VFX", icon: Sparkles, description: "Visual effects, compositing, keying" },
  { name: "Sound Design", icon: Zap, description: "Audio editing, mixing, effects" },
  { name: "Storytelling", icon: Clapperboard, description: "Narrative pacing, emotional storytelling" },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 px-4 bg-zinc-900/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            About <span className="text-rose-500">Me</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Passionate about creating visually stunning content that tells compelling stories
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=600&h=750&fit=crop"
                alt="Video Editor"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>
            
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, type: "spring" }}
              className="absolute -bottom-6 -right-6 bg-zinc-800 p-6 rounded-2xl border border-zinc-700 hidden md:block"
            >
              <div className="text-center">
                <div className="text-4xl font-bold text-rose-500">5+</div>
                <div className="text-zinc-400 text-sm">Years Experience</div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-white mb-4">
              Crafting Visual Stories Since 2020
            </h3>
            <p className="text-zinc-400 mb-6 leading-relaxed">
              I'm a professional video editor with a passion for creating compelling visual narratives. 
              With over 5 years of experience in the industry, I've worked on diverse projects 
              ranging from wedding films to commercial advertisements, YouTube content to cinematic pieces.
            </p>
            <p className="text-zinc-400 mb-8 leading-relaxed">
              My approach combines technical expertise with artistic vision, ensuring each project not only meets 
              but exceeds expectations. I believe in the power of storytelling through video and strive 
              to create content that resonates with audiences emotionally.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-zinc-800/50 p-4 rounded-xl border border-zinc-700/50"
                >
                  <skill.icon className="w-6 h-6 text-rose-500 mb-2" />
                  <h4 className="text-white font-medium mb-1">{skill.name}</h4>
                  <p className="text-zinc-500 text-xs">{skill.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}