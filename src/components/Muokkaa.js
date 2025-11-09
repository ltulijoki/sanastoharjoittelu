import React, { useState } from 'react'
import { Input, required, useInput } from '../tools/Input'
import { uudelleenOhjaa } from '../tools/Tila'
import { Ilmoitus, useIlmoitus } from '../tools/Ilmoitus'
import { kopioi } from '../tools/tools'
import Dialogi from '../tools/Dialogi'

const MuokkausRivi = ({ rivi, poista, ok }) => {
  const suomiInput = useInput(rivi.suomi, required('Syötä sana!'))
  const toinenInput = useInput(rivi.toinen, required('Syötä sana!'))

  const okPainettu = () => ok(suomiInput.get(true), toinenInput.get(true))

  return (
    <tr>
      <td>
        <button onClick={poista}>&#128465;</button>
      </td>
      <td>
        <Input tila={suomiInput} onEnterPress={okPainettu} />
      </td>
      <td>
        <Input tila={toinenInput} onEnterPress={okPainettu} />
      </td>
      <td>
        <button onClick={okPainettu}>
          {(suomiInput.get() !== rivi.suomi ||
            toinenInput.get() !== rivi.toinen) && (
            <span style={{ color: 'red', fontSize: '2em' }}>*</span>
          )}
          &#10004;
        </button>
      </td>
    </tr>
  )
}

const Muokkaa = ({ tila, sanastot, muokkaaSanastoa, poistaSanasto }) => {
  const nimi = tila.get().split('.')[1]
  const sanasto = sanastot.find(s => s.nimi === nimi)
  const ilmoitus = useIlmoitus()
  const nimenMuokkaus = useInput(nimi, arvo => {
    if (arvo.length === 0) return 'Syötä sanaston nimi!'
    if (sanastot.find(s => s.nimi === arvo))
      return `Sanasto nimellä ${arvo} on olemassa!`
    return null
  })
  const kielenVaihto = useInput(sanasto.kieli, required('Syötä kieli!'))
  const suomiInput = useInput('', required('Syötä sana!'))
  const toinenInput = useInput('', required('Syötä sana!'))
  const [naytaPoisto, setNaytaPoisto] = useState(false)

  const vaihdaNimi = () => {
    const uusiNimi = nimenMuokkaus.get(true)
    if (!uusiNimi) return
    muokkaaSanastoa(nimi, { ...sanasto, nimi: uusiNimi })
    uudelleenOhjaa(tila, `muokkaa.${uusiNimi}`)
    ilmoitus.set({ teksti: 'Nimen vaihtaminen onnistui!', vari: 'vihrea' })
  }

  const vaihdaKieli = () => {
    const uusiKieli = kielenVaihto.get(true)
    if (!uusiKieli) return
    muokkaaSanastoa(nimi, { ...sanasto, kieli: uusiKieli })
    ilmoitus.set({ teksti: 'Kielen vaihtaminen onnistui!', vari: 'vihrea' })
  }

  const poistaRivi = i => {
    muokkaaSanastoa(nimi, {
      ...sanasto,
      sanat: sanasto.sanat.filter((_, ind) => ind !== i),
    })
    ilmoitus.set({ teksti: 'Rivi poistettu!', vari: 'vihrea' })
  }

  const muokkaaRivia = (i, suomi, toinen) => {
    if (!suomi || !toinen) return
    muokkaaSanastoa(nimi, {
      ...sanasto,
      sanat: sanasto.sanat.map((s, ind) => (ind === i ? { suomi, toinen } : s)),
    })
    ilmoitus.set({ teksti: 'Sanojen muuttaminen onnistui!', vari: 'vihrea' })
  }

  const lisaaSana = () => {
    const suomi = suomiInput.nollaa()
    const toinen = toinenInput.nollaa()
    if (!suomi || !toinen) return
    muokkaaSanastoa(nimi, {
      ...sanasto,
      sanat: sanasto.sanat.concat({ suomi, toinen }),
    })
    ilmoitus.set({ teksti: 'Sana lisätty!', vari: 'vihrea' })
  }

  const poista = () => {
    poistaSanasto(nimi)
    uudelleenOhjaa(tila, 'sanastonvalinta.muokkaa')
  }

  return (
    <div>
      <Dialogi nakyy={naytaPoisto}>
        <h2>Poista sanasto</h2>
        <p style={{ fontSize: '2em', fontWeight: 'bold' }}>
          Haluatko varmasti poistaa sanaston {nimi}?
        </p>
        <button
          className="nappi"
          style={{
            backgroundColor: 'green',
            color: 'black',
            float: 'left',
          }}
          onClick={() => setNaytaPoisto(false)}
        >
          Peruuta
        </button>
        <button
          className="nappi"
          style={{
            backgroundColor: 'red',
            color: 'black',
            float: 'right',
          }}
          onClick={poista}
        >
          Poista
        </button>
      </Dialogi>
      <Ilmoitus tila={ilmoitus} absolute />
      <h1 style={{ textAlign: 'center' }}>Muokkaa sanastoa {nimi}</h1>
      <div className="laatikot">
        <div
          className="laatikko"
          style={{ color: 'white', backgroundColor: 'blue', padding: 10 }}
        >
          <h2>
            Muokkaa nimeä{' '}
            {nimenMuokkaus.get() !== nimi && (
              <span style={{ color: 'red', backgroundColor: 'blue' }}>*</span>
            )}
          </h2>
          <Input tila={nimenMuokkaus} onEnterPress={vaihdaNimi} />
          <h2>
            Vaihda kieli{' '}
            {kielenVaihto.get() !== sanasto.kieli && (
              <span style={{ color: 'red', backgroundColor: 'blue' }}>*</span>
            )}
          </h2>
          <Input tila={kielenVaihto} onEnterPress={vaihdaKieli} />
        </div>
        <div
          className="laatikko"
          style={{
            color: 'black',
            backgroundColor: 'green',
          }}
        >
          <h2>Muokkaa sanoja</h2>
          <div
            style={{
              maxHeight: '35vh',
              overflowY: 'auto',
              overflowX: 'hidden',
              marginInline: 25,
            }}
          >
            <table className="pieni">
              <thead>
                <tr>
                  <th>Poista</th>
                  <th>suomi</th>
                  <th>{sanasto.kieli}</th>
                  <th>OK</th>
                </tr>
              </thead>
              <tbody>
                {sanasto.sanat.map((s, i) => (
                  <MuokkausRivi
                    rivi={s}
                    poista={() => poistaRivi(i)}
                    ok={(suomi, toinen) => muokkaaRivia(i, suomi, toinen)}
                    key={s.suomi}
                  />
                ))}
              </tbody>
            </table>
          </div>
          <h2>Lisää sana</h2>
          <table className="pieni">
            <thead>
              <tr>
                <th>suomi</th>
                <th>{sanasto.kieli}</th>
                <th>OK</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <Input tila={suomiInput} onEnterPress={lisaaSana} />
                </td>
                <td>
                  <Input tila={toinenInput} onEnterPress={lisaaSana} />
                </td>
                <td>
                  <button onClick={lisaaSana}>&#10004;</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div
          className="laatikko"
          style={{ color: 'black', backgroundColor: 'red' }}
        >
          <h2>Poista sanasto</h2>
          <button
            className="nappi"
            style={{
              color: 'black',
              backgroundColor: 'rgba(255,255,255,0.5)',
              width: 'min-content',
              marginBlock: 0,
            }}
            onClick={() => setNaytaPoisto(true)}
          >
            Poista sanasto
          </button>
          <h2>Jaa</h2>
          <input
            readOnly
            value={JSON.stringify(sanasto)}
            size="10"
            style={{ marginBlock: 10 }}
          />
          <button
            className="nappi"
            onClick={() =>
              kopioi(JSON.stringify(sanasto)).then(() =>
                ilmoitus.set({
                  teksti:
                    'Kopioitu! Liitä se laatikkoon, jossa lukee "Sanat valmiina", uutta sanastoa luodessa',
                  vari: 'vihrea',
                })
              )
            }
            style={{ color: 'black', backgroundColor: 'green', marginBlock: 0 }}
          >
            Kopioi
          </button>
        </div>
      </div>
    </div>
  )
}

export default Muokkaa
