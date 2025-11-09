import React, { useState } from 'react'

export const useTila = alku => {
  const [tila, setTila] = useState(alku)
  return {
    get: () => tila,
    set: uusiTila => setTila(uusiTila),
  }
}

export const Tila = ({ tila, nykyinen, component: Comp, ...props }) => {
  return nykyinen.get().split('.')[0] === tila ? (
    <Comp {...props} tila={nykyinen} />
  ) : null
}

export const Linkki = ({
  kohde,
  tila,
  children,
  style = {},
  className = '',
  id = '',
}) => {
  return (
    <button
      onClick={() => tila.set(kohde)}
      style={style}
      className={`linkki ${className}`}
      id={id}
    >
      {children}
    </button>
  )
}

export const uudelleenOhjaa = (tila, uusi) => tila.set(uusi)
