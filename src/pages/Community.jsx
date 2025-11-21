import React from "react";
import { motion } from "motion/react";

const POSTS = [
  { id: 1, title: "Best FPS settings for smooth gameplay?", author: "GamerX", replies: 24, tags: ["FPS", "Settings"], time: "2h ago" },
  { id: 2, title: "Share your top indie discoveries of 2025", author: "IndieHunter", replies: 16, tags: ["Indie", "Recommendations"], time: "1d ago" },
  { id: 3, title: "Forming a team for Neon Royal Tournament", author: "ClanLeader", replies: 40, tags: ["Esports", "Teams"], time: "3d ago" },
];

const TRENDING = [
  { id: "t1", label: "RPG" },
  { id: "t2", label: "FPS" },
  { id: "t3", label: "Indie" },
  { id: "t4", label: "Tournaments" },
  { id: "t5", label: "Guides" },
];

const EVENTS = [
  {
    id: 1,
    title: "Neon Royal — Regional Qualifiers",
    date: "Nov 15, 2025",
    tag: "Esports",
    thumb: "https://i.ibb.co.com/Z16T000d/Screenshot-2025-10-24-200155.png",
  },
  {
    id: 2,
    title: "Indie Dev Mixer: DreamForge Spotlight",
    date: "Dec 02, 2025",
    tag: "Indie",
    thumb: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=7f6e5d4c",
  },
];

function Community() {
  return (
    <motion.div
      className="text-slate-100"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: 50 }}
      transition={{ duration: 0.6 }}
    >
      <title>GameHub || Community</title>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(6,8,12,0.6), rgba(6,8,12,0.85)), url('https://images.unsplash.com/photo-1605902711622-cfb43c44367e?q=80&w=1800&auto=format&fit=crop&ixlib=rb-4.0.3&s=abcd1234')",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold">
              <span className="bg-clip-text text-transparent bg-linear-to-r from-[#00e5ff] to-[#ff3cac]">
                GameHub Community
              </span>
            </h1>
            <p className="mt-4 text-slate-300">
              Join players, share strategies, find teammates and stay updated with local tournaments and indie showcases.
            </p>

            <div className="mt-6 flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-neon btn-neon-primary px-4 py-2 rounded-md font-semibold"
              >
                Join Discord
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 rounded-md border border-white/10 hover:bg-white/4 transition"
              >
                Create New Post
              </motion.button>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 pt-20 pb-8 md:px-12 -mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left posts */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="bg-[rgba(10,12,15,0.9)] border border-white/6 rounded-2xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-slate-100">Latest Discussions</h2>
                <div className="text-sm text-slate-400">Sorted by activity</div>
              </div>

              <motion.div
                className="space-y-4"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: { staggerChildren: 0.1 },
                  },
                }}
              >
                {POSTS.map((p) => (
                  <motion.article
                    key={p.id}
                    variants={{
                      hidden: { opacity: 0, y: 30 },
                      visible: { opacity: 1, y: 0 },
                    }}
                    transition={{ duration: 0.4 }}
                    className="rounded-xl p-4 bg-linear-to-b from-[rgba(255,255,255,0.02)] to-[rgba(255,255,255,0.01)] border border-white/6 hover:shadow-[0_10px_30px_rgba(0,229,255,0.04)] transition"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                        <div className="text-sm text-slate-400 mt-1">
                          by <span className="text-slate-200 font-medium">{p.author}</span> · <span>{p.time}</span>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {p.tags.map((t, i) => (
                            <span key={i} className="text-xs px-2 py-1 rounded-full bg-white/5 text-slate-200">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-amber-400 font-semibold">{p.replies} Replies</div>
                        <button className="mt-3 px-3 py-1 rounded-md border border-white/6 hover:bg-white/4 text-sm">
                          View
                        </button>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </motion.div>

              <div className="mt-6 text-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 rounded-md border border-white/6 hover:bg-white/4"
                >
                  Load More
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Right Sidebar */}
          <motion.aside
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            {/* Trending Tags */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-[rgba(10,12,15,0.9)] border border-white/6 rounded-xl p-4"
            >
              <h4 className="font-semibold text-slate-100 mb-3">Trending Tags</h4>
              <div className="flex flex-wrap gap-2">
                {TRENDING.map((t) => (
                  <button key={t.id} className="px-3 py-1 rounded-full bg-white/5 text-sm text-slate-200">
                    {t.label}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Active Users */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-[rgba(10,12,15,0.9)] border border-white/6 rounded-xl p-4"
            >
              <h4 className="font-semibold text-slate-100 mb-3">Active Members</h4>
              <div className="flex flex-col gap-3">
                {/* Static users */}
                {["GamerX", "IndieHunter", "ClanLeader"].map((u, i) => (
                  <motion.div
                    key={u}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-10 h-10 rounded-full bg-linear-to-br from-[#00e5ff] to-[#ff3cac] flex items-center justify-center text-black font-bold">
                      {u[0]}
                    </div>
                    <div>
                      <div className="font-medium text-slate-100">{u}</div>
                      <div className="text-xs text-slate-400">Online recently</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Upcoming Events */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-[rgba(10,12,15,0.9)] border border-white/6 rounded-xl p-4"
            >
              <h4 className="font-semibold text-slate-100 mb-3">Upcoming Events</h4>
              <div className="space-y-3">
                {EVENTS.map((e) => (
                  <div key={e.id} className="flex items-center gap-3">
                    <img src={e.thumb} alt={e.title} className="w-14 h-10 object-cover rounded-md" />
                    <div>
                      <div className="font-medium text-slate-100 text-sm">{e.title}</div>
                      <div className="text-xs text-slate-400">{e.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Discord CTA */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-linear-to-r from-[#00e5ff]/10 to-[#ff3cac]/10 border border-white/6 rounded-xl p-4 text-center"
            >
              <h5 className="font-semibold text-slate-100">Join our Discord</h5>
              <p className="text-xs text-slate-400 mt-1">
                Chat with players, join voice rooms, and get instant updates.
              </p>
              <div className="mt-3">
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-neon btn-neon-primary px-3 py-2 rounded-md font-semibold"
                >
                  Open Discord
                </motion.button>
              </div>
            </motion.div>
          </motion.aside>
        </div>

        {/* Community Rules */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="mt-10 bg-[rgba(6,8,12,0.8)] border border-white/6 rounded-xl p-6"
        >
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h6 className="font-semibold text-slate-100">Community Rules</h6>
              <ul className="text-sm text-slate-300 mt-3 space-y-2">
                <li>Be respectful to other players.</li>
                <li>No cheating or illegal content.</li>
                <li>Report abusive behavior to moderators.</li>
              </ul>
            </div>

            <div>
              <h6 className="font-semibold text-slate-100">Quick Links</h6>
              <ul className="text-sm text-slate-300 mt-3 space-y-2">
                <li>Discord</li>
                <li>Forums</li>
                <li>Support</li>
              </ul>
            </div>

            <div>
              <h6 className="font-semibold text-slate-100">Contact</h6>
              <p className="text-sm text-slate-300 mt-3">community@gamehub.games</p>
            </div>
          </div>
        </motion.div>
      </main>
    </motion.div>
  );
}

export default Community;
