import markup from './support.html?raw'
import avatar from './assets/author-avatar.webp'
import alipay5 from './assets/alipay-5.png'
import alipay15 from './assets/alipay-15.png'
import alipay30 from './assets/alipay-30.png'
import wechat5 from './assets/wechat-5.png'
import wechat15 from './assets/wechat-15.png'
import wechat30 from './assets/wechat-30.png'

const methods = {
  alipay: { label: '支付宝', codes: { 5: alipay5, 15: alipay15, 30: alipay30 } },
  wechat: { label: '微信支付', codes: { 5: wechat5, 15: wechat15, 30: wechat30 } },
}

export function createSupport() {
  const template = document.createElement('template')
  template.innerHTML = markup
  const [letter, menu, payment] = template.content.children
  letter.querySelector('img').src = avatar
  const title = payment.querySelector('h2')
  const emptyCode = payment.querySelector('.support-qr')
  const instructions = payment.querySelector('.support-scan')
  const save = payment.querySelector('.support-save')
  const selectors = payment.querySelectorAll('[data-method]')
  let code = emptyCode
  let amount
  let trigger

  function selectMethod(method) {
    const { label, codes } = methods[method]
    for (const button of selectors) {
      button.setAttribute('aria-pressed', String(button.dataset.method === method))
    }
    const source = codes[amount]
    const nextCode = emptyCode.cloneNode()
    nextCode.alt = `小马鹿的 ${label} ¥${amount} 收款码`
    nextCode.src = source
    // A pending image request must never leave a previous QR code visible.
    code.replaceWith(nextCode)
    code = nextCode
    save.href = source
    save.download = `小马鹿-${label}-${amount}元.png`
    instructions.textContent = `使用${label}扫码，或保存图片后在 App 中识别。`
  }

  for (const button of selectors) {
    button.addEventListener('click', () => selectMethod(button.dataset.method))
  }
  for (const button of menu.querySelectorAll('[data-amount]')) {
    button.addEventListener('click', () => {
      trigger = button
      amount = button.dataset.amount
      title.textContent = `${button.children[1].textContent} · ¥${amount}`
      selectMethod('alipay')
      payment.showModal()
    })
  }
  payment.addEventListener('close', () => trigger?.focus({ preventScroll: true }))
  return { letter, menu, payment }
}
