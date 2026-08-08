
import QRCode from 'qrcode'
let x = await QRCode.toString( 'https://storage.cloud.google.com/triticumarchives/HTML/invoice_1784871599826.html',
  {
    type: 'svg',
    color: {
      dark: '#00F',  // Blue dots
      light: '#0000' // Transparent background
    }
  })
console.log( x )