"use client";

export default function ContactForm() {
  return (
    <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
      <h2
        className="text-2xl text-[#3a3a3a] mb-2"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        Send a Message
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs tracking-widest uppercase text-[#7a6e6e]">Name</label>
          <input
            type="text"
            placeholder="Your name"
            className="px-4 py-2.5 rounded-lg border border-[#F4B8C1] bg-white text-sm text-[#3a3a3a] placeholder:text-[#7a6e6e]/50 focus:outline-none focus:border-[#C9A84C] transition-colors"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs tracking-widest uppercase text-[#7a6e6e]">Email</label>
          <input
            type="email"
            placeholder="your@email.com"
            className="px-4 py-2.5 rounded-lg border border-[#F4B8C1] bg-white text-sm text-[#3a3a3a] placeholder:text-[#7a6e6e]/50 focus:outline-none focus:border-[#C9A84C] transition-colors"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs tracking-widest uppercase text-[#7a6e6e]">Message</label>
        <textarea
          rows={5}
          placeholder="What's on your mind?"
          className="px-4 py-2.5 rounded-lg border border-[#F4B8C1] bg-white text-sm text-[#3a3a3a] placeholder:text-[#7a6e6e]/50 focus:outline-none focus:border-[#C9A84C] transition-colors resize-none"
        />
      </div>

      <button
        type="submit"
        className="self-start px-8 py-3 bg-[#C9A84C] text-white text-xs tracking-widest uppercase font-bold rounded-full hover:bg-[#a8892e] transition-colors duration-200"
      >
        Send Message
      </button>
    </form>
  );
}
