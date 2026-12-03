const uiEn = {
  combobox: { clear: "Clear", create: (q) => `Create \u201C${q}\u201D` },
  errors: { requestId: "Request ID", copyRequestId: (label) => `Copy ${label}`, tryAgain: "Try again" },
  error403: { title: "Access denied", description: "You don't have permission to view this page." },
  error404: { title: "Page not found", description: "The page you are looking for doesn't exist or was moved." },
  error500: { title: "Something went wrong", description: "An unexpected error occurred. Try again in a moment." },
  errorOffline: { title: "You are offline", description: "Check your connection and try again." },
  errorSessionExpired: { title: "Session expired", description: "Sign in again to continue." },
  unsavedChanges: {
    title: "Discard unsaved changes?",
    description: "You have changes that have not been saved. If you leave now they will be lost.",
    confirm: "Discard changes",
    cancel: "Keep editing"
  },
  formFooter: { save: "Save", cancel: "Cancel" },
  subNav: { label: "Section navigation" },
  mobileNav: { title: "Navigation", trigger: "Open navigation" },
  splitButton: { more: "More actions" },
  appFrame: {
    skipToContent: "Skip to main content",
    openNavigation: "Open navigation",
    closeNavigation: "Close navigation",
    collapseSidebar: "Collapse sidebar",
    expandSidebar: "Expand sidebar",
    mainNavigation: "Main navigation",
    sidebarView: "Sidebar view",
    navigationView: "Navigation",
    treeView: "Objects",
    theme: "Theme",
    themeLight: "Light",
    themeDark: "Dark",
    themeSystem: "System",
    themeCurrent: (mode) => `Theme: ${mode}`,
    panel: "Side panel",
    closePanel: "Close panel",
    collapsePanel: "Collapse panel",
    expandPanel: "Expand panel",
    resizePanel: "Resize panel",
    version: "Version",
    build: "Build",
    opensInNewTab: "opens in a new tab",
    help: "Help"
  },
  wizard: {
    title: "Wizard",
    back: "Back",
    next: "Next",
    finish: "Finish",
    skip: "Skip",
    cancel: "Cancel",
    optional: "optional",
    steps: "Steps"
  }
};
export {
  uiEn
};
//# sourceMappingURL=ui.en.js.map