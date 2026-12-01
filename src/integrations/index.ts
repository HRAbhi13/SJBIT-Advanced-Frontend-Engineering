// ======================================================
// SJBIT DAY 1 — CENTRAL MODULE INTEGRATION
// Lazy-loading all 10 standalone modules
// ======================================================

export const standaloneModules = {
  module01: () => import('../../standalone_modules/module01_architecture'),
  module02: () => import('../../standalone_modules/module02_immutability'),
  module03: () => import('../../standalone_modules/module03_async_portal'),
  module04: () => import('../../standalone_modules/module04_typed_registry'),
  module05: () => import('../../standalone_modules/module05_generic_repository'),
  module06: () => import('../../standalone_modules/module06_semver_tooling'),
  module07: () => import('../../standalone_modules/module07_vite_hmr'),
  module08: () => import('../../standalone_modules/module08_git_workflow'),
  module09: () => import('../../standalone_modules/module09_app_scaffold'),
  module10: () => import('../../standalone_modules/module10_capstone_full'),
};

export const TOTAL_MODULES = Object.keys(standaloneModules).length;