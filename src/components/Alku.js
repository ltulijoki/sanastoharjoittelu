import React from 'react'
import { Linkki } from '../tools/Tila'

const Alku = ({ tila }) => {
  return (
    <div style={{ height: '90%', width: '100%', overflow: 'hidden' }}>
      <h1>Sanastoharjoittelu</h1>
      <div className="laatikot">
        <div
          className="laatikko"
          style={{ color: 'white', backgroundColor: 'blue' }}
        >
          <Linkki kohde="sanastonvalinta.harjoittele" tila={tila}>
            <h2>Harjoittele sanastoja</h2>
            <div
              className="nappi"
              style={{ color: 'white', backgroundColor: 'red' }}
            >
              Harjoittele
            </div>
          </Linkki>
        </div>
        <div
          className="laatikko"
          style={{ color: 'white', backgroundColor: 'green' }}
        >
          <Linkki kohde="sanastonvalinta.muokkaa" tila={tila}>
            <h2>Muokkaa sanastoja</h2>
            <div
              className="nappi"
              style={{ color: 'white', backgroundColor: 'blue' }}
            >
              Muokkaa
            </div>
          </Linkki>
        </div>
        <div
          className="laatikko"
          style={{ color: 'black', backgroundColor: 'red' }}
        >
          <Linkki kohde="uusi" tila={tila}>
            <h2>Uusi sanasto</h2>
            <div
              className="nappi"
              style={{ color: 'white', backgroundColor: 'green' }}
            >
              Luo
            </div>
          </Linkki>
        </div>
      </div>
    </div>
  )
}

export default Alku
