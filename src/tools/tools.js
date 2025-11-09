export const vaihdaPaikkaa = (lista, i, j) => {
  ;[lista[i], lista[j]] = [lista[j], lista[i]]
}

export const sekoita = lista => {
  let uusi = [...lista]
  for (let i = uusi.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1))
    vaihdaPaikkaa(uusi, i, j)
  }
  return uusi
}

export const ekaKirjainIsolla = str => str[0].toUpperCase() + str.substring(1)

export const kopioi = str =>
  navigator.clipboard.write([
    new ClipboardItem({
      'text/plain': new Blob([str], { type: 'text/plain' }),
    }),
  ])
