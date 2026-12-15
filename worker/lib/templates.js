// Testi delle email (italiano). Tutto ciò che arriva dal cliente è escapato nell'HTML.
import { escapeHtml as h } from './email.js'

const eur = (cents) => new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(cents / 100)

const itemsText = (items) => items.map((i) => `- ${i.qty} × ${i.productName}${i.sizeLabel ? ` (${i.sizeLabel})` : ''} — ${eur(i.unitPriceCents * i.qty)}`).join('\n')
const itemsHtml = (items) =>
  `<table style="border-collapse:collapse;width:100%">${items
    .map(
      (i) =>
        `<tr><td style="padding:6px 0;border-bottom:1px solid #e5e5e5">${i.qty} × ${h(i.productName)}${i.sizeLabel ? ` <span style="color:#777">(${h(i.sizeLabel)})</span>` : ''}</td><td style="padding:6px 0;border-bottom:1px solid #e5e5e5;text-align:right">${eur(i.unitPriceCents * i.qty)}</td></tr>`,
    )
    .join('')}</table>`

const wrap = (body) => `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#1a1a1a;line-height:1.5">${body}</div>`

export function customerOrderEmail(order, company) {
  const subject = `Abbiamo ricevuto il tuo ordine ${order.id} — ${company.name}`
  const text = `Ciao ${order.customerName},\n\ngrazie per il tuo ordine! Lo abbiamo ricevuto e ti ricontatteremo per confermare disponibilità, ritiro o consegna e modalità di pagamento. Non hai pagato nulla online.\n\nCodice ordine: ${order.id}\n\n${itemsText(order.items)}\n\nTotale: ${eur(order.totalCents)}\n${order.notes ? `\nLe tue note: ${order.notes}\n` : ''}\nPer qualsiasi dubbio rispondi a questa email o scrivici a ${company.email}.\n\n${company.name}`
  const html = wrap(
    `<h2 style="margin:0 0 8px">Grazie per il tuo ordine, ${h(order.customerName)}!</h2><p>Lo abbiamo ricevuto e ti ricontatteremo per confermare disponibilità, ritiro o consegna e modalità di pagamento. <strong>Non hai pagato nulla online.</strong></p><p>Codice ordine: <strong>${h(order.id)}</strong></p>${itemsHtml(order.items)}<p style="text-align:right;font-size:18px"><strong>Totale: ${eur(order.totalCents)}</strong></p>${order.notes ? `<p><em>Le tue note: ${h(order.notes)}</em></p>` : ''}<p>Per qualsiasi dubbio rispondi a questa email o scrivici a ${h(company.email)}.</p><p>${h(company.name)}</p>`,
  )
  return { subject, text, html }
}

export function ownerOrderEmail(order, adminUrl) {
  const subject = `Nuovo ordine ${order.id} — ${order.customerName} (${eur(order.totalCents)})`
  const contact = `${order.customerName}\n${order.customerEmail}${order.customerPhone ? `\n${order.customerPhone}` : ''}`
  const text = `Nuovo ordine ${order.id}\n\nCliente:\n${contact}\n\n${itemsText(order.items)}\n\nTotale: ${eur(order.totalCents)}\n${order.notes ? `\nNote del cliente: ${order.notes}\n` : ''}\nGestisci l'ordine: ${adminUrl}`
  const html = wrap(
    `<h2 style="margin:0 0 8px">Nuovo ordine ${h(order.id)}</h2><p><strong>${h(order.customerName)}</strong><br>${h(order.customerEmail)}${order.customerPhone ? `<br>${h(order.customerPhone)}` : ''}</p>${itemsHtml(order.items)}<p style="text-align:right;font-size:18px"><strong>Totale: ${eur(order.totalCents)}</strong></p>${order.notes ? `<p><em>Note del cliente: ${h(order.notes)}</em></p>` : ''}<p><a href="${h(adminUrl)}">Gestisci l'ordine</a></p>`,
  )
  return { subject, text, html }
}

export function magicLinkEmail(link, company) {
  const subject = `Accedi all'area titolare — ${company.name}`
  const text = `Per accedere all'area titolare apri questo link entro 15 minuti (vale una sola volta):\n\n${link}\n\nSe non l'hai richiesto tu, ignora questa email.`
  const html = wrap(
    `<h2 style="margin:0 0 8px">Accedi all'area titolare</h2><p>Questo link vale 15 minuti e si può usare una sola volta.</p><p><a href="${h(link)}" style="display:inline-block;background:#1a1a1a;color:#fff;padding:12px 20px;border-radius:999px;text-decoration:none">Accedi</a></p><p style="color:#777;font-size:13px">Se non l'hai richiesto tu, ignora questa email.</p>`,
  )
  return { subject, text, html }
}
