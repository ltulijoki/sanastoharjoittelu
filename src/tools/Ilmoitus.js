import React, { useState } from 'react'

export const useIlmoitus = () => {
  const [arvo, setArvo] = useState(null)
  return {
    get: () => arvo,
    set: uusi => {
      setArvo(uusi)
      setTimeout(() => setArvo(null), 5000)
    },
  }
}

export const Ilmoitus = ({ tila, absolute }) => {
  const style = absolute ? { position: 'fixed', top: '10vh' } : {}
  if (tila.get())
    return (
      <div className={`ilmoitus ${tila.get().vari}`} style={style}>
        {tila.get().teksti}
      </div>
    )
  else return null
}
