import React from 'react'
import { Linkki } from '../tools/Tila'

const Valikko = ({ tila }) => {
  return (
    <nav>
      <Linkki kohde="alku" tila={tila}>
        <h1>Sanastoharjoittelu</h1>
      </Linkki>
      <Linkki kohde="sanastonvalinta.harjoittele" tila={tila}>
        Harjoittele
      </Linkki>
      <Linkki kohde="sanastonvalinta.muokkaa" tila={tila}>
        Muokkaa
      </Linkki>
      <Linkki kohde="uusi" tila={tila}>
        Uusi
      </Linkki>
    </nav>
  )
}

export default Valikko
