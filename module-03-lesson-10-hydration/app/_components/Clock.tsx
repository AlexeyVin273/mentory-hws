'use client';

import { useEffect, useState } from 'react'

export function Clock() {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      setTime(new Date().toLocaleTimeString())
    })

    return () => cancelAnimationFrame(frameId)
  }, [])

  return <p>{time === null ? '--:--:--' : `Браузер: ${time}`}</p>
}
