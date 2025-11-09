import React, { useRef, useState } from 'react'

export function useInput(alku = '', validoi = arvo => null) {
  const [arvo, setArvo] = useState(alku)
  const [ref, setRef] = useState()
  return {
    input: { value: arvo, onChange: event => setArvo(event.target.value) },
    get: (virhe = false) => {
      if (!virhe) return arvo
      if (!ref) return arvo
      const virheilmoitus = validoi(arvo)
      if (!virheilmoitus) return arvo
      ref.current.setCustomValidity(virheilmoitus)
      ref.current.reportValidity()
      return false
    },
    nollaa: function () {
      const vanha = this.get(true)
      if (vanha === false) return false
      setArvo('')
      return vanha
    },
    setRef: ref => setRef(ref),
  }
}

export const Input = ({ tila, onEnterPress = () => {}, ...props }) => {
  const ref = useRef()
  tila.setRef(ref)
  return (
    <div className="input">
      <nobr>
        <input
          {...props}
          {...tila.input}
          onKeyDown={event => {
            if (event.key === 'Enter') {
              event.preventDefault()
              onEnterPress()
            }
          }}
          ref={ref}
        />
        <button
          onClick={() => (ref.current.value += 'ß')}
          style={{
            position: 'relative',
            right: 5,
            height: '100%',
            fontWeight: 'bold',
            fontSize: '1.5em',
            width: 'min-content',
          }}
          tabIndex="100"
        >
          ß
        </button>
      </nobr>
    </div>
  )
}

export const required = virheilmoitus => arvo =>
  arvo.length === 0 ? virheilmoitus : null
