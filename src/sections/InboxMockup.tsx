import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Inbox, Star, Send, FileText, Archive, Trash2, Search, Reply, Forward, MoreHorizontal, Paperclip } from 'lucide-react';

export const InboxMockup = () => {
  return (
    <section className="relative z-10 max-w-6xl mx-auto px-6 py-16 md:py-24">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0e1014]/90 backdrop-blur-2xl shadow-2xl"
      >
        {/* Title Bar */}
        <div className="h-10 border-b border-white/10 flex items-center px-4 relative bg-white/[0.02]">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <div className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 text-xs text-white/50 font-medium">
            Aura — Inbox
          </div>
        </div>

        {/* Body */}
        <div className="grid grid-cols-1 md:grid-cols-12 h-auto md:h-[520px]">
          
          {/* Sidebar */}
          <div className="hidden md:block col-span-3 border-r border-white/10 bg-black/30 p-4">
            <button className="w-full flex items-center gap-2 justify-center rounded-lg bg-white text-black text-xs font-semibold px-3 py-2 hover:bg-white/90 transition-colors">
              <Sparkles className="w-4 h-4" />
              <span>Compose with Aura</span>
            </button>
            
            <div className="mt-6 space-y-1">
              <NavItem icon={<Inbox className="w-4 h-4" />} label="Inbox" count={12} active />
              <NavItem icon={<Star className="w-4 h-4" />} label="Starred" count={3} />
              <NavItem icon={<Send className="w-4 h-4" />} label="Sent" />
              <NavItem icon={<FileText className="w-4 h-4" />} label="Drafts" count={2} />
              <NavItem icon={<Archive className="w-4 h-4" />} label="Archive" />
              <NavItem icon={<Trash2 className="w-4 h-4" />} label="Trash" />
            </div>

            <div className="mt-8">
              <div className="text-[10px] uppercase tracking-widest font-semibold text-white/40 mb-3 px-2">Labels</div>
              <div className="space-y-1">
                <LabelItem color="#00d2ff" label="Work" />
                <LabelItem color="#A4F4FD" label="Personal" />
                <LabelItem color="#f59e0b" label="Travel" />
                <LabelItem color="#10b981" label="Finance" />
              </div>
            </div>
          </div>

          {/* Message List */}
          <div className="col-span-12 md:col-span-4 border-r border-white/10 flex flex-col bg-black/10">
            <div className="p-4 border-b border-white/10">
              <div className="relative">
                <Search className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" 
                  placeholder="Search mail" 
                  className="w-full bg-white/5 border border-white/10 rounded-md py-1.5 pl-9 pr-3 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-white/20 transition-colors"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto overflow-x-hidden">
              <MessageItem 
                sender="Linear" 
                subject="Weekly product digest" 
                preview="Your team shipped 23 issues this week..." 
                time="9:41 AM" 
                unread active 
              />
              <MessageItem 
                sender="Sophia Chen" 
                subject="Re: Q3 roadmap review" 
                preview="Thanks for sending the deck over. I had a few thoughts..." 
                time="8:12 AM" 
                unread 
              />
              <MessageItem 
                sender="Figma" 
                subject="Marcus commented on your file" 
                preview="Love the new direction on the landing hero." 
                time="Yesterday" 
              />
              <MessageItem 
                sender="Stripe" 
                subject="Payout of $12,480.00 sent" 
                preview="Your payout is on its way to your bank..." 
                time="Yesterday" 
              />
              <MessageItem 
                sender="Vercel" 
                subject="Deployment ready for aura-web" 
                preview="Preview is live at aura-web-g3f.vercel.app" 
                time="Mon" 
              />
              <MessageItem 
                sender="GitHub" 
                subject="[aura/core] PR #482 approved" 
                preview="david-lim approved your pull request." 
                time="Mon" 
              />
            </div>
          </div>

          {/* Reader */}
          <div className="hidden md:flex col-span-5 flex-col bg-white/[0.01]">
            <div className="h-14 border-b border-white/10 flex items-center justify-between px-4">
              <div className="flex gap-1">
                <ToolbarBtn icon={<Reply className="w-4 h-4" />} />
                <ToolbarBtn icon={<Forward className="w-4 h-4" />} />
                <ToolbarBtn icon={<Archive className="w-4 h-4" />} />
                <ToolbarBtn icon={<Trash2 className="w-4 h-4" />} />
              </div>
              <ToolbarBtn icon={<MoreHorizontal className="w-4 h-4" />} />
            </div>
            
            <div className="p-6 flex-1 overflow-y-auto">
              <h2 className="text-xl font-semibold tracking-tight text-white mb-6">Weekly product digest</h2>
              
              <div className="flex items-center gap-3 mb-8">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#00d2ff] to-[#0B2551] flex items-center justify-center font-semibold text-white">
                  L
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-white">Linear</span>
                    <span className="text-xs text-white/50">to me · 9:41 AM</span>
                  </div>
                  <div className="mt-1">
                    <span className="px-2 py-0.5 rounded-full border border-white/10 bg-white/5 text-[10px] text-white/70">Work</span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[#A4F4FD]/20 bg-[#A4F4FD]/5 p-4 mb-8 flex gap-3 items-start">
                <Sparkles className="w-5 h-5 text-[#A4F4FD] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-[#A4F4FD] uppercase tracking-wider mb-1">Summary by Aura</div>
                  <div className="text-sm text-white/90 leading-relaxed">
                    Your team closed 23 issues, merged 14 PRs, and shipped 2 features. Top contributor: Marcus. No action needed.
                  </div>
                </div>
              </div>

              <div className="space-y-4 text-sm text-white/80 leading-[1.6]">
                <p>Hi team,</p>
                <p>Here is your weekly digest of everything happening across your projects. This was a strong week with significant progress on the Q3 roadmap.</p>
                <p>Twenty-three issues were closed, fourteen pull requests were merged, and two customer-facing features went out. The velocity trend continues to climb.</p>
                <p>Let me know if you would like a deeper breakdown by project or contributor.</p>
                <p className="text-white/50 pt-4">— The Linear team</p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 cursor-pointer transition-colors">
                  <Paperclip className="w-4 h-4 text-white/60" />
                  <span className="text-xs text-white/80">digest-may-6.pdf</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </motion.div>
    </section>
  );
};

const NavItem = ({ icon, label, count, active }: any) => (
  <div className={`flex items-center justify-between px-3 py-2 rounded-md cursor-pointer transition-colors ${active ? 'bg-white/10 text-white' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}>
    <div className="flex items-center gap-3 text-sm font-medium">
      {icon}
      <span>{label}</span>
    </div>
    {count && (
      <span className="text-xs font-medium px-1.5 py-0.5 rounded-full bg-black/40 border border-white/5">
        {count}
      </span>
    )}
  </div>
);

const LabelItem = ({ color, label }: any) => (
  <div className="flex items-center gap-3 px-3 py-1.5 rounded-md cursor-pointer text-white/60 hover:text-white hover:bg-white/5 transition-colors">
    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
    <span className="text-sm font-medium">{label}</span>
  </div>
);

const MessageItem = ({ sender, subject, preview, time, unread, active }: any) => (
  <div className={`p-4 border-b border-white/5 cursor-pointer transition-colors ${active ? 'bg-white/10' : 'hover:bg-white/5'} ${unread ? 'bg-white/[0.02]' : ''}`}>
    <div className="flex justify-between items-baseline mb-1">
      <div className={`text-sm ${unread ? 'font-semibold text-white' : 'font-medium text-white/80'}`}>
        {sender}
      </div>
      <div className={`text-xs ${unread ? 'font-medium text-brand' : 'text-white/40'}`}>
        {time}
      </div>
    </div>
    <div className={`text-sm mb-1 ${unread ? 'font-medium text-white/90' : 'text-white/70'}`}>
      {subject}
    </div>
    <div className="text-xs text-white/50 truncate">
      {preview}
    </div>
  </div>
);

const ToolbarBtn = ({ icon }: any) => (
  <button className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-white/10 text-white/70 hover:text-white transition-colors">
    {icon}
  </button>
);
