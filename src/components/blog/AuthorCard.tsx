import Image from "next/image"
import { AUTHORS } from "@/lib/authors"

export default function AuthorCard({
  authorId,
  locale = "th",
}: {
  authorId: string
  locale?: "th" | "en" | "lo"
}) {
  const author = AUTHORS[authorId]
  if (!author) return null

  const name = locale === "th" ? author.name : author.nameEn
  const role = locale === "th" ? author.role : author.roleEn
  const bio  = locale === "th" ? author.bio  : author.bioEn

  return (
    <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-5 flex gap-4">
      
      {/* Avatar */}
      <div className="shrink-0">
        <Image
          src={author.avatar}
          alt={name}
          width={56}
          height={56}
          className="w-14 h-14 rounded-full border border-white/10 object-cover"
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <span className="text-sm font-bold text-white">{name}</span>
          <span className="text-[10px] text-blue-300 bg-blue-500/10 
                           border border-blue-500/20 px-2 py-0.5 rounded-full">
            {role}
          </span>
        </div>
        <p className="text-xs text-white/50 leading-relaxed mb-3">{bio}</p>

        {/* Expertise tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {author.expertise.map((tag) => (
            <span key={tag} className="text-[10px] text-white/40 
                                       bg-white/5 border border-white/8 
                                       px-2 py-0.5 rounded-lg">
              {tag}
            </span>
          ))}
        </div>

        {/* Social */}
        {author.social.twitter && (
          <a
            href={author.social.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[11px] 
                       text-white/40 hover:text-blue-400 transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/>
            </svg>
            @siamdex
          </a>
        )}
      </div>
    </div>
  )
}