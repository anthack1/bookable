import React, { useState, useEffect, useRef } from 'react';
import { ChevronRight, Book, Search, Settings, Moon, Sun, FileText, Star, Download, Share2, Plus, ChevronLeft, Menu } from 'lucide-react';

const Bookable = () => {
  const [currentScreen, setCurrentScreen] = useState('welcome');
  const [selectedYear, setSelectedYear] = useState(null);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [slideDirection, setSlideDirection] = useState('right');
  const [favorites, setFavorites] = useState([]);
  const [personalBook, setPersonalBook] = useState([]);
  const [currentlyStudying, setCurrentlyStudying] = useState([]);
  const [isFirstLaunch, setIsFirstLaunch] = useState(true);
  const [setupStep, setSetupStep] = useState(0);
  const [userName, setUserName] = useState('');
  const [prioritySubjects, setPrioritySubjects] = useState([]);
  
  // Smart Book states
  const [smartBookStep, setSmartBookStep] = useState('layout'); // layout, topic, generating, result
  const [selectedSubjectForBook, setSelectedSubjectForBook] = useState(null);
  const [selectedLayout, setSelectedLayout] = useState(null);
  const [bookTopic, setBookTopic] = useState('');
  const [generatedBook, setGeneratedBook] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  
  const nameInputRef = useRef(null);

  // Load saved data on mount
  useEffect(() => {
    const savedData = localStorage.getItem('bookableData');
    const hasLaunched = localStorage.getItem('bookableHasLaunched');
    
    if (savedData) {
      try {
        const data = JSON.parse(savedData);
        if (data.userName) setUserName(data.userName);
        if (data.selectedYear) setSelectedYear(data.selectedYear);
        if (data.selectedAddress) setSelectedAddress(data.selectedAddress);
        if (data.currentlyStudying) setCurrentlyStudying(data.currentlyStudying);
        if (data.prioritySubjects) setPrioritySubjects(data.prioritySubjects);
        if (data.personalBook) setPersonalBook(data.personalBook);
        if (data.favorites) setFavorites(data.favorites);
        if (data.darkMode !== undefined) setDarkMode(data.darkMode);
      } catch (error) {
        console.error('Error loading saved data:', error);
      }
    }

    if (hasLaunched) {
      setIsFirstLaunch(false);
      setCurrentScreen('home');
    }
  }, []);

  // Save data whenever it changes
  useEffect(() => {
    if (!isFirstLaunch) {
      const dataToSave = {
        userName,
        selectedYear,
        selectedAddress,
        currentlyStudying,
        prioritySubjects,
        personalBook,
        favorites,
        darkMode
      };
      localStorage.setItem('bookableData', JSON.stringify(dataToSave));
    }
  }, [userName, selectedYear, selectedAddress, currentlyStudying, prioritySubjects, personalBook, favorites, darkMode, isFirstLaunch]);

  const years = ['1° Anno', '2° Anno', '3° Anno', '4° Anno', '5° Anno'];
  const addresses = [
    { name: 'Tradizionale', icon: '📚', color: '#007AFF' },
    { name: 'Scienze Applicate', icon: '🔬', color: '#34C759' },
    { name: 'Sportivo', icon: '⚽', color: '#FF9500' },
    { name: 'Biomedico', icon: '🏥', color: '#FF3B30' },
    { name: 'STEM', icon: '🤖', color: '#5856D6' }
  ];

  const bookLayouts = [
    { 
      id: 'minimal', 
      name: 'Minimalista', 
      icon: '📄',
      description: 'Testo pulito e conciso, focus sui concetti chiave'
    },
    { 
      id: 'detailed', 
      name: 'Dettagliato', 
      icon: '📖',
      description: 'Spiegazioni complete con esempi e approfondimenti'
    },
    { 
      id: 'visual', 
      name: 'Visuale', 
      icon: '🎨',
      description: 'Molte immagini, diagrammi e schemi illustrativi'
    },
    { 
      id: 'study', 
      name: 'Studio Attivo', 
      icon: '✏️',
      description: 'Include quiz, esercizi e domande di verifica'
    }
  ];

  const subjects = {
    '1': {
      'Tradizionale': [
        { name: 'Lingua e Letteratura Italiana', icon: '📖', topics: ['Grammatica', 'Letteratura antica', 'Epica', 'Testo narrativo'] },
        { name: 'Lingua e Cultura Latina', icon: '🏛️', topics: ['Morfologia', 'Sintassi base', 'Versioni', 'Civiltà romana'] },
        { name: 'Lingua e Cultura Straniera', icon: '🌐', topics: ['Grammar', 'Vocabulary', 'Reading', 'Writing'] },
        { name: 'Diritto ed Economia', icon: '⚖️', topics: ['Norme giuridiche', 'Sistema economico', 'Costituzione'] },
        { name: 'Storia e Geografia', icon: '🗺️', topics: ['Civiltà antiche', 'Geografia fisica', 'Geopolitica'] },
        { name: 'Matematica', icon: '🔢', topics: ['Algebra', 'Geometria euclidea', 'Insiemi', 'Logica'] },
        { name: 'Fisica', icon: '⚛️', topics: ['Grandezze fisiche', 'Cinematica', 'Forze'] },
        { name: 'Scienze Naturali', icon: '🧬', topics: ['Biologia cellulare', 'Chimica base', 'Scienze della Terra'] },
        { name: 'Disegno e Storia dell\'Arte', icon: '🎨', topics: ['Disegno geometrico', 'Arte antica', 'Prospettiva'] },
        { name: 'Scienze Motorie e Sportive', icon: '⚽', topics: ['Atletica', 'Sport di squadra', 'Benessere'] },
        { name: 'Religione Cattolica', icon: '✝️', topics: ['Etica', 'Religioni', 'Valori'] }
      ],
      'Scienze Applicate': [
        { name: 'Lingua e Lettere Italiane', icon: '📖', topics: ['Grammatica', 'Letteratura', 'Scrittura', 'Analisi del testo'] },
        { name: 'Lingua Straniera: Inglese', icon: '🇬🇧', topics: ['Grammar', 'Conversation', 'Reading', 'Technical English'] },
        { name: 'Storia e Geografia', icon: '🗺️', topics: ['Storia antica', 'Geografia fisica', 'Geografia umana'] },
        { name: 'Matematica', icon: '🔢', topics: ['Algebra', 'Geometria', 'Funzioni', 'Calcolo'] },
        { name: 'Informatica', icon: '💻', topics: ['Algoritmi', 'Programmazione', 'Database', 'Reti'] },
        { name: 'Fisica', icon: '⚛️', topics: ['Meccanica', 'Termodinamica', 'Elettromagnetismo'] },
        { name: 'Scienze Naturali', icon: '🧬', topics: ['Biologia', 'Chimica', 'Scienze della Terra'] },
        { name: 'Disegno e Storia dell\'Arte', icon: '🎨', topics: ['CAD', 'Design', 'Storia dell\'arte'] },
        { name: 'Educazione Fisica', icon: '⚽', topics: ['Sport', 'Movimento', 'Salute'] },
        { name: 'Religione', icon: '✝️', topics: ['Etica', 'Cultura religiosa', 'Filosofia morale'] }
      ],
      'Sportivo': [
        { name: 'Lingua e Letteratura Italiana', icon: '📖', topics: ['Grammatica', 'Letteratura', 'Scrittura creativa'] },
        { name: 'Lingua Straniera', icon: '🌐', topics: ['English', 'Grammar', 'Communication'] },
        { name: 'Storia e Geografia', icon: '🗺️', topics: ['Storia', 'Geografia', 'Geopolitica'] },
        { name: 'Matematica', icon: '🔢', topics: ['Algebra', 'Geometria', 'Statistica sportiva'] },
        { name: 'Fisica', icon: '⚛️', topics: ['Biomeccanica', 'Fisica del movimento', 'Energie'] },
        { name: 'Scienze Naturali', icon: '🧬', topics: ['Anatomia', 'Fisiologia', 'Nutrizione'] },
        { name: 'Diritto ed Economia dello Sport', icon: '⚖️', topics: ['Legislazione sportiva', 'Management sportivo'] },
        { name: 'Discipline Sportive', icon: '🏃', topics: ['Atletica', 'Sport di squadra', 'Sport individuali'] },
        { name: 'Scienze Motorie', icon: '⚽', topics: ['Allenamento', 'Tecnica', 'Tattica'] }
      ],
      'Biomedico': [
        { name: 'Matematica', icon: '🔢', topics: ['Algebra', 'Geometria', 'Statistica medica', 'Calcolo'] },
        { name: 'Scienze Naturali', icon: '🧬', topics: ['Biologia molecolare', 'Chimica organica', 'Genetica'] },
        { name: 'Laboratorio di Scienze', icon: '🔬', topics: ['Tecniche di laboratorio', 'Analisi', 'Microscopia'] },
        { name: 'Inglese', icon: '🇬🇧', topics: ['Medical English', 'Scientific terminology', 'Reading'] },
        { name: 'Latino', icon: '🏛️', topics: ['Terminologia medica', 'Testi scientifici antichi'] },
        { name: 'Disegno e Storia dell\'Arte', icon: '🎨', topics: ['Disegno anatomico', 'Storia dell\'arte medica'] },
        { name: 'Italiano', icon: '📖', topics: ['Letteratura', 'Scrittura scientifica', 'Comunicazione'] },
        { name: 'Geostoria', icon: '🗺️', topics: ['Storia della medicina', 'Geografia sanitaria'] },
        { name: 'Fisica', icon: '⚛️', topics: ['Fisica medica', 'Radiologia', 'Strumentazione'] },
        { name: 'Educazione Fisica', icon: '⚽', topics: ['Anatomia funzionale', 'Fisiologia dello sport'] },
        { name: 'Diritto e Legislazione Sanitaria', icon: '⚖️', topics: ['Bioetica', 'Deontologia', 'Normativa sanitaria'] },
        { name: 'Religione Cattolica', icon: '✝️', topics: ['Bioetica', 'Etica medica', 'Valori'] }
      ],
      'STEM': [
        { name: 'Italiano', icon: '📖', topics: ['Letteratura', 'Scrittura tecnica', 'Comunicazione'] },
        { name: 'Storia', icon: '🌍', topics: ['Storia della scienza', 'Rivoluzioni tecnologiche'] },
        { name: 'Geografia', icon: '🗺️', topics: ['GIS', 'Geografia fisica', 'Risorse'] },
        { name: 'Matematica', icon: '🔢', topics: ['Calcolo', 'Geometria analitica', 'Statistica'] },
        { name: 'Informatica', icon: '💻', topics: ['Algoritmi', 'Coding', 'Programmazione base'] },
        { name: 'Fisica', icon: '⚛️', topics: ['Meccanica', 'Elettronica', 'Fisica moderna', 'Ottica'] },
        { name: 'Scienze Naturali', icon: '🧬', topics: ['Biologia', 'Chimica', 'Biotecnologie', 'Ecologia'] },
        { name: 'Inglese', icon: '🇬🇧', topics: ['Technical English', 'Scientific writing', 'Communication'] },
        { name: 'Filosofia', icon: '🤔', topics: ['Filosofia della scienza', 'Etica tecnologica', 'Logica'] },
        { name: 'Storia dell\'Arte', icon: '🎨', topics: ['Design', 'Architettura', 'Arte digitale'] },
        { name: 'Progettazione e Tecnologia', icon: '⚙️', topics: ['CAD', 'Robotica', 'Prototipazione', 'Ingegneria'] },
        { name: 'Scienze Motorie', icon: '⚽', topics: ['Biomeccanica', 'Sport', 'Salute'] },
        { name: 'Educazione Fisica', icon: '🏃', topics: ['Movimento', 'Benessere', 'Sport'] },
        { name: 'Religione', icon: '✝️', topics: ['Etica', 'Tecnoetica', 'Valori'] }
      ]
    },
    '2': {
      'Tradizionale': [
        { name: 'Lingua e Letteratura Italiana', icon: '📖', topics: ['Promessi Sposi', 'Letteratura medievale', 'Retorica'] },
        { name: 'Lingua e Cultura Latina', icon: '🏛️', topics: ['Sintassi complessa', 'Autori classici', 'Cultura romana'] },
        { name: 'Lingua e Cultura Straniera', icon: '🌐', topics: ['Advanced grammar', 'Literature', 'Essay writing'] },
        { name: 'Storia e Geografia', icon: '🗺️', topics: ['Medioevo', 'Rinascimento', 'Geografia economica'] },
        { name: 'Matematica', icon: '🔢', topics: ['Equazioni', 'Geometria analitica', 'Trigonometria'] },
        { name: 'Fisica', icon: '⚛️', topics: ['Dinamica', 'Energia', 'Lavoro e potenza'] },
        { name: 'Scienze Naturali', icon: '🧬', topics: ['Chimica organica base', 'Genetica', 'Ecosistemi'] },
        { name: 'Disegno e Storia dell\'Arte', icon: '🎨', topics: ['Arte medievale', 'Proiezioni ortogonali'] },
        { name: 'Scienze Motorie e Sportive', icon: '⚽', topics: ['Giochi sportivi', 'Fitness', 'Fair play'] },
        { name: 'Religione Cattolica', icon: '✝️', topics: ['Storia della Chiesa', 'Sacramenti', 'Morale'] }
      ],
      'Scienze Applicate': [
        { name: 'Lingua e Lettere Italiane', icon: '📖', topics: ['Letteratura', 'Promessi Sposi', 'Analisi critica'] },
        { name: 'Lingua Straniera: Inglese', icon: '🇬🇧', topics: ['Business English', 'Literature', 'Advanced grammar'] },
        { name: 'Storia e Geografia', icon: '🗺️', topics: ['Età moderna', 'Geografia politica', 'Globalizzazione'] },
        { name: 'Matematica', icon: '🔢', topics: ['Funzioni', 'Geometria analitica', 'Probabilità'] },
        { name: 'Informatica', icon: '💻', topics: ['OOP', 'Web development', 'Database SQL'] },
        { name: 'Fisica', icon: '⚛️', topics: ['Termodinamica', 'Onde', 'Ottica'] },
        { name: 'Scienze Naturali', icon: '🧬', topics: ['Chimica organica', 'Biologia molecolare', 'Geologia'] },
        { name: 'Disegno e Storia dell\'Arte', icon: '🎨', topics: ['Modellazione 3D', 'Rinascimento', 'Design industriale'] },
        { name: 'Educazione Fisica', icon: '⚽', topics: ['Atletica avanzata', 'Sport', 'Nutrizione'] }
      ],
      'Biomedico': [
        { name: 'Matematica', icon: '🔢', topics: ['Statistica', 'Calcolo', 'Modelli matematici in medicina'] },
        { name: 'Scienze Naturali', icon: '🧬', topics: ['Biochimica', 'Citologia', 'Istologia'] },
        { name: 'Laboratorio di Scienze', icon: '🔬', topics: ['Analisi chimiche', 'Colture cellulari', 'PCR'] },
        { name: 'Inglese', icon: '🇬🇧', topics: ['Medical terminology', 'Scientific papers', 'Presentation'] },
        { name: 'Latino', icon: '🏛️', topics: ['Testi medici latini', 'Nomenclatura scientifica'] },
        { name: 'Italiano', icon: '📖', topics: ['Letteratura scientifica', 'Relazioni tecniche'] },
        { name: 'Storia', icon: '🌍', topics: ['Storia della scienza', 'Rivoluzioni mediche'] },
        { name: 'Fisica', icon: '⚛️', topics: ['Biofisica', 'Strumentazione medica', 'Imaging'] },
        { name: 'Diritto e Legislazione Sanitaria', icon: '⚖️', topics: ['Privacy sanitaria', 'Consenso informato'] }
      ],
      'STEM': [
        { name: 'Italiano', icon: '📖', topics: ['Scrittura tecnica', 'Letteratura scientifica', 'Report'] },
        { name: 'Storia', icon: '🌍', topics: ['Rivoluzione industriale', 'Era digitale'] },
        { name: 'Matematica', icon: '🔢', topics: ['Calcolo vettoriale', 'Funzioni avanzate', 'Probabilità'] },
        { name: 'Informatica', icon: '💻', topics: ['Data structures', 'OOP', 'Web development'] },
        { name: 'Fisica', icon: '⚛️', topics: ['Elettromagnetismo', 'Circuiti', 'Fisica quantistica base'] },
        { name: 'Scienze Naturali', icon: '🧬', topics: ['Chimica applicata', 'Bioingegneria', 'Materiali'] },
        { name: 'Inglese', icon: '🇬🇧', topics: ['Technical documentation', 'STEM vocabulary'] },
        { name: 'Progettazione e Tecnologia', icon: '⚙️', topics: ['Stampa 3D', 'Arduino', 'Progetti interdisciplinari'] },
        { name: 'Scienze Motorie', icon: '⚽', topics: ['Sport science', 'Fisiologia', 'Performance'] },
        { name: 'Religione', icon: '✝️', topics: ['Etica applicata', 'Valori tecnologici'] }
      ]
    },
    '3': {
      'Tradizionale': [
        { name: 'Lingua e Letteratura Italiana', icon: '📖', topics: ['Dante', 'Stilnovismo', 'Umanesimo'] },
        { name: 'Lingua e Cultura Latina', icon: '🏛️', topics: ['Cicerone', 'Cesare', 'Letteratura latina'] },
        { name: 'Lingua e Cultura Straniera', icon: '🌐', topics: ['Literature analysis', 'Academic writing'] },
        { name: 'Storia', icon: '🌍', topics: ['Età moderna', 'Illuminismo', 'Rivoluzioni'] },
        { name: 'Filosofia', icon: '🤔', topics: ['Filosofia antica', 'Presocratici', 'Platone', 'Aristotele'] },
        { name: 'Matematica', icon: '🔢', topics: ['Limiti', 'Derivate', 'Studio di funzione'] },
        { name: 'Fisica', icon: '⚛️', topics: ['Elettrostatica', 'Corrente elettrica', 'Magnetismo'] },
        { name: 'Scienze Naturali', icon: '🧬', topics: ['Chimica organica', 'DNA', 'Evoluzione'] },
        { name: 'Disegno e Storia dell\'Arte', icon: '🎨', topics: ['Rinascimento', 'Prospettiva', 'Barocco'] },
        { name: 'Scienze Motorie e Sportive', icon: '⚽', topics: ['Sport specialistici', 'Allenamento', 'Anatomia'] }
      ],
      'Scienze Applicate': [
        { name: 'Lingua e Lettere Italiane', icon: '📖', topics: ['Dante', 'Letteratura rinascimentale', 'Critica letteraria'] },
        { name: 'Lingua Straniera: Inglese', icon: '🇬🇧', topics: ['Scientific English', 'Research papers', 'Presentations'] },
        { name: 'Storia', icon: '🌍', topics: ['Rinascimento', 'Scoperte geografiche', 'Riforma'] },
        { name: 'Filosofia', icon: '🤔', topics: ['Filosofia antica', 'Metodo scientifico', 'Empirismo'] },
        { name: 'Matematica', icon: '🔢', topics: ['Analisi matematica', 'Integrali', 'Equazioni differenziali'] },
        { name: 'Informatica', icon: '💻', topics: ['Machine Learning', 'Network security', 'Cloud computing'] },
        { name: 'Fisica', icon: '⚛️', topics: ['Elettromagnetismo', 'Fisica moderna', 'Relatività'] },
        { name: 'Scienze Naturali', icon: '🧬', topics: ['Biochimica avanzata', 'Genetica molecolare', 'Microbiologia'] },
        { name: 'Disegno e Storia dell\'Arte', icon: '🎨', topics: ['Rendering', 'Arte moderna', 'Computer graphics'] }
      ],
      'Biomedico': [
        { name: 'Matematica', icon: '🔢', topics: ['Biostatistica', 'Modelli epidemiologici', 'Analisi dati clinici'] },
        { name: 'Scienze Naturali', icon: '🧬', topics: ['Anatomia umana', 'Fisiologia', 'Patologia generale'] },
        { name: 'Laboratorio di Scienze', icon: '🔬', topics: ['Diagnostica', 'Analisi strumentali', 'Protocolli sperimentali'] },
        { name: 'Storia e Filosofia', icon: '🤔', topics: ['Storia della medicina', 'Filosofia della scienza', 'Bioetica'] },
        { name: 'Inglese', icon: '🇬🇧', topics: ['Medical research', 'Case studies', 'Clinical trials'] },
        { name: 'Fisica', icon: '⚛️', topics: ['Radiologia', 'Fisica nucleare medica', 'Diagnostica per immagini'] },
        { name: 'Diritto e Legislazione Sanitaria', icon: '⚖️', topics: ['Responsabilità medica', 'Trapianti', 'Fine vita'] }
      ],
      'STEM': [
        { name: 'Italiano', icon: '📖', topics: ['Comunicazione scientifica', 'Divulgazione', 'Brevetti'] },
        { name: 'Storia', icon: '🌍', topics: ['Storia della tecnologia', 'Innovazione', 'Industria 4.0'] },
        { name: 'Filosofia', icon: '🤔', topics: ['Epistemologia', 'Etica dell\'IA', 'Filosofia della mente'] },
        { name: 'Matematica', icon: '🔢', topics: ['Analisi matematica', 'Algebra lineare', 'Statistica avanzata'] },
        { name: 'Informatica', icon: '💻', topics: ['Machine Learning basics', 'Database', 'Algoritmi avanzati'] },
        { name: 'Fisica', icon: '⚛️', topics: ['Fisica quantistica', 'Nanotecnologie', 'Superconduttori'] },
        { name: 'Scienze Naturali', icon: '🧬', topics: ['Biotech', 'Ingegneria genetica', 'CRISPR'] },
        { name: 'Progettazione e Tecnologia', icon: '⚙️', topics: ['IoT', 'Droni', 'Smart cities', 'Industria 4.0'] },
        { name: 'Religione', icon: '✝️', topics: ['Bioetica', 'Etica digitale', 'Tecnoetica'] }
      ]
    },
    '4': {
      'Tradizionale': [
        { name: 'Lingua e Letteratura Italiana', icon: '📖', topics: ['Petrarca', 'Boccaccio', 'Rinascimento letterario'] },
        { name: 'Lingua e Cultura Latina', icon: '🏛️', topics: ['Virgilio', 'Orazio', 'Poesia augustea'] },
        { name: 'Lingua e Cultura Straniera', icon: '🌐', topics: ['Contemporary literature', 'Critical analysis'] },
        { name: 'Storia', icon: '🌍', topics: ['Ottocento', 'Risorgimento', 'Imperialismo'] },
        { name: 'Filosofia', icon: '🤔', topics: ['Filosofia moderna', 'Cartesio', 'Kant', 'Hegel'] },
        { name: 'Matematica', icon: '🔢', topics: ['Integrali', 'Equazioni differenziali', 'Geometria analitica 3D'] },
        { name: 'Fisica', icon: '⚛️', topics: ['Induzione elettromagnetica', 'Onde elettromagnetiche', 'Relatività'] },
        { name: 'Scienze Naturali', icon: '🧬', topics: ['Metabolismo', 'Biotecnologie', 'Cicli biogeochimici'] },
        { name: 'Disegno e Storia dell\'Arte', icon: '🎨', topics: ['Neoclassicismo', 'Romanticismo', 'Architettura moderna'] }
      ],
      'Scienze Applicate': [
        { name: 'Lingua e Lettere Italiane', icon: '📖', topics: ['Ottocento', 'Romanticismo', 'Realismo'] },
        { name: 'Lingua Straniera: Inglese', icon: '🇬🇧', topics: ['Technical reports', 'Scientific communication'] },
        { name: 'Storia', icon: '🌍', topics: ['Rivoluzioni industriali', 'Colonialismo', 'Prima guerra mondiale'] },
        { name: 'Filosofia', icon: '🤔', topics: ['Positivismo', 'Pragmatismo', 'Filosofia della scienza'] },
        { name: 'Matematica', icon: '🔢', topics: ['Analisi complessa', 'Calcolo numerico', 'Ottimizzazione'] },
        { name: 'Informatica', icon: '💻', topics: ['Blockchain', 'Cybersecurity', 'Big Data', 'Cloud architecture'] },
        { name: 'Fisica', icon: '⚛️', topics: ['Fisica nucleare', 'Particelle elementari', 'Cosmologia'] },
        { name: 'Scienze Naturali', icon: '🧬', topics: ['Ingegneria genetica', 'Neurobiologia', 'Ecologia applicata'] }
      ],
      'Biomedico': [
        { name: 'Matematica', icon: '🔢', topics: ['Modelli farmacocinetici', 'Statistica inferenziale clinica'] },
        { name: 'Scienze Naturali', icon: '🧬', topics: ['Farmacologia', 'Immunologia', 'Microbiologia clinica'] },
        { name: 'Laboratorio di Scienze', icon: '🔬', topics: ['Analisi cliniche', 'Test diagnostici', 'Sterilizzazione'] },
        { name: 'Storia e Filosofia', icon: '🤔', topics: ['Deontologia medica', 'Etica della ricerca', 'Sperimentazione'] },
        { name: 'Fisica', icon: '⚛️', topics: ['Medicina nucleare', 'Radioterapia', 'Laser in medicina'] },
        { name: 'Diritto e Legislazione Sanitaria', icon: '⚖️', topics: ['Malasanità', 'Assicurazioni', 'SSN'] }
      ],
      'STEM': [
        { name: 'Italiano', icon: '📖', topics: ['Technical writing', 'Patents', 'Innovation communication'] },
        { name: 'Storia', icon: '🌍', topics: ['Era spaziale', 'Rivoluzione digitale', 'Globalizzazione tech'] },
        { name: 'Filosofia', icon: '🤔', topics: ['Transumanesimo', 'Etica robotica', 'Singolarità tecnologica'] },
        { name: 'Matematica', icon: '🔢', topics: ['Calcolo differenziale', 'Topologia', 'Modelli matematici'] },
        { name: 'Informatica', icon: '💻', topics: ['Neural networks', 'Cloud computing', 'Cybersecurity'] },
        { name: 'Fisica', icon: '⚛️', topics: ['Fisica dei materiali', 'Energia sostenibile', 'Fotonica'] },
        { name: 'Progettazione e Tecnologia', icon: '⚙️', topics: ['Autonomous systems', 'Smart manufacturing', 'Digital twin'] },
        { name: 'Religione', icon: '✝️', topics: ['Etica AI avanzata', 'Responsabilità tecnologica'] }
      ]
    },
    '5': {
      'Tradizionale': [
        { name: 'Lingua e Letteratura Italiana', icon: '📖', topics: ['Leopardi', 'Verga', 'Novecento letterario', 'Tesi di maturità'] },
        { name: 'Lingua e Cultura Latina', icon: '🏛️', topics: ['Tacito', 'Seneca', 'Letteratura imperiale'] },
        { name: 'Lingua e Cultura Straniera', icon: '🌐', topics: ['Exam preparation', 'Academic discourse', 'Thesis'] },
        { name: 'Storia', icon: '🌍', topics: ['Novecento', 'Guerre mondiali', 'Guerra fredda', 'Mondo contemporaneo'] },
        { name: 'Filosofia', icon: '🤔', topics: ['Nietzsche', 'Esistenzialismo', 'Filosofia contemporanea'] },
        { name: 'Matematica', icon: '🔢', topics: ['Analisi completa', 'Geometria non euclidea', 'Preparazione università'] },
        { name: 'Fisica', icon: '⚛️', topics: ['Fisica quantistica', 'Relatività generale', 'Astrofisica'] },
        { name: 'Scienze Naturali', icon: '🧬', topics: ['Biologia molecolare avanzata', 'Tettonica', 'Cambiamenti climatici'] },
        { name: 'Disegno e Storia dell\'Arte', icon: '🎨', topics: ['Arte contemporanea', 'Avanguardie', 'Design moderno'] }
      ],
      'Scienze Applicate': [
        { name: 'Lingua e Lettere Italiane', icon: '📖', topics: ['Novecento', 'Letteratura contemporanea', 'Esame di stato'] },
        { name: 'Lingua Straniera: Inglese', icon: '🇬🇧', topics: ['Academic English', 'IELTS/TOEFL prep', 'Technical writing'] },
        { name: 'Storia', icon: '🌍', topics: ['Secondo dopoguerra', 'Globalizzazione', 'Storia recente'] },
        { name: 'Filosofia', icon: '🤔', topics: ['Filosofia analitica', 'Post-modernismo', 'Etica applicata'] },
        { name: 'Matematica', icon: '🔢', topics: ['Topologia', 'Analisi numerica avanzata', 'Test universitari'] },
        { name: 'Informatica', icon: '💻', topics: ['AI avanzata', 'Sistemi distribuiti', 'Computer vision', 'NLP'] },
        { name: 'Fisica', icon: '⚛️', topics: ['Fisica delle particelle', 'Teoria delle stringhe', 'Fisica computazionale'] },
        { name: 'Scienze Naturali', icon: '🧬', topics: ['Genomica', 'Bioinformatica', 'Medicina personalizzata'] }
      ],
      'Biomedico': [
        { name: 'Matematica', icon: '🔢', topics: ['Biostatistica avanzata', 'Test d\'ingresso medicina', 'Modelli epidemici'] },
        { name: 'Scienze Naturali', icon: '🧬', topics: ['Oncologia molecolare', 'Neuroscienze', 'Medicina rigenerativa'] },
        { name: 'Laboratorio di Scienze', icon: '🔬', topics: ['Ricerca clinica', 'Trial clinici', 'Lab avanzato'] },
        { name: 'Storia e Filosofia', icon: '🤔', topics: ['Etica medica complessa', 'Intelligenza artificiale in medicina'] },
        { name: 'Fisica', icon: '⚛️', topics: ['Fisica medica avanzata', 'Nanotecnologie biomediche'] },
        { name: 'Diritto e Legislazione Sanitaria', icon: '⚖️', topics: ['Gestione sanitaria', 'Politiche salute pubblica'] },
        { name: 'Preparazione Test Medicina', icon: '🎓', topics: ['Logica', 'Cultura generale', 'Biologia', 'Chimica', 'Fisica'] }
      ],
      'STEM': [
        { name: 'Italiano', icon: '📖', topics: ['Comunicazione dell\'innovazione', 'Pitch presentation', 'Startup'] },
        { name: 'Storia', icon: '🌍', topics: ['Silicon Valley', 'Tech giants', 'Futuro tecnologia'] },
        { name: 'Filosofia', icon: '🤔', topics: ['AGI ethics', 'Posthuman', 'Digital society'] },
        { name: 'Matematica', icon: '🔢', topics: ['Analisi complessa', 'Teoria dei grafi', 'Ottimizzazione'] },
        { name: 'Informatica', icon: '💻', topics: ['Advanced AI', 'Quantum ML', 'Research methods', 'Thesis project'] },
        { name: 'Fisica', icon: '⚛️', topics: ['Quantum information', 'Fusion energy', 'Space tech'] },
        { name: 'Scienze Naturali', icon: '🧬', topics: ['Synthetic biology', 'Biocomputing', 'Astrobiology'] },
        { name: 'Progettazione e Tecnologia', icon: '⚙️', topics: ['Capstone project', 'Innovation lab', 'Entrepreneurship'] },
        { name: 'Preparazione Test Ingegneria', icon: '🎓', topics: ['Matematica', 'Fisica', 'Logica', 'Comprensione verbale'] },
        { name: 'Religione', icon: '✝️', topics: ['Etica finale', 'Futuro dell\'umanità', 'Valori universali'] }
      ]
    }
  };

  const navigateTo = (screen, direction = 'right') => {
    setSlideDirection(direction);
    setTimeout(() => setCurrentScreen(screen), 50);
  };

  const addToFavorites = (item) => {
    if (!favorites.find(f => f.name === item.name)) {
      setFavorites([...favorites, item]);
    }
  };

  const addToBook = (content) => {
    if (!personalBook.find(b => b.title === content.title)) {
      setPersonalBook([...personalBook, content]);
    }
  };

  const addToCurrentlyStudying = (subject) => {
    if (!currentlyStudying.find(s => s.name === subject.name)) {
      setCurrentlyStudying([...currentlyStudying, subject]);
    }
  };

  const removeFromCurrentlyStudying = (subjectName) => {
    setCurrentlyStudying(currentlyStudying.filter(s => s.name !== subjectName));
  };

  const completeWelcome = () => {
    navigateTo('setup');
  };

  const completeSetup = () => {
    setIsFirstLaunch(false);
    localStorage.setItem('bookableHasLaunched', 'true');
    navigateTo('home');
  };

  const togglePrioritySubject = (subject) => {
    const exists = prioritySubjects.find(s => s.name === subject.name);
    if (exists) {
      setPrioritySubjects(prioritySubjects.filter(s => s.name !== subject.name));
    } else {
      setPrioritySubjects([...prioritySubjects, subject]);
    }
  };

  const resetSmartBook = () => {
    setSmartBookStep('layout');
    setSelectedLayout(null);
    setBookTopic('');
    setGeneratedBook(null);
    setIsGenerating(false);
  };

  const generateSmartBook = async () => {
    setIsGenerating(true);
    setSmartBookStep('generating');
    
    try {
      // Prepara il prompt basato sul layout
      let styleInstructions = '';
      switch(selectedLayout.id) {
        case 'minimal':
          styleInstructions = 'Spiega in modo conciso e chiaro. Usa 2-3 paragrafi per sezione. Focus sui concetti essenziali.';
          break;
        case 'detailed':
          styleInstructions = 'Fornisci una spiegazione dettagliata e completa. Usa 4-5 paragrafi per sezione. Includi esempi pratici, approfondimenti e collegamenti con altri concetti.';
          break;
        case 'visual':
          styleInstructions = 'Usa descrizioni visuali, metafore e analogie. Aiuta lo studente a "vedere" i concetti. Suggerisci come visualizzare mentalmente l\'argomento.';
          break;
        case 'study':
          styleInstructions = 'Scrivi in modo chiaro per facilitare lo studio. Includi esempi pratici. Alla fine genera 3 domande di verifica con risposte dettagliate.';
          break;
      }

      const prompt = `Sei un esperto insegnante per studenti di liceo scientifico.

ARGOMENTO: ${bookTopic}

STILE: ${styleInstructions}

STRUTTURA RICHIESTA:
Scrivi ESATTAMENTE 3 sezioni separate da "---SECTION---":

SEZIONE 1 - Introduzione
Spiega cos'è ${bookTopic}, perché è importante studiarlo, e dove si applica nella vita reale o in altri campi di studio.

SEZIONE 2 - Concetti Fondamentali  
Spiega in dettaglio i principi e le idee chiave di ${bookTopic}. Se ci sono formule, leggi, o regole, spiegale chiaramente con esempi.

SEZIONE 3 - Applicazioni ed Esempi
Fornisci esempi concreti e applicazioni pratiche di ${bookTopic}. Mostra come viene usato nella realtà o come si risolve un problema tipico.

${selectedLayout.id === 'study' ? '\nAlla fine, dopo "---QUIZ---", scrivi 3 domande di verifica (Q1, Q2, Q3) con relative risposte (R1, R2, R3).' : ''}

Scrivi SOLO il contenuto richiesto in italiano, senza introduzioni tipo "Ecco la spiegazione" o conclusioni tipo "Spero sia chiaro". Vai diretto al punto.`;

      // Usa l'API di Anthropic (già disponibile in questo ambiente)
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "anthropic-version": "2023-06-01"
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 2000,
          messages: [
            { 
              role: "user", 
              content: prompt 
            }
          ]
        })
      });

      if (!response.ok) {
        throw new Error('API Error');
      }

      const data = await response.json();
      const generatedText = data.content[0].text;

      // Parse delle sezioni
      const sectionParts = generatedText.split('---SECTION---').filter(s => s.trim());
      const quizPart = generatedText.split('---QUIZ---')[1];

      const sections = [];
      const sectionTitles = ['Introduzione', 'Concetti Fondamentali', 'Applicazioni ed Esempi'];
      
      for (let i = 0; i < Math.min(3, sectionParts.length); i++) {
        sections.push({
          title: sectionTitles[i],
          content: sectionParts[i].trim(),
          image: `https://source.unsplash.com/800x450/?${encodeURIComponent(bookTopic)},${encodeURIComponent(sectionTitles[i])},education`
        });
      }

      // Se non ci sono abbastanza sezioni, usa il testo intero diviso
      if (sections.length < 3) {
        const fullText = sectionParts.join(' ');
        const thirdLength = Math.floor(fullText.length / 3);
        sections.length = 0;
        for (let i = 0; i < 3; i++) {
          sections.push({
            title: sectionTitles[i],
            content: fullText.substring(i * thirdLength, (i + 1) * thirdLength).trim(),
            image: `https://source.unsplash.com/800x450/?${encodeURIComponent(bookTopic)},${encodeURIComponent(sectionTitles[i])},education`
          });
        }
      }

      // Parse quiz se presente
      let quiz = null;
      if (selectedLayout.id === 'study' && quizPart) {
        quiz = parseQuiz(quizPart);
      } else if (selectedLayout.id === 'study') {
        quiz = [
          { 
            question: `Spiega brevemente il concetto principale di ${bookTopic}.`, 
            answer: 'Consulta la sezione "Concetti Fondamentali" per la risposta completa.' 
          },
          { 
            question: `Quali sono le applicazioni pratiche di ${bookTopic}?`, 
            answer: 'Consulta la sezione "Applicazioni ed Esempi" per la risposta completa.' 
          },
          { 
            question: `Perché è importante studiare ${bookTopic} in ${selectedSubjectForBook.name}?`, 
            answer: 'Consulta la sezione "Introduzione" per la risposta completa.' 
          }
        ];
      }

      const generatedBook = {
        title: bookTopic,
        subject: 'Materia Automatica', // L'AI deduce la materia dall'argomento
        layout: selectedLayout.name,
        sections: sections,
        quiz: quiz
      };
      
      setGeneratedBook(generatedBook);
      setIsGenerating(false);
      setSmartBookStep('result');
      
    } catch (error) {
      console.error('Errore generazione libro:', error);
      
      // Fallback con messaggio più chiaro
      const fallbackSections = generateContentSections(bookTopic, 'Materia Generale', selectedLayout.id);
      const imagesPromises = fallbackSections.map(async (section) => {
        return `https://source.unsplash.com/800x450/?${encodeURIComponent(bookTopic)},${encodeURIComponent(section.title)},education`;
      });
      
      const images = await Promise.all(imagesPromises);
      fallbackSections.forEach((section, index) => {
        section.image = images[index];
      });

      const generatedBook = {
        title: bookTopic,
        subject: 'Materia Generale',
        layout: selectedLayout.name,
        sections: fallbackSections,
        quiz: selectedLayout.id === 'study' ? generateQuizQuestions(bookTopic, 'Materia Generale') : null
      };
      
      setGeneratedBook(generatedBook);
      setIsGenerating(false);
      setSmartBookStep('result');
    }
  };

  const parseQuiz = (quizText) => {
    const questions = [];
    
    // Cerca pattern Q1:/Q2:/Q3: e R1:/R2:/R3:
    const qMatches = [...quizText.matchAll(/Q\d+[:\.]?\s*(.+?)(?=R\d+|Q\d+|$)/gs)];
    const rMatches = [...quizText.matchAll(/R\d+[:\.]?\s*(.+?)(?=Q\d+|R\d+|$)/gs)];
    
    for (let i = 0; i < Math.min(qMatches.length, rMatches.length, 3); i++) {
      if (qMatches[i] && rMatches[i]) {
        questions.push({
          question: qMatches[i][1].trim(),
          answer: rMatches[i][1].trim()
        });
      }
    }
    
    return questions.length > 0 ? questions : null;
  };

  const generateContentSections = (topic, subject, layoutId) => {
    // Contenuto base adattato al layout
    const baseIntro = `${topic} è un concetto fondamentale nello studio di ${subject}. La comprensione di questo argomento è essenziale per sviluppare una solida base di conoscenze nella materia e per affrontare con successo argomenti più avanzati.`;
    
    const baseConcepts = `I principi alla base di ${topic} si articolano in diversi aspetti interconnessi. Ogni elemento contribuisce alla comprensione globale dell'argomento e permette di applicare le conoscenze acquisite in contesti pratici e teorici.`;
    
    const baseApplications = `Le applicazioni pratiche di ${topic} sono molteplici e si estendono a diversi ambiti. Dalla teoria alla pratica, questo argomento trova utilizzo in numerosi contesti reali, dimostrando la sua rilevanza e importanza nello studio di ${subject}.`;

    switch(layoutId) {
      case 'minimal':
        return [
          {
            title: 'Introduzione',
            content: `${topic} rappresenta un concetto chiave in ${subject}. Si tratta di un elemento fondamentale per la comprensione della materia.`
          },
          {
            title: 'Concetti Chiave',
            content: `Gli aspetti principali di ${topic} includono le basi teoriche e i collegamenti con altri argomenti di ${subject}.`
          },
          {
            title: 'Applicazioni',
            content: `${topic} trova applicazione in diversi contesti pratici, dimostrando la sua utilità nello studio e nella pratica di ${subject}.`
          }
        ];
      
      case 'detailed':
        return [
          {
            title: 'Introduzione e Contesto',
            content: `${baseIntro} L'importanza di ${topic} emerge chiaramente quando si considera il suo ruolo nel contesto più ampio di ${subject}. Gli studiosi hanno dedicato particolare attenzione a questo argomento, sviluppando nel tempo diverse prospettive e approcci che ne hanno arricchito la comprensione. La padronanza di ${topic} permette di acquisire strumenti concettuali e pratici fondamentali per eccellere nello studio di ${subject}.`
          },
          {
            title: 'Concetti Fondamentali e Teoria',
            content: `${baseConcepts} Per comprendere appieno ${topic}, è necessario analizzare i suoi elementi costitutivi e le relazioni che li legano. Ogni componente gioca un ruolo specifico nel funzionamento complessivo, creando un sistema coerente e logicamente strutturato. L'analisi dettagliata di questi elementi permette di cogliere le sfumature e le complessità che caratterizzano ${topic}, fornendo una base solida per ulteriori approfondimenti.`
          },
          {
            title: 'Applicazioni Pratiche ed Esempi',
            content: `${baseApplications} Attraverso esempi concreti, è possibile osservare come ${topic} si manifesti nella realtà. Questi casi pratici dimostrano l'applicabilità delle conoscenze teoriche e permettono di consolidare la comprensione attraverso l'osservazione diretta. L'integrazione tra teoria e pratica costituisce un elemento essenziale per una piena padronanza di ${topic} nel contesto di ${subject}.`
          }
        ];
      
      case 'visual':
        return [
          {
            title: 'Visualizzazione del Concetto',
            content: `Immagina ${topic} come un sistema interconnesso di elementi che interagiscono tra loro. ${baseIntro} Visualizzando questi concetti come componenti di un tutto più grande, diventa più facile comprenderne il funzionamento e le relazioni interne.`
          },
          {
            title: 'Schema e Struttura',
            content: `La struttura di ${topic} può essere rappresentata attraverso diagrammi e schemi che ne evidenziano i collegamenti. ${baseConcepts} Osserva come ogni elemento si connette agli altri, formando una rete di relazioni che definisce l'essenza di ${topic}.`
          },
          {
            title: 'Esempi Visivi',
            content: `${baseApplications} Attraverso rappresentazioni grafiche e esempi illustrati, possiamo vedere concretamente come ${topic} si manifesta nella pratica. Le immagini e i diagrammi aiutano a fissare i concetti nella memoria e facilitano la comprensione.`
          }
        ];
      
      case 'study':
        return [
          {
            title: 'Fondamenti',
            content: `${baseIntro} È importante memorizzare i concetti chiave e comprendere le loro implicazioni pratiche. Questo argomento richiede sia comprensione teorica che capacità di applicazione pratica.`
          },
          {
            title: 'Approfondimento',
            content: `${baseConcepts} Durante lo studio, concentrati sui collegamenti tra i diversi elementi e su come si integrano nel contesto più ampio di ${subject}. Prendi appunti sui punti chiave e crea schemi riassuntivi.`
          },
          {
            title: 'Verifica e Pratica',
            content: `${baseApplications} Metti alla prova la tua comprensione attraverso esercizi pratici e domande di verifica. Questo ti permetterà di consolidare le conoscenze acquisite e identificare eventuali lacune da colmare.`
          }
        ];
      
      default:
        return [
          {
            title: 'Introduzione',
            content: baseIntro
          },
          {
            title: 'Concetti Fondamentali',
            content: baseConcepts
          },
          {
            title: 'Applicazioni Pratiche',
            content: baseApplications
          }
        ];
    }
  };

  const generateQuizQuestions = (topic, subject) => {
    return [
      {
        question: `Definisci brevemente il concetto di ${topic} nel contesto di ${subject}.`,
        answer: `${topic} è un elemento fondamentale di ${subject} che comprende diversi aspetti teorici e pratici. La sua comprensione è essenziale per padroneggiare la materia.`
      },
      {
        question: `Quali sono i principali aspetti da considerare quando si studia ${topic}?`,
        answer: `Gli aspetti principali includono le basi teoriche, i collegamenti con altri argomenti, e le applicazioni pratiche. È importante comprendere sia il contesto che i dettagli specifici.`
      },
      {
        question: `Come si applica ${topic} in situazioni pratiche relative a ${subject}?`,
        answer: `${topic} trova applicazione in diversi contesti pratici, permettendo di risolvere problemi concreti e di approfondire la comprensione teorica attraverso l'esperienza diretta.`
      }
    ];
  };

  // Setup Screen
  const SetupScreen = () => {
    const [localName, setLocalName] = useState(userName);
    const canProceedStep0 = localName.trim().length > 0;
    const canProceedStep1 = selectedYear !== null;
    const canProceedStep2 = selectedAddress !== null;
    const canProceedStep3 = prioritySubjects.length >= 3;

    const yearIndex = selectedYear ? selectedYear.charAt(0) : '1';
    const availableSubjects = selectedAddress && subjects[yearIndex]?.[selectedAddress] || [];

    const handleNext = () => {
      if (setupStep === 0) {
        setUserName(localName); // Salva il nome solo quando clicca continua
      }
      if (setupStep < 3) {
        setSetupStep(setupStep + 1);
      } else {
        // Aggiungi automaticamente le materie prioritarie alle materie in studio
        setPrioritySubjects(prev => {
          const newStudying = [...prev];
          setCurrentlyStudying(newStudying);
          return prev;
        });
        completeSetup();
      }
    };

    const handleBack = () => {
      if (setupStep > 0) {
        setSetupStep(setupStep - 1);
      }
    };

    const canProceed = () => {
      switch(setupStep) {
        case 0: return canProceedStep0;
        case 1: return canProceedStep1;
        case 2: return canProceedStep2;
        case 3: return canProceedStep3;
        default: return false;
      }
    };

    return (
      <div className="setup-screen">
        <div className="setup-progress">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${((setupStep + 1) / 4) * 100}%` }}
            />
          </div>
          <div className="progress-text">Passo {setupStep + 1} di 4</div>
        </div>

        <div className="setup-content">
          <div className="setup-step" style={{ display: setupStep === 0 ? 'block' : 'none' }}>
            <div className="setup-icon">👋</div>
            <h2 className="setup-title">Come ti chiami?</h2>
            <p className="setup-description">Personalizza la tua esperienza</p>
            <input
              type="text"
              className="setup-input"
              placeholder="Il tuo nome"
              value={localName}
              onChange={(e) => setLocalName(e.target.value)}
            />
          </div>
          
          <div className="setup-step" style={{ display: setupStep === 1 ? 'block' : 'none' }}>
            <div className="setup-icon">📅</div>
            <h2 className="setup-title">Che anno frequenti?</h2>
            <p className="setup-description">Seleziona il tuo anno scolastico</p>
            <div className="setup-year-grid">
              {years.map((year, index) => (
                <div
                  key={index}
                  className={`setup-year-card ${selectedYear === year ? 'selected' : ''}`}
                  onClick={() => setSelectedYear(year)}
                >
                  <div className="setup-year-number">{index + 1}</div>
                  <div className="setup-year-text">{year}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="setup-step" style={{ display: setupStep === 2 ? 'block' : 'none' }}>
            <div className="setup-icon">🎓</div>
            <h2 className="setup-title">Quale indirizzo?</h2>
            <p className="setup-description">Scegli il tuo percorso di studi</p>
            <div className="setup-address-grid">
              {addresses.map((address, index) => (
                <div
                  key={index}
                  className={`setup-address-card ${selectedAddress === address.name ? 'selected' : ''}`}
                  onClick={() => setSelectedAddress(address.name)}
                >
                  <div className="setup-address-icon">{address.icon}</div>
                  <div className="setup-address-name">{address.name}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="setup-step" style={{ display: setupStep === 3 ? 'block' : 'none' }}>
            <div className="setup-icon">⭐</div>
            <h2 className="setup-title">Materie prioritarie</h2>
            <p className="setup-description">Seleziona almeno 3 materie su cui concentrarti</p>
            <div className="priority-count">
              {prioritySubjects.length} di {availableSubjects.length} selezionate
            </div>
            <div className="setup-subjects-grid">
              {availableSubjects.map((subject, index) => {
                const isPriority = prioritySubjects.find(s => s.name === subject.name);
                return (
                  <div
                    key={index}
                    className={`setup-subject-card ${isPriority ? 'priority' : ''}`}
                    onClick={() => togglePrioritySubject(subject)}
                  >
                    <div className="setup-subject-icon">{subject.icon}</div>
                    <div className="setup-subject-name">{subject.name}</div>
                    {isPriority && (
                      <div className="priority-badge">★</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="setup-actions">
          {setupStep > 0 && (
            <button className="setup-button secondary" onClick={handleBack}>
              Indietro
            </button>
          )}
          <button 
            className="setup-button primary"
            onClick={handleNext}
            disabled={!canProceed()}
          >
            {setupStep === 3 ? 'Completa' : 'Continua'}
          </button>
        </div>
      </div>
    );
  };

  // Welcome Screen
  const WelcomeScreen = () => {
    const [currentStep, setCurrentStep] = useState(0);

    const steps = [
      {
        icon: '📚',
        title: 'Benvenuto in Bookable',
        subtitle: 'Il tuo compagno di studio personalizzato',
        description: 'Organizza le tue materie, crea il tuo libro di studio e raggiungi i tuoi obiettivi accademici.'
      },
      {
        icon: '🎯',
        title: 'Scegli Le Tue Materie',
        subtitle: 'Studio personalizzato',
        description: 'Seleziona solo le materie che stai studiando e concentrati su ciò che conta davvero.'
      },
      {
        icon: '📖',
        title: 'Crea Il Tuo Libro',
        subtitle: 'Contenuti su misura',
        description: 'Aggiungi argomenti e materie per creare un libro di studio personalizzato, sempre con te.'
      },
      {
        icon: '✨',
        title: 'Inizia Subito',
        subtitle: 'Tutto pronto',
        description: 'Seleziona il tuo anno e indirizzo per iniziare il tuo percorso di studio con Bookable.'
      }
    ];

    const currentStepData = steps[currentStep];

    return (
      <div className="welcome-screen">
        <div className="welcome-content">
          <div className="welcome-icon-container">
            <div className="welcome-icon">{currentStepData.icon}</div>
          </div>
          
          <div className="welcome-text">
            <h1 className="welcome-title">{currentStepData.title}</h1>
            <p className="welcome-subtitle">{currentStepData.subtitle}</p>
            <p className="welcome-description">{currentStepData.description}</p>
          </div>

          <div className="welcome-pagination">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`pagination-dot ${index === currentStep ? 'active' : ''}`}
              />
            ))}
          </div>

          <div className="welcome-actions">
            {currentStep < steps.length - 1 ? (
              <>
                <button 
                  className="welcome-button primary"
                  onClick={() => setCurrentStep(currentStep + 1)}
                >
                  Continua
                </button>
                <button 
                  className="welcome-button secondary"
                  onClick={completeWelcome}
                >
                  Salta
                </button>
              </>
            ) : (
              <button 
                className="welcome-button primary"
                onClick={completeWelcome}
              >
                Inizia
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Home Screen
  const HomeScreen = () => (
    <div className={`screen ${slideDirection === 'right' ? 'slide-in-right' : 'slide-in-left'}`}>
      <div className="home-header">
        <h1 className="app-title">bookable</h1>
        {userName && <p className="app-subtitle">Ciao, {userName}! 👋</p>}
        {!userName && <p className="app-subtitle">Il tuo studio personalizzato</p>}
      </div>

      <div className="home-content">
        <div className="selection-card profile-card" onClick={() => navigateTo('settings')}>
          <div className="card-icon">👤</div>
          <div className="card-text">
            <h3>{userName} - {selectedYear} {selectedAddress}</h3>
            <p>Tap per modificare profilo</p>
          </div>
          <ChevronRight size={20} className="chevron" />
        </div>

        <div className="selection-card stats-card">
          <div className="card-icon">📊</div>
          <div className="card-text">
            <h3>Le Tue Statistiche</h3>
            <p>{currentlyStudying.length} materie • {personalBook.length} capitoli</p>
          </div>
        </div>

        {selectedYear && selectedAddress && (
          <div className="selection-card" onClick={() => navigateTo('subjects')}>
            <div className="card-icon">📚</div>
            <div className="card-text">
              <h3>Le Mie Materie</h3>
              <p>{currentlyStudying.length > 0 ? `${currentlyStudying.length} materie in studio` : 'Aggiungi le tue materie'}</p>
            </div>
            <ChevronRight size={20} className="chevron" />
          </div>
        )}

        <div className="search-card" onClick={() => navigateTo('search')}>
          <Search size={24} className="search-icon" />
          <input 
            type="text" 
            placeholder="Cerca argomenti, materie..."
            readOnly
          />
        </div>

        <div className="selection-card highlight" onClick={() => navigateTo('book')}>
          <div className="card-icon">🤖</div>
          <div className="card-text">
            <h3>Libro Intelligente</h3>
            <p>Crea libri con AI per qualsiasi argomento</p>
          </div>
          <ChevronRight size={20} className="chevron" />
        </div>
      </div>

      <div className="bottom-nav">
        <button className="nav-button active">
          <Book size={24} />
          <span>Home</span>
        </button>
        <button className="nav-button" onClick={() => navigateTo('search')}>
          <Search size={24} />
          <span>Cerca</span>
        </button>
        <button className="nav-button" onClick={() => navigateTo('book')}>
          <FileText size={24} />
          <span>Libro</span>
        </button>
        <button className="nav-button" onClick={() => navigateTo('settings')}>
          <Settings size={24} />
          <span>Impostazioni</span>
        </button>
      </div>
    </div>
  );

  // Year Selection Screen
  const YearSelectionScreen = () => (
    <div className={`screen ${slideDirection === 'right' ? 'slide-in-right' : 'slide-in-left'}`}>
      <div className="nav-bar">
        <button className="back-button" onClick={() => navigateTo('home', 'left')}>
          <ChevronLeft size={24} />
        </button>
        <h2>Seleziona Anno</h2>
        <div style={{ width: 24 }}></div>
      </div>

      <div className="year-grid">
        {years.map((year, index) => (
          <div
            key={index}
            className={`year-card ${selectedYear === year ? 'selected' : ''}`}
            onClick={() => {
              setSelectedYear(year);
              setTimeout(() => navigateTo('home', 'left'), 300);
            }}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="year-number">{index + 1}</div>
            <div className="year-text">{year}</div>
          </div>
        ))}
      </div>
    </div>
  );

  // Address Selection Screen
  const AddressSelectionScreen = () => (
    <div className={`screen ${slideDirection === 'right' ? 'slide-in-right' : 'slide-in-left'}`}>
      <div className="nav-bar">
        <button className="back-button" onClick={() => navigateTo('home', 'left')}>
          <ChevronLeft size={24} />
        </button>
        <h2>Seleziona Indirizzo</h2>
        <div style={{ width: 24 }}></div>
      </div>

      <div className="address-grid">
        {addresses.map((address, index) => (
          <div
            key={index}
            className={`address-card ${selectedAddress === address.name ? 'selected' : ''}`}
            onClick={() => {
              setSelectedAddress(address.name);
              setTimeout(() => navigateTo('home', 'left'), 300);
            }}
            style={{ 
              animationDelay: `${index * 0.1}s`,
              borderColor: selectedAddress === address.name ? address.color : 'transparent'
            }}
          >
            <div className="address-icon" style={{ fontSize: '48px' }}>{address.icon}</div>
            <div className="address-name">{address.name}</div>
          </div>
        ))}
      </div>
    </div>
  );

  // Subjects Screen
  const SubjectsScreen = () => {
    const yearIndex = selectedYear ? selectedYear.charAt(0) : '1';
    const allSubjects = subjects[yearIndex]?.[selectedAddress] || [];
    const [expandedCards, setExpandedCards] = useState({});

    const toggleCard = (index) => {
      setExpandedCards(prev => ({
        ...prev,
        [index]: !prev[index]
      }));
    };

    const handleAddToBook = (subject, index) => {
      addToBook({ title: subject.name, topics: subject.topics });
      // Chiudi la card dopo l'aggiunta
      setExpandedCards(prev => ({
        ...prev,
        [index]: false
      }));
    };

    return (
      <div className={`screen ${slideDirection === 'right' ? 'slide-in-right' : 'slide-in-left'}`}>
        <div className="nav-bar">
          <button className="back-button" onClick={() => navigateTo('home', 'left')}>
            <ChevronLeft size={24} />
          </button>
          <h2>Le Mie Materie</h2>
          <div style={{ width: 24 }}></div>
        </div>

        <div className="subjects-content">
          <div className="year-badge">{selectedYear} - {selectedAddress}</div>
          
          {currentlyStudying.length > 0 && (
            <>
              <div className="section-header">
                <h3>Materie in Studio</h3>
                <p>{currentlyStudying.length} {currentlyStudying.length === 1 ? 'materia' : 'materie'}</p>
              </div>

              <div className="studying-grid">
                {currentlyStudying.map((subject, index) => {
                  const isExpanded = expandedCards[`studying-${index}`];
                  return (
                    <div 
                      key={index} 
                      className={`studying-card ${isExpanded ? 'expanded' : ''}`}
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <div 
                        className="subject-header clickable"
                        onClick={() => toggleCard(`studying-${index}`)}
                      >
                        <div className="subject-icon">{subject.icon}</div>
                        <h3>{subject.name}</h3>
                        <button 
                          className="remove-button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeFromCurrentlyStudying(subject.name);
                          }}
                        >
                          ×
                        </button>
                      </div>
                      
                      {isExpanded && (
                        <div className="card-expandable-content">
                          <div className="subject-topics">
                            {subject.topics.map((topic, i) => (
                              <span key={i} className="topic-tag">{topic}</span>
                            ))}
                          </div>
                          <button 
                            className="add-button"
                            onClick={() => handleAddToBook(subject, `studying-${index}`)}
                          >
                            <Plus size={16} /> Aggiungi al libro
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}

          <div className="section-header" style={{ marginTop: currentlyStudying.length > 0 ? '32px' : '0' }}>
            <h3>Tutte le Materie Disponibili</h3>
            <p>Tocca per aggiungere alle tue materie</p>
          </div>

          <div className="all-subjects-grid">
            {allSubjects.map((subject, index) => {
              const isStudying = currentlyStudying.find(s => s.name === subject.name);
              return (
                <div
                  key={index}
                  className={`available-subject-card ${isStudying ? 'already-added' : ''}`}
                  onClick={() => !isStudying && addToCurrentlyStudying(subject)}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="subject-icon-large">{subject.icon}</div>
                  <div className="subject-name-compact">{subject.name}</div>
                  {isStudying && (
                    <div className="added-badge">✓ In studio</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // Search Screen
  const SearchScreen = () => {
    const [localSearch, setLocalSearch] = useState('');
    const [searchResults, setSearchResults] = useState([]);

    const handleSearch = (query) => {
      setLocalSearch(query);
      if (query.length > 2) {
        // Simulazione risultati AI
        setSearchResults([
          { name: 'Teorema di Pitagora', subject: 'Matematica', icon: '🔢', preview: 'In un triangolo rettangolo...' },
          { name: 'Fotosintesi Clorofilliana', subject: 'Scienze', icon: '🧬', preview: 'Processo biologico che...' },
          { name: 'Rivoluzione Francese', subject: 'Storia', icon: '🌍', preview: 'Evento storico del 1789...' }
        ]);
      } else {
        setSearchResults([]);
      }
    };

    return (
      <div className={`screen ${slideDirection === 'right' ? 'slide-in-right' : 'slide-in-left'}`}>
        <div className="nav-bar">
          <button className="back-button" onClick={() => navigateTo('home', 'left')}>
            <ChevronLeft size={24} />
          </button>
          <h2>Ricerca AI</h2>
          <div style={{ width: 24 }}></div>
        </div>

        <div className="search-content">
          <div className="search-bar-container">
            <Search size={20} className="search-icon-input" />
            <input
              type="text"
              className="search-input"
              placeholder="Cerca argomenti, concetti, materie..."
              value={localSearch}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>

          {searchResults.length > 0 && (
            <div className="search-results">
              {searchResults.map((result, index) => (
                <div key={index} className="result-card">
                  <div className="result-icon">{result.icon}</div>
                  <div className="result-content">
                    <h4>{result.name}</h4>
                    <p className="result-subject">{result.subject}</p>
                    <p className="result-preview">{result.preview}</p>
                  </div>
                  <div className="result-actions">
                    <button onClick={() => addToFavorites(result)} className="icon-button">
                      <Star size={20} />
                    </button>
                    <button onClick={() => addToBook({ title: result.name, content: result.preview })} className="icon-button">
                      <Plus size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {localSearch.length > 0 && searchResults.length === 0 && (
            <div className="empty-state">
              <Search size={48} />
              <p>Nessun risultato trovato</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Smart Book Screen (Libro Intelligente)
  const SmartBookScreen = () => {
    const [localTopic, setLocalTopic] = useState(bookTopic);
    
    const renderStepContent = () => {
      switch(smartBookStep) {
        case 'layout':
          return (
            <div className="smart-book-step">
              <div className="smart-book-icon">🎨</div>
              <h2 className="smart-book-title">Scegli il Layout</h2>
              <p className="smart-book-description">Seleziona lo stile per il tuo libro</p>
              
              <div className="smart-book-layouts-grid">
                {bookLayouts.map((layout, index) => (
                  <div
                    key={index}
                    className={`smart-book-layout-card ${selectedLayout?.id === layout.id ? 'selected' : ''}`}
                    onClick={() => {
                      setSelectedLayout(layout);
                      setSmartBookStep('topic');
                    }}
                  >
                    <div className="layout-icon">{layout.icon}</div>
                    <h3>{layout.name}</h3>
                    <p>{layout.description}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        
        case 'topic':
          return (
            <div className="smart-book-step">
              <div className="smart-book-icon">✍️</div>
              <h2 className="smart-book-title">Scrivi l'Argomento</h2>
              <p className="smart-book-description">L'AI creerà un libro personalizzato</p>
              
              <textarea
                className="topic-input"
                placeholder="Es: Il Teorema di Pitagora, La Fotosintesi Clorofilliana, La Rivoluzione Francese..."
                value={localTopic}
                onChange={(e) => setLocalTopic(e.target.value)}
                rows={4}
              />
              
              <div className="topic-summary">
                <div className="summary-item">
                  <span>Layout:</span>
                  <strong>{selectedLayout?.name}</strong>
                </div>
              </div>
              
              <button
                className="generate-button"
                onClick={() => {
                  setBookTopic(localTopic); // Salva il topic nello stato globale
                  generateSmartBook();
                }}
                disabled={!localTopic.trim()}
              >
                <Star size={20} />
                Genera Libro Intelligente
              </button>
            </div>
          );
        
        case 'generating':
          return (
            <div className="smart-book-step generating">
              <div className="generating-animation">
                <div className="spinner"></div>
              </div>
              <h2 className="smart-book-title">Creazione in corso...</h2>
              <p className="smart-book-description">L'AI sta generando il tuo libro personalizzato</p>
              <div className="generating-steps">
                <div className="gen-step active">📖 Analisi argomento</div>
                <div className="gen-step active">🎨 Ricerca immagini</div>
                <div className="gen-step">📝 Impaginazione</div>
              </div>
            </div>
          );
        
        case 'result':
          return (
            <div className="smart-book-result">
              <div className="result-header">
                <h1 className="result-title">{generatedBook?.title}</h1>
                <div className="result-meta">
                  <span>{generatedBook?.subject}</span>
                  <span>•</span>
                  <span>{generatedBook?.layout}</span>
                </div>
              </div>
              
              <div className="book-pages-container">
                {generatedBook?.sections.map((section, index) => (
                  <div key={index} className="book-page-spread">
                    {/* Pagina Sinistra */}
                    <div className="book-page left-page">
                      <div className="page-header">
                        <span className="chapter-label">CAPITOLO {index + 1}</span>
                      </div>
                      
                      <h2 className="page-title">{section.title}</h2>
                      
                      <div className="page-content">
                        <div className="dropcap-paragraph">
                          <span className="dropcap">{section.content.charAt(0)}</span>
                          <span className="dropcap-text">{section.content.substring(1, 150)}</span>
                        </div>
                        
                        <p className="body-text">
                          {section.content.substring(150)}
                        </p>
                      </div>
                      
                      <div className="page-number">{index * 2 + 1}</div>
                    </div>
                    
                    {/* Pagina Destra */}
                    <div className="book-page right-page">
                      <div className="page-header">
                        <span className="section-title">{generatedBook?.title}</span>
                      </div>
                      
                      {section.image && (
                        <div className="page-image-container">
                          <img src={section.image} alt={section.title} className="page-image" />
                          <p className="image-caption">
                            Fig. {index + 1} - Illustrazione relativa a {section.title.toLowerCase()}
                          </p>
                        </div>
                      )}
                      
                      <p className="body-text continuation">
                        {section.additionalContent || `Continua l'approfondimento su ${section.title}. Questo argomento presenta molteplici aspetti che meritano particolare attenzione e studio dettagliato.`}
                      </p>
                      
                      <div className="page-number">{index * 2 + 2}</div>
                    </div>
                  </div>
                ))}
                
                {generatedBook?.quiz && (
                  <div className="book-page-spread">
                    <div className="book-page left-page quiz-page">
                      <div className="page-header">
                        <span className="chapter-label">VERIFICA</span>
                      </div>
                      
                      <h2 className="page-title">Domande di Verifica</h2>
                      
                      <div className="quiz-content">
                        {generatedBook.quiz.map((q, index) => (
                          <div key={index} className="quiz-question">
                            <div className="question-number">{index + 1}</div>
                            <p className="question-text">{q.question}</p>
                          </div>
                        ))}
                      </div>
                      
                      <div className="page-number">{generatedBook.sections.length * 2 + 1}</div>
                    </div>
                    
                    <div className="book-page right-page quiz-page">
                      <div className="page-header">
                        <span className="section-title">Risposte</span>
                      </div>
                      
                      <div className="quiz-content">
                        {generatedBook.quiz.map((q, index) => (
                          <div key={index} className="quiz-answer">
                            <div className="answer-number">{index + 1}</div>
                            <p className="answer-text">{q.answer}</p>
                          </div>
                        ))}
                      </div>
                      
                      <div className="page-number">{generatedBook.sections.length * 2 + 2}</div>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="result-actions">
                <button className="primary-button">
                  <Download size={20} />
                  Esporta PDF
                </button>
                <button className="secondary-button" onClick={resetSmartBook}>
                  Crea Nuovo Libro
                </button>
              </div>
            </div>
          );
        
        default:
          return null;
      }
    };

    return (
      <div className={`screen ${slideDirection === 'right' ? 'slide-in-right' : 'slide-in-left'}`}>
        <div className="nav-bar">
          <button className="back-button" onClick={() => {
            if (smartBookStep === 'layout' || smartBookStep === 'result') {
              navigateTo('home', 'left');
            } else if (smartBookStep === 'topic') {
              setSmartBookStep('layout');
            }
          }}>
            <ChevronLeft size={24} />
          </button>
          <h2>Libro Intelligente</h2>
          <div style={{ width: 24 }}></div>
        </div>

        <div className="smart-book-content">
          {renderStepContent()}
        </div>
      </div>
    );
  };

  // Settings Screen
  const SettingsScreen = () => (
    <div className={`screen ${slideDirection === 'right' ? 'slide-in-right' : 'slide-in-left'}`}>
      <div className="nav-bar">
        <button className="back-button" onClick={() => navigateTo('home', 'left')}>
          <ChevronLeft size={24} />
        </button>
        <h2>Impostazioni</h2>
        <div style={{ width: 24 }}></div>
      </div>

      <div className="settings-content">
        <div className="settings-section">
          <h3>Profilo</h3>
          <div className="setting-item" onClick={() => {
            const newName = prompt('Inserisci il tuo nome:', userName);
            if (newName && newName.trim()) setUserName(newName.trim());
          }}>
            <div className="setting-info">
              <span>Nome</span>
              <p className="setting-description">{userName}</p>
            </div>
            <ChevronRight size={20} className="chevron" />
          </div>
          <div className="setting-item" onClick={() => navigateTo('year-selection')}>
            <div className="setting-info">
              <span>Anno Scolastico</span>
              <p className="setting-description">{selectedYear}</p>
            </div>
            <ChevronRight size={20} className="chevron" />
          </div>
          <div className="setting-item" onClick={() => navigateTo('address-selection')}>
            <div className="setting-info">
              <span>Indirizzo</span>
              <p className="setting-description">{selectedAddress}</p>
            </div>
            <ChevronRight size={20} className="chevron" />
          </div>
        </div>

        <div className="settings-section">
          <h3>Aspetto</h3>
          <div className="setting-item">
            <div className="setting-info">
              <span>Modalità Scura</span>
            </div>
            <button 
              className={`toggle ${darkMode ? 'active' : ''}`}
              onClick={() => setDarkMode(!darkMode)}
            >
              <div className="toggle-slider"></div>
            </button>
          </div>
        </div>

        <div className="settings-section">
          <h3>Studio</h3>
          <div className="setting-item">
            <div className="setting-info">
              <span>Notifiche di Studio</span>
              <p className="setting-description">Ricevi promemoria giornalieri</p>
            </div>
            <ChevronRight size={20} className="chevron" />
          </div>
          <div className="setting-item">
            <div className="setting-info">
              <span>Obiettivi Settimanali</span>
              <p className="setting-description">Imposta i tuoi obiettivi</p>
            </div>
            <ChevronRight size={20} className="chevron" />
          </div>
        </div>

        <div className="settings-section">
          <h3>Informazioni</h3>
          <div className="setting-item">
            <span>Versione</span>
            <span className="setting-value">1.0.0</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome': return <WelcomeScreen />;
      case 'setup': return <SetupScreen />;
      case 'home': return <HomeScreen />;
      case 'year-selection': return <YearSelectionScreen />;
      case 'address-selection': return <AddressSelectionScreen />;
      case 'subjects': return <SubjectsScreen />;
      case 'search': return <SearchScreen />;
      case 'book': return <SmartBookScreen />;
      case 'settings': return <SettingsScreen />;
      default: return <HomeScreen />;
    }
  };

  return (
    <div className={`app-container ${darkMode ? 'dark-mode' : ''}`}>
      {renderScreen()}
      <style jsx>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .app-container {
          width: 100%;
          max-width: 430px;
          height: 932px;
          margin: 0 auto;
          background: #FFFFFF;
          font-family: -apple-system, BlinkMacSystemFont, 'San Francisco', 'Segoe UI', sans-serif;
          overflow: hidden;
          position: relative;
          border-radius: 40px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
          color: #000000;
        }

        .app-container.dark-mode {
          background: #000000;
          color: #FFFFFF;
        }

        /* Welcome Screen */
        .welcome-screen {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px;
          background: #FFFFFF;
        }

        .dark-mode .welcome-screen {
          background: #000000;
        }

        .welcome-content {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          text-align: center;
          padding: 60px 0 40px;
        }

        .welcome-icon-container {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: scaleInBounce 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes scaleInBounce {
          0% {
            opacity: 0;
            transform: scale(0.3);
          }
          50% {
            transform: scale(1.05);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        .welcome-icon {
          font-size: 120px;
          margin-bottom: 20px;
        }

        .welcome-text {
          margin-bottom: 40px;
          animation: fadeInUp 0.6s ease-out 0.3s both;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .welcome-title {
          font-size: 34px;
          font-weight: 700;
          margin-bottom: 8px;
          letter-spacing: -0.5px;
        }

        .welcome-subtitle {
          font-size: 20px;
          font-weight: 600;
          color: #A3AAAE;
          margin-bottom: 16px;
        }

        .welcome-description {
          font-size: 16px;
          line-height: 1.5;
          color: #A3AAAE;
          max-width: 320px;
          margin: 0 auto;
        }

        .welcome-pagination {
          display: flex;
          gap: 8px;
          margin-bottom: 32px;
          animation: fadeIn 0.6s ease-out 0.4s both;
        }

        .pagination-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #F5F5F7;
          transition: all 0.3s ease;
        }

        .dark-mode .pagination-dot {
          background: #1D1D1F;
        }

        .pagination-dot.active {
          width: 24px;
          border-radius: 4px;
          background: #000000;
        }

        .dark-mode .pagination-dot.active {
          background: #FFFFFF;
        }

        .welcome-actions {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 12px;
          animation: fadeInUp 0.6s ease-out 0.5s both;
        }

        .welcome-button {
          width: 100%;
          padding: 16px;
          border-radius: 12px;
          font-size: 17px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          border: none;
        }

        .welcome-button.primary {
          background: #000000;
          color: #FFFFFF;
        }

        .dark-mode .welcome-button.primary {
          background: #FFFFFF;
          color: #000000;
        }

        .welcome-button.primary:active {
          transform: scale(0.98);
          opacity: 0.8;
        }

        .welcome-button.secondary {
          background: transparent;
          color: #A3AAAE;
          font-weight: 500;
        }

        .welcome-button.secondary:active {
          opacity: 0.6;
        }

        /* Setup Screen */
        .setup-screen {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          background: #FFFFFF;
        }

        .dark-mode .setup-screen {
          background: #000000;
        }

        .setup-progress {
          padding: 60px 24px 20px;
        }

        .progress-bar {
          width: 100%;
          height: 4px;
          background: #F5F5F7;
          border-radius: 2px;
          overflow: hidden;
          margin-bottom: 8px;
        }

        .dark-mode .progress-bar {
          background: #1D1D1F;
        }

        .progress-fill {
          height: 100%;
          background: #000000;
          transition: width 0.3s ease;
        }

        .dark-mode .progress-fill {
          background: #FFFFFF;
        }

        .progress-text {
          font-size: 13px;
          color: #A3AAAE;
          text-align: center;
        }

        .setup-content {
          flex: 1;
          padding: 20px 24px;
          overflow-y: auto;
        }

        .setup-step {
          animation: fadeInUp 0.4s ease-out;
        }

        .setup-icon {
          font-size: 80px;
          text-align: center;
          margin-bottom: 24px;
        }

        .setup-title {
          font-size: 28px;
          font-weight: 700;
          text-align: center;
          margin-bottom: 8px;
        }

        .setup-description {
          font-size: 16px;
          color: #A3AAAE;
          text-align: center;
          margin-bottom: 32px;
        }

        .setup-input {
          width: 100%;
          padding: 16px 20px;
          border-radius: 12px;
          border: 2px solid #F5F5F7;
          font-size: 17px;
          font-family: inherit;
          background: #FFFFFF;
          color: #000000;
          transition: all 0.2s;
        }

        .dark-mode .setup-input {
          background: #1D1D1F;
          color: #FFFFFF;
          border-color: #1D1D1F;
        }

        .setup-input:focus {
          outline: none;
          border-color: #000000;
        }

        .dark-mode .setup-input:focus {
          border-color: #FFFFFF;
        }

        .setup-year-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }

        .setup-year-card {
          background: #FFFFFF;
          border: 2px solid #F5F5F7;
          border-radius: 16px;
          padding: 24px;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .dark-mode .setup-year-card {
          background: #1D1D1F;
          border-color: #1D1D1F;
        }

        .setup-year-card:active {
          transform: scale(0.95);
        }

        .setup-year-card.selected {
          background: #000000;
          color: #FFFFFF;
          border-color: #000000;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }

        .dark-mode .setup-year-card.selected {
          background: #FFFFFF;
          color: #000000;
          border-color: #FFFFFF;
        }

        .setup-year-number {
          font-size: 36px;
          font-weight: 700;
          margin-bottom: 4px;
        }

        .setup-year-text {
          font-size: 14px;
          font-weight: 500;
        }

        .setup-address-grid {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .setup-address-card {
          background: #FFFFFF;
          border: 2px solid #F5F5F7;
          border-radius: 16px;
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 16px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .dark-mode .setup-address-card {
          background: #1D1D1F;
          border-color: #1D1D1F;
        }

        .setup-address-card:active {
          transform: scale(0.98);
        }

        .setup-address-card.selected {
          border-color: #000000;
          background: #F5F5F7;
        }

        .dark-mode .setup-address-card.selected {
          border-color: #FFFFFF;
          background: #000000;
        }

        .setup-address-icon {
          font-size: 32px;
        }

        .setup-address-name {
          font-size: 17px;
          font-weight: 600;
          flex: 1;
        }

        .priority-count {
          text-align: center;
          font-size: 15px;
          font-weight: 600;
          color: #000000;
          margin-bottom: 20px;
          padding: 12px;
          background: #F5F5F7;
          border-radius: 12px;
        }

        .dark-mode .priority-count {
          background: #1D1D1F;
          color: #FFFFFF;
        }

        .setup-subjects-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }

        .setup-subject-card {
          background: #FFFFFF;
          border: 2px solid #F5F5F7;
          border-radius: 16px;
          padding: 16px;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
        }

        .dark-mode .setup-subject-card {
          background: #1D1D1F;
          border-color: #1D1D1F;
        }

        .setup-subject-card:active {
          transform: scale(0.95);
        }

        .setup-subject-card.priority {
          border-color: #000000;
          background: #F5F5F7;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .dark-mode .setup-subject-card.priority {
          border-color: #FFFFFF;
          background: #000000;
        }

        .setup-subject-icon {
          font-size: 32px;
          margin-bottom: 8px;
        }

        .setup-subject-name {
          font-size: 12px;
          font-weight: 600;
          line-height: 1.3;
        }

        .priority-badge {
          position: absolute;
          top: 8px;
          right: 8px;
          font-size: 16px;
        }

        .setup-actions {
          padding: 20px 24px 40px;
          display: flex;
          gap: 12px;
        }

        .setup-button {
          flex: 1;
          padding: 16px;
          border-radius: 12px;
          font-size: 17px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          border: none;
        }

        .setup-button.primary {
          background: #000000;
          color: #FFFFFF;
        }

        .dark-mode .setup-button.primary {
          background: #FFFFFF;
          color: #000000;
        }

        .setup-button.primary:active:not(:disabled) {
          transform: scale(0.98);
          opacity: 0.8;
        }

        .setup-button.primary:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        .setup-button.secondary {
          background: transparent;
          color: #A3AAAE;
          border: 2px solid #F5F5F7;
        }

        .dark-mode .setup-button.secondary {
          border-color: #1D1D1F;
        }

        .setup-button.secondary:active {
          opacity: 0.6;
        }

        .screen {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          animation: fadeIn 0.3s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .slide-in-right {
          animation: slideInRight 0.3s cubic-bezier(0.4, 0.0, 0.2, 1);
        }

        .slide-in-left {
          animation: slideInLeft 0.3s cubic-bezier(0.4, 0.0, 0.2, 1);
        }

        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }

        @keyframes slideInLeft {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }

        /* Home Screen */
        .home-header {
          padding: 60px 24px 20px;
          text-align: center;
        }

        .app-title {
          font-size: 48px;
          font-weight: 700;
          color: #000000;
          margin-bottom: 8px;
          letter-spacing: -1px;
        }

        .dark-mode .app-title {
          color: #FFFFFF;
        }

        .app-subtitle {
          font-size: 16px;
          color: #A3AAAE;
          font-weight: 500;
        }

        .home-content {
          flex: 1;
          padding: 0 24px 100px;
          overflow-y: auto;
        }

        .selection-card {
          background: #FFFFFF;
          border-radius: 16px;
          padding: 20px;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 16px;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
          border: 1px solid #F5F5F7;
        }

        .selection-card:active {
          transform: scale(0.98);
          box-shadow: 0 1px 4px rgba(0,0,0,0.08);
          background: #F5F5F7;
        }

        .selection-card.highlight {
          background: #000000;
          color: #FFFFFF;
          border-color: #000000;
        }

        .dark-mode .selection-card {
          background: #1D1D1F;
          border-color: #1D1D1F;
        }

        .dark-mode .selection-card.highlight {
          background: #FFFFFF;
          color: #000000;
          border-color: #FFFFFF;
        }

        .card-icon {
          font-size: 32px;
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #F5F5F7;
          border-radius: 12px;
        }

        .selection-card.highlight .card-icon {
          background: rgba(255,255,255,0.15);
        }

        .dark-mode .card-icon {
          background: #000000;
        }

        .dark-mode .selection-card.highlight .card-icon {
          background: rgba(0,0,0,0.15);
        }

        .card-text {
          flex: 1;
        }

        .card-text h3 {
          font-size: 17px;
          font-weight: 600;
          margin-bottom: 4px;
        }

        .card-text p {
          font-size: 14px;
          color: #A3AAAE;
        }

        .selection-card.highlight .card-text p {
          color: rgba(255,255,255,0.7);
        }

        .dark-mode .selection-card.highlight .card-text p {
          color: rgba(0,0,0,0.6);
        }

        .chevron {
          color: #A3AAAE;
        }

        .selection-card.highlight .chevron {
          color: #FFFFFF;
        }

        .dark-mode .selection-card.highlight .chevron {
          color: #000000;
        }

        .profile-card {
          background: linear-gradient(135deg, #000000 0%, #1D1D1F 100%);
          color: #FFFFFF;
          border-color: #000000;
        }

        .dark-mode .profile-card {
          background: linear-gradient(135deg, #FFFFFF 0%, #F5F5F7 100%);
          color: #000000;
          border-color: #FFFFFF;
        }

        .profile-card .card-icon {
          background: rgba(255,255,255,0.15);
        }

        .dark-mode .profile-card .card-icon {
          background: rgba(0,0,0,0.1);
        }

        .profile-card .card-text h3 {
          font-size: 16px;
          font-weight: 600;
        }

        .profile-card .card-text p {
          color: rgba(255,255,255,0.7);
        }

        .dark-mode .profile-card .card-text p {
          color: rgba(0,0,0,0.6);
        }

        .profile-card .chevron {
          color: #FFFFFF;
        }

        .dark-mode .profile-card .chevron {
          color: #000000;
        }

        .stats-card {
          cursor: default;
        }

        .stats-card:active {
          transform: none;
        }

        .search-card {
          background: #FFFFFF;
          border-radius: 16px;
          padding: 16px;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
          border: 1px solid #F5F5F7;
        }

        .dark-mode .search-card {
          background: #1D1D1F;
          border-color: #1D1D1F;
        }

        .search-icon {
          color: #A3AAAE;
        }

        .search-card input {
          flex: 1;
          border: none;
          background: transparent;
          font-size: 16px;
          color: #A3AAAE;
          outline: none;
        }

        /* Navigation Bar */
        .nav-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 60px 24px 20px;
        }

        .nav-bar h2 {
          font-size: 20px;
          font-weight: 600;
        }

        .back-button, .icon-button {
          background: transparent;
          border: none;
          color: #000000;
          cursor: pointer;
          padding: 8px;
          border-radius: 8px;
          transition: background 0.2s;
        }

        .dark-mode .back-button, .dark-mode .icon-button {
          color: #FFFFFF;
        }

        .back-button:active, .icon-button:active {
          background: #F5F5F7;
        }

        .dark-mode .back-button:active, .dark-mode .icon-button:active {
          background: #1D1D1F;
        }

        .nav-actions {
          display: flex;
          gap: 8px;
        }

        /* Year Selection */
        .year-grid {
          padding: 20px 24px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .year-card {
          background: #FFFFFF;
          border-radius: 20px;
          padding: 32px;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
          animation: scaleIn 0.4s ease-out;
          border: 2px solid #F5F5F7;
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .year-card:active {
          transform: scale(0.95);
        }

        .year-card.selected {
          background: #000000;
          color: #FFFFFF;
          box-shadow: 0 8px 24px rgba(0,0,0,0.3);
          border-color: #000000;
        }

        .dark-mode .year-card {
          background: #1D1D1F;
          border-color: #1D1D1F;
        }

        .dark-mode .year-card.selected {
          background: #FFFFFF;
          color: #000000;
          border-color: #FFFFFF;
        }

        .year-number {
          font-size: 48px;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .year-text {
          font-size: 16px;
          font-weight: 500;
        }

        /* Address Selection */
        .address-grid {
          padding: 20px 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .address-card {
          background: #FFFFFF;
          border-radius: 20px;
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 20px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
          border: 3px solid #F5F5F7;
          animation: scaleIn 0.4s ease-out;
        }

        .address-card:active {
          transform: scale(0.98);
        }

        .address-card.selected {
          border-color: #000000;
          box-shadow: 0 8px 24px rgba(0,0,0,0.2);
          background: #F5F5F7;
        }

        .dark-mode .address-card {
          background: #1D1D1F;
          border-color: #1D1D1F;
        }

        .dark-mode .address-card.selected {
          border-color: #FFFFFF;
          background: #000000;
        }

        .address-name {
          font-size: 18px;
          font-weight: 600;
        }

        /* Subjects */
        .subjects-content {
          flex: 1;
          padding: 0 24px 24px;
          overflow-y: auto;
        }

        .year-badge {
          background: #000000;
          color: #FFFFFF;
          padding: 12px 20px;
          border-radius: 12px;
          font-weight: 600;
          text-align: center;
          margin-bottom: 20px;
        }

        .dark-mode .year-badge {
          background: #FFFFFF;
          color: #000000;
        }

        .section-header {
          margin-bottom: 16px;
        }

        .section-header h3 {
          font-size: 20px;
          font-weight: 700;
          margin-bottom: 4px;
        }

        .section-header p {
          font-size: 14px;
          color: #A3AAAE;
        }

        .studying-grid {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 16px;
        }

        .studying-card {
          background: #FFFFFF;
          border-radius: 16px;
          padding: 20px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
          animation: scaleIn 0.4s ease-out;
          border: 2px solid #000000;
          transition: all 0.3s ease;
          overflow: hidden;
        }

        .studying-card.expanded {
          box-shadow: 0 4px 16px rgba(0,0,0,0.12);
        }

        .dark-mode .studying-card {
          background: #1D1D1F;
          border-color: #FFFFFF;
        }

        .subject-header.clickable {
          cursor: pointer;
          user-select: none;
        }

        .subject-header.clickable:active {
          opacity: 0.7;
        }

        .card-expandable-content {
          animation: slideDown 0.3s ease-out;
          margin-top: 12px;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            max-height: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            max-height: 500px;
            transform: translateY(0);
          }
        }

        .all-subjects-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          margin-bottom: 16px;
        }

        .available-subject-card {
          background: #FFFFFF;
          border-radius: 16px;
          padding: 20px;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
          animation: scaleIn 0.4s ease-out;
          position: relative;
          border: 2px solid #F5F5F7;
        }

        .available-subject-card:active {
          transform: scale(0.95);
        }

        .available-subject-card.already-added {
          background: #F5F5F7;
          opacity: 0.6;
          cursor: default;
          border-color: #A3AAAE;
        }

        .dark-mode .available-subject-card {
          background: #1D1D1F;
          border-color: #1D1D1F;
        }

        .dark-mode .available-subject-card.already-added {
          background: #000000;
          border-color: #A3AAAE;
        }

        .subject-icon-large {
          font-size: 48px;
          margin-bottom: 8px;
        }

        .subject-name-compact {
          font-size: 13px;
          font-weight: 600;
          line-height: 1.3;
          min-height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .added-badge {
          position: absolute;
          top: 8px;
          right: 8px;
          background: #000000;
          color: #FFFFFF;
          font-size: 10px;
          font-weight: 600;
          padding: 4px 8px;
          border-radius: 8px;
        }

        .dark-mode .added-badge {
          background: #FFFFFF;
          color: #000000;
        }

        .subjects-grid {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .subject-card {
          background: #FFFFFF;
          border-radius: 16px;
          padding: 20px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
          animation: scaleIn 0.4s ease-out;
        }

        .dark-mode .subject-card {
          background: #1D1D1F;
        }

        .subject-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
          position: relative;
        }

        .subject-icon {
          font-size: 28px;
        }

        .subject-header h3 {
          font-size: 18px;
          font-weight: 600;
          flex: 1;
        }

        .remove-button {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #000000;
          color: #FFFFFF;
          border: none;
          font-size: 24px;
          font-weight: 300;
          line-height: 1;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          flex-shrink: 0;
        }

        .dark-mode .remove-button {
          background: #FFFFFF;
          color: #000000;
        }

        .remove-button:active {
          transform: scale(0.9);
          opacity: 0.7;
        }

        .subject-topics {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 16px;
        }

        .topic-tag {
          background: #F5F5F7;
          padding: 6px 12px;
          border-radius: 8px;
          font-size: 13px;
          color: #1D1D1F;
        }

        .dark-mode .topic-tag {
          background: #1D1D1F;
          color: #F5F5F7;
        }

        .add-button {
          background: #000000;
          color: #FFFFFF;
          border: none;
          padding: 10px 16px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: all 0.2s;
        }

        .dark-mode .add-button {
          background: #FFFFFF;
          color: #000000;
        }

        .add-button:active {
          transform: scale(0.95);
          opacity: 0.8;
        }

        /* Search */
        .search-content {
          flex: 1;
          padding: 0 24px 24px;
          overflow-y: auto;
        }

        .search-bar-container {
          background: #FFFFFF;
          border-radius: 12px;
          padding: 12px 16px;
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 20px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
          border: 1px solid #F5F5F7;
        }

        .dark-mode .search-bar-container {
          background: #1D1D1F;
          border-color: #1D1D1F;
        }

        .search-icon-input {
          color: #A3AAAE;
        }

        .search-input {
          flex: 1;
          border: none;
          background: transparent;
          font-size: 16px;
          outline: none;
          color: #000000;
        }

        .dark-mode .search-input {
          color: #FFFFFF;
        }

        .search-input::placeholder {
          color: #A3AAAE;
        }

        .search-results {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .result-card {
          background: #FFFFFF;
          border-radius: 16px;
          padding: 16px;
          display: flex;
          gap: 16px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
          border: 1px solid #F5F5F7;
        }

        .dark-mode .result-card {
          background: #1D1D1F;
          border-color: #1D1D1F;
        }

        .result-icon {
          font-size: 32px;
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #F5F5F7;
          border-radius: 12px;
          flex-shrink: 0;
        }

        .dark-mode .result-icon {
          background: #000000;
        }

        .result-content {
          flex: 1;
        }

        .result-content h4 {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 4px;
        }

        .result-subject {
          font-size: 13px;
          color: #A3AAAE;
          margin-bottom: 6px;
        }

        .result-preview {
          font-size: 14px;
          color: #A3AAAE;
        }

        .result-actions {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        /* Book */
        .book-content {
          flex: 1;
          padding: 0 24px 24px;
          overflow-y: auto;
        }

        .book-header {
          text-align: center;
          padding: 20px 0;
          border-bottom: 1px solid #F5F5F7;
          margin-bottom: 24px;
        }

        .dark-mode .book-header {
          border-bottom-color: #1D1D1F;
        }

        .book-header h1 {
          font-size: 28px;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .book-subtitle {
          font-size: 16px;
          color: #A3AAAE;
        }

        .book-toc {
          background: #FFFFFF;
          border-radius: 16px;
          padding: 20px;
          margin-bottom: 24px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
          border: 1px solid #F5F5F7;
        }

        .dark-mode .book-toc {
          background: #1D1D1F;
          border-color: #1D1D1F;
        }

        .book-toc h3 {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 16px;
        }

        .toc-item {
          padding: 12px 0;
          border-bottom: 1px solid #F5F5F7;
          display: flex;
          gap: 12px;
        }

        .dark-mode .toc-item {
          border-bottom-color: #1D1D1F;
        }

        .toc-item:last-child {
          border-bottom: none;
        }

        .toc-number {
          font-weight: 600;
          color: #000000;
        }

        .dark-mode .toc-number {
          color: #FFFFFF;
        }

        .book-chapters {
          display: flex;
          flex-direction: column;
          gap: 24px;
          margin-bottom: 24px;
        }

        .book-chapter {
          background: #FFFFFF;
          border-radius: 16px;
          padding: 24px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
          border: 1px solid #F5F5F7;
        }

        .dark-mode .book-chapter {
          background: #1D1D1F;
          border-color: #1D1D1F;
        }

        .book-chapter h2 {
          font-size: 20px;
          font-weight: 700;
          margin-bottom: 16px;
          color: #000000;
        }

        .dark-mode .book-chapter h2 {
          color: #FFFFFF;
        }

        .chapter-topics {
          list-style: none;
          padding-left: 0;
        }

        .chapter-topics li {
          padding: 8px 0;
          padding-left: 20px;
          position: relative;
        }

        .chapter-topics li:before {
          content: "•";
          position: absolute;
          left: 0;
          color: #000000;
          font-weight: bold;
        }

        .dark-mode .chapter-topics li:before {
          color: #FFFFFF;
        }

        .chapter-content {
          line-height: 1.6;
          color: #A3AAAE;
        }

        .book-actions {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .primary-button {
          background: #000000;
          color: #FFFFFF;
          border: none;
          padding: 16px;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.2s;
        }

        .dark-mode .primary-button {
          background: #FFFFFF;
          color: #000000;
        }

        .primary-button:active {
          transform: scale(0.98);
          opacity: 0.8;
        }

        .secondary-button {
          background: #FFFFFF;
          color: #000000;
          border: 2px solid #000000;
          padding: 16px;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.2s;
        }

        .dark-mode .secondary-button {
          background: transparent;
          color: #FFFFFF;
          border-color: #FFFFFF;
        }

        .secondary-button:active {
          transform: scale(0.98);
        }

        /* Settings */
        .settings-content {
          flex: 1;
          padding: 0 24px 24px;
          overflow-y: auto;
        }

        .settings-section {
          margin-bottom: 32px;
        }

        .settings-section h3 {
          font-size: 14px;
          font-weight: 600;
          color: #A3AAAE;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 12px;
        }

        .setting-item {
          background: #FFFFFF;
          border-radius: 12px;
          padding: 16px;
          margin-bottom: 8px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          transition: all 0.2s;
          border: 1px solid #F5F5F7;
        }

        .dark-mode .setting-item {
          background: #1D1D1F;
          border-color: #1D1D1F;
        }

        .setting-item:active {
          transform: scale(0.98);
        }

        .setting-info span {
          font-size: 16px;
          font-weight: 500;
        }

        .setting-description {
          font-size: 13px;
          color: #A3AAAE;
          margin-top: 4px;
        }

        .setting-value {
          color: #A3AAAE;
          font-size: 16px;
        }

        .toggle {
          width: 51px;
          height: 31px;
          background: #F5F5F7;
          border-radius: 16px;
          border: none;
          position: relative;
          cursor: pointer;
          transition: background 0.3s;
        }

        .dark-mode .toggle {
          background: #1D1D1F;
        }

        .toggle.active {
          background: #000000;
        }

        .dark-mode .toggle.active {
          background: #FFFFFF;
        }

        .toggle-slider {
          width: 27px;
          height: 27px;
          background: #FFFFFF;
          border-radius: 50%;
          position: absolute;
          top: 2px;
          left: 2px;
          transition: transform 0.3s;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }

        .dark-mode .toggle-slider {
          background: #000000;
        }

        .dark-mode .toggle.active .toggle-slider {
          background: #000000;
        }

        .toggle.active .toggle-slider {
          transform: translateX(20px);
        }

        /* Empty State */
        .empty-state {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 40px;
          color: #A3AAAE;
        }

        .empty-state svg {
          margin-bottom: 20px;
          opacity: 0.5;
        }

        .empty-state h3 {
          font-size: 20px;
          font-weight: 600;
          margin-bottom: 8px;
          color: inherit;
        }

        .empty-state p {
          font-size: 16px;
          margin-bottom: 24px;
        }

        /* Bottom Navigation */
        .bottom-nav {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: rgba(255,255,255,0.95);
          backdrop-filter: blur(20px);
          border-top: 1px solid #F5F5F7;
          display: flex;
          justify-content: space-around;
          padding: 12px 0 28px;
        }

        .dark-mode .bottom-nav {
          background: rgba(0,0,0,0.95);
          border-top-color: #1D1D1F;
        }

        .nav-button {
          background: transparent;
          border: none;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          cursor: pointer;
          color: #A3AAAE;
          transition: color 0.2s;
        }

        .nav-button.active {
          color: #000000;
        }

        .dark-mode .nav-button.active {
          color: #FFFFFF;
        }

        .nav-button span {
          font-size: 11px;
          font-weight: 500;
        }

        /* Smart Book (Libro Intelligente) */
        .smart-book-content {
          flex: 1;
          padding: 0 24px 24px;
          overflow-y: auto;
        }

        .smart-book-step {
          animation: fadeInUp 0.4s ease-out;
        }

        .smart-book-icon {
          font-size: 80px;
          text-align: center;
          margin-bottom: 24px;
        }

        .smart-book-title {
          font-size: 28px;
          font-weight: 700;
          text-align: center;
          margin-bottom: 8px;
        }

        .smart-book-description {
          font-size: 16px;
          color: #A3AAAE;
          text-align: center;
          margin-bottom: 32px;
        }

        .smart-book-subjects-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }

        .smart-book-subject-card {
          background: #FFFFFF;
          border: 2px solid #F5F5F7;
          border-radius: 16px;
          padding: 20px;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .dark-mode .smart-book-subject-card {
          background: #1D1D1F;
          border-color: #1D1D1F;
        }

        .smart-book-subject-card:active {
          transform: scale(0.95);
        }

        .smart-book-subject-card.selected {
          border-color: #000000;
          background: #F5F5F7;
        }

        .dark-mode .smart-book-subject-card.selected {
          border-color: #FFFFFF;
          background: #000000;
        }

        .smart-book-subject-icon {
          font-size: 40px;
          margin-bottom: 12px;
        }

        .smart-book-subject-name {
          font-size: 13px;
          font-weight: 600;
          line-height: 1.3;
        }

        .smart-book-layouts-grid {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .smart-book-layout-card {
          background: #FFFFFF;
          border: 2px solid #F5F5F7;
          border-radius: 16px;
          padding: 20px;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .dark-mode .smart-book-layout-card {
          background: #1D1D1F;
          border-color: #1D1D1F;
        }

        .smart-book-layout-card:active {
          transform: scale(0.98);
        }

        .smart-book-layout-card.selected {
          border-color: #000000;
          background: #F5F5F7;
        }

        .dark-mode .smart-book-layout-card.selected {
          border-color: #FFFFFF;
          background: #000000;
        }

        .layout-icon {
          font-size: 32px;
          flex-shrink: 0;
        }

        .smart-book-layout-card h3 {
          font-size: 17px;
          font-weight: 600;
          margin-bottom: 4px;
        }

        .smart-book-layout-card p {
          font-size: 13px;
          color: #A3AAAE;
          line-height: 1.4;
        }

        .topic-input {
          width: 100%;
          padding: 16px;
          border-radius: 12px;
          border: 2px solid #F5F5F7;
          font-size: 16px;
          font-family: inherit;
          background: #FFFFFF;
          color: #000000;
          resize: vertical;
          margin-bottom: 24px;
          direction: ltr;
          text-align: left;
          unicode-bidi: normal;
        }

        .dark-mode .topic-input {
          background: #1D1D1F;
          color: #FFFFFF;
          border-color: #1D1D1F;
        }

        .topic-input:focus {
          outline: none;
          border-color: #000000;
        }

        .dark-mode .topic-input:focus {
          border-color: #FFFFFF;
        }

        .topic-summary {
          background: #F5F5F7;
          border-radius: 12px;
          padding: 16px;
          margin-bottom: 24px;
        }

        .dark-mode .topic-summary {
          background: #1D1D1F;
        }

        .summary-item {
          display: flex;
          justify-content: space-between;
          padding: 8px 0;
        }

        .summary-item span {
          color: #A3AAAE;
          font-size: 14px;
        }

        .summary-item strong {
          font-size: 14px;
          font-weight: 600;
        }

        .generate-button {
          width: 100%;
          background: linear-gradient(135deg, #000000 0%, #1D1D1F 100%);
          color: #FFFFFF;
          border: none;
          padding: 18px;
          border-radius: 12px;
          font-size: 17px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.3s;
        }

        .dark-mode .generate-button {
          background: linear-gradient(135deg, #FFFFFF 0%, #F5F5F7 100%);
          color: #000000;
        }

        .generate-button:active:not(:disabled) {
          transform: scale(0.98);
        }

        .generate-button:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        .smart-book-step.generating {
          text-align: center;
          padding: 60px 20px;
        }

        .generating-animation {
          margin-bottom: 32px;
        }

        .spinner {
          width: 60px;
          height: 60px;
          border: 4px solid #F5F5F7;
          border-top-color: #000000;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto;
        }

        .dark-mode .spinner {
          border-color: #1D1D1F;
          border-top-color: #FFFFFF;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .generating-steps {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-top: 32px;
        }

        .gen-step {
          padding: 12px;
          background: #F5F5F7;
          border-radius: 8px;
          font-size: 14px;
          opacity: 0.3;
          transition: opacity 0.3s;
        }

        .dark-mode .gen-step {
          background: #1D1D1F;
        }

        .gen-step.active {
          opacity: 1;
        }

        .smart-book-result {
          animation: fadeIn 0.6s ease-out;
        }

        .result-header {
          text-align: center;
          padding: 24px 0;
          border-bottom: 2px solid #000000;
          margin-bottom: 32px;
        }

        .dark-mode .result-header {
          border-bottom-color: #FFFFFF;
        }

        .result-title {
          font-size: 32px;
          font-weight: 700;
          margin-bottom: 12px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .result-meta {
          font-size: 13px;
          color: #A3AAAE;
          display: flex;
          gap: 8px;
          justify-content: center;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .book-pages-container {
          margin-bottom: 32px;
        }

        .book-page-spread {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 40px;
          padding: 20px;
          background: #FFFFFF;
          border-radius: 8px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        }

        .dark-mode .book-page-spread {
          background: #1D1D1F;
        }

        .book-page {
          padding: 24px 20px;
          min-height: 500px;
          display: flex;
          flex-direction: column;
          position: relative;
          border-right: 1px solid #F5F5F7;
        }

        .dark-mode .book-page {
          border-right-color: #000000;
        }

        .book-page.right-page {
          border-right: none;
          border-left: 1px solid #F5F5F7;
        }

        .dark-mode .book-page.right-page {
          border-left-color: #000000;
        }

        .page-header {
          margin-bottom: 20px;
          padding-bottom: 10px;
          border-bottom: 1px solid #F5F5F7;
        }

        .dark-mode .page-header {
          border-bottom-color: #1D1D1F;
        }

        .chapter-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: #A3AAAE;
        }

        .section-title {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: #A3AAAE;
        }

        .page-title {
          font-size: 24px;
          font-weight: 700;
          margin-bottom: 24px;
          line-height: 1.3;
        }

        .page-content {
          flex: 1;
        }

        .dropcap-paragraph {
          margin-bottom: 16px;
        }

        .dropcap {
          float: left;
          font-size: 60px;
          font-weight: 700;
          line-height: 48px;
          margin-right: 8px;
          margin-top: 4px;
          color: #000000;
        }

        .dark-mode .dropcap {
          color: #FFFFFF;
        }

        .dropcap-text {
          font-size: 15px;
          line-height: 1.7;
          text-align: justify;
        }

        .body-text {
          font-size: 14px;
          line-height: 1.8;
          text-align: justify;
          margin-bottom: 16px;
          color: #1D1D1F;
          hyphens: auto;
        }

        .dark-mode .body-text {
          color: #F5F5F7;
        }

        .body-text.continuation {
          margin-top: 16px;
        }

        .page-image-container {
          margin: 20px 0;
          text-align: center;
        }

        .page-image {
          width: 100%;
          border-radius: 8px;
          margin-bottom: 12px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .image-caption {
          font-size: 11px;
          color: #A3AAAE;
          font-style: italic;
          text-align: center;
          line-height: 1.5;
        }

        .page-number {
          position: absolute;
          bottom: 16px;
          font-size: 11px;
          font-weight: 600;
          color: #A3AAAE;
        }

        .left-page .page-number {
          left: 20px;
        }

        .right-page .page-number {
          right: 20px;
        }

        .quiz-page {
          background: #F5F5F7;
        }

        .dark-mode .quiz-page {
          background: #000000;
        }

        .quiz-content {
          flex: 1;
        }

        .quiz-question {
          margin-bottom: 24px;
          display: flex;
          gap: 12px;
        }

        .question-number {
          width: 28px;
          height: 28px;
          background: #000000;
          color: #FFFFFF;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          font-weight: 700;
          flex-shrink: 0;
        }

        .dark-mode .question-number {
          background: #FFFFFF;
          color: #000000;
        }

        .question-text {
          font-size: 14px;
          line-height: 1.6;
          font-weight: 600;
        }

        .quiz-answer {
          margin-bottom: 24px;
          display: flex;
          gap: 12px;
        }

        .answer-number {
          width: 28px;
          height: 28px;
          background: #A3AAAE;
          color: #FFFFFF;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          font-weight: 700;
          flex-shrink: 0;
        }

        .answer-text {
          font-size: 13px;
          line-height: 1.7;
          color: #1D1D1F;
          text-align: justify;
        }

        .dark-mode .answer-text {
          color: #F5F5F7;
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          .book-page-spread {
            grid-template-columns: 1fr;
            gap: 0;
          }

          .book-page {
            border-right: none !important;
            border-left: none !important;
            border-bottom: 2px solid #F5F5F7;
          }

          .dark-mode .book-page {
            border-bottom-color: #000000;
          }

          .book-page:last-child {
            border-bottom: none;
          }
        }

        .result-actions {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .empty-state-small {
          text-align: center;
          padding: 40px 20px;
        }

        .empty-state-small p {
          color: #A3AAAE;
          margin-bottom: 20px;
        }
      `}</style>
    </div>
  );
};

export default Bookable;
