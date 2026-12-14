export type SupportedLocale = 'id' | 'en';

export interface WebPageMeta {
  readonly title: string;
  readonly description: string;
}

export interface WebFeatureItem {
  readonly title: string;
  readonly description: string;
  readonly status: string;
}

export interface WebStepItem {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface WebConceptItem {
  readonly id: string;
  readonly title: string;
  readonly badge: string;
  readonly summary: string;
  readonly details: readonly string[];
  readonly note?: string;
}

export interface WebDocFaqItem {
  readonly question: string;
  readonly answer: string;
}

export interface WebTranslations {
  readonly meta: {
    readonly home: WebPageMeta;
    readonly features: WebPageMeta;
    readonly docs: WebPageMeta;
    readonly download: WebPageMeta;
    readonly notFound: WebPageMeta;
  };
  readonly nav: {
    readonly home: string;
    readonly features: string;
    readonly docs: string;
    readonly download: string;
    readonly primaryNavigationLabel: string;
    readonly mobileMenuOpen: string;
    readonly mobileMenuClose: string;
    readonly languageLabel: string;
    readonly switchToId: string;
    readonly switchToEn: string;
  };
  readonly footer: {
    readonly description: string;
    readonly navigationHeading: string;
    readonly resourcesHeading: string;
    readonly githubRepo: string;
    readonly githubReleases: string;
    readonly copyright: string;
  };
  readonly home: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly primaryCta: string;
    readonly secondaryCta: string;
    readonly compatibilityNote: string;
    readonly previewCaption: string;
    readonly previewTitle: string;
    readonly previewLabelCanvas: string;
    readonly previewLabelControls: string;
    readonly previewLabelTheme: string;
    readonly introHeading: string;
    readonly introBody: string;
    readonly introDisclaimer: string;
    readonly benefitsHeading: string;
    readonly benefitsSubheading: string;
    readonly benefits: readonly {
      readonly title: string;
      readonly description: string;
    }[];
    readonly highlightsHeading: string;
    readonly highlightsSubheading: string;
    readonly highlightsLink: string;
    readonly highlights: readonly WebFeatureItem[];
    readonly howItWorksHeading: string;
    readonly howItWorksSubheading: string;
    readonly steps: readonly WebStepItem[];
    readonly ctaHeading: string;
    readonly ctaDescription: string;
    readonly ctaPrimary: string;
    readonly ctaSecondary: string;
  };
  readonly features: {
    readonly heading: string;
    readonly intro: string;
    readonly noticeBadge: string;
    readonly noticeText: string;
    readonly coreHeading: string;
    readonly coreConcepts: readonly WebConceptItem[];
    readonly foundationHeading: string;
    readonly foundationIntro: string;
    readonly foundationItems: readonly WebFeatureItem[];
    readonly ctaHeading: string;
    readonly ctaDescription: string;
    readonly ctaPrimary: string;
    readonly ctaSecondary: string;
  };
  readonly docs: {
    readonly heading: string;
    readonly intro: string;
    readonly sidebarTitle: string;
    readonly tocTitle: string;
    readonly mobileSectionLabel: string;
    readonly preliminaryBadge: string;
    readonly preliminaryNotice: string;
    readonly sections: {
      readonly introduction: {
        readonly navLabel: string;
        readonly title: string;
        readonly paragraphs: readonly string[];
      };
      readonly whatIsStreamora: {
        readonly navLabel: string;
        readonly title: string;
        readonly paragraphs: readonly string[];
        readonly principlesTitle: string;
        readonly principles: readonly string[];
      };
      readonly systemRequirements: {
        readonly navLabel: string;
        readonly title: string;
        readonly statusNote: string;
        readonly intro: string;
        readonly items: readonly {
          readonly label: string;
          readonly value: string;
        }[];
        readonly caveat: string;
      };
      readonly installationGuide: {
        readonly navLabel: string;
        readonly title: string;
        readonly statusNote: string;
        readonly intro: string;
        readonly steps: readonly string[];
        readonly releasesLinkLabel: string;
      };
      readonly gettingStarted: {
        readonly navLabel: string;
        readonly title: string;
        readonly statusNote: string;
        readonly intro: string;
        readonly steps: readonly string[];
      };
      readonly faq: {
        readonly navLabel: string;
        readonly title: string;
        readonly items: readonly WebDocFaqItem[];
      };
    };
  };
  readonly download: {
    readonly heading: string;
    readonly intro: string;
    readonly compatibilityTitle: string;
    readonly compatibilityItems: readonly {
      readonly label: string;
      readonly value: string;
    }[];
    readonly latestVersionTitle: string;
    readonly statusBadge: string;
    readonly comingSoonTitle: string;
    readonly comingSoonDescription: string;
    readonly installerButtonLabel: string;
    readonly installerTooltip: string;
    readonly releasesButtonLabel: string;
    readonly repoLinkLabel: string;
    readonly releaseNotesTitle: string;
    readonly releaseNotesEmptyTitle: string;
    readonly releaseNotesEmptyDescription: string;
    readonly installationInfoTitle: string;
    readonly installationInfoIntro: string;
    readonly installationInfoItems: readonly string[];
  };
  readonly notFound: {
    readonly code: string;
    readonly title: string;
    readonly description: string;
    readonly homeCta: string;
    readonly docsCta: string;
  };
}

export interface DesktopTranslations {
  readonly nav: {
    readonly dashboard: string;
    readonly overlay: string;
    readonly platforms: string;
    readonly appearance: string;
    readonly settings: string;
    readonly sidebarLabel: string;
    readonly collapseSidebar: string;
    readonly expandSidebar: string;
    readonly openMenu: string;
    readonly closeMenu: string;
  };
  readonly header: {
    readonly statusLabel: string;
    readonly statusReady: string;
    readonly statusDesktopRuntime: string;
    readonly statusBrowserMode: string;
    readonly languageLabel: string;
    readonly switchToId: string;
    readonly switchToEn: string;
  };
  readonly status: {
    readonly notConnected: string;
    readonly notConfigured: string;
    readonly comingSoon: string;
    readonly inactive: string;
    readonly draft: string;
    readonly underEvaluation: string;
  };
  readonly dashboard: {
    readonly title: string;
    readonly description: string;
    readonly welcomeTitle: string;
    readonly welcomeBody: string;
    readonly appStatusTitle: string;
    readonly appStatusBadge: string;
    readonly appStatusDescription: string;
    readonly platformStatusHeading: string;
    readonly obsCardTitle: string;
    readonly obsCardDescription: string;
    readonly tiktokCardTitle: string;
    readonly tiktokCardDescription: string;
    readonly overlaySummaryTitle: string;
    readonly overlaySummaryCountLabel: string;
    readonly overlaySummaryDescription: string;
    readonly recentActivityTitle: string;
    readonly recentActivityEmptyTitle: string;
    readonly recentActivityEmptyDescription: string;
    readonly quickActionsTitle: string;
    readonly quickActionOverlay: string;
    readonly quickActionPlatforms: string;
    readonly quickActionAppearance: string;
    readonly quickActionSettings: string;
    readonly managePlatformsAction: string;
    readonly backend: {
      readonly title: string;
      readonly subtitle: string;
      readonly badgeLoading: string;
      readonly badgeReady: string;
      readonly badgeNotReady: string;
      readonly badgeError: string;
      readonly badgeBrowserMode: string;
      readonly loadingMessage: string;
      readonly readyDescription: string;
      readonly notReadyDescription: string;
      readonly errorTitle: string;
      readonly errorDescription: string;
      readonly browserModeTitle: string;
      readonly browserModeDescription: string;
      readonly browserModeHint: string;
      readonly retryAction: string;
      readonly refreshAction: string;
      readonly appNameLabel: string;
      readonly appVersionLabel: string;
      readonly osLabel: string;
      readonly archLabel: string;
      readonly readinessLabel: string;
      readonly readinessReady: string;
      readonly readinessNotReady: string;
      readonly environmentLabel: string;
    };
  };
  readonly overlay: {
    readonly title: string;
    readonly description: string;
    readonly createButton: string;
    readonly listHeading: string;
    readonly countSuffix: string;
    readonly emptyTitle: string;
    readonly emptyDescription: string;
    readonly emptyAction: string;
    readonly editAction: string;
    readonly deleteAction: string;
    readonly actionPlaceholderTooltip: string;
    readonly modalTitle: string;
    readonly modalDescription: string;
    readonly modalBody: string;
    readonly modalClose: string;
    readonly typeGeneric: string;
  };
  readonly platforms: {
    readonly title: string;
    readonly description: string;
    readonly noticeBadge: string;
    readonly noticeText: string;
    readonly obs: {
      readonly name: string;
      readonly subtitle: string;
      readonly configureAction: string;
      readonly infoHeading: string;
      readonly infoPlaceholder: string;
      readonly modalTitle: string;
      readonly modalDescription: string;
      readonly modalBody: string;
      readonly modalClose: string;
    };
    readonly tiktok: {
      readonly name: string;
      readonly subtitle: string;
      readonly configureAction: string;
      readonly configureTooltip: string;
      readonly availabilityHeading: string;
      readonly availabilityBody: string;
      readonly evaluationNote: string;
    };
  };
  readonly appearance: {
    readonly title: string;
    readonly description: string;
    readonly themeHeading: string;
    readonly themeDescription: string;
    readonly darkTitle: string;
    readonly darkDescription: string;
    readonly lightTitle: string;
    readonly lightDescription: string;
    readonly activeBadge: string;
    readonly selectAction: string;
    readonly resetToSystemAction: string;
    readonly systemPreferenceActive: string;
    readonly previewHeading: string;
    readonly previewDescription: string;
    readonly previewSampleTitle: string;
    readonly previewSampleText: string;
    readonly previewSampleBadge: string;
    readonly previewPrimaryButton: string;
    readonly previewSecondaryButton: string;
    readonly previewInputLabel: string;
    readonly previewInputPlaceholder: string;
  };
  readonly settings: {
    readonly title: string;
    readonly description: string;
    readonly generalTitle: string;
    readonly generalDescription: string;
    readonly generalTargetLabel: string;
    readonly generalTargetValue: string;
    readonly generalRuntimeLabel: string;
    readonly generalRuntimeTauri: string;
    readonly generalRuntimeBrowser: string;
    readonly languageTitle: string;
    readonly languageDescription: string;
    readonly languageSelectLabel: string;
    readonly languageOptionId: string;
    readonly languageOptionEn: string;
    readonly appearanceShortcutTitle: string;
    readonly appearanceShortcutDescription: string;
    readonly appearanceShortcutCurrentLabel: string;
    readonly appearanceShortcutAction: string;
    readonly appInfoTitle: string;
    readonly appInfoDescription: string;
    readonly appNameLabel: string;
    readonly versionLabel: string;
    readonly versionPlaceholder: string;
    readonly repositoryLabel: string;
    readonly repositoryLinkText: string;
  };
}

export interface TranslationDictionary {
  readonly app: {
    readonly name: string;
    readonly description: string;
  };
  readonly ui: {
    readonly actions: {
      readonly close: string;
      readonly loading: string;
    };
    readonly theme: {
      readonly label: string;
      readonly light: string;
      readonly dark: string;
      readonly switchToLight: string;
      readonly switchToDark: string;
    };
  };
  readonly web: WebTranslations;
  readonly desktop: DesktopTranslations;
}
