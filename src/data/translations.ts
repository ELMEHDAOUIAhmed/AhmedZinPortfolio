export const translations = {
  en: {
    nav: {
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      showcase: 'Showcase',
      contributions: 'Contributions',
      contact: 'Contact',
    },
    hero: {
      name: 'ELMEHDAOUI Ahmed',
      firstName: 'Ahmed',
      lastName: 'Elmehdaoui',
      role: 'Software Engineer',
      location: 'Algiers, Algeria',
      aboutText:
        "**Software engineer** working across **mobile**, **backend and APIs**, **AI-driven automation** and **deployment**. Master's in **Software Engineering** from **USTHB**, now building AI document and identity products at **CaptureDoc**.",
      buttons: {
        previewCV: 'CV',
        contactMe: 'Email',
      },
      modal: {
        title: 'CV Preview',
        downloadButton: 'Download CV',
      },
    },
    experience: {
      title: 'Experience',
      experiences: [
        {
          id: '1',
          title: 'Professional Services – AI R&D Engineer',
          company: '[CaptureDoc](http://capturedoc.com/)',
          timeline: '08/2025 – Present',
          description:
            'Designing and implementing **cognitive document capture** and **intelligent process automation** with AI for document understanding and workflow optimisation. Fine-tuning and deploying **multimodal language models** for document classification, data extraction and content analysis, and building AI pipelines that combine **NLP** and **computer vision**, orchestrated through **Tungsten TotalAgility (TTA)**.',
          highlights: [] as string[],
          technologies: ['Multimodal LLMs', 'VLMs', 'NLP', 'Computer Vision', 'Python', 'Tungsten TotalAgility', 'Docker'],
        },
        {
          id: '2',
          title: 'Software Engineering Intern — Mobile Driving License (mDL)',
          company: '[HB Technologies SPA](https://www.hb-technologies.com.dz/en/)',
          timeline: '11/2024 – 07/2025',
          description:
            'Designed and developed a **mobile driving license** solution compliant with **ISO 18013-5**: two mobile apps (holder and verifier) and a platform for the issuing authority, built on **microservices**. Backend in **GoLang**, apps in **Flutter**, facial recognition in **Python**, secured with **PKI** and **Redis** for key storage.',
          highlights: [
            'Enabled secure international use of digital licenses by following global interoperability standards.',
            'Reduced fraud risk with PKI encryption, facial recognition and electronic signatures.',
          ],
          technologies: ['GoLang', 'Flutter', 'Python', 'PKI', 'Redis', 'ISO 18013-5', 'Microservices'],
        },
      ],
    },
    speaking: {
      title: 'Speaking',
      talks: [
        {
          id: '1',
          date: '12/10/2026',
          event: 'CaptureDoc Seminar',
          venue: 'Hyatt Regency, Algiers',
          title: 'Identify: local eKYC in seconds',
          coSpeakers: 'With Ikram Bekkiche and Ferhat Boutaleb',
          description:
            'Concept and live demo of **Identify**, a 100% local electronic Know-Your-Customer platform I lead as **Tech Lead**, built by [CaptureDoc](http://capturedoc.com/) with **Djezzy** and available on the Djezzy marketplace. Businesses buy a volume of identity checks and plug them into their own app or website. The customer photographs their ID, the platform reads it and extracts the data, then a live selfie is matched against the document photo with a liveness check. Everything is processed in-country, for full data sovereignty.',
          topics: ['eKYC', 'Document OCR', 'Face matching', 'Liveness detection', 'Data sovereignty'],
          photos: [
            { src: 'seminar-1.jpg', alt: 'Ahmed presenting Identify on stage, speaker slide behind him' },
            { src: 'seminar-2.jpg', alt: 'Ahmed, Ikram Bekkiche and Ferhat Boutaleb at the lectern during the live demo' },
            { src: 'seminar-3.jpg', alt: 'Ahmed at the lectern beside the CaptureDoc banner' },
            { src: 'seminar-4.jpg', alt: 'Seminar audience at the Hyatt Regency, Algiers' },
            { src: 'seminar-5.jpg', alt: 'Group photo of the CaptureDoc seminar team and guests' },
          ],
        },
      ],
    },
    projects: {
      title: 'Projects',
      source: 'Source',
      buy: 'Buy here',
      openApp: 'Open the app',
      projects: [
        {
          id: '1',
          name: 'eKYC — Identify',
          liveUrl: 'https://solutions.djezzy.dz/solution-marketplace-detail/identify',
          client: 'CaptureDoc × Djezzy',
          description:
            'Tech Lead of a **100% local electronic Know-Your-Customer** platform. Businesses buy a volume of identity checks and integrate them into their own apps or websites. All data is processed in-country, for full data sovereignty.',
          highlights: [
            'Led the solution architecture and a microservices backend, containerised and deployed with Docker.',
            'Integrated several AI models to automate identity verification.',
            'Built the license system that lets customers buy and consume a quota of verifications.',
            'Security by design, validated by a penetration test with no vulnerabilities reported.',
            'Owned delivery end to end, from architecture to DevOps and production.',
          ],
          technologies: ['Microservices', 'Docker', 'Face matching', 'Liveness detection', 'OCR'],
        },
        {
          id: '2',
          name: 'Digibilan',
          client: 'CaptureDoc × Société Générale Algérie',
          description:
            'Intelligent processing of financial statements full of dense tables, cutting processing time from 45 min–1 h to under 5 min.',
          highlights: [
            'Integrated vision-language models (VLMs) to extract and structure complex tables.',
            'Designed the backend that orchestrates the extraction pipeline and serves results through APIs.',
            'Cut manual data entry for the bank’s analysts significantly.',
          ],
          technologies: ['VLMs', 'Python', 'REST APIs'],
        },
        {
          id: '3',
          name: 'Year in Routes',
          appUrl: 'https://year-in-routes.vercel.app/',
          githubUrl: 'https://github.com/ELMEHDAOUIAhmed/year-in-routes',
          image: {
            src: 'images/year-in-routes.jpg',
            alt: 'Year in Routes map film: a sample year of routes drawn over Lisbon, beside the video controls',
          },
          description:
            'Web app that turns a year of **Strava** activities into a video for a story or feed. Load the export, pick a design and save an **MP4**.',
          highlights: [
            'Map film: a globe flies to each city and draws the year’s runs, rides, walks and swims on real maps.',
            'Three more designs, Globe, Flight and Pile, made only from the shapes of the routes.',
            'Activity files (GPX, TCX, FIT) are read in the browser and never uploaded. No account needed.',
          ],
          technologies: ['TypeScript', 'Vite', 'MapLibre GL', 'D3', 'Canvas', 'MP4 export'],
        },
        {
          id: '4',
          name: 'IoT Bike Rental Mobile App',
          description:
            'Designed a mobile application with Flutter including an integrated payment system. Authenticated users can rent bikes equipped with smart locks developed with Arduino and Bluetooth.',
          technologies: [
            'Flutter',
            'Arduino',
            'Bluetooth',
            'Payment Integration',
            'IoT',
          ],
          githubUrl: 'https://github.com/ELMEHDAOUIAhmed/Flutter_startup_bike_rental_app',
        },
        {
          id: '5',
          name: 'Medical Records Management System',
          description:
            'Developed software in 5 days using RAD tool (WinDev) for frontend and backend, applying Agile methodologies for rapid development.',
          technologies: ['RAD', 'WinDev', 'Agile', 'Database Management'],
        },
        {
          id: '6',
          name: 'Scientific Club Web Application',
          description:
            'Developed a university project with HTML, CSS, JavaScript and PHP to manage a student database, including a registration system with email verification and contact form.',
          technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'SQL'],
          githubUrl: 'https://github.com/ELMEHDAOUIAhmed/MC2022',
        },
        {
          id: '7',
          name: 'Dairy Production Management System',
          description:
            'Developed software in JavaFX with SQL database to manage inventory, purchase orders and production operations for a dairy company.',
          technologies: ['JavaFX', 'SQL', 'Database Design'],
        },
      ],
    },
    showcase: {
      title: 'Portfolio Showcase',
      // subtitle: 'Explore my diverse range of creative works and projects',
      portfolios: [
        {
          id: '1',
          name: 'Windows 98 Themed Portfolio',
          description: 'A nostalgic journey through retro computing aesthetics with authentic Windows 98 UI elements, interactive desktop environment, and classic sound effects. Built with vanilla web technologies.',
          url: 'https://my-portfolio-win98-themed.vercel.app/',
          image: 'images/win98.jpg',
          technologies: ['HTML', 'CSS', 'JavaScript', 'Retro Design'],
          category: 'Web Design'
        },
        {
          id: '2',
          name: 'mDL Mobile App Showcase',
          description: 'Interactive showcase demonstrating mobile driving license (mDL) application features, built with modern React and TypeScript for optimal performance and user experience.',
          url: 'https://elmehdaouiahmed.github.io/mDL-Showcase/',
          image: 'images/mdl.jpg',
          technologies: ['React', 'TypeScript', 'Mobile Design', 'mDL'],
          category: 'Mobile Showcase'
        }
      ]
    },
    contributions: {
      title: 'Open Source Contri\u00ADbutions',
      viewDetails: 'View details',
      hideDetails: 'Hide details',
      // subtitle: 'Community projects and collaborative development',
      projects: [
        {
          id: '1',
          name: 'Flutter MRZ Scanner Enhanced',
          description: 'Enhanced version of the flutter_mrz_scanner package designed to scan biometric identities and driving license cards with improved accuracy and performance.',
          pubVersion: '3.1.8',
          url: 'https://pub.dev/packages/flutter_mrz_scanner_enhanced',
          githubUrl: 'https://github.com/ELMEHDAOUIAhmed/flutter_mrz_scanner_enhanced',
          technologies: ['Flutter', 'Dart', 'Kotlin', 'Swift', 'OpenCV'],
          impact: 'Specialized in biometric identity and driving license scanning',
          enhancements: [
            'Enhanced text recognition accuracy through advanced image preprocessing',
            'Optimized camera overlay UI for better user experience',
            'Improved image processing pipelines with OpenCV integration',
            'Updated dependencies and added null-safety support',
            'Enhanced error handling and validation systems',
            'Better platform compatibility across iOS and Android',
            'Specialized algorithms for biometric identity card scanning',
            'Improved driving license card detection and processing'
          ],
          stats: {
            downloads: '1K+',
            stars: '1',
            forks: '8'
          }
        }
      ]
    },
    skills: {
      title: 'Technical skills',
      aboutMe: {
        title: 'About',
        text: 'I work across the whole engineering cycle: **requirements analysis**, **functional specifications**, **UML/BPMN modelling** and designing **robust, secure architectures**. I lead technical teams, deliver **containerised microservice platforms** and put **AI models into production** in agile environments.',
      },
      categories: {
        languages: {
          title: 'Languages',
          skills: ['Python', 'Dart', 'GoLang', 'Java', 'C', 'PHP', 'JavaScript', 'HTML', 'CSS'],
        },
        ai: {
          title: 'AI & Data',
          skills: ['PyTorch', 'Transformers', 'Hugging Face', 'LangChain', 'OpenCV', 'spaCy', 'NLTK', 'Pandas', 'NumPy', 'face_recognition'],
        },
        frameworks: {
          title: 'Frameworks',
          skills: ['Flutter', 'Riverpod', 'Gin', 'GORM', 'Flask', 'Laravel', 'JavaFX'],
        },
        devops: {
          title: 'DevOps & Deployment',
          skills: ['Docker', 'Containerised microservices', 'Packaging & release', 'License management'],
        },
        databases: {
          title: 'Databases',
          skills: ['PostgreSQL', 'Oracle', 'MongoDB', 'Redis'],
        },
        engineering: {
          title: 'Engineering',
          skills: ['Software architecture', 'Microservices', 'REST APIs', 'Secure backend', 'UML 2.0', 'BPMN 2.0', 'Agile', 'SQL / Data warehousing'],
        },
        tools: {
          title: 'Tools',
          skills: ['Git', 'Docker', 'Figma', 'WinDev', 'Arduino'],
        },
      },
      educationTitle: 'Education',
      education: [
        { period: '2023 – 2025', degree: 'Master’s Degree in Software Engineering', school: 'USTHB' },
        { period: '2020 – 2023', degree: 'Bachelor’s Degree in Information Systems and Software Engineering', school: 'USTHB' },
        { period: '2019', degree: 'Scientific Baccalaureate, Experimental Sciences (with honours)', school: '' },
      ],
      certificatesTitle: 'Certifications',
      certificatesLink: 'View on LinkedIn',
      spokenTitle: 'Languages',
      spoken: ['English — Proficient', 'Arabic — Native', 'French — Good'],
    },
    contact: {
      title: 'Get In Touch',
      subtitle: "Let's discuss your next project",
      form: {
        name: 'Name',
        email: 'Email',
        message: 'Message',
        submit: 'Send Message',
        placeholders: {
          name: 'Your name',
          email: 'your.email@example.com',
          message: 'Tell me about your project...',
        },
        sending: 'Sending...',
      },
      success: 'Message sent successfully!',
      error: 'Please fill in all fields correctly.',
    },
    footer: {
      copyright: '© 2025 ELMEHDAOUI Ahmed. All rights reserved.',
    },
    acknowledgments: {
      title: 'Acknowl\u00ADedgments',
      academicIntegrityText: 'This portfolio was shaped by the inspiration and work of many talented individuals, each of whom contributed in some way, however small. As I\'ve learned in my academic journey, giving proper credit is essential. Plagiarism is not only unethical but also a violation of academic integrity. We must always acknowledge the ideas and words of others using recognized academic citation standards.',
    },
  },
  fr: {
    nav: {
      about: 'À Propos',
      experience: 'Expérience',
      projects: 'Projets',
      showcase: 'Vitrine',
      contributions: 'Contributions',
      contact: 'Contact',
    },
    hero: {
      name: 'ELMEHDAOUI Ahmed',
      firstName: 'Ahmed',
      lastName: 'Elmehdaoui',
      role: 'Ingénieur Logiciel',
      location: 'Alger, Algérie',
      aboutText:
        "**Ingénieur logiciel** spécialisé en développement **mobile**, **backend et API**, **automatisation par l'IA** et **déploiement**. Master en **Ingénierie de Logiciels** de l'**USTHB**, je conçois aujourd'hui des produits d'IA documentaire et d'identité chez **CaptureDoc**.",
      buttons: {
        previewCV: 'CV',
        contactMe: 'E-mail',
      },
      modal: {
        title: 'Aperçu CV',
        downloadButton: 'Télécharger CV',
      },
    },
    experience: {
      title: 'Expérience',
      experiences: [
        {
          id: '1',
          title: 'Services Professionnels – Ingénieur R&D IA',
          company: '[CaptureDoc](http://capturedoc.com/)',
          timeline: '08/2025 – Aujourd’hui',
          description:
            'Conception et mise en œuvre de solutions de **capture cognitive de documents** et d’**automatisation intelligente des processus** basées sur l’IA. Fine-tuning et déploiement de **modèles de langage multimodaux** pour la classification, l’extraction de données et l’analyse de contenu, et création de pipelines combinant **NLP** et **vision par ordinateur**, orchestrés avec **Tungsten TotalAgility (TTA)**.',
          highlights: [] as string[],
          technologies: ['LLM multimodaux', 'VLM', 'NLP', 'Vision par ordinateur', 'Python', 'Tungsten TotalAgility', 'Docker'],
        },
        {
          id: '2',
          title: 'Stagiaire Ingénieur Logiciel — Permis de conduire mobile (mDL)',
          company: '[HB Technologies SPA](https://www.hb-technologies.com.dz/en/)',
          timeline: '11/2024 – 07/2025',
          description:
            'Conception et développement d’une solution de **permis de conduire mobile** conforme à la norme **ISO 18013-5** : deux applications mobiles (titulaire et vérificateur) et une plateforme pour l’autorité émettrice, en architecture **microservices**. Backend en **GoLang**, applications en **Flutter**, reconnaissance faciale en **Python**, sécurisé par une **PKI** et **Redis** pour le stockage des clés.',
          highlights: [
            'Usage international sécurisé des permis numériques grâce au respect des standards d’interopérabilité.',
            'Réduction des risques de fraude via le chiffrement PKI, la reconnaissance faciale et la signature électronique.',
          ],
          technologies: ['GoLang', 'Flutter', 'Python', 'PKI', 'Redis', 'ISO 18013-5', 'Microservices'],
        },
      ],
    },
    speaking: {
      title: 'Conférences',
      talks: [
        {
          id: '1',
          date: '12/10/2026',
          event: 'Séminaire CaptureDoc',
          venue: 'Hyatt Regency, Alger',
          title: 'Identify : l’eKYC local en quelques secondes',
          coSpeakers: 'Avec Ikram Bekkiche et Ferhat Boutaleb',
          description:
            'Présentation et démo en direct d’**Identify**, une plateforme d’identification électronique (eKYC) 100 % locale que je dirige en tant que **Tech Lead**, développée par [CaptureDoc](http://capturedoc.com/) avec **Djezzy** et disponible sur la marketplace Djezzy. Les entreprises achètent un volume de vérifications d’identité et les intègrent directement dans leur application ou leur site. Le client photographie sa pièce d’identité, la plateforme la lit et en extrait les données, puis un selfie en direct est comparé à la photo du document avec un contrôle de vivacité. Tout est traité dans le pays, pour une souveraineté totale des données.',
          topics: ['eKYC', 'OCR de documents', 'Comparaison faciale', 'Détection de vivacité', 'Souveraineté des données'],
          photos: [
            { src: 'seminar-1.jpg', alt: 'Ahmed présentant Identify sur scène, diapositive des intervenants derrière lui' },
            { src: 'seminar-2.jpg', alt: 'Ahmed, Ikram Bekkiche et Ferhat Boutaleb au pupitre pendant la démo en direct' },
            { src: 'seminar-3.jpg', alt: 'Ahmed au pupitre à côté de la bannière CaptureDoc' },
            { src: 'seminar-4.jpg', alt: 'Le public du séminaire au Hyatt Regency, Alger' },
            { src: 'seminar-5.jpg', alt: 'Photo de groupe de l’équipe CaptureDoc et des invités du séminaire' },
          ],
        },
      ],
    },
    projects: {
      title: 'Projets',
      source: 'Code',
      buy: 'Acheter ici',
      openApp: 'Ouvrir l’app',
      projects: [
        {
          id: '1',
          name: 'eKYC — Identify',
          liveUrl: 'https://solutions.djezzy.dz/solution-marketplace-detail/identify',
          client: 'CaptureDoc × Djezzy',
          description:
            'Tech Lead d’une plateforme d’**identification électronique (eKYC) 100 % locale**. Les entreprises achètent un volume de vérifications d’identité et les intègrent dans leurs applications ou sites. Toutes les données sont traitées dans le pays, pour une souveraineté totale.',
          highlights: [
            'Architecture de la solution et backend en microservices, conteneurisé et déployé avec Docker.',
            'Intégration de plusieurs modèles d’IA pour automatiser la vérification d’identité.',
            'Système de licences permettant d’acheter et de consommer un quota de vérifications.',
            'Sécurité dès la conception, validée par un test d’intrusion sans vulnérabilité relevée.',
            'Responsable de la livraison de bout en bout, de l’architecture au DevOps et à la production.',
          ],
          technologies: ['Microservices', 'Docker', 'Comparaison faciale', 'Détection de vivacité', 'OCR'],
        },
        {
          id: '2',
          name: 'Digibilan',
          client: 'CaptureDoc × Société Générale Algérie',
          description:
            'Traitement intelligent des bilans financiers riches en tableaux denses, réduisant le temps de traitement de 45 min–1 h à moins de 5 min.',
          highlights: [
            'Intégration de modèles vision-langage (VLM) pour extraire et structurer des tableaux complexes.',
            'Conception du backend qui orchestre le pipeline d’extraction et expose les résultats via des API.',
            'Forte réduction de la saisie manuelle pour les analystes de la banque.',
          ],
          technologies: ['VLMs', 'Python', 'REST APIs'],
        },
        {
          id: '3',
          name: 'Year in Routes',
          appUrl: 'https://year-in-routes.vercel.app/',
          githubUrl: 'https://github.com/ELMEHDAOUIAhmed/year-in-routes',
          image: {
            src: 'images/year-in-routes.jpg',
            alt: 'Film sur carte de Year in Routes : une année fictive de parcours tracée sur Lisbonne, à côté des réglages de la vidéo',
          },
          description:
            'Application web qui transforme une année d’activités **Strava** en vidéo pour une story ou un post. On charge l’export, on choisit un design et on enregistre un **MP4**.',
          highlights: [
            'Film sur carte : un globe survole chaque ville et trace les courses, sorties vélo, marches et nages de l’année sur de vraies cartes.',
            'Trois autres designs, Globe, Flight et Pile, créés uniquement à partir de la forme des parcours.',
            'Les fichiers d’activité (GPX, TCX, FIT) sont lus dans le navigateur et jamais envoyés. Aucun compte requis.',
          ],
          technologies: ['TypeScript', 'Vite', 'MapLibre GL', 'D3', 'Canvas', 'Export MP4'],
        },
        {
          id: '4',
          name: 'App Mobile Location de Vélos IoT',
          description:
            "Conception d'une application mobile avec Flutter comprenant un système de paiement intégré. Les utilisateurs authentifiés peuvent louer des vélos équipés de serrures intelligentes développées avec Arduino et Bluetooth.",
          technologies: [
            'Flutter',
            'Arduino',
            'Bluetooth',
            'Intégration Paiement',
            'IoT',
          ],
          githubUrl: 'https://github.com/ELMEHDAOUIAhmed/Flutter_startup_bike_rental_app',
        },
        {
          id: '5',
          name: 'Système de Gestion des Dossiers Médicaux',
          description:
            "Développement d'un logiciel en 5 jours avec un outil RAD (WinDev) pour le frontend et le backend, en appliquant des méthodes Agile pour un développement rapide.",
          technologies: ['RAD', 'WinDev', 'Agile', 'Gestion Base de Données'],
        },
        {
          id: '6',
          name: 'Web App Club Scientifique',
          description:
            "Développement d'un projet universitaire avec HTML, CSS, JavaScript et PHP pour gérer une base de données d'étudiants, incluant un système d'inscriptions avec vérification email et formulaire de contact.",
          technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'SQL'],
          githubUrl: 'https://github.com/ELMEHDAOUIAhmed/MC2022',
        },
        {
          id: '7',
          name: 'Système de Gestion Société Laitière',
          description:
            "Développement d'un logiciel en JavaFX avec base de données SQL pour gérer l'inventaire, les bons de commande et les opérations de production pour une société laitière.",
          technologies: ['JavaFX', 'SQL', 'Conception Base de Données'],
        },
      ],
    },
    showcase: {
      title: 'Vitrine Portfolio',
      // subtitle: 'Explorez ma gamme diversifiée de travaux créatifs et projets',
      portfolios: [
        {
          id: '1',
          name: 'Portfolio Thème Windows 98',
          description: 'Un voyage nostalgique à travers l\'esthétique rétro de l\'informatique avec des éléments UI authentiques de Windows 98. Construit avec des technologies web vanilla.',
          url: 'https://my-portfolio-win98-themed.vercel.app/',
          image: 'images/win98.jpg',
          technologies: ['HTML', 'CSS', 'JavaScript', 'Design Rétro'],
          category: 'Design Web'
        },
        {
          id: '2',
          name: 'Vitrine App Mobile mDL',
          description: 'Vitrine interactive démontrant les fonctionnalités de l\'application de permis de conduire mobile (mDL), construite avec React et TypeScript modernes.',
          url: 'https://elmehdaouiahmed.github.io/mDL-Showcase/',
          image: 'images/mdl.jpg',
          technologies: ['React', 'TypeScript', 'Design Mobile', 'mDL'],
          category: 'Vitrine Mobile'
        }
      ]
    },
    contributions: {
      title: 'Contri\u00ADbutions Open Source',
      viewDetails: 'Voir les détails',
      hideDetails: 'Masquer les détails',
      // subtitle: 'Projets communautaires et développement collaboratif',
      projects: [
        {
          id: '1',
          name: 'Flutter MRZ Scanner Enhanced',
          description: 'Version améliorée du package flutter_mrz_scanner conçue pour scanner les identités biométriques et les cartes de permis de conduire avec une précision et performance améliorées.',
          pubVersion: '3.1.8',
          url: 'https://pub.dev/packages/flutter_mrz_scanner_enhanced',
          githubUrl: 'https://github.com/ELMEHDAOUIAhmed/flutter_mrz_scanner_enhanced',
          technologies: ['Flutter', 'Dart', 'Kotlin', 'Swift', 'OpenCV'],
          impact: 'Spécialisé dans le scan d\'identité biométrique et permis de conduire',
          enhancements: [
            'Précision de reconnaissance de texte améliorée grâce au prétraitement d\'image avancé',
            'Interface utilisateur de superposition caméra optimisée',
            'Pipelines de traitement d\'image améliorés avec intégration OpenCV',
            'Dépendances mises à jour et support null-safety ajouté',
            'Systèmes de gestion d\'erreurs et validation améliorés',
            'Meilleure compatibilité des plateformes iOS et Android',
            'Algorithmes spécialisés pour le scan de cartes d\'identité biométriques',
            'Détection et traitement améliorés des cartes de permis de conduire'
          ],
          stats: {
            downloads: '1K+',
            stars: '1',
            forks: '8'
          }
        }
      ]
    },
    skills: {
      title: 'Compétences techniques',
      aboutMe: {
        title: 'À propos',
        text: 'J’interviens sur tout le cycle d’ingénierie : **analyse des besoins**, **spécifications fonctionnelles**, **modélisation UML/BPMN** et conception d’**architectures robustes et sécurisées**. Je dirige des équipes techniques, livre des **plateformes de microservices conteneurisées** et mets des **modèles d’IA en production** dans des environnements agiles.',
      },
      categories: {
        languages: {
          title: 'Langages',
          skills: ['Python', 'Dart', 'GoLang', 'Java', 'C', 'PHP', 'JavaScript', 'HTML', 'CSS'],
        },
        ai: {
          title: 'IA & Données',
          skills: ['PyTorch', 'Transformers', 'Hugging Face', 'LangChain', 'OpenCV', 'spaCy', 'NLTK', 'Pandas', 'NumPy', 'face_recognition'],
        },
        frameworks: {
          title: 'Frameworks',
          skills: ['Flutter', 'Riverpod', 'Gin', 'GORM', 'Flask', 'Laravel', 'JavaFX'],
        },
        devops: {
          title: 'DevOps & Déploiement',
          skills: ['Docker', 'Microservices conteneurisés', 'Packaging & release', 'Gestion de licences'],
        },
        databases: {
          title: 'Bases de données',
          skills: ['PostgreSQL', 'Oracle', 'MongoDB', 'Redis'],
        },
        engineering: {
          title: 'Ingénierie',
          skills: ['Architecture logicielle', 'Microservices', 'API REST', 'Backend sécurisé', 'UML 2.0', 'BPMN 2.0', 'Agile', 'SQL / Data warehousing'],
        },
        tools: {
          title: 'Outils',
          skills: ['Git', 'Docker', 'Figma', 'WinDev', 'Arduino'],
        },
      },
      educationTitle: 'Formation',
      education: [
        { period: '2023 – 2025', degree: 'Master en Ingénierie de Logiciels', school: 'USTHB' },
        { period: '2020 – 2023', degree: 'Licence en Systèmes d’Information et Génie Logiciel', school: 'USTHB' },
        { period: '2019', degree: 'Baccalauréat scientifique, Sciences expérimentales (mention Bien)', school: '' },
      ],
      certificatesTitle: 'Certifications',
      certificatesLink: 'Voir sur LinkedIn',
      spokenTitle: 'Langues',
      spoken: ['Anglais — Courant', 'Arabe — Langue maternelle', 'Français — Bon niveau'],
    },
    contact: {
      title: 'Contactez-Moi',
      subtitle: 'Discutons de votre prochain projet',
      form: {
        name: 'Nom',
        email: 'Email',
        message: 'Message',
        submit: 'Envoyer le Message',
        placeholders: {
          name: 'Votre nom',
          email: 'votre.email@exemple.com',
          message: 'Parlez-moi de votre projet...',
        },
        sending: 'Envoi en cours...',
      },
      success: 'Message envoyé avec succès!',
      error: 'Veuillez remplir tous les champs correctement.',
    },
    footer: {
      copyright: '© 2025 ELMEHDAOUI Ahmed. Tous droits réservés.',
    },
    acknowledgments: {
      title: 'Remer\u00ADciements',
      academicIntegrityText: 'Ce portfolio a été inspiré par le travail de nombreuses personnes talentueuses, chacune ayant apporté sa contribution, aussi minime soit-elle. Comme je l\'ai appris au cours de mon parcours académique, il est essentiel de citer ses sources. Le plagiat est un acte contraire à l\'intégrité intellectuelle et à l\'éthique académique. Il est impératif de suivre les conventions de citation reconnues pour respecter le travail des autres.',
    },
  },
};