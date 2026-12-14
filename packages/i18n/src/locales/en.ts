import type { TranslationDictionary } from '../types';

export const en: TranslationDictionary = {
  app: {
    name: 'Streamora',
    description:
      'Lightweight streaming overlay application for Windows 10 and Windows 11.',
  },
  ui: {
    actions: {
      close: 'Close',
      loading: 'Loading',
    },
    theme: {
      label: 'Theme',
      light: 'Light Mode',
      dark: 'Dark Mode',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
    },
  },
  web: {
    meta: {
      home: {
        title: 'Streamora — Lightweight Streaming Overlay App for Windows',
        description:
          'Streamora is a minimalist, lightweight streaming overlay application project for Windows 10 and Windows 11.',
      },
      features: {
        title: 'Features — Streamora',
        description:
          'Explore the streaming overlay concept, lightweight desktop architecture, customization approach, and planned OBS compatibility for Streamora.',
      },
      docs: {
        title: 'Documentation — Streamora',
        description:
          'Preliminary Streamora documentation covering project overview, system requirements, installation guide, getting started, and FAQ.',
      },
      download: {
        title: 'Download — Streamora',
        description:
          'Release availability, Windows 10 and Windows 11 compatibility details, and the official GitHub Releases page for Streamora.',
      },
      notFound: {
        title: 'Page Not Found — Streamora',
        description:
          'The page you requested could not be found on the Streamora website.',
      },
    },
    nav: {
      home: 'Home',
      features: 'Features',
      docs: 'Documentation',
      download: 'Download',
      primaryNavigationLabel: 'Primary navigation',
      mobileMenuOpen: 'Open navigation menu',
      mobileMenuClose: 'Close navigation menu',
      languageLabel: 'Select language',
      switchToId: 'Switch to Bahasa Indonesia',
      switchToEn: 'Switch to English',
    },
    footer: {
      description:
        'A minimalist, lightweight streaming overlay application currently in development for Windows 10 and Windows 11.',
      navigationHeading: 'Navigation',
      resourcesHeading: 'Repository',
      githubRepo: 'GitHub Repository',
      githubReleases: 'GitHub Releases',
      copyright: '© 2026 Streamora. Open-source project.',
    },
    home: {
      eyebrow: 'Windows 10 & Windows 11 · Active Development',
      title: 'Clean, lightweight streaming overlays built for Windows.',
      description:
        'Streamora is designed as a minimalist desktop streaming overlay application focused on low overhead, clear controls, and an approachable workflow for both new and experienced streamers.',
      primaryCta: 'Download Streamora',
      secondaryCta: 'Explore Features',
      compatibilityNote: 'Targeted for Windows 10 and Windows 11 · Open source on GitHub',
      previewCaption: 'Conceptual layout preview of Streamora (the desktop application interface is currently under development).',
      previewTitle: 'Overlay Layout Concept',
      previewLabelCanvas: 'Overlay Canvas',
      previewLabelControls: 'Focused Controls',
      previewLabelTheme: 'Dark & Light Themes',
      introHeading: 'Why Streamora is being built',
      introBody:
        'Many streaming overlay tools grow cluttered with unnecessary panels or consume more system resources than needed during a live broadcast. Streamora takes a restrained approach: clean layouts, modular architecture, and practical desktop controls tailored for Windows.',
      introDisclaimer:
        'Note: Streamora is currently in early development. Descriptions across this website outline the planned product direction and architecture.',
      benefitsHeading: 'Built to stay out of your way',
      benefitsSubheading:
        'Three core principles guiding the Streamora desktop application.',
      benefits: [
        {
          title: 'Lightweight by design',
          description:
            'Built on a modern desktop foundation to keep memory usage and visual overhead restrained during live sessions.',
        },
        {
          title: 'Clear for first-time users',
          description:
            'Every control is designed with a clear purpose, avoiding crowded menus and unnecessary technical friction.',
        },
        {
          title: 'Comfortable in any lighting',
          description:
            'Equal visual care for Dark Mode and Light Mode with legible typography and balanced contrast.',
        },
      ],
      highlightsHeading: 'Planned feature highlights',
      highlightsSubheading:
        'An overview of the core capabilities planned for upcoming Streamora desktop releases.',
      highlightsLink: 'Explore all feature concepts',
      highlights: [
        {
          title: 'Structured overlay management',
          description:
            'Planned controls for positioning, sizing, and toggling overlay elements from one clean desktop workspace.',
          status: 'Planned',
        },
        {
          title: 'Compact desktop foundation',
          description:
            'Uses a Rust and Tauri 2 architecture tailored for responsive execution on Windows 10 and Windows 11.',
          status: 'Foundation ready',
        },
        {
          title: 'Focused visual customization',
          description:
            'Planned layout and appearance controls that keep overlays cohesive without complex manual configuration.',
          status: 'Planned',
        },
        {
          title: 'Planned OBS compatibility',
          description:
            'Designed with OBS Studio workflows in mind; exact integration details are subject to implementation in later phases.',
          status: 'In design',
        },
      ],
      howItWorksHeading: 'How Streamora is designed to work',
      howItWorksSubheading:
        'A high-level look at the intended workflow once the desktop release is available.',
      steps: [
        {
          number: '01',
          title: 'Install on Windows',
          description:
            'Download the official Windows installer from Streamora GitHub Releases once the first release is published.',
        },
        {
          number: '02',
          title: 'Configure your overlays',
          description:
            'Adjust layout preferences, visual theme, and interface language through straightforward controls.',
        },
        {
          number: '03',
          title: 'Use alongside your broadcast',
          description:
            'Pair your overlays with your streaming setup using the compatibility workflow introduced in the desktop release.',
        },
      ],
      ctaHeading: 'Follow progress toward the first release',
      ctaDescription:
        'No Windows installer has been published yet. Check the download page or follow the GitHub repository for upcoming release updates.',
      ctaPrimary: 'Go to Download Page',
      ctaSecondary: 'View on GitHub',
    },
    features: {
      heading: 'Streamora Feature Concepts',
      intro:
        'This page outlines the architectural direction and planned feature concepts for the Streamora desktop application. Desktop features are being implemented incrementally and are not yet publicly released.',
      noticeBadge: 'In Development',
      noticeText:
        'Desktop application and overlay features are not yet publicly available. The sections below describe planned concepts rather than completed functionality.',
      coreHeading: 'Four core concept areas',
      coreConcepts: [
        {
          id: 'streaming-overlay',
          title: 'Streaming Overlay Concept',
          badge: 'Upcoming Concept',
          summary:
            'A modular overlay approach designed to surface key broadcast information cleanly without distracting from your main content.',
          details: [
            'Consistent internal contracts for overlay position, dimensions, and visibility.',
            'Emphasis on calm typography and clear visual hierarchy for viewers.',
            'Planned toggleable overlay elements built to remain predictable and uncluttered.',
          ],
        },
        {
          id: 'lightweight-application',
          title: 'Lightweight Application Concept',
          badge: 'Architecture Foundation',
          summary:
            'Streamora avoids heavy desktop shells so your Windows machine retains headroom for games and broadcasting tools.',
          details: [
            'Built on a Rust and Tauri 2 desktop foundation using the native Windows WebView2 runtime.',
            'Lean monorepo structure that avoids unnecessary third-party bloat.',
            'Focused specifically on Windows 10 and Windows 11 desktop environments.',
          ],
        },
        {
          id: 'customization',
          title: 'Customization Concept',
          badge: 'Upcoming Concept',
          summary:
            'Thoughtful appearance controls that let streamers adapt their overlays without sacrificing clarity or consistency.',
          details: [
            'Shared design system with balanced Dark Mode and Light Mode tokens already in place.',
            'Planned local persistence for layout, theme, and personal overlay preferences.',
            'Full support for Bahasa Indonesia and English interfaces.',
          ],
        },
        {
          id: 'obs-compatibility',
          title: 'OBS Compatibility Concept',
          badge: 'Subject to Implementation',
          summary:
            'Streamora is being designed with OBS Studio workflows in mind so desktop overlays fit naturally into standard setups.',
          details: [
            'OBS integration has not been implemented in the current development phase.',
            'Connection protocols, scene controls, and sync behavior are subject to technical implementation.',
            'Verified integration steps will be documented once implementation is complete.',
          ],
          note: 'Note: OBS Studio integration is not yet implemented, and exact integration details remain subject to future development phases.',
        },
      ],
      foundationHeading: 'Foundation already in place',
      foundationIntro:
        'These foundational layers have already been established in the Streamora monorepo to support both web and desktop surfaces.',
      foundationItems: [
        {
          title: 'Unified Design System',
          description:
            'Shared color tokens, Inter typography scale, and accessible UI primitives reused across web and desktop.',
          status: 'In foundation',
        },
        {
          title: 'Dark & Light Mode',
          description:
            'Manual theme switching with persisted user preference and anti-flicker loading.',
          status: 'In foundation',
        },
        {
          title: 'Indonesian & English Support',
          description:
            'Centralized internationalization package keeping labels and copy synchronized across both languages.',
          status: 'In foundation',
        },
      ],
      ctaHeading: 'Checking for Windows release availability?',
      ctaDescription:
        'Visit the Download page for current release status and the official GitHub Releases link.',
      ctaPrimary: 'Go to Download',
      ctaSecondary: 'Read Documentation',
    },
    docs: {
      heading: 'Streamora Documentation',
      intro:
        'Preliminary guide covering Streamora concepts, target platform details, and preparation steps.',
      sidebarTitle: 'Sections',
      tocTitle: 'On This Page',
      mobileSectionLabel: 'Jump to section',
      preliminaryBadge: 'Preliminary Documentation',
      preliminaryNotice:
        'Parts of this documentation are preliminary because the Streamora desktop application is still in active development and has not yet published a public release.',
      sections: {
        introduction: {
          navLabel: 'Introduction',
          title: '1. Introduction',
          paragraphs: [
            'Welcome to the Streamora documentation. This guide provides a clear overview of the project goals, current development stage, and preliminary information for prospective users.',
            'Because Streamora is being developed openly in structured phases on GitHub, sections tied to future desktop releases are explicitly marked as preliminary until verified.',
          ],
        },
        whatIsStreamora: {
          navLabel: 'What is Streamora?',
          title: '2. What is Streamora?',
          paragraphs: [
            'Streamora is a lightweight streaming overlay application project targeted at Windows 10 and Windows 11. It emphasizes visual clarity, restrained design, and straightforward controls.',
            'Both the public website and upcoming desktop application share a common design system, type definitions, and internationalization package within a single monorepo.',
          ],
          principlesTitle: 'Core development focus',
          principles: [
            'Clean, organized interface that stays approachable for new users.',
            'Rust and Tauri 2 desktop architecture built with resource efficiency in mind.',
            'Built-in Dark Mode, Light Mode, Bahasa Indonesia, and English support.',
          ],
        },
        systemRequirements: {
          navLabel: 'System Requirements',
          title: '3. System Requirements',
          statusNote: 'Preliminary — detailed hardware specifications have not yet been verified.',
          intro:
            'Below is the planned target environment for the Streamora desktop application:',
          items: [
            {
              label: 'Operating System',
              value: 'Windows 10 or Windows 11 (primary project target)',
            },
            {
              label: 'Interface Runtime',
              value: 'Microsoft Edge WebView2 Runtime (typically pre-installed on modern Windows 10/11)',
            },
            {
              label: 'CPU, RAM, & Storage',
              value: 'To be published after direct benchmarking on the first desktop release build',
            },
          ],
          caveat:
            'We intentionally avoid publishing unverified RAM, CPU, or storage numbers before testing an actual release build.',
        },
        installationGuide: {
          navLabel: 'Installation Guide',
          title: '4. Installation Guide',
          statusNote: 'Preliminary — no Windows installer has been released yet.',
          intro:
            'Once the first public release is ready, official Windows installers will be distributed through Streamora GitHub Releases. The planned installation flow is:',
          steps: [
            'Open the Download page on this website or go directly to the official Streamora GitHub Releases page.',
            'Download the official Windows installer package from the latest published release.',
            'Run the installer and follow the standard setup prompts on Windows 10 or Windows 11.',
            'Launch Streamora from the Start Menu once installation completes.',
          ],
          releasesLinkLabel: 'Open Streamora GitHub Releases',
        },
        gettingStarted: {
          navLabel: 'Getting Started',
          title: '5. Getting Started',
          statusNote: 'Preliminary — desktop screens are not yet implemented.',
          intro:
            'Detailed onboarding instructions will be added once the desktop dashboard and overlay system are implemented. The planned initial flow includes:',
          steps: [
            'Choosing your preferred interface language (Bahasa Indonesia or English) and theme (Dark or Light).',
            'Setting up your initial overlay layout based on your broadcast needs.',
            'Connecting overlays to your streaming workflow once compatibility features are released.',
          ],
        },
        faq: {
          navLabel: 'Frequently Asked Questions',
          title: '6. Frequently Asked Questions',
          items: [
            {
              question: 'Can I download Streamora right now?',
              answer:
                'Not yet. Streamora is in early development and no public installer has been published. Follow the official GitHub Releases page for the first release announcement.',
            },
            {
              question: 'Which operating systems will Streamora support?',
              answer:
                'Streamora is targeted specifically at Windows 10 and Windows 11.',
            },
            {
              question: 'Is OBS Studio integration available?',
              answer:
                'Not yet. OBS Studio compatibility is currently a planned concept, and exact integration details will be determined in a future implementation phase.',
            },
            {
              question: 'Where is the Streamora source code hosted?',
              answer:
                'The source code is hosted publicly on GitHub at https://github.com/aaaaser/streamora.',
            },
          ],
        },
      },
    },
    download: {
      heading: 'Download Streamora',
      intro:
        'Streamora is a lightweight streaming overlay application being developed for Windows 10 and Windows 11. Official Windows installers will be distributed through GitHub Releases.',
      compatibilityTitle: 'Compatibility Information',
      compatibilityItems: [
        {
          label: 'Target Platform',
          value: 'Windows 10 and Windows 11',
        },
        {
          label: 'Official Distribution',
          value: 'GitHub Releases (Windows installer packages planned)',
        },
        {
          label: 'Current Status',
          value: 'In development — no public release yet',
        },
      ],
      latestVersionTitle: 'Latest Version',
      statusBadge: 'Coming Soon',
      comingSoonTitle: 'The first Windows release is not yet published',
      comingSoonDescription:
        'There is no installer binary available to download yet. Direct installer downloads will be enabled as soon as the first official release is published on GitHub Releases.',
      installerButtonLabel: 'Download Windows Installer (Coming Soon)',
      installerTooltip:
        'No installer is available yet because the initial release has not been published.',
      releasesButtonLabel: 'Open GitHub Releases',
      repoLinkLabel: 'View source code on GitHub',
      releaseNotesTitle: 'Release Notes',
      releaseNotesEmptyTitle: 'No release notes yet',
      releaseNotesEmptyDescription:
        'Version changelogs, update highlights, and compatibility notes will appear here once the first public release is published on GitHub Releases.',
      installationInfoTitle: 'Installation Information',
      installationInfoIntro:
        'Once official Windows installers become available, keep the following guidelines in mind:',
      installationInfoItems: [
        'Download Streamora installers exclusively from the official GitHub Releases page.',
        'Ensure your system runs Windows 10 or Windows 11 with Microsoft Edge WebView2 available.',
        'Detailed installation steps and release verification details will be published in Documentation alongside the first release.',
      ],
    },
    notFound: {
      code: '404',
      title: 'Page not found',
      description:
        'The page you are looking for does not exist or may have moved. Return to the home page or browse the Streamora documentation.',
      homeCta: 'Back to Home',
      docsCta: 'Open Documentation',
    },
  },
  desktop: {
    nav: {
      dashboard: 'Dashboard',
      overlay: 'Overlay',
      platforms: 'Platforms',
      appearance: 'Appearance',
      settings: 'Settings',
      sidebarLabel: 'Desktop application navigation',
      collapseSidebar: 'Collapse sidebar',
      expandSidebar: 'Expand sidebar',
      openMenu: 'Open navigation',
      closeMenu: 'Close navigation',
    },
    header: {
      statusLabel: 'Application status',
      statusReady: 'UI Mode',
      statusDesktopRuntime: 'Desktop Runtime',
      statusBrowserMode: 'Browser Mode',
      languageLabel: 'Select language',
      switchToId: 'Switch to Bahasa Indonesia',
      switchToEn: 'Switch to English',
    },
    status: {
      notConnected: 'Not Connected',
      notConfigured: 'Not Configured',
      comingSoon: 'Coming Soon',
      inactive: 'Inactive',
      draft: 'Draft',
      underEvaluation: 'Under Evaluation',
    },
    dashboard: {
      title: 'Dashboard',
      description:
        'Overview of application status, streaming platform readiness, and overlay management.',
      welcomeTitle: 'Welcome to Streamora',
      welcomeBody:
        'Manage appearance preferences, language settings, and upcoming streaming platform integrations from one focused Windows workspace.',
      appStatusTitle: 'Application Status',
      appStatusBadge: 'UI Preview',
      appStatusDescription:
        'The desktop interface is ready. Platform connection modules and overlay rendering will be added in upcoming development phases.',
      platformStatusHeading: 'Platform Connection Status',
      obsCardTitle: 'OBS Studio',
      obsCardDescription:
        'Integration has not been configured. OBS Studio connection settings will be introduced in a future phase.',
      tiktokCardTitle: 'TikTok LIVE Studio',
      tiktokCardDescription:
        'Integration availability is currently under technical evaluation. No connection is active.',
      overlaySummaryTitle: 'Overlay Summary',
      overlaySummaryCountLabel: 'Saved overlays',
      overlaySummaryDescription:
        'No overlays created yet. Overlay creation and rendering will become active once the overlay module is implemented.',
      recentActivityTitle: 'Recent Activity',
      recentActivityEmptyTitle: 'No recent activity',
      recentActivityEmptyDescription:
        'Overlay updates and platform connection events will appear here once those features are implemented.',
      quickActionsTitle: 'Quick Navigation',
      quickActionOverlay: 'Open Overlay',
      quickActionPlatforms: 'Manage Platforms',
      quickActionAppearance: 'Customize Appearance',
      quickActionSettings: 'Open Settings',
      managePlatformsAction: 'View Platforms page',
      backend: {
        title: 'Application & Backend Status',
        subtitle:
          'Live application metadata and local runtime readiness from the Rust Tauri backend.',
        badgeLoading: 'Loading...',
        badgeReady: 'Backend Ready',
        badgeNotReady: 'Not Ready',
        badgeError: 'Backend Error',
        badgeBrowserMode: 'Browser Mode',
        loadingMessage:
          'Fetching application details and checking desktop backend readiness...',
        readyDescription:
          'The local Rust Tauri desktop backend is active and responding normally.',
        notReadyDescription:
          'The backend responded, but reported that it is not yet ready.',
        errorTitle: 'Unable to reach the desktop backend',
        errorDescription:
          'An error occurred while invoking the Rust backend commands. You can retry loading the status.',
        browserModeTitle: 'Running in Browser Mode',
        browserModeDescription:
          'The interface is currently open in a standard web browser outside the Tauri desktop runtime, so Rust backend commands are not invoked.',
        browserModeHint:
          'Launch via the Streamora desktop application (Tauri) to inspect live package version, operating system, architecture, and backend readiness.',
        retryAction: 'Retry',
        refreshAction: 'Refresh',
        appNameLabel: 'Application Name',
        appVersionLabel: 'Application Version',
        osLabel: 'Operating System',
        archLabel: 'Architecture',
        readinessLabel: 'Backend Readiness',
        readinessReady: 'Ready',
        readinessNotReady: 'Not Ready',
        environmentLabel: 'Runtime Environment',
      },
    },
    overlay: {
      title: 'Overlay',
      description:
        'Manage and organize your streaming overlays for Windows.',
      createButton: 'Create Overlay',
      listHeading: 'Overlay List',
      countSuffix: 'items',
      emptyTitle: 'No overlays created yet',
      emptyDescription:
        'Once the overlay module is implemented, you will be able to create, toggle, and organize multiple overlay types here.',
      emptyAction: 'Create Overlay',
      editAction: 'Edit',
      deleteAction: 'Delete',
      actionPlaceholderTooltip:
        'This action is a UI placeholder and will be enabled in a future phase.',
      modalTitle: 'Overlay Creation Not Available Yet',
      modalDescription: 'Desktop UI implementation stage (Phase 4)',
      modalBody:
        'This button is part of the foundational overlay management UI. Creating, saving, and rendering overlays are not implemented in this phase.',
      modalClose: 'Got it',
      typeGeneric: 'Standard Overlay',
    },
    platforms: {
      title: 'Platforms',
      description:
        'Manage streaming software integrations through isolated, modular platform adapters.',
      noticeBadge: 'Illustrative States',
      noticeText:
        'Live connections to streaming software are not implemented yet. Each platform module is kept independent for future development.',
      obs: {
        name: 'OBS Studio',
        subtitle: 'Local broadcast software integration (planned)',
        configureAction: 'Configure',
        infoHeading: 'Connection Information',
        infoPlaceholder:
          'OBS Studio connection configuration is not implemented in this UI phase. No live connection is active.',
        modalTitle: 'OBS Studio Configuration',
        modalDescription: 'Configuration placeholder — not yet implemented',
        modalBody:
          'OBS Studio integration is not enabled in this phase. Connection settings will be added once the desktop communication layer is implemented.',
        modalClose: 'Close',
      },
      tiktok: {
        name: 'TikTok LIVE Studio',
        subtitle: 'Independent platform module (under evaluation)',
        configureAction: 'Configure',
        configureTooltip:
          'Configuration is unavailable while TikTok LIVE Studio integration feasibility is under evaluation.',
        availabilityHeading: 'Integration Availability',
        availabilityBody:
          'TikTok LIVE Studio support does not assume the same API or WebSocket model as OBS Studio. Official integration feasibility and methods remain under evaluation.',
        evaluationNote:
          'Current status: Under Evaluation — no official connection method has been verified yet.',
      },
    },
    appearance: {
      title: 'Appearance',
      description:
        'Switch between Dark Mode and Light Mode for the Streamora desktop workspace.',
      themeHeading: 'Interface Theme',
      themeDescription:
        'Your selected theme is persisted locally and will not be overridden by operating system theme changes once chosen manually.',
      darkTitle: 'Dark Mode',
      darkDescription:
        'Deep charcoal-navy surfaces designed for visual comfort during dim-room streaming sessions.',
      lightTitle: 'Light Mode',
      lightDescription:
        'Soft neutral surfaces with balanced contrast for well-lit desktop environments.',
      activeBadge: 'Active',
      selectAction: 'Select theme',
      resetToSystemAction: 'Follow system theme',
      systemPreferenceActive: 'Following system theme preference',
      previewHeading: 'Theme Preview',
      previewDescription:
        'Live preview of Streamora design system components under the currently active theme.',
      previewSampleTitle: 'Component Preview Card',
      previewSampleText:
        'Every desktop screen shares the same color tokens and typography from @streamora/ui.',
      previewSampleBadge: 'Active Mode',
      previewPrimaryButton: 'Primary Action',
      previewSecondaryButton: 'Secondary Action',
      previewInputLabel: 'Sample Input Field',
      previewInputPlaceholder: 'Enter sample text',
    },
    settings: {
      title: 'Settings',
      description:
        'General application preferences, language selection, and desktop application details.',
      generalTitle: 'General',
      generalDescription:
        'Current runtime environment details for the Streamora desktop app.',
      generalTargetLabel: 'Target Operating System',
      generalTargetValue: 'Windows 10 & Windows 11',
      generalRuntimeLabel: 'Runtime Environment',
      generalRuntimeTauri: 'Tauri Desktop',
      generalRuntimeBrowser: 'Browser Preview (Desktop Frontend)',
      languageTitle: 'Language',
      languageDescription:
        'Switch the desktop interface language between Bahasa Indonesia and English.',
      languageSelectLabel: 'Interface Language',
      languageOptionId: 'Bahasa Indonesia',
      languageOptionEn: 'English',
      appearanceShortcutTitle: 'Appearance Shortcut',
      appearanceShortcutDescription:
        'Customize Dark Mode and Light Mode preferences in the Appearance section.',
      appearanceShortcutCurrentLabel: 'Current active theme',
      appearanceShortcutAction: 'Open Appearance Settings',
      appInfoTitle: 'Application Information',
      appInfoDescription:
        'Basic project metadata and current release version status.',
      appNameLabel: 'Application Name',
      versionLabel: 'Application Version',
      versionPlaceholder: 'Not yet released (version assigned upon release)',
      repositoryLabel: 'Source Code Repository',
      repositoryLinkText: 'github.com/aaaaser/streamora',
    },
  },
};
