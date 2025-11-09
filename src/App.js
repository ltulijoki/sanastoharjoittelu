import React, { useState, useEffect } from 'react'
import Alku from './components/Alku'
import Valikko from './components/Valikko'
import { Tila, useTila } from './tools/Tila'
import Sanastonvalinta from './components/Sanastonvalinta'
import Harjoittele from './components/Harjoittele'
import Muokkaa from './components/Muokkaa'
import Uusi from './components/Uusi'

const App = () => {
  const tila = useTila('alku')
  const [sanastot, setSanastot] = useState([])

  useEffect(() => {
    if ('sanastot' in localStorage)
      setSanastot(JSON.parse(localStorage.sanastot))
  }, [])

  useEffect(() => {
    localStorage.sanastot = JSON.stringify(sanastot)
  }, [sanastot])

  const muokkaaSanastoa = (nimi, uusi) =>
    setSanastot(sanastot.map(s => (s.nimi === nimi ? uusi : s)))

  const poistaSanasto = nimi =>
    setSanastot(sanastot.filter(s => s.nimi !== nimi))

  const lisaaSanasto = uusi => {
    if (sanastot.find(s => s.nimi === uusi.nimi))
      alert(`Sanasto nimellä ${uusi.nimi} on jo olemassa`)
    else setSanastot(sanastot.concat(uusi))
  }

  return (
    <div style={{ minHeight: '100vh', minWidth: '100vw' }}>
      <Valikko tila={tila} />
      <Tila tila="alku" nykyinen={tila} component={Alku} />
      <Tila
        tila="sanastonvalinta"
        nykyinen={tila}
        component={Sanastonvalinta}
        sanastot={sanastot}
      />
      <Tila
        tila="harjoittele"
        nykyinen={tila}
        component={Harjoittele}
        sanastot={sanastot}
      />
      <Tila
        tila="muokkaa"
        nykyinen={tila}
        component={Muokkaa}
        sanastot={sanastot}
        muokkaaSanastoa={muokkaaSanastoa}
        poistaSanasto={poistaSanasto}
      />
      <Tila
        tila="uusi"
        nykyinen={tila}
        component={Uusi}
        lisaaSanasto={lisaaSanasto}
      />
    </div>
  )
}

export default App
