# 🚀 Guida Pubblicazione su GitHub

## 📋 Prerequisiti

1. Account GitHub (crea su https://github.com)
2. Git installato sul computer
3. I file del progetto Bookable

## 🎯 METODO 1: GitHub Web (Più Semplice)

### Step 1: Crea il Repository
1. Vai su https://github.com
2. Clicca sul **"+"** in alto a destra
3. Seleziona **"New repository"**
4. Inserisci:
   - **Nome**: `bookable`
   - **Descrizione**: "App di studio intelligente con AI"
   - **Public** (per GitHub Pages gratuito)
   - ✅ Spunta "Add a README file"
5. Clicca **"Create repository"**

### Step 2: Carica i File
1. Nel repository, clicca **"Add file"** → **"Upload files"**
2. Trascina questi file:
   - `index.html`
   - `bookable.jsx`
   - `manifest.json`
   - `LICENSE`
   - `.gitignore`
3. Scrivi commit message: "Initial commit - Bookable app"
4. Clicca **"Commit changes"**

### Step 3: Attiva GitHub Pages
1. Vai su **Settings** del repository
2. Nel menu laterale, clicca **"Pages"**
3. In **"Source"**, seleziona:
   - Branch: **main**
   - Folder: **/ (root)**
4. Clicca **"Save"**
5. ⏳ Attendi 1-2 minuti
6. 🎉 La tua app è online su: `https://tuousername.github.io/bookable`

---

## 💻 METODO 2: Git Command Line (Avanzato)

### Step 1: Inizializza Git Locale
```bash
cd bookable-github

# Inizializza repository
git init

# Aggiungi tutti i file
git add .

# Primo commit
git commit -m "Initial commit - Bookable app"
```

### Step 2: Collega a GitHub
```bash
# Crea repo su GitHub (vedi Metodo 1, Step 1)
# Poi esegui:

git remote add origin https://github.com/TUOUSERNAME/bookable.git
git branch -M main
git push -u origin main
```

### Step 3: Attiva GitHub Pages
```bash
# Da GitHub web, vai su Settings → Pages
# Oppure usa GitHub CLI:
gh repo edit --enable-pages --pages-branch main
```

---

## 🌐 METODO 3: GitHub Desktop (UI Friendly)

### Step 1: Installa GitHub Desktop
- Scarica da https://desktop.github.com
- Installa e accedi con il tuo account

### Step 2: Pubblica Repository
1. In GitHub Desktop, clicca **"File"** → **"Add Local Repository"**
2. Seleziona la cartella `bookable-github`
3. Clicca **"Create Repository"**
4. Inserisci nome: `bookable`
5. Clicca **"Publish repository"**
6. Spunta **"Public"** per GitHub Pages
7. Clicca **"Publish"**

### Step 3: Attiva Pages (vedi Metodo 1, Step 3)

---

## ✅ Verifica Pubblicazione

Dopo 1-2 minuti, visita:
```
https://TUOUSERNAME.github.io/bookable
```

✨ **La tua app è LIVE!**

---

## 📱 Condividi l'App

### Link Diretto
```
https://TUOUSERNAME.github.io/bookable
```

### QR Code
Genera un QR code su https://www.qr-code-generator.com/
Gli utenti possono scansionarlo e aprire l'app!

### Su iPhone/iPad
1. Apri Safari
2. Vai al link dell'app
3. Tap **Condividi** → **"Aggiungi a Home"**
4. ✅ Icona sulla home screen!

---

## 🔄 Aggiornamenti Futuri

### Via GitHub Web
1. Vai sul repository
2. Clicca sul file da modificare
3. Clicca sull'icona matita (edit)
4. Modifica e commit

### Via Git Command Line
```bash
# Modifica i file localmente
# Poi:
git add .
git commit -m "Descrizione modifiche"
git push
```

⏳ GitHub Pages si aggiorna automaticamente in 1-2 minuti!

---

## 🐛 Risoluzione Problemi

### ❌ "404 - File not found"
- Controlla che `index.html` sia nella root
- Attendi 2-3 minuti dopo l'attivazione di Pages

### ❌ "App non carica"
- Apri Console (F12) e cerca errori
- Verifica che `bookable.jsx` sia nella stessa cartella

### ❌ "Icons non appaiono"
- Controlla connessione internet
- Lucide si carica da CDN

---

## 📊 Statistiche (Opzionale)

Aggiungi Google Analytics per vedere:
- Quanti visitatori
- Da dove vengono
- Quanto tempo restano

---

## 🎉 Fatto!

La tua app è pubblicata e accessibile a chiunque nel mondo!

**Link da condividere:**
```
https://TUOUSERNAME.github.io/bookable
```

---

**Domande?** Apri una Issue su GitHub!
