'use client'

import { useSyncExternalStore } from "react";

const STORAGE_KEY = 'favorite'
const FAVORITES_EVENT = 'favorites-change'

const getFavoriteIds = (): string[] => {
  const value = localStorage.getItem(STORAGE_KEY) || ''
  return value.split(',').filter(Boolean)
}

const saveToStorage = (id: string) => {
  const ids = getFavoriteIds()
  if (!ids.includes(id))
    ids.push(id)
  localStorage.setItem(STORAGE_KEY, ids.join(','))
  window.dispatchEvent(new Event(FAVORITES_EVENT))
}

const removeFromStorage = (id: string) => {
  const ids = getFavoriteIds().filter(item => item !== id)
  localStorage.setItem(STORAGE_KEY, ids.join(','))
  window.dispatchEvent(new Event(FAVORITES_EVENT))
}

const hasInStorage = (id: string) => {
  return getFavoriteIds().includes(id)
}

const subscribe = (callback: () => void) => {
  window.addEventListener(FAVORITES_EVENT, callback)

  return () => {
    window.removeEventListener(FAVORITES_EVENT, callback)
  }
}

const FavoriteButton = ({ id, title }: { id: string, title: string }) => {
  const favorite = useSyncExternalStore(
    subscribe,
    () => hasInStorage(id),
    () => false
  )

  const style = {
    width: 'fit-content',
    padding: '8px 20px',
    border: '1px solid black',
    backgroundColor: '#dddddd',
    color: '#171717',
    cursor: 'pointer'
  }

  const handleFavoriteClick = () => {
    if (favorite) {
      removeFromStorage(id)
    } else {
      saveToStorage(id)
    }
  }

  return (
    <button type="button" onClick={handleFavoriteClick} style={style}>
      {
        favorite
          ? `Убрать ${title} из избранного`
          : `Добавить ${title} в избранное`
      }
    </button>
  );
}

export default FavoriteButton;
