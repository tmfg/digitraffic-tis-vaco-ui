export const sv = {
  locales: {
    sv: 'På Svenska',
    fi: 'Suomeksi',
    en: 'In English'
  },
  fintraffic: {
    traffic: 'Trafikläget',
    feedback: 'Responskanalen',
    train: 'Tågavgångar',
    app: 'Fintraffic Appen',
    appUrl: 'https://www.fintraffic.fi/sv/fintraffic_appen',
    matka: 'Fintraffic Matka',
    sky: 'Fintraffic Sky',
    digitraffic: 'Digitraffic',
    digitransit: 'Digitransit',
    nap: 'NAP',
    contact: 'Kontaktinformation',
    contactLink: 'kontaktuppgifter',
    privacy: 'Dataskydd',
    accessibility: 'Tillgänglighetsutlåtande'
  },
  vaco: {
    vaco: 'VACO - Riksomfattande validator för väsentlig information om trafiktjänster',
    about: 'Om',
    instructions: 'VACO-anvisningar och -meddelanden',
    terms: 'Användarvillkor',
    privacy: 'Dataskyddsbeskrivning',
    support: 'Support',
    channels: 'Kundtjänst',
    services: 'Tjänster',
    testData: 'Testa och validera',
    testResults: 'Test- och valideringsresultat',
    myData: 'Egna datapublikationer',
    user: 'Mina uppgifter',
    login: 'Logga in',
    logout: 'Utloggning',
    redirecting: 'Omdirigeras...'
  },
  home: {
    header: 'VACO - validering & konvertering',
    intro: {
      p1: 'VACO riksomfattande validator för väsentlig information är en del av NAP katalogen med Finlands mobilitetstjänster.',
      p2: 'VACO validerar gränssnitten för väsentlig information och vägleder producenter av mobilitetstjänster att vid behov korrigera eller förbättra sina materialpublikationer. Målet är att med hjälp av material av högre kvalitet och öppna gränssnitt utveckla tillgången till och användbarheten av trafiktjänsternas information.',
      p3: 'VACO:s huvudsakliga användningsändamål är att validera och samordna gränssnitt som publicerats i NAP. Men vilken registrerad användare som helst har möjlighet att validera reseinformationsmaterial i standardformat (GTFS och NeTEx). Registrerade användare har möjlighet att granska kvaliteten på och överensstämmelsen hos publikationer med väsentlig information som de har listat i NAP-katalogen med Finlands mobilitetstjänster med kraven i EU-lagstiftningen och den inhemska lagstiftningen. '
    },
    shortcuts: 'Genvägar',
    shortcut: {
      testData: {
        label: 'Testa dina data',
        intro: 'Validera data, hämta efterlevnadsrapport och konverterade data.'
      },
      myData: {
        label: 'Mina data',
        intro: 'Granska dina tidigare datainlämningar.'
      },
      dataDelivery: {
        label: 'Dataleveransvy',
        // TODO: needs proper translation!
        intro: 'Översikt över företagens senaste publicerade data'
      },
      testResults: {
        label: 'Test- och valideringsresultat',
        intro: 'Översikt över de senaste resultaten av test- och valideringsinlämningar'
      },
      companies: {
        label: 'Hantera företag',
        intro: 'Se och administrera alla företag i systemet'
      }
    }
  },
  services: {
    testData: {
      header: 'Testa och validera din publikation med reseinformation',
      intro:
        'Validatorn på den här sidan kan användas för att validera reseinformation i standardformat. För närvarande stöder validatorn publikationer i NeTEx Nordic och GTFS format. Kom ihåg att alltid i första hand publicera dina reseuppgifter i katalogen med mobilitetstjänster på Finap.fi, varvid valideringsprocessen och responsrapporterna är automatiska. Validatorn som finns på den här webbplatsen kan användas för att granska och utveckla datapublikationer. ',
      form: {
        title: 'Skapa matning',
        section: {
          basic: 'Grundläggande information',
          validationRules: 'Valideringsregler',
          metadata: 'Metadata',
          conversionRules: 'Konverteringsregler'
        },
        feedName: 'Matningsnamn',
        feedNamePlaceHolder: 'Exempel: "data.zip - a bus stop fix"',
        feedNameInfo: 'Ett meningsfullt namn för att identifiera inlämnade data. Standard: namn på datafil',
        url: 'Data-URL',
        urlInfo: 'URL som innehåller datafilen',
        etag: 'ETag',
        context: 'Kontextidentifiare',
        contextInfo: 'Kontextidentifierare kan användas för att markera flera publikationer som relaterade',
        contextPlaceholder: 'inskickad från VACO UI',
        company: 'Företag',
        usedCredentials: 'Använda identifieringsuppgifter',
        credentials: 'Identifieringsuppgifter',
        credentialsInfo: 'Identifieringsuppgifter kan användas för att öppna källan för validering.',
        format: 'Dataformat',
        formatRequired: 'Du måste specificera dataformat',
        companyRequired: 'Du måste specificera företag',
        sendNotifications: 'Aktivera aviseringar för denna matning',
        submit: 'Skicka',
        rules: {
          gtfs: {
            'canonical.v4_1_0': 'Canonical GTFS Validator by MobilityData, version v4.1.0',
            'canonical.v4_0_0': 'Canonical GTFS Validator by MobilityData, version v4.0.0',
            canonical: 'Canonical GTFS Validator by MobilityData'
          },
          netex: {
            'entur.v1_0_1': 'NeTEx Validator by Entur, version v1.0.1',
            entur: 'NeTEx Validator by Entur'
          },
          gtfs2netex: {
            'fintraffic.v1_0_0': 'GTFS to NeTEx Converter by Fintraffic, version v1.12.0',
            fintraffic: 'GTFS to NeTEx Converter by Fintraffic'
          },
          netex2gtfs: {
            entur: 'NeTEx to GTFS Converter by Entur',
            stopsOnly: 'Konvertera endast hållplatser'
          },
          'gbfs.entur': 'GBFS Validator by Entur',
          ssim: {
            fintraffic: 'SSIM Validator by Fintraffic'
          },
          ssim2netex: {
            fintraffic: 'SSIM to NeTEx converter by Fintraffic'
          }
        },
        noFormatsFound: 'Inga dataformat och regler hittades',
        netex: {
          codespace: 'Codespace',
          codespaceRequired: 'Du måste specificera codespace',
          ignorableNetexElements: 'Ignorerbara {formatName} element',
          ignorableNetexElementsMessage: 'Åtskiljd med kommatecken',
          maximumErrors: 'Högsta antal meddelanden',
          reportId: 'Rapport-ID'
        },
        error: 'Formuläret innehåller fel. Åtgärda markerade indata.',
        rulesRequired: 'Minst en regel måste väljas'
      },
      modal: {
        title: 'Data har skickats in!',
        accessBy: 'Databearbetningsresultaten kan nås via ID: <strong>{{publicId}}</strong>',
        notification: 'En e-postavisering skickas till <strong>{{email}}</strong> när bearbetningen är klar.',
        toProceed: 'Du kan navigera för att se bearbetningsförloppet genom att klicka på "Fortsätt".'
      }
    },
    processingResults: {
      header: 'Datapublikationens resultat',
      rerun: 'Omstartsmatning',
      copyLink: 'Kopiera länk',
      expiryWarning: 'Observera! Publikationen är äldre än {{days}} dagar.',
      dataNotAvailable: 'Vissa publicering resultat kanske inte är tillgängliga, vänligen publicera dina data igen.',
      summary: 'Sammanfattning',
      reports: 'Specifikationsrapporter om efterlevnad',
      results: {
        conversion: 'Konverteringsresultat'
      },
      submissionDate: 'Inlämningsdatum',
      validationRule: 'Verifieringsregel som används',
      conversionRule: 'Konverteringsregel som används',
      inProgress: 'Bearbetningsförlopp',
      progress:
        'För närvarande är <strong>{{percentage}}%</strong> av bearbetningen slutförd. Uppdatera sidan för att se senaste data.',
      packages: {
        header: 'Producerade paket',
        intro: {
          validation_syntax:
            'Här är producerade paket, inklusive valideringsrapporten. Paketformatet är HTML eller JSON beroende på använd validerare.',
          conversion_syntax:
            'Här är producerade paket, inklusive konverteringsrapporten. Paketformatet är HTML eller JSON beroende på använd konverterare.'
        },
        result: 'Resultaten',
        all: 'Alla utdata',
        debug: 'Debug loggar',
        stops: 'Hållplatser',
        report: 'Rapport'
      },
      tasks: {
        prepare: {
          download: 'Nedladdning av indata',
          stopsAndQuays: 'Stopp och kajer',
          ssimSupplementaryData: 'Kompletterande data'
        }
      },
      reportStats: {
        all: 'rapporterade fynd',
        critical: 'kritiska fel',
        error: 'fel',
        warning: 'varningar',
        info: 'infon',
        failure: 'systemfel',
        unknown: 'okända'
      },
      notices: {
        code: 'Fynd',
        severity: 'Allvarlighetsgrad',
        total: 'Totalt',
        moreInfo: 'Läs mer om detta fynd',
        notAllNoticesShown:
          'Endast {{instancesLength}} fynd av {{noticeTotal}} visas. Den fullständiga listan finns i den nedladdningsbara valideringsrapporten nedan.'
      },
      severity: {
        critical: 'Kritisk',
        error: 'Fel',
        warning: 'Varning',
        info: 'Info',
        failure: 'Systemfel',
        unknown: 'Okänd'
      },
      summaries: {
        agencies: 'Inkluderade byråer',
        feedInfo: 'Matningsinformation',
        files: 'Filer som ingår',
        counts: 'Counts',
        components: 'Komponenter',
        publisherName: 'Utgivarens namn',
        publisherUrl: 'URL för utgivare',
        feedLanguage: 'Matningsspråk',
        feedStartDate: 'Startdatum för matning',
        feedEndDate: 'Slutdatum för matning',
        website: 'Webbplats',
        email: 'E-post',
        phone: 'Telefonnummer',
        showAllItem: {
          agencies: 'byråer',
          files: 'filer',
          lines: 'linjer',
          operators: 'byråer'
        },
        showLessItem: {
          agencies: 'byråer',
          files: 'filer',
          lines: 'linjer',
          operators: 'byråer'
        },
        id: 'ID',
        url: 'URL',
        operators: 'Inkluderade byråer',
        lines: 'Linjer',
        routesCount: 'Rutter',
        transportMode: 'Transportmedel',
        airlines: 'Flygbolag',
        airports: 'Flygplatser',
        periodFrom: 'Från',
        periodTo: 'Till',
        flightCount: 'Antal flygningar',
        inboundFlightsCount: 'Antal inkommande flygningar',
        outboundFlightsCount: 'Antal utgående flygningar'
      },
      DownloadResponse: {
        not_modified: 'Innehållet har inte ändrats.'
      }
    },
    myData: {
      header: 'Mina datapublikationer',
      intro:
        'På den här webbplatsen hittar du alla publikationer med din reseinformation och tillhörande rapporter. Om du administrerar eller utvecklar flera organisationers reseinformation kan du också söka organisationsspecifika rapporter.  ',
      find: 'Hitta data',
      searchWord: 'Sökord',
      searchWordPlaceholder: 'Inlämnings-ID eller matningsnamn',
      latest: 'Senaste inlämningar',
      table: {
        id: 'Inlämnings-ID',
        context: 'Kontextidentifiare',
        feedName: 'Matningsnamn',
        format: 'Format',
        dateCreated: 'Skapad',
        dateStarted: 'Startad',
        dateUpdated: 'Uppdaterad',
        dateCompleted: 'Slutförd',
        status: 'Status'
      },
      noDataFound: 'Inga data hittades',
      companyNotFound: 'Företaget hittades inte',
      noResultsFound: 'Inga resultat hittades'
    }
  },
  error: {
    notFound: 'Fel: inget finns på den angivna URL-sökvägen.',
    authRequired: 'Fel: inloggning krävs för att fortsätta.',
    return: 'Gå tillbaka till startsidan'
  },
  formValidation: {
    isRequired: 'Du måste specificera {{value}}',
    isInvalid: 'Den angivna {{value}}:en är ogiltig',
    isMissingScheme: 'Angiven {{value}} måste börja med http:// eller https://',
    exists: 'Artikeln med detta värde finns redan',
    notExists: 'En av de nödvändiga parametrarna existerar inte'
  },
  common: {
    proceed: 'Fortsätt',
    close: 'Stäng',
    search: 'Sök',
    refresh: 'Uppdatera',
    here: 'här',
    showAll: 'Visa alla {{values}}',
    showLess: 'Show färre {{values}}',
    cancel: 'Avbryta',
    save: 'Spara',
    confirmation: 'Bekräftelse',
    separatedByCommaMessage: 'Åtskiljd med kommatecken',
    copied: 'Kopierad till urklipp!',
    yes: 'Ja',
    no: 'Nej',
    edit: 'Redigera',
    notSpecified: '(Ej specificerat)',
    section: {
      hide: 'Dölj',
      show: 'Visa'
    }
  },
  format: {
    gtfs: 'GTFS',
    netex: 'NeTEx',
    gbfs: 'GBFS'
  },
  pagination: {
    content: {
      notices: 'Fynd',
      submissions: 'Inlämningar',
      companies: 'Företag'
    },
    total: 'totalt',
    perPage: 'Objekt per sida',
    next: 'nästa',
    previous: 'föregående',
    showAll: 'Visa allt'
  },
  sorting: {
    sort: {
      asc: 'Sortera i stigande ordning',
      desc: 'Sortera i fallande ordning'
    },
    sorted: {
      asc: 'Sorterad i stigande ordning',
      desc: 'Sorterad i fallande ordning'
    }
  },
  company: {
    businessId: 'Företags-id'
  },
  user: {
    name: 'Namn',
    username: 'Användarnamn',
    email: 'E-post',
    roles: 'Roller',
    companies: 'Företag',
    noAccess: {
      title: 'Ingen åtkomst till VACO',
      description: 'Ditt konto har ingen åtkomst till VACO. Kontakta administratören, eller logga ut och använd ett annat konto.'
    }
  },
  service: {
    buildInfo: 'Build'
  },
  admin: {
    // TODO: needs proper translations!
    tools: 'Admin-verktyg',
    dataDelivery: {
      header: 'Dataleveransvy',
      exportCsv: 'Exportera CSV',
      searchWordPlaceholder: 'Företagsnamn or företags-id',
      table: {
        companyName: 'Företagsnamn',
        businessId: 'Företags-id',
        format: 'Format',
        convertedFormat: 'Konverteringar',
        dateCreated: 'Senast publicerade',
        status: 'Status',
        report: 'Senast publikationen',
        reportLink: 'Visa publikation',
        url: 'URL',
        context: 'Kontextidentifiare'
      }
    },
    companies: {
      header: 'Hantera företag',
      searchWordPlaceholder: 'Företagsnamn or företags-id',
      table: {
        companyName: 'Företagsnamn',
        businessId: 'Företags-id',
        hierarchy: 'Företagshierarki',
        formatSummary: 'Sammanfattning av format',
        viewHierarchy: 'Se hierarki'
      },
      viewFullHierarchy: 'Se fullständig företagshierarki',
      completeHierarchy: 'Komplett företagshierarki',
      add: {
        button: 'Lägg till företag',
        title: 'Lägg till ett nytt företag',
        invalidBusinessId:
          'Företags-id ska ha formen 1234567-8, och den sista siffran ska vara en giltig kontrollsiffra'
      }
    },
    featureFlags: {
      header: 'Funktionsflaggor',
      table: {
        name: 'Flagga',
        enabled: 'Aktiverad?',
        modified: 'Modifierad',
        modifiedBy: 'Modifierad av'
      }
    },
    company: {
      name: 'Företagsnamn',
      businessId: 'Företags-id',
      language: 'Språk',
      adGroupId: 'Entra ID',
      contexts: 'Kontextidentifiare',
      context: 'Kontextidentifiare',
      editContext: 'Redigera kontextidentifierare {{context}}',
      createContext: 'Skapa ny kontextidentifierare',
      rulesets: 'Regler',
      edit: 'Redigera företagsuppgifter',
      delete: {
        button: 'Ta bort företag',
        title: 'Ta bort företag',
        confirm: 'Ta bort {{company}}? Åtgärden kan inte ångras.',
        linkedWarning: 'Borttagningen tar också bort dessa länkade uppgifter:',
        inProgress: 'Företaget har leveranser som fortfarande behandlas. Försök igen senare.',
        protected: 'Systemet behöver detta företag och det kan inte tas bort.',
        action: 'Ta bort',
        linkedKinds: {
          entries: 'Leveranser',
          partnerships: 'Partnerskap',
          ruleset_grants: 'Regeluppsättningsrättigheter',
          contexts: 'Kontextidentifierare',
          subscriptions: 'Prenumerationer',
          feeds: 'Flöden',
          credentials: 'Autentiseringsuppgifter'
        }
      },
      contactEmails: 'Kontakt e-post',
      publish: 'Publicera datakällor?',
      codespaces: 'NeTEx Codespacer',
      notificationWebhookUri: 'Webhook-anmälangränsnittens URI',
      website: 'Företagets webbsida',
      authority: 'Myndighet?',
      operator: 'Operatör?',
      subscriptions: {
        section: {
          title: 'Prenumerationer',
          description:
            'Prenumerationer används för att välja vilka resurser som det aktuella företaget prenumererar på. Beroende på prenumerationstyp kan detta ha olika effekter, t.ex. möjliggör WebHook-prenumeration mottagning av livscykelhändelser för poster från den resursen.'
        },
        actions: {
          create: 'Skapa ny prenumeration',
          delete: 'Ta bort'
        },
        table: {
          publicId: 'Public ID',
          type: 'Typ',
          resource: 'Resurs'
        },
        modal: {
          title: 'Skapa ny prenumeration',
          infoText: 'Ange företags-id nedan för att lägga till WebHook-prenumeration.'
        }
      },
      credentials: {
        section: {
          title: 'Identifieringsuppgifter',
          description:
            'Identifieringsuppgifter kan vid behov sparas för varje källa individuellt, inklusive användarnamn och lösenord (HTTP basic), som kan användas för att öppna källan för validering. Identifieringsuppgifterna för att öppna källan bör begäras från materialets ägare.' +
            ' URL-mönster används för att automatiskt ställa in identifieringsuppgifter om inmatningens URL matchar identifieringsuppgifternas URL-mönster. URL-mönstret är ett reguljärt uttryck. ' +
            ' Använd detta reguljära uttryck som grund för att definiera ditt eget: (?<scheme>https?)://(?<domain>mydomain.fi+)(?<path>/[^?])?(\\?(?<params>.))?'
        },
        actions: {
          create: 'Skapa ny identifieringsuppgifter',
          delete: 'Ta bort'
        },
        table: {
          name: 'Namn',
          type: 'Typ',
          description: 'Beskrivning',
          urlPattern: 'URL-mönster'
        },
        modal: {
          edit: 'Redigera identifieringsuppgifter',
          create: 'Skapa ny identifieringsuppgifter',
          infoText: 'Att ändra identifieringsuppgifterna kommer att skriva över de tidigare identifieringsuppgifterna.',
          createInfoText: 'Skapa ny identifieringsuppgifter för ',
          name: 'namn',
          description: 'beskrivning',
          details: 'detaljer',
          type: 'typ',
          userid: 'användarnamn ',
          password: 'ösenord',
          urlPattern: 'URL-mönster'
        }
      }
    },
    ruleset: {
      name: 'Regelnamn',
      description: 'Beskrivning',
      category: 'Kategori',
      type: 'Typ',
      format: 'Format'
    },
    hierarchy: {
      header: 'Företagshierarki',
      show: 'Visa företagshierarki',
      hide: 'Dölj företagshierarki'
    },
    partnership: {
      remove: 'Ta bort från överordnat företag',
      removeModal: 'Är du säker på att du vill ta bort länken mellan {{companyA}} och {{companyB}}?',
      moveUpModalLine1: 'Är du säker på att du vill flytta {{companyB}} en nivå upp i hierarkin?',
      moveUpModalLine2: 'Länken mellan {{oldCompanyA}} och {{companyB}} kommer att tas bort.',
      moveUpModalLine3: 'Ny länk mellan {{newCompanyA}} och {{companyB}} kommer att skapas.',
      moveUp: 'Flytta upp nivå',
      cannotLinkItself: 'Fel: kan inte länka företaget med sig självt',
      linkExists: 'Fel: länk mellan {{companyA}} och {{companyB}} finns redan',
      selectedParent: 'Utvalda överordnat företag',
      link: 'Länka till nytt överordnat företag',
      linkInstruction:
        'För att länka företaget {{name}} till ett nytt överordnat företag, välj överordnat företag från hierarkin genom att klicka på det.'
    },
    statistics: {
      header: 'Statistik',
      statusHeader: 'Sammanfattning av inmatningsstatus (Senaste 30 dagarna)',
      tasksStatusHeader: 'Sammanfattning av uppgifter (Senaste 30 dagarna)',
      InputFormatStatusHeader: 'Sammanfattning av inmatningsformat (Senaste 30 dagarna)',
      summary: {
        todayStatusHeader: 'Dagens sammanfattning',
        EntryStatus: 'Inmatningsstatus',
        TaskName: 'Uppgiftsnamn',
        InputFormatName: 'Inmatningsformatnamn',
        count: 'Antal'
      }
    }
  },
  languages: {
    fi: 'Finska',
    sv: 'Svenska',
    en: 'Engelska'
  },
  publicValidationTest: {
    companyName: 'Offentligt valideringstest'
  },
  environment: {
    message: 'Du befinner dig i en <strong>{{envName}}</strong>miljö.',
    local: 'lokal ',
    dev: 'utvecklings',
    tst: 'test'
  }
}
