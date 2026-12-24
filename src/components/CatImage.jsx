import { useEffect, useRef, useState } from 'react'

const FALLBACK_SVG = (
  <svg
    viewBox="0 0 200 200"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="w-36 h-36 sm:w-40 sm:h-40 mx-auto"
  >
    <circle cx="100" cy="100" r="92" fill="#ffe8d6" />
    <path d="M55 75 L65 30 L95 60 Z" fill="#f5a97f" />
    <path d="M145 75 L135 30 L105 60 Z" fill="#f5a97f" />
    <circle cx="100" cy="105" r="55" fill="#ffd9c2" />
    <circle cx="78" cy="98" r="7" fill="#4a3f3a" />
    <circle cx="122" cy="98" r="7" fill="#4a3f3a" />
    <path
      d="M92 118 Q100 126 108 118"
      stroke="#4a3f3a"
      strokeWidth="4"
      fill="none"
      strokeLinecap="round"
    />
    <path d="M100 110 L96 116 L104 116 Z" fill="#f5a97f" />
    <path
      d="M45 108 L70 112 M45 122 L70 118"
      stroke="#4a3f3a"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M155 108 L130 112 M155 122 L130 118"
      stroke="#4a3f3a"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
)

function fetchWithTimeout(url, timeout = 7000) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('timeout')), timeout)
    fetch(url, { mode: 'cors', cache: 'no-store' })
      .then((res) => {
        clearTimeout(timer)
        resolve(res)
      })
      .catch((err) => {
        clearTimeout(timer)
        reject(err)
      })
  })
}

export default function CatImage() {
  const [src, setSrc] = useState(null)
  const [failed, setFailed] = useState(false)
  const cancelRef = useRef(false)

  useEffect(() => {
    cancelRef.current = false

    const tryLoad = (url) =>
      new Promise((resolve, reject) => {
        const img = new Image()
        img.referrerPolicy = 'no-referrer'
        img.onload = () => resolve(url)
        img.onerror = () => reject(new Error('img load failed'))
        img.src = url
      })

    const run = async () => {
      // 1. Cataas (отдаёт случайного котика)
      try {
        const url = `https://cataas.com/cat?width=900&height=600&t=${Date.now()}`
        const ok = await tryLoad(url)
        if (!cancelRef.current) setSrc(ok)
        return
      } catch {
        // fallthrough
      }

      // 2. TheCatAPI (без category_ids — он числовой)
      try {
        const res = await fetchWithTimeout(
          'https://api.thecatapi.com/v1/images/search?limit=1&mime_types=jpg,png',
          7000
        )
        if (!res.ok) throw new Error('TheCatAPI status ' + res.status)
        const data = await res.json()
        const url = data && data[0] && data[0].url
        if (!url) throw new Error('no url')
        const ok = await tryLoad(url)
        if (!cancelRef.current) setSrc(ok)
        return
      } catch {
        // fallthrough
      }

      if (!cancelRef.current) setFailed(true)
    }

    run()
    return () => {
      cancelRef.current = true
    }
  }, [])

  return (
    <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-peach to-lavender dark:from-peach-dark/30 dark:to-lavender-dark/30 flex items-center justify-center p-2.5 mb-5 shadow-soft">
      {src && !failed ? (
        <img
          src={src}
          alt="Случайный милый котик"
          referrerPolicy="no-referrer"
          className="w-full h-auto max-h-[60vh] object-contain block rounded-2xl bg-white/40 animate-imageSoftIn"
        />
      ) : (
        <div className="w-full py-6 px-4 text-center text-ink/80 dark:text-cream/80 font-bold">
          {FALLBACK_SVG}
          <p className="mt-2 text-sm">
            Котик спрятался за угол, но он точно милый 🐱
          </p>
        </div>
      )}
    </div>
  )
}
