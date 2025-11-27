---
theme: seriph
background: https://cover.sli.dev
title: Frontend Performance
info: |
  Presentazione completa sulla Frontend Performance
class: text-center
drawings:
  persist: false
transition: slide-left
mdc: true
duration: 45min
---

# Frontend Performance

Ottimizzare l'esperienza utente attraverso le performance

<div class="mt-12 py-1">
  Premi Spazio per la prossima slide <carbon:arrow-right />
</div>

---
transition: fade-out
---

# Performance === UX

Le performance influenzano direttamente la soddisfazione dell'utente

<div v-click class="mt-8">

## Impatto sul Business

- Le performance sono un fattore di ranking per Google Search
- A nessuno piace usare un sito/app lento

</div>

<div v-click class="mt-8 text-xl">

🎯 **Messaggio chiave**: Le performance sono un mezzo per migliorare la UX, non un obiettivo fine a se stesso

</div>

---
layout: two-cols
layoutClass: gap-8
---

## Website

Siti prevalentemente **statici**, contenuti informativi

**Esempi:**
- Blog
- ECommerce
- Landing page

**Focus**: Caricamento veloce, stabilità visiva

::right::

## Webapp

Applicazioni **interattive**, funzionalità dinamiche

**Esempi:**
- Applicazioni SaaS
- Dashboard
- Editor online

**Focus**: Reattività alle interazioni, gestione JavaScript

---
transition: slide-up
level: 2
---

# WebVitals Core

L'iniziativa WebVitals di Google per metriche unificate

## I tre Core Web Vitals

<div grid="~ cols-3 gap-4" class="mt-8">

<div>

### LCP
**Largest Contentful Paint**

Misura il tempo per renderizzare l'elemento più grande

</div>

<div>

### INP
**Interaction to Next Paint**

Misura il tempo di risposta alle interazioni utente

</div>

<div>

### CLS
**Cumulative Layout Shift**

Misura la stabilità visiva della pagina

</div>

</div>

<div v-click class="mt-8">

## Perché sono importanti?

- Influenzano il ranking di ricerca
- Sono "semplici" e riflettono abbastanza l'esperienza degli utenti
- Guidano miglioramenti spesso concreti ma sopratutto misurabili

</div>

---
layout: two-cols-header
layoutClass: gap-8
---

# LCP - Largest Contentful Paint
::left::

## Cosa viene misurato?

Tempo per renderizzare l'elemento più grande

- **Immagini** (img, svg con immagini)
- **Video** (video con poster)
- **Blocchi di testo** (paragrafi, heading)

## Soglie

- ✅ **Buono**: < 2.5s
- ⚠️ **Da migliorare**: 2.5 - 4.0s
- ❌ **Scarso**: > 4.0s

::right::

## Tecniche di Ottimizzazione

- 🖼️ Ottimizzare immagini (WebP, AVIF, dimensioni appropriate)
- ⚡ Preload risorse critiche
- 🚀 Ridurre TTFB del server
- 📦 Eliminare CSS/JS bloccanti

---
layoutClass: gap-8
---

# LCP - Esempi Pratici

Misuriamo un sito reale!

- https://www.trenitalia.com/it.html (anche incognito!)
- https://www.immobiliare.it/
- https://vercel.com/home
- https://www.airbnb.it/


---
layout: two-cols-header
layoutClass: gap-8
---

# CLS - Cumulative Layout Shift

::left::

## Cosa misura?

- La somma di tutti i cambi di layout non attivati da una interazione
- Ogni shift viene pesato in base alla distanza e alla frazione di viewport
- CLS è misurato sull'**intero ciclo di vita della pagina** (page lifetime)

## Soglie

- ✅ **Buono**: < 0.1
- ⚠️ **Da migliorare**: 0.1 - 0.25
- ❌ **Scarso**: > 0.25

::right::

## Cause Comuni

- 🖼️ Immagini senza dimensioni
- 🔤 Font che causano FOIT/FOUT
- 📢 Annunci e iframe dinamici
- ➕ Contenuto inserito dinamicamente

---
layout: two-cols-header
layoutClass: gap-8
---

# CLS - Come Prevenire

Tecniche per evitare layout shift

::left::

## Dimensioni Fisse

```html
<!-- ✅ Specificare dimensioni -->
<img src="image.jpg" 
     width="800" 
     height="600"
     alt="Description">

<!-- ✅ Container con aspect ratio -->
<div style="aspect-ratio: 16/9;">
  <img src="video-poster.jpg" alt="Video">
</div>
```

::right::

## Font e Contenuti Dinamici

```css
/* Font con fallback */
@font-face {
  font-family: 'Custom';
  font-display: swap; /* Evita FOIT/FOUT */
}

/* Riservare spazio per contenuti dinamici */
.ad-container {
  min-height: 250px; /* Altezza fissa */
}
```

---
layoutClass: gap-8
---

# CLS - Esempi Pratici

Misuriamo un sito reale!

- https://www.trenitalia.com/it.html
- https://www.immobiliare.it/vendita-case/roma/
- https://www.immobiliare.it/annunci/105809651/
- https://www.airbnb.it/ (navigazione lista -> dettaglio)


---
layout: two-cols
layoutClass: gap-8
---

# INP - Interaction to Next Paint

Tempo di risposta alle interazioni utente

::left::

## Cosa viene misurato?

- **Click** del mouse
- **Tap** su dispositivi touch
- **Pressioni tasti** sulla tastiera

Misura l'interazione più lenta avvenuta nella pagina

## Soglie

- ✅ **Buono**: < 200ms
- ⚠️ **Da migliorare**: 200 - 500ms
- ❌ **Scarso**: > 500ms

::right::

## Tecniche di Ottimizzazione

- 🧹 Ridurre JavaScript di terze parti
- ⚙️ Ottimizzare event handlers
- 🔄 Usare Web Workers per task pesanti
- 📊 Code splitting e lazy loading
- 🚫 Evitare long tasks nel main thread

---
layout: two-cols
layoutClass: gap-8
---

# Long Tasks e Main Thread

Evitare blocchi durante le interazioni

::left::

## Identificare Long Tasks

Usare Performance Observer API:

```javascript
const observer = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    if (entry.duration > 50) {
      console.warn('Long task:', entry);
    }
  }
});
observer.observe({ 
  entryTypes: ['longtask'] 
});
```

---
layoutClass: gap-8
---

# INP - Esempi Pratici

Misuriamo un sito reale!

- https://www.immobiliare.it/vendita-case/napoli-provincia
- https://www.airbnb.it/
- 

---
transition: slide-up
level: 2
---

# Ottimizzazione Websites

Strategie per migliorare tutti i Core Web Vitals

## Focus Principale

- **Ottimizzazione delle risorse statiche**
- **Migliorare LCP** con immagini hero ottimizzate
- **Prevenire CLS** con dimensioni fisse e font preload
- **Mantenere INP basso** anche con interazioni limitate

---
transition: slide-up
level: 2
---

# Ottimizzazione Webapps

Focus principale sull'ottimizzazione dell'INP

## Perché INP è Critico?

- Le webapp hanno molte interazioni utente
- JavaScript pesante può bloccare il main thread
- La reattività è fondamentale per l'esperienza utente

## Differenze rispetto ai Websites

- Maggiore complessità JavaScript
- Più interazioni dinamiche
- Necessità di gestire stato e rendering

---
transition: slide-up
level: 2
---

# RUM vs Lab Testing

Due approcci complementari alla misurazione

<div grid="~ cols-2 gap-4" class="mt-8">

<div>

## Real User Monitoring (RUM)

Dati da **utenti reali** in produzione

- Condizioni di rete reali
- Dispositivi reali
- Comportamenti reali

</div>

<div>

## Lab Testing

Test in **ambiente controllato**

- Condizioni riproducibili
- Debugging facilitato
- Integrazione CI/CD

</div>

</div>

<div v-click class="mt-8">

## Quando Usare Ciascuno?

- **Lab Testing**: Durante lo sviluppo, per debugging
- **RUM**: In produzione, per validare le ottimizzazioni

</div>

---
layout: two-cols-header
layoutClass: gap-4
---

# Lab Testing e Lighthouse

Test in ambiente controllato, utile per websites

::left::

## Cos'è Lighthouse?

Strumento open-source di Google per analizzare le performance

- Esegue test automatizzati
- Fornisce score e raccomandazioni
- Disponibile in Chrome DevTools e CLI

---
layout: two-cols-header
layoutClass: gap-4
---

# Lab Testing e Lighthouse

Test in ambiente controllato

::left::

## Vantaggi

- ✅ **Riproducibilità**: Stessi risultati a parità di condizioni (più o meno)
- 🐛 **Debugging**: Identifica problemi specifici
- CI/CD (molto difficile)

::right::

## Limiti

- ⚠️ Non riflette condizioni reali di rete
- ⚠️ Dispositivi simulati, non reali
- ⚠️ Comportamenti utente non considerati
- ⚠️ Metriche spesso esagerate

---
layout: two-cols-header
layoutClass: gap-8
---

# Real User Monitoring

Dati da utenti reali in produzione

::left::

## Vantaggi

- ✅ **Dati reali**: Condizioni di rete e dispositivi reali
- ✅ **Variabilità**: Copre tutti i casi d'uso
- ✅ **Validazione**: Conferma l'efficacia delle ottimizzazioni

::right::

## Limiti

- ⚠️ Più complesso da implementare
- ⚠️ Richiede infrastruttura di analytics
- ⚠️ Dati aggregati, meno dettagliati per debugging
- ⚠️ Richiede una base minima di dati per essere affidabile

---
transition: slide-up
level: 2
---

# Page Speed Insights

Strumento gratuito di Google per analizzare le performance

## Cos'è?

- Analizza una URL e fornisce report dettagliati
- **Combina dati Lab (Lighthouse) e Field (CrUX)**
- Disponibile online gratuitamente

## Come Funziona?

1. Inserisci una URL
2. Lo strumento esegue test Lighthouse
3. Recupera dati CrUX degli ultimi 28 giorni
4. Fornisce report completo con raccomandazioni

---
layout: two-cols-header
layoutClass: gap-8
---

# Interpretare i Risultati

Come leggere il report di Page Speed Insights

::left::

## Field Data (CrUX)

- Dati reali degli ultimi **28 giorni**
- Percentili 75° per ogni metrica
- Distribuzione tra buono/da migliorare/scarso

## Lab Data (Lighthouse)

- Test eseguito al momento dell'analisi
- Score di performance (0-100)
- Opportunities e Diagnostics

::right::

## Opportunities

Suggerimenti concreti per migliorare:
- Ridurre JavaScript non utilizzato
- Ottimizzare immagini
- Eliminare risorse bloccanti

## Come Prioritizzare

1. Focus su Core Web Vitals
2. Considerare l'impatto stimato
3. Valutare la difficoltà di implementazione

---
transition: slide-up
level: 2
---

# Page Speed Insights

Analizziamo siti reali!

- https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fwww.immobiliare.it%2Fvendita-case%2Fnapoli-provincia%2F%3Fimm_source%3Dhomepage%26criterio%3Drilevanza
- https://pagespeed.web.dev/analysis/https-www-idealista-it-vendita-case-roma-roma-est-autostrade-borghesiana-finocchio/3href7ddr1?form_factor=mobile


---
transition: slide-up
level: 2
---

# Implementare RUM

Raccogliere i Core Web Vitals in produzione

## Libreria web-vitals

Libreria ufficiale di Google per misurare i WebVitals

```bash
npm install web-vitals
```

- Supporta tutti i Core Web Vitals
- Compatibile con tutti i browser moderni
- Facile integrazione con sistemi di analytics
- Altrimenti esistono un sacco di SAAS (e.g. speedcurve)

---
layoutClass: gap-8
---

# Inviare Dati ad Analytics

Integrazione con sistemi di monitoring

https://github.com/GoogleChrome/web-vitals?tab=readme-ov-file#send-the-results-to-google-analytics

## Come Aggregare i Dati

- Raggruppare per percentili (p75, p95, p99)
- Analizzare distribuzione per rating
- Monitorare trend nel tempo

---
transition: slide-up
level: 2
---

# Performance DevTools

Strumenti per identificare e risolvere problemi di performance

## Strumenti Principali

- **Chrome DevTools Performance Panel**: Analisi dettagliata
- **Lighthouse**: Score e raccomandazioni
- **Network Panel**: Analisi del caricamento risorse
- Dare un occhiata a tutti i browser! (Firefox da un insight su JIT!)

---
transition: slide-up
level: 2
---

# Oltre le Metriche

Le metriche sono strumenti, non obiettivi finali

<div v-click class="mt-8">

## I Limiti delle Metriche

- Le metriche sono **strumenti** per migliorare la UX
- Focus: migliorare la UX, non solo i numeri
- **Messaggio chiave**: Performance === UX

</div>

<div v-click class="mt-8 text-xl">

🎯 L'obiettivo finale è migliorare l'esperienza utente, non solo ottimizzare le metriche

</div>

---
layout: two-cols
layoutClass: gap-8
---

# Cosa le Metriche Non Dicono

Aspetti che le metriche non possono catturare

::left::

## Percezione Soggettiva

- Come l'utente percepisce la velocità
- Aspettative personali
- Contesto emotivo

## Contesto d'Uso

- Situazione dell'utente
- Urgenza del task
- Dispositivo e ambiente

::right::

## Aspettative Specifiche del Dominio

- Un'app di editing video ha aspettative diverse da un blog
- Performance accettabili variano per tipo di applicazione

## Qualità del Contenuto

- Contenuto rilevante e utile
- Design e usabilità
- Funzionalità che risolvono problemi reali

---
layout: center
class: text-center
---

# Approccio Bilanciato

Combinare ottimizzazione quantitativa e qualitativa

<div v-click class="mt-8">

## Ottimizzazione Quantitativa

- Misurare con metriche (WebVitals)
- Identificare problemi oggettivi
- Validare miglioramenti

</div>

<div v-click class="mt-8">

## Ottimizzazione Qualitativa

- User testing e feedback
- Analisi del comportamento utente
- Miglioramenti basati su esperienza reale

</div>

<div v-click class="mt-8 text-xl">

🔄 **Iterare** basandosi su entrambi e **prioritizzare** in base al valore per l'utente

</div>

---
transition: slide-up
level: 2
---

# Conoscenza Olistica

Le performance dipendono dall'intero sistema

## Visione Sistemica

<div v-click class="mt-8">

Le performance non dipendono solo dal frontend:

- **Frontend**: JavaScript, CSS, immagini
- **Backend**: Tempo di risposta server (TTFB)
- **Rete**: Latenza, bandwidth
- **CDN**: Distribuzione geografica
- **Database**: Query performance

</div>

<div v-click class="mt-8 text-xl">

⚠️ Ottimizzare un componente può spostare il bottleneck altrove

</div>

---
layout: center
class: text-center
---

# Conclusione

Recap dei concetti chiave

---
layout: center
class: text-center
---

## Performance === UX

Le performance sono un mezzo per migliorare l'esperienza utente


---
layout: center
class: text-center
---

## Core Web Vitals

- **LCP**: Caricamento veloce del contenuto principale
- **INP**: Reattività alle interazioni
- **CLS**: Stabilità visiva

---
layout: center
class: text-center
---

## Approccio Completo

- Misurare con Lab Testing e RUM
- Ottimizzare strategicamente
- Considerare l'intero sistema
- Focus sulla UX, non solo sui numeri

---
layout: center
class: text-center
---

# Risorse Utili

<div grid="~ cols-2 gap-4" class="mt-8">

<div>

## Documentazione

- [web.dev/vitals](https://web.dev/vitals/)
- [web.dev/metrics](https://web.dev/metrics/)
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/)

</div>

<div>

## Strumenti

- [PageSpeed Insights](https://pagespeed.web.dev/)
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)
- [Web Vitals Extension](https://chrome.google.com/webstore/detail/web-vitals/ahfhijdlegdabablpippeagghigmibma)

</div>

</div>

<div class="mt-8">

## Librerie

- [web-vitals](https://github.com/GoogleChrome/web-vitals) - Libreria ufficiale per misurare i WebVitals

</div>
