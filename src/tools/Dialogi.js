import React from 'react'

const Dialogi = ({ nakyy, children }) => {
  if (nakyy)
    return (
      <div className="dialogi">
        <div className="laatikko">{children}</div>
      </div>
    )
  else return <div />
}

export default Dialogi
