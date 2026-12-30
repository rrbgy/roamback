import { QRCodeSVG } from 'qrcode.react'

function Flyer() {
  return (
    <div>
      <p>Scan to report a sighting</p>
      <div className="qr">
        <QRCodeSVG value={window.location.href} size={220} />
      </div>
      <p><button className="no-print" onClick={() => window.print()}>Print flyer</button></p>
    </div>
  )
}

export default Flyer