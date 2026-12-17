import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import ThemeScope from '../theme/ThemeScope.jsx'
import { defaultTheme } from '../theme/index.js'
import { company } from '../data/company.js'
import Logo from '../components/modern/Logo.jsx'
import { container } from '../components/modern/layout.js'

const UPDATED = '17 dicembre 2026'

const owner = `${company.legalName}, ${company.address}, ${company.city} — ${company.vat} — email ${company.email} — PEC ${company.pec}`

// Testi in forma di sezioni { h, p: [paragrafi] }. Bozza da far rivedere al titolare prima di considerarla definitiva.
const docs = {
  privacy: {
    title: 'Informativa sulla privacy',
    intro: 'Questa informativa spiega come trattiamo i dati personali di chi usa questo sito e invia una richiesta d’ordine (art. 13 del Regolamento UE 2016/679, “GDPR”).',
    sections: [
      { h: 'Titolare del trattamento', p: [owner] },
      { h: 'Quali dati raccogliamo', p: [
        'Quando invii un ordine: nome, indirizzo email, numero di telefono (facoltativo), note (facoltative) e l’elenco delle piante richieste con le quantità.',
        'Il sito non richiede la registrazione, non usa strumenti di tracciamento né pubblicità. Per la sicurezza del servizio, il server limita il numero di ordini inviati con lo stesso indirizzo email in un’ora.',
      ] },
      { h: 'Perché li usiamo e su quale base', p: [
        'Usiamo i dati per ricevere e gestire la tua richiesta d’ordine, ricontattarti per confermare disponibilità, ritiro o consegna e modalità di pagamento, e inviarti l’email di conferma. La base giuridica è l’esecuzione di una tua richiesta precontrattuale e del contratto (art. 6.1.b GDPR).',
        'Conserviamo anche i dati necessari per gli obblighi contabili e fiscali (art. 6.1.c GDPR).',
      ] },
      { h: 'Per quanto tempo', p: ['Conserviamo i dati dell’ordine per il tempo necessario a gestirlo e poi per i termini previsti dalla legge per la documentazione contabile e fiscale (di norma 10 anni). Puoi chiedere prima la cancellazione dei dati non soggetti a obbligo di conservazione.'] },
      { h: 'Chi li tratta per nostro conto', p: [
        'Ci avvaliamo di fornitori che trattano i dati solo per fornirci il servizio: Cloudflare (hosting del sito, database e archivio delle foto) e Resend (invio delle email di conferma e di accesso). Questi fornitori possono trattare dati anche fuori dallo Spazio economico europeo, con le garanzie previste dal GDPR (ad esempio le clausole contrattuali standard).',
        'Non vendiamo i tuoi dati e non li comunichiamo ad altri per scopi di marketing.',
      ] },
      { h: 'I tuoi diritti', p: [
        'Puoi chiedere l’accesso ai tuoi dati, la rettifica, la cancellazione, la limitazione o l’opposizione al trattamento, e la portabilità. Scrivi a ' + company.email + '.',
        'Se ritieni che il trattamento violi la normativa, puoi presentare reclamo al Garante per la protezione dei dati personali (www.garanteprivacy.it).',
      ] },
    ],
  },
  cookie: {
    title: 'Informativa sui cookie',
    intro: 'Questo sito usa solo strumenti tecnici, necessari al suo funzionamento. Non usa cookie di profilazione, statistici o pubblicitari di nessun tipo, e per questo non mostra il banner di consenso.',
    sections: [
      { h: 'Che cosa viene salvato nel tuo browser', p: [
        'Carrello: l’elenco delle piante che aggiungi e le quantità vengono salvati nella memoria locale del tuo browser (localStorage) per non perderli se ricarichi la pagina. Non contiene dati personali e non viene inviato a nessuno finché non invii l’ordine.',
        'Area titolare: solo chi gestisce il sito, dopo l’accesso, riceve un cookie tecnico di sessione (rp_session) per restare autenticato. I normali visitatori non ricevono alcun cookie.',
      ] },
      { h: 'Come cancellarli', p: ['Puoi svuotare il carrello o cancellare i dati del sito dalle impostazioni del tuo browser in qualsiasi momento.'] },
      { h: 'Titolare e contatti', p: [owner] },
    ],
  },
}

export default function LegalPage({ doc }) {
  const d = docs[doc]
  useEffect(() => { document.title = `${d.title} · ${company.name}`; window.scrollTo(0, 0) }, [d])
  return (
    <ThemeScope theme={defaultTheme}>
      <header className="border-b border-line">
        <div className={`${container} flex h-16 items-center justify-between`}>
          <Logo />
          <Link to="/" className="text-[14px] underline underline-offset-2">Torna al sito</Link>
        </div>
      </header>
      <main className={`${container} py-12`}>
        <div className="max-w-3xl">
        <h1 className="font-display text-[34px] font-bold tracking-[-0.03em]">{d.title}</h1>
        <p className="mt-2 text-[13px] text-ink-muted">Ultimo aggiornamento: {UPDATED}</p>
        <p className="mt-6 text-[16px] leading-relaxed">{d.intro}</p>
        {d.sections.map((s) => (
          <section key={s.h} className="mt-8">
            <h2 className="font-display text-[20px] font-bold">{s.h}</h2>
            {s.p.map((t) => <p key={t} className="mt-2 text-[15px] leading-relaxed text-ink-muted">{t}</p>)}
          </section>
        ))}
        <p className="mt-12 text-[13px]"><Link to="/" className="underline">Torna al sito</Link></p>
        </div>
      </main>
    </ThemeScope>
  )
}
