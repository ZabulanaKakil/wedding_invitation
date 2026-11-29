import { useCallback, useEffect, useState } from 'react'
import { content } from '../content'

const VIEWS_URL = 'https://badge-visitor-count.vercel.app/api/hit/tanvir-tasnia-wedding'
const LIKES_HIT_URL = 'https://badge-visitor-count.vercel.app/api/hit/tanvir-tasnia-wedding-likes'
const LIKES_BADGE_URL = 'https://badge-visitor-count.vercel.app/api/badge/tanvir-tasnia-wedding-likes'
const LIKED_KEY = 'wedding-liked'
const LIKE_SENT_KEY = 'wedding-like-sent'
const BASE_LOVES = 20

function readFlag(key: string) {
  try {
    return localStorage.getItem(key) === '1'
  } catch {
    return false
  }
}

function writeFlag(key: string, value: boolean) {
  try {
    localStorage.setItem(key, value ? '1' : '0')
  } catch {
    /* storage unavailable */
  }
}

async function readHit(url: string): Promise<number | null> {
  const response = await fetch(`${url}?t=${Date.now()}`, { cache: 'no-store' })
  if (!response.ok) return null
  const data = (await response.json()) as { success?: boolean; value?: number }
  return data.success && Number.isFinite(data.value) ? data.value! : null
}

async function readLikeTotal(): Promise<number | null> {
  const shield = `https://img.shields.io/endpoint?url=${encodeURIComponent(LIKES_BADGE_URL)}`
  const response = await fetch(shield, { cache: 'no-store' })
  if (!response.ok) return null
  const svg = await response.text()
  const match = svg.match(/aria-label="[^"]*:\s*(\d+)"/)
  return match ? Number(match[1]) : null
}

function Eye() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function Heart() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" className="invite-rail-heart" aria-hidden="true">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  )
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

function Bag() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d="M6 8h12l-1 13H7L6 8z" />
      <path d="M9 8V7a3 3 0 0 1 6 0v1" />
    </svg>
  )
}

type InviteRailProps = {
  onCart: () => void
}

export function InviteRail({ onCart }: InviteRailProps) {
  const [views, setViews] = useState<number | null>(null)
  const [viewsFailed, setViewsFailed] = useState(false)
  const [likes, setLikes] = useState<number | null>(null)
  const [liked, setLiked] = useState(() => readFlag(LIKED_KEY))
  const [likeSent, setLikeSent] = useState(() => readFlag(LIKE_SENT_KEY))

  useEffect(() => {
    let cancelled = false
    readHit(VIEWS_URL)
      .then((value) => {
        if (cancelled) return
        if (value === null) setViewsFailed(true)
        else setViews(value)
      })
      .catch(() => {
        if (!cancelled) setViewsFailed(true)
      })
    readLikeTotal()
      .then((value) => {
        if (!cancelled && value !== null) setLikes(value)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  const shownLikes = BASE_LOVES + (likes ?? 0) - (likeSent && !liked ? 1 : 0)

  const toggleLike = useCallback(async () => {
    if (liked) {
      setLiked(false)
      writeFlag(LIKED_KEY, false)
      return
    }

    setLiked(true)
    writeFlag(LIKED_KEY, true)
    if (likeSent) return

    try {
      const value = await readHit(LIKES_HIT_URL)
      if (value !== null) setLikes(value)
      setLikeSent(true)
      writeFlag(LIKE_SENT_KEY, true)
    } catch {
      setLiked(false)
      writeFlag(LIKED_KEY, false)
    }
  }, [liked, likeSent])

  return (
    <aside className="invite-rail" aria-label="Invitation actions">
      <div className="invite-rail-item">
        <span
          className="invite-rail-hit"
          aria-label={views === null ? (viewsFailed ? 'Visits' : 'Visits loading') : `${views} visits`}
        >
          <Eye />
        </span>
        {!viewsFailed && <span className="invite-rail-count">{views === null ? '…' : views}</span>}
      </div>

      <div className="invite-rail-item">
        <button
          type="button"
          className={liked ? 'invite-rail-hit invite-rail-like invite-rail-like--on' : 'invite-rail-hit invite-rail-like'}
          aria-pressed={liked}
          aria-label={liked ? 'Remove like' : 'Like this invitation'}
          onClick={() => void toggleLike()}
        >
          <Heart />
        </button>
        <span className="invite-rail-count">{shownLikes}</span>
      </div>

      <div className="invite-rail-item">
        <button
          type="button"
          className="invite-rail-hit"
          aria-label="I accept and I am coming"
          onClick={() => window.open(content.rsvp.formUrl, '_blank', 'noopener,noreferrer')}
        >
          <Check />
        </button>
        <span className="invite-rail-count">Accept</span>
      </div>

      <div className="invite-rail-item">
        <button
          type="button"
          className="invite-rail-hit"
          aria-label="Buy this idea"
          onClick={onCart}
        >
          <Bag />
        </button>
        <span className="invite-rail-count">Cart</span>
      </div>
    </aside>
  )
}
