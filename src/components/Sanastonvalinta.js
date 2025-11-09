import React, { useState } from 'react'
import { Linkki } from '../tools/Tila'
import { Input, useInput } from '../tools/Input'

const Sanastonvalinta = ({ tila, sanastot }) => {
  const haku = useInput()
  const [kieli, setKieli] = useState('kaikki')
  const [naytaValikko, setNaytaValikko] = useState(window.innerWidth > 1000)

  const filter = () =>
    sanastot
      .filter(s =>
        s.nimi.trim().toLowerCase().includes(haku.get().trim().toLowerCase())
      )
      .filter(s => (kieli === 'kaikki' ? true : s.kieli === kieli))

  return (
    <div>
      <h1 style={{ textAlign: 'center' }}>
        Valitse sanasto ja {tila.get().split('.')[1]}
      </h1>
      <div
        className="laatikko vasen"
        style={{
          backgroundColor: 'green',
          color: 'black',
          textAlign: 'center',
        }}
      >
        <button
          onClick={() => setNaytaValikko(!naytaValikko)}
          className="va1000"
          style={{ fontSize: '2em' }}
        >
          {naytaValikko ? '\u{1F781} Sulje haku' : '\u{1F783} Avaa haku'}
        </button>
        {naytaValikko && (
          <>
            <h2>Hae sanaston nimellä</h2>
            <Input tila={haku} />
            <h2>Valitse kieli</h2>
            <select
              size="10"
              style={{
                overflowY: 'auto',
                backgroundColor: 'rgba(255, 255, 255, 0.5)',
                outline: 0,
              }}
              value={kieli}
              onChange={event => setKieli(event.target.value)}
            >
              <option value="kaikki">Näytä kaikki</option>
              {sanastot
                .map(s => s.kieli)
                .filter((k, i, a) => a.indexOf(k) === i)
                .map(k => (
                  <option key={k}>{k}</option>
                ))}
            </select>
          </>
        )}
      </div>
      <div
        className="laatikot"
        style={{ maxHeight: '80vh', overflowY: 'auto' }}
      >
        {filter().map(sanasto => (
          <div
            className="laatikko"
            style={{
              color: 'white',
              backgroundColor: 'red',
              fontVariant: 'small-caps',
            }}
            key={sanasto.nimi}
          >
            <Linkki
              kohde={`${tila.get().split('.')[1]}.${sanasto.nimi}`}
              tila={tila}
            >
              <h2 style={{ fontSize: '2em', minWidth: '5em' }}>
                {sanasto.nimi}
              </h2>
              <div>{sanasto.kieli}</div>
              <div>
                {sanasto.sanat.length} sana{sanasto.sanat.length !== 1 && 'a'}
              </div>
            </Linkki>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Sanastonvalinta
