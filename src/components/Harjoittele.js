import React, { useState } from 'react'
import { ekaKirjainIsolla, sekoita } from '../tools/tools'
import { Input, useInput } from '../tools/Input'
import { Linkki } from '../tools/Tila'
import { Ilmoitus, useIlmoitus } from '../tools/Ilmoitus'

const Harjoittele = ({ tila, sanastot }) => {
  const nimi = tila.get().split('.')[1]
  const sanasto = sanastot.find(s => s.nimi === nimi)
  const [sanat, setSanat] = useState(
    sekoita(sanasto.sanat).map(s => ({ ...s, oikein: null }))
  )
  const [pituus, setPituus] = useState(sanat.length)
  const [i, setI] = useState(-1)
  const [suunta, setSuunta] = useState()
  const [yritykset, setYritykset] = useState(1)
  const kentta = useInput()
  const ilmoitus = useIlmoitus()

  const vaarin = () => sanat.filter(s => s.oikein === false)
  const vastaamattomat = () => sanat.filter(s => s.oikein === null)

  const aloita = s => {
    setSuunta(s)
    setI(0)
  }

  const ok = vastaus => {
    const kysymys = vastaamattomat()[0]
    const vastattu = kentta.nollaa()
    const oikein =
      vastaus.trim().toLowerCase() === vastattu.trim().toLowerCase()
    const uusi = { ...kysymys, oikein }
    console.log(kysymys)
    setSanat(sanat.map(s => (s === kysymys ? uusi : s)))

    setI(i + 1)

    ilmoitus.set(
      oikein
        ? {
            teksti: `${ekaKirjainIsolla(vastattu)} oli oikea vastaus!`,
            vari: 'vihrea',
          }
        : {
            teksti: `Valitettavasti ${vastattu} oli väärä vastaus. Oikea vastaus olisi ${vastaus}.`,
            vari: 'punainen',
          }
    )
  }

  const jatka = () => {
    setI(0)
    const uudet = sekoita(
      sanat.map(s =>
        s.oikein ? s : { suomi: s.suomi, toinen: s.toinen, oikein: null }
      )
    )
    setSanat(uudet)
    setPituus(uudet.filter(s => !s.oikein).length)
    setYritykset(yritykset + 1)
  }

  return (
    <div>
      <Ilmoitus tila={ilmoitus} />
      <h1 style={{ textAlign: 'center' }}>
        Harjoittele sanastoa{' '}
        <span style={{ fontVariant: 'small-caps' }}>{nimi}</span>
      </h1>
      {i < 0 && (
        <div className="laatikot">
          <div
            className="laatikko"
            style={{
              backgroundColor: 'green',
              color: 'black',
              width: 'max-content',
              padding: 10,
            }}
          >
            <h2 style={{ fontSize: '2em', textAlign: 'center' }}>
              Aloita harjoittelu
            </h2>
            <button
              className="nappi"
              style={{ backgroundColor: 'red', color: 'black' }}
              onClick={() => aloita('st')}
            >
              suomi-{sanasto.kieli}
            </button>
            <button
              className="nappi"
              style={{ backgroundColor: 'blue', color: 'white' }}
              onClick={() => aloita('ts')}
            >
              {sanasto.kieli}-suomi
            </button>
          </div>
        </div>
      )}
      {i >= 0 && i < pituus && (
        <div className="laatikot">
          <div className="laatikko harjoittele">
            <div style={{ textAlign: 'right', fontSize: '2em' }}>
              {i + 1}/{pituus}
            </div>
            {suunta === 'st' ? (
              <div>
                <h2 style={{ fontSize: '2em' }}>
                  Mikä on {vastaamattomat()[0].suomi} kielellä {sanasto.kieli}?
                </h2>
                <Input
                  tila={kentta}
                  onEnterPress={() => ok(vastaamattomat()[0].toinen)}
                />
              </div>
            ) : (
              <div>
                <h2 style={{ fontSize: '2em' }}>
                  Mikä on {vastaamattomat()[0].toinen} suomeksi?
                </h2>
                <Input
                  tila={kentta}
                  onEnterPress={() => ok(vastaamattomat()[0].suomi)}
                />
              </div>
            )}
          </div>
        </div>
      )}
      {i >= pituus && (
        <div className="laatikot">
          {vaarin().length > 0 ? (
            <div
              className="laatikko"
              style={{
                backgroundColor: 'red',
                color: 'black',
                width: '50%',
                textAlign: 'center',
              }}
            >
              <h2>
                Sait {pituus - vaarin().length}/{pituus} oikein
              </h2>
              <h3 style={{ fontSize: '2em' }}>
                Seuraavat sanat menivät väärin:
              </h3>
              {suunta === 'st' ? (
                <table>
                  <thead>
                    <tr>
                      <th>sana</th>
                      <th>vastaus</th>
                    </tr>
                  </thead>
                  <tbody>
                    {vaarin().map(sana => (
                      <tr key={sana.suomi}>
                        <td>{sana.suomi}</td>
                        <td>{sana.toinen}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <td>sana</td>
                      <td>vastaus</td>
                    </tr>
                  </thead>
                  <tbody>
                    {vaarin().map(sana => (
                      <tr key={sana.suomi}>
                        <td>{sana.toinen}</td>
                        <td>{sana.suomi}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              <button
                className="nappi"
                style={{ backgroundColor: 'green', color: 'black' }}
                onClick={jatka}
              >
                Jatka
              </button>
            </div>
          ) : (
            <div
              className="laatikko"
              style={{
                backgroundColor: 'green',
                color: 'black',
                width: '50%',
                textAlign: 'center',
              }}
            >
              <h2>Kaikki oikein!</h2>
              <p style={{ fontWeight: 'bold' }}>{yritykset} yrityksellä</p>
              <Linkki
                kohde="sanastonvalinta.harjoittele"
                tila={tila}
                className="nappi"
                style={{
                  color: 'black',
                  backgroundColor: 'red',
                  width: 'auto',
                }}
              >
                Valitse toinen sanasto
              </Linkki>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Harjoittele
