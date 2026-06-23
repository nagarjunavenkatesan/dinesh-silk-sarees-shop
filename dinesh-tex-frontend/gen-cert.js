const { generateKeyPairSync, createSign, createHash } = require('crypto')
const fs = require('fs')
const path = require('path')

const certsDir = path.join(__dirname, 'certs')
fs.mkdirSync(certsDir, { recursive: true })

const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048, publicKeyEncoding: { type: 'spki', format: 'pem' }, privateKeyEncoding: { type: 'pkcs8', format: 'pem' } })

function toHex(str) { return Buffer.from(str).toString('hex') }
function intToHex(n) { const hex = n.toString(16); return hex.length % 2 ? '0' + hex : hex }
function derEncode(oid, value) {
  const oidHex = '06' + intToHex(oid.length / 2) + oid
  const valHex = '04' + intToHex(value.length / 2) + value
  return '30' + intToHex((oidHex + valHex).length / 2) + oidHex + valHex
}
function derInteger(n) { const hex = intToHex(n); return '02' + intToHex(hex.length / 2) + hex }
function derSequence(content) { return '30' + intToHex(content.length / 2) + content }
function derSet(content) { return '31' + intToHex(content.length / 2) + content }
function derBitString(content) { return '03' + intToHex(content.length / 2 + 1) + '00' + content }
function derExplicit(tag, content) { return 'a' + tag.toString(16) + intToHex(content.length / 2) + content }

function makeCert() {
  const now = Math.floor(Date.now() / 1000)
  const year = 365 * 24 * 60 * 60
  const serial = '01'
  const notBefore = now - 3600
  const notAfter = now + year

  const pubKeyRaw = publicKey.replace(/-----.*-----/g, '').replace(/\s/g, '')
  const pubKeyDer = derBitString(Buffer.from(pubKeyRaw, 'base64').toString('hex'))

  const issuer = derSequence(derSet(derSequence(derEncode('550403', toHex('localhost')))))
  const subject = derSequence(derSet(derSequence(derEncode('550403', toHex('localhost')))))

  const validity = derSequence(
    derEncode('170d', toHex(new Date(notBefore * 1000).toISOString().replace(/[-:T.Z]/g, '').slice(0, 13) + '0000Z'.slice(0, 7))) +
    derEncode('170d', toHex(new Date(notAfter * 1000).toISOString().replace(/[-:T.Z]/g, '').slice(0, 13) + '0000Z'.slice(0, 7)))
  )

  const san = derExplicit(0, derSequence(
    derEncode('8207', toHex('localhost')) +
    derEncode('8704', toHex('7f000001'))
  ))

  const tb = derSequence(
    derInteger(0) +
    derSequence([derEncode('550406', toHex('0108'))]) +
    derSequence([derEncode('550403', toHex('localhost'))]) +
    validity +
    subject +
    derSequence([
      derSequence([derEncode('550406', toHex('0108'))]),
      derSequence([derEncode('550403', toHex('localhost'))])
    ]) +
    pubKeyDer +
    san
  )

  const sign = createSign('SHA256')
  sign.update(Buffer.from(tb, 'hex'))
  const sig = sign.sign(privateKey).toString('hex')

  const cert = derSequence(tb + '31' + '00' + derBitString(sig))

  return Buffer.from(cert, 'hex')
}

const certDer = makeCert()
const certPem = '-----BEGIN CERTIFICATE-----\n' + certDer.toString('base64').match(/.{1,64}/g).join('\n') + '\n-----END CERTIFICATE-----\n'

fs.writeFileSync(path.join(certsDir, 'cert.pem'), certPem)
fs.writeFileSync(path.join(certsDir, 'key.pem'), privateKey)
console.log('SSL certs created in certs/')
