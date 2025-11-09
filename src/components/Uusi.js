import React from 'react'
import { Input, required, useInput } from '../tools/Input'
import { uudelleenOhjaa } from '../tools/Tila'

const Uusi = ({ tila, lisaaSanasto }) => {
  const nimiInput = useInput('', required('Syötä sanaston nimi!'))
  const kieliInput = useInput('', required('Syötä kieli!'))
  const koodiInput = useInput('', arvo => {
    try {
      JSON.parse(arvo)
      return null
    } catch (e) {
      return 'Koodi on virheellinen'
    }
  })

  const lisaaTyhja = () => {
    const nimi = nimiInput.nollaa()
    const kieli = kieliInput.nollaa()
    if (!nimi || !kieli) return
    lisaaSanasto({
      nimi,
      kieli,
      sanat: [],
    })
    uudelleenOhjaa(tila, `muokkaa.${nimi}`)
  }

  const lisaa = () => {
    const koodi = koodiInput.nollaa()
    if (!koodi) return
    const obj = JSON.parse(koodi)
    lisaaSanasto(obj)
    uudelleenOhjaa(tila, `muokkaa.${obj.nimi}`)
  }

  return (
    <div>
      <h1 style={{ textAlign: 'center' }}>Uusi sanasto</h1>
      <div className="laatikot">
        <div
          className="laatikko"
          style={{ backgroundColor: 'red', color: 'black', padding: 25 }}
        >
          <h2>Tyhjä sanasto</h2>
          Sanaston nimi:
          <Input tila={nimiInput} onEnterPress={lisaaTyhja} />
          Sanaston kieli:
          <Input tila={kieliInput} onEnterPress={lisaaTyhja} />
          <button
            className="nappi"
            style={{ color: 'black', backgroundColor: 'green' }}
            onClick={lisaaTyhja}
          >
            Lisää
          </button>
        </div>
        <div
          className="laatikko"
          style={{ backgroundColor: 'green', color: 'black', padding: 25 }}
        >
          <h2>Sanat valmiina</h2>
          Liitä tähän sanaston muokkauksesta saatu koodi:
          <Input tila={koodiInput} onEnterPress={lisaa} />
          <button
            className="nappi"
            style={{ color: 'black', backgroundColor: 'red' }}
            onClick={lisaa}
          >
            Lisää
          </button>
        </div>
      </div>
    </div>
  )
}

export default Uusi
