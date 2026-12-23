/**
 * ============================================================================
 * DANE STRONY DAWIDA ZŁEGO (data.js)
 * ============================================================================
 * Ten plik przechowuje dyskografię, projekty cyfrowe, wybrane realizacje,
 * galerię zdjęć, materiały wideo, formy współpracy oraz linki społecznościowe.
 *
 * JAK DODAĆ NOWĄ PŁYTĘ?
 * Skopiuj jeden obiekt z tablicy "albums" poniżej, wklej go na samym początku
 * listy (żeby nowa płyta była pierwsza) i uzupełnij pola:
 * - title: tytuł płyty
 * - year: rok wydania (np. "2027")
 * - era: "kaszubska" (od 2020) lub "wczesniejsze" (2014-2019)
 * - type: np. "Album", "EP", "Singiel"
 * - cover: ścieżka do okładki w folderze assets/covers/ (np. "assets/covers/nowa-plyta.webp")
 * - description: krótki opis płyty (1-2 zdania)
 * - links: wklej adresy URL; puste pola ("") są automatycznie ukrywane na stronie.
 * ============================================================================
 */

window.SITE_DATA = {
  contact: {
    email: "dawid.zlyy@gmail.com",
    /**
     * Formularz obsługuje Web3Forms (darmowy klucz wygenerujesz na https://web3forms.com/
     * podając swój adres dawid.zlyy@gmail.com).
     * Po otrzymaniu klucza zamień poniższy tekst na swój klucz UUID.
     */
    formEndpoint: "https://api.web3forms.com/submit",
    formAccessKey: "[UZUPEŁNIJ: klucz formularza Web3Forms]"
  },

  socials: [
    {
      name: "Instagram",
      url: "https://instagram.com/dawid_zly",
      icon: "instagram"
    },
    {
      name: "TikTok",
      url: "https://www.tiktok.com/@dawidzly",
      icon: "tiktok"
    },
    {
      name: "Facebook",
      url: "https://facebook.com/kaszubskihiphop",
      icon: "facebook"
    },
    {
      name: "YouTube",
      url: "https://www.youtube.com/@DawidZ%C5%82y",
      icon: "youtube"
    },
    {
      name: "Spotify",
      url: "https://open.spotify.com/artist/7hqDugLzQ5XMxnM2y7NjC4",
      icon: "spotify"
    },
    {
      name: "Bandcamp",
      url: "https://dawidzly.bandcamp.com",
      icon: "bandcamp"
    }
  ],

  /**
   * DYSKOGRAFIA
   * Puste linki ("") nie wyświetlają się na karcie płyty.
   */
  albums: [
    {
      id: "werzute-szemenio",
      title: "Wërzutë Szëmeniô",
      year: "2026",
      era: "kaszubska",
      type: "Album · 11 utworów",
      cover: "assets/covers/werzute-szemenio.webp",
      description:
        "Album osadzony w kulturze i języku kaszubskim. Łączy tradycyjne brzmienia i nadmorski klimat z surową, nowoczesną formą hip-hopową.",
      links: {
        spotify: "https://open.spotify.com/artist/7hqDugLzQ5XMxnM2y7NjC4",
        youtube: "https://www.youtube.com/playlist?list=OLAK5uy_mfgmi0wfxxRrB7_9nKVcu6ke6SF6ZSr1Q",
        appleMusic: "https://music.apple.com/pl/artist/dawid-z%C5%82y/1650415901?l=pl",
        bandcamp: "https://dawidzly.bandcamp.com/album/w-rzut-sz-meni",
        other: ""
      }
    },
    {
      id: "84-120",
      title: "84-120",
      year: "2025",
      era: "kaszubska",
      type: "Album · 8 utworów",
      cover: "assets/covers/84-120.webp",
      description:
        "Podsumowanie sześciu lat pracy i osobisty portret Władysławowa (kod 84-120). Autentyczność, lokalna tożsamość i dopracowany styl.",
      links: {
        spotify: "https://open.spotify.com/artist/7hqDugLzQ5XMxnM2y7NjC4",
        youtube: "https://www.youtube.com/playlist?list=OLAK5uy_nEWFxYftqv2qkurlFKUIaIObngxgY7L28",
        appleMusic: "https://music.apple.com/pl/artist/dawid-z%C5%82y/1650415901?l=pl",
        bandcamp: "https://dawidzly.bandcamp.com/album/84-120",
        other: ""
      }
    },
    {
      id: "jigrzan",
      title: "Jigrzan",
      year: "2024",
      era: "kaszubska",
      type: "Album · 13 utworów",
      cover: "assets/covers/jigrzan.webp",
      description:
        "Tytułowy Jigrzan to postać z kaszubskiej demonologii — duch i opiekun muzyki, tańca oraz sztuki. Płyta łącząca mitologię Pomorza z energią rapu.",
      links: {
        spotify: "https://open.spotify.com/artist/7hqDugLzQ5XMxnM2y7NjC4",
        youtube: "https://www.youtube.com/playlist?list=OLAK5uy_l4crP9gBh8JumWtFgDAmi32L3i0LEJrbg",
        appleMusic: "https://music.apple.com/pl/artist/dawid-z%C5%82y/1650415901?l=pl",
        bandcamp: "https://dawidzly.bandcamp.com/album/jigrzan-2024",
        other: ""
      }
    },
    {
      id: "dlote",
      title: "Dlôte",
      year: "2021",
      era: "kaszubska",
      type: "Album · 12 utworów",
      cover: "assets/covers/dlote.webp",
      description:
        "Manifest kaszubskiego hip-hopu i odpowiedź na pytanie, dlaczego warto tworzyć w rodzimym języku. Muzyczna podróż między lasem, morzem a eksperymentem.",
      links: {
        spotify: "https://open.spotify.com/artist/7hqDugLzQ5XMxnM2y7NjC4",
        youtube: "https://www.youtube.com/playlist?list=OLAK5uy_kIPYJ9fwxchG9ergWIHOidzFkasb0rJ1w",
        appleMusic: "https://music.apple.com/pl/artist/dawid-z%C5%82y/1650415901?l=pl",
        bandcamp: "https://dawidzly.bandcamp.com/album/dl-te-2021",
        other: ""
      }
    },
    {
      id: "czorny-ritm-zlote-serce",
      title: "Czôrny Ritm Złoté Serce",
      year: "2020",
      era: "kaszubska",
      type: "Album · z Dodotem · 12 utworów",
      cover: "assets/covers/czorny-ritm-zlote-serce.webp",
      description:
        "Wspólny materiał nagrany z Dodotem, otwierający kaszubski rozdział twórczości. Czerń i złoto — barwy regionu przeniesione w brzmienie i teksty.",
      links: {
        spotify: "https://open.spotify.com/artist/7hqDugLzQ5XMxnM2y7NjC4",
        youtube: "",
        appleMusic: "",
        bandcamp: "https://dawidzly.bandcamp.com/album/cz-rny-ritm-z-ot-serce-2020",
        other: ""
      }
    },
    {
      id: "skowyt",
      title: "Skowyt",
      year: "2019",
      era: "wczesniejsze",
      type: "Album · 12 utworów",
      cover: "assets/covers/skowyt.webp",
      description:
        "Pierwszy długogrający solowy album. Rok pracy nad osobistymi tekstami i alternatywnymi poszukiwaniami brzmieniowymi.",
      links: {
        spotify: "",
        youtube: "",
        appleMusic: "",
        bandcamp: "https://dawidzly.bandcamp.com/album/skowyt",
        other: ""
      }
    },
    {
      id: "dysfonisfera",
      title: "Dysfonisfera",
      year: "2018",
      era: "wczesniejsze",
      type: "Kompilacja · 12 utworów",
      cover: "assets/covers/dysfonisfera.webp",
      description:
        "Wspólny projekt środowiska Dysfonii na Półwyspie — kompilacja utworów nagranych z zaproszonymi gośćmi.",
      links: {
        spotify: "",
        youtube: "",
        appleMusic: "",
        bandcamp: "https://dawidzly.bandcamp.com/album/dysfonisfera",
        other: ""
      }
    },
    {
      id: "resztki-leniwych-ep",
      title: "Resztki leniwych EP",
      year: "2016",
      era: "wczesniejsze",
      type: "EP",
      cover: "assets/covers/resztki-leniwych.webp",
      description:
        "Krótka, eksperymentalna forma — zbiór luźnych przemyśleń i autorskiego podejścia do produkcji hip-hopowej.",
      links: {
        spotify: "",
        youtube: "",
        appleMusic: "",
        bandcamp: "https://dawidzly.bandcamp.com/album/resztki-leniwych-ep",
        other: ""
      }
    },
    {
      id: "zly-humorze",
      title: "Zły Humorze",
      year: "2015",
      era: "wczesniejsze",
      type: "Wydawnictwo archiwalne",
      cover: "assets/covers/zly-humorze.webp",
      description:
        "Archiwalny materiał z początkowego etapu niezależnej drogi muzycznej.",
      links: {
        spotify: "",
        youtube: "",
        appleMusic: "",
        bandcamp: "https://dawidzly.bandcamp.com/album/z-y-humorze",
        other: ""
      }
    },
    {
      id: "rawr",
      title: "R.A.W.R.",
      year: "2015",
      era: "wczesniejsze",
      type: "Album · 11 utworów",
      cover: "assets/covers/rawr.webp",
      description:
        "Bezkompromisowy, niezależny materiał dokumentujący muzyczne korzenie i pierwszą falę nagrań.",
      links: {
        spotify: "",
        youtube: "",
        appleMusic: "",
        bandcamp: "https://dawidzly.bandcamp.com/album/r-a-w-r",
        other: ""
      }
    },
    {
      id: "definicje-ep",
      title: "Definicje EP",
      year: "2014",
      era: "wczesniejsze",
      type: "EP · 4 utwory",
      cover: "assets/covers/definicje.webp",
      description:
        "Jedno z najwcześniejszych wydawnictw dostępnych na Bandcampie — fundament późniejszego stylu.",
      links: {
        spotify: "",
        youtube: "",
        appleMusic: "",
        bandcamp: "https://dawidzly.bandcamp.com/album/definicje-ep",
        other: ""
      }
    }
  ],

  /**
   * WYBRANE GOŚCINNE UDZIAŁY (FEATURINGI)
   */
  featurings: [
    {
      year: "2023",
      title: "„Level 2” (feat. Tede)",
      context: "Singiel · Dawid Zły, Tede",
      url: "https://open.spotify.com/artist/7hqDugLzQ5XMxnM2y7NjC4"
    },
    {
      year: "2022",
      title: "„Jak żywić karka z nietolerancją białka”",
      context: "Album „Dialog 2” · L.U.C. & Rebel Babel Ensemble (Agora) · z Dodotem",
      url: "https://www.youtube.com/watch?v=zF7ri2MnfFg"
    }
  ],

  /**
   * PROJEKTY CYFROWE
   */
  projects: [
    {
      id: "archiwum-xaszebe",
      name: "Archiwùm Xaszëbë",
      tagline: "Mroczne legendy i tajemnice Kaszub — wyjaśniane w realny sposób.",
      category: "Podcast · Multimedia",
      status: "Aktywny",
      role: "Autor i narrator",
      purpose:
        "Autorski cykl podcastowy poświęcony pomorskim i kaszubskim podaniom, dawnym sprawom oraz miejscom owianym tajemnicą. Zamiast sensacji — rzetelna opowieść, historyczny kontekst i sugestywna warstwa dźwiękowa.",
      image: "assets/projects/archiwum-xaszebe.webp",
      imageAlt: "Dawid Zły w studiu nagraniowym podcastu Archiwùm Xaszëbë",
      logo: "assets/projects/archiwum-logo.webp",
      ctaLabel: "Odwiedź projekt",
      links: [
        {
          label: "YouTube — playlista",
          url: "https://www.youtube.com/playlist?list=PLai_l3HfgE4A",
          primary: true
        },
        {
          label: "Spotify — podcast",
          url: "https://open.spotify.com/show/0kOgTkOhQnHppRQ9jEDUfb",
          primary: false
        }
      ]
    },
    {
      id: "the-sound-of-kashubia",
      name: "The Sound of Kashubia",
      tagline: "Od Kaszub dla świata — kaszubskie instrumenty w rękach producentów.",
      category: "Baza dźwięków · Sample Pack",
      status: "W rozwoju · Vol. 1",
      role: "Twórca",
      purpose:
        "Pierwsza taka biblioteka próbek i brzmień tradycyjnych instrumentów kaszubskich — m.in. burczybasu, bazuny, diabelskich skrzypiec i akordeonu. Zaprojektowana z myślą o producentach muzycznych, beatmakerach i kompozytorach szukających unikalnego charakteru.",
      image: "assets/projects/the-sound-of-kashubia.webp",
      imageAlt: "Okładka The Sound of Kashubia — Kashubian Sample Pack Vol. 1",
      ctaLabel: "Dowiedz się więcej",
      /* [UZUPEŁNIJ: wstaw link do strony/sklepu The Sound of Kashubia, gdy będzie publiczny] */
      links: [
        {
          label: "Dowiedz się więcej",
          url: "#kontakt",
          contactTopic: "projekt internetowy",
          primary: true
        }
      ]
    },
    {
      id: "kaszubski-radar",
      name: "Kaszubski Radar",
      tagline: "Zautomatyzowany kanał informacyjny o kulturze i wydarzeniach na Kaszubach.",
      category: "Media · Automatyzacja",
      status: "Aktywny",
      role: "Twórca i autor projektu",
      purpose:
        "Kanał informacyjny codziennie zbierający zapowiedzi koncertów, warsztatów, spotkań i festynów ze stron muzeów, gmin, domów kultury oraz lokalnych organizatorów na Kaszubach i Pomorzu. Najwięcej miejsca oddaje językowi, muzyce i tradycji regionu.",
      image: "",
      imageAlt: "Kaszubski Radar — kanał informacyjny",
      visualType: "radar-minimal",
      ctaLabel: "Odwiedź projekt",
      /* [UZUPEŁNIJ: dodaj link do własnej domeny WWW Kaszubskiego Radaru, jeśli powstanie] */
      links: [
        {
          label: "Odwiedź projekt (Facebook)",
          url: "https://www.facebook.com/people/Kaszubski-Radar/61597095029750/",
          primary: true
        }
      ]
    }
  ],

  /**
   * Z-SOFT — GRY (zachowane z obecnej strony z własnym neonowym akcentem)
   */
  zsoft: {
    id: "z-soft",
    name: "Z-SOFT",
    tagline: "Autorskie gry zręcznościowe tworzone z pasji do programowania.",
    category: "Gry · Android & Web",
    status: "Aktywny",
    role: "Twórca i programista",
    purpose:
      "Niezależne studio gier by Dawid Zły. Retro-arkadowe produkcje dostępne bezpośrednio w przeglądarce oraz na systemie Android. Grając, wspierasz kulturę i inicjatywy kaszubskie.",
    logo: "assets/projects/zsoft-logo.webp",
    shipsImage: "assets/projects/ships-clean.webp",
    shipsAlt: "Statki kosmiczne z gier Z-SOFT: Spark, Viper, Razor, Titan, Zero",
    games: [
      {
        name: "LAZER BATTLE",
        image: "assets/projects/lazer-battle.webp",
        playUrl: "https://frost-beacon-garden-gem.grok.me",
        downloadUrl: "https://play.google.com/store/apps/details?id=soft.dawidzly.lazerbattle",
        downloadReady: true
      },
      {
        name: "LAZER MINER",
        image: "assets/projects/lazer-miner.webp",
        playUrl: "https://plum-jade-leaf-moon.grok.me",
        downloadUrl: "",
        downloadReady: false,
        downloadNotice: "Download link coming soon!"
      }
    ]
  },

  /**
   * WYBRANE REALIZACJE (neutralne grafiki zastępcze do późniejszej podmiany)
   */
  selectedWorks: [
    {
      number: "01",
      category: "Występ i wykład · Kultura",
      title: "Festiwal Sztuki Nieoczywistej — „Asymilacje”",
      description:
        "Autorska prezentacja dorobku, opowieść o kaszubskim hip-hopie i spotkanie z publicznością wokół łączenia tradycji z nowoczesną formą.",
      tag: "[UZUPEŁNIJ: dodaj zdjęcie i szczegóły realizacji]",
      image: ""
    },
    {
      number: "02",
      category: "Edukacja · Warsztaty",
      title: "Warsztaty muzyczne z kaszubskiego hip-hopu",
      description:
        "Cykl spotkań praktycznych dla młodzieży i instytucji kultury: rytm, pisanie tekstów, praca z językiem kaszubskim i produkcja muzyczna.",
      tag: "[UZUPEŁNIJ: dodaj wybraną edycję i zdjęcie]",
      image: ""
    },
    {
      number: "03",
      category: "Współpraca muzyczna",
      title: "Gościnny udział na albumie „Dialog 2”",
      description:
        "Utwór „Jak żywić karka z nietolerancją białka” nagrany wspólnie z L.U.C., Dodotem i Rebel Babel Ensemble (wyd. Agora, 2022).",
      tag: "[UZUPEŁNIJ: podmień grafikę lub dodaj kolejną realizację]",
      image: ""
    },
    {
      number: "04",
      category: "Projekt cyfrowy · Innowacja",
      title: "Nowa realizacja w przygotowaniu",
      description:
        "Miejsce zarezerwowane na kolejną wybraną realizację — wdrożenie internetowe, produkcję muzyczną lub projekt partnerski.",
      tag: "[UZUPEŁNIJ: tytuł, opis i grafika realizacji]",
      image: ""
    }
  ],

  /**
   * GALERIA ZDJĘĆ (powiększanie w lightboxie)
   */
  gallery: [
    {
      src: "assets/gallery/koncert-zespol.webp",
      alt: "Dawid Zły na scenie podczas koncertu z zespołem ludowym",
      caption: "Scena — spotkanie kaszubskiego hip-hopu z tradycją ludową",
      category: "Koncerty"
    },
    {
      src: "assets/gallery/koncert-klub.webp",
      alt: "Dawid Zły na scenie klubowej podczas koncertu",
      caption: "Koncert klubowy — energia na żywo",
      category: "Koncerty"
    },
    {
      src: "assets/gallery/scena-energia.webp",
      alt: "Kontakt z publicznością podczas koncertu Dawida Złego",
      caption: "Bezpośredni kontakt z publicznością",
      category: "Koncerty"
    },
    {
      src: "assets/gallery/wystep-folk.webp",
      alt: "Występ Dawida Złego w towarzystwie zespołu w strojach kaszubskich",
      caption: "Występ z zespołem folklorystycznym",
      category: "Koncerty"
    },
    {
      src: "assets/gallery/jednota-kaszebow.webp",
      alt: "Występ podczas wydarzenia Jednotë Kaszëbów",
      caption: "Na scenie — Jednota Kaszëbów",
      category: "Koncerty"
    },
    {
      src: "assets/gallery/koncert-kameralny.webp",
      alt: "Koncert kameralny z oprawą wizualną i chórem kaszubskim",
      caption: "Koncert kameralny z oprawą multimedialną",
      category: "Koncerty"
    },
    {
      src: "assets/gallery/flaga-kaszub.webp",
      alt: "Dawid Zły z mikrofonem na tle czarno-żółtej flagi Kaszub",
      caption: "Czerń i złoto — barwy Kaszub",
      category: "Scena"
    },
    {
      src: "assets/gallery/warsztaty-hiphop.webp",
      alt: "Warsztaty hip-hopowe i kultura uliczna",
      caption: "Warsztaty muzyczne i praca z młodzieżą",
      category: "Warsztaty"
    },
    {
      src: "assets/gallery/warsztaty-plener.webp",
      alt: "Uczestnicy plenerowych warsztatów z kaszubską flagą",
      caption: "Plenerowe spotkanie edukacyjne",
      category: "Warsztaty"
    },
    {
      src: "assets/gallery/warsztaty-mlodziez.webp",
      alt: "Spotkanie autorskie i warsztaty w sali",
      caption: "Spotkanie autorskie i zajęcia z języka przez muzykę",
      category: "Warsztaty"
    },
    {
      src: "assets/gallery/archiwum-czarownica.webp",
      alt: "Grafika odcinka Czarownica z Chałup z podcastu Archiwùm Xaszëbë",
      caption: "Archiwùm Xaszëbë — oprawa odcinka „Czarownica z Chałup”",
      category: "Podcast"
    },
    {
      src: "assets/gallery/dialog2-luc.webp",
      alt: "Kadr z teledysku do utworu z albumu Dialog 2",
      caption: "Kadr z teledysku „Jak żywić karka z nietolerancją białka” (Dialog 2)",
      category: "Za kulisami"
    }
  ],

  /**
   * MATERIAŁY WIDEO YOUTUBE (ładowane dopiero po kliknięciu)
   */
  videos: [
    {
      youtubeId: "OosPWpbIc8E",
      title: "Dawid Zły — Gôdczi Mòrza KRÒ [WIDEO]",
      category: "Teledysk",
      note: "Album „Wërzutë Szëmeniô”"
    },
    {
      youtubeId: "jjPsyg9We7s",
      title: "Dawid Zły — Z nôdzeją na przińdnosc [WIDEO]",
      category: "Teledysk",
      note: "Album „Wërzutë Szëmeniô”"
    },
    {
      youtubeId: "TfyUXraPxPo",
      title: "Dawid Zły — Je Takô Wòda [84-120]",
      category: "Teledysk",
      note: "Album „84-120”"
    },
    {
      youtubeId: "zFOprx1Cxis",
      title: "Dawid Zły — Lãk [84-120]",
      category: "Teledysk",
      note: "Album „84-120”"
    },
    {
      youtubeId: "c6iXog5wXIs",
      title: "Dawid Zły — Jesmë na Jedno (Kaszubski Kosmos)",
      category: "Teledysk",
      note: "Singiel · 2026"
    },
    {
      youtubeId: "zF7ri2MnfFg",
      title: "L.U.C., Dawid Zły, Dodot & Rebel Babel Ensemble — Jak żywić karka z nietolerancją białka",
      category: "Gościnnie",
      note: "Album „Dialog 2” · 2022"
    }
  ],

  /**
   * MEDIA I WSPÓŁPRACA
   */
  collaborations: [
    {
      title: "Koncerty i wydarzenia",
      topic: "koncert",
      description:
        "Występy na festiwalach, scenach miejskich, w domach kultury oraz podczas spotkań autorskich. Możliwość oprawy solowej lub z gośćmi."
    },
    {
      title: "Produkcja muzyczna",
      topic: "współpraca muzyczna",
      description:
        "Kompozycja, sampling, bity łączące nowoczesny hip-hop z brzmieniami etnicznymi i kaszubskimi instrumentami oraz gościnne zwrotki."
    },
    {
      title: "Warsztaty muzyczne",
      topic: "współpraca muzyczna",
      description:
        "Praktyczne warsztaty kaszubskiego hip-hopu dla szkół, bibliotek i ośrodków kultury — żywy kontakt z językiem poprzez rytm i słowo."
    },
    {
      title: "Projekty internetowe",
      topic: "projekt internetowy",
      description:
        "Budowa serwisów, automatyzacja komunikacji, podcasty, bazy dźwięków oraz interaktywne aplikacje i gry na styku kultury i technologii."
    },
    {
      title: "Media i partnerstwa",
      topic: "media",
      description:
        "Wywiady, komentarze o kulturze kaszubskiej, kampanie wartościowe dla marek i instytucji stawiających na autentyczny, regionalny przekaz."
    }
  ]
};
