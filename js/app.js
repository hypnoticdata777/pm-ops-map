// @ts-nocheck — TODO(types): not converted to checked JSDoc yet. Delete this line and fix what `npm run typecheck` reports.
import { initControlHelp } from './controlHelp.js';
import { setWorkOrderFilter } from './workOrderFilters.js';
import { DEMO_REPLACED_EVENT } from './storage.js';
import { initDemoTour, demoTourViewChanged, resetDemoTour, showDemoChoices } from './demoTour.js';
import { initBackupReminder } from './backupReminder.js';
import { initGlossary } from './glossary.js';
import { commit as setupCommit, REFRESH_AFTER_TASK_CHANGE as setupRefresh } from './commit.js';
// Entry point for the browser app.
//
// This is the best file to read first when editing the project because it
// shows how the separate feature files fit together:
// - state.js stores shared app data.
// - storage.js loads and saves the user's customized workspace.
// - ui.js manages app-wide UI like the welcome guide, stats, and company name.
// - views/* render each main tab.
// - launchPlan.js and handbook.js add beginner setup/export tools.
//
// Most product changes should happen in the feature files above. Edit this
// file when adding a new screen, adding a new button handler from index.html,
// or changing the app startup order.
import {
  setOrgData, setDefaultAffinities, setOwnerColors, setCurrentView,
} from './state.js';
// Maintainer note:
// Controls are being moved from inline onclick/onchange/oninput attributes to data-action (js/actions.js).
// A converted screen registers its actions table below and needs no window binding. Controls that still use
// an inline attribute call their function through Object.assign(window, ...) at the bottom of this file, so
// when you rename, remove or move one of those, update index.html (or the view's template) and that binding
// together or the GitHub Pages app can render while clicks silently fail. See CONTRIBUTING, "Wiring controls".
import {
  loadFromStorage, loadTeamData, loadWorkOrders, loadAuditLog,
  loadPortfolio,
  applyOpsProfile, applyNavCompactState, applyCompanyName,
  resetStorage, closeResetModal, confirmResetStorage,
  toggleNavCompact, COMPANY_KEY,
  openBackupsModal, closeBackupsModal, restoreBackupSnapshot,
} from './storage.js';
import {
  updateStats, updateBeacons,
  showOnboardingModal, submitCompanyName,
  initWelcomeGuide, dismissWelcomeGuide,
  requestNotificationPermission, initNotifications,
} from './ui.js';
import {
  renderTrackingView, populateOwnerFilter,
  closeOwnerPicker, clearFilter, cancelBulkMode,
  closeTaskNotes, closeCustomFields,
  trackingActions,
} from './views/tracking.js';
import { registerActions, installActionDelegation } from './actions.js';
import {
  renderMapControls, renderFlowMap,
  showDeptPanel, closeDeptPanel,
} from './views/map.js';
import {
  renderTeamView, selectPaletteColor,
  commitAddEmployee, removeEmployee, toggleAffinity,
  openRoleTemplatePreview, closeRoleTemplatePreview, applyPreviewedRoleTemplate,
  applyRoleTemplate, runAutoAssign, renderLegend,
  openRolePlaybook, closeRolePlaybook, downloadOpenRolePlaybook,
  openAuditLog, closeAuditLog, clearAuditLog,
} from './views/team.js';
import {
  renderWorkOrdersView, workOrderActions,
  showNewWorkOrderModal, closeWorkOrderModal, commitNewWorkOrder,
  advanceWorkOrder, deleteWorkOrder, showEditWorkOrderModal,
} from './views/workorders.js';
import {
  renderPortfolioView, commitAddProperty, commitAddTenant, commitAddVendor,
  deleteProperty, deleteTenant, deleteVendor, addStarterExample,
  startEditProperty, startEditTenant, startEditVendor, cancelPortfolioEdit,
  recordTenantPayment,
  importPropertiesCSV, importTenantsCSV, importVendorsCSV,
} from './views/portfolio.js';
import {
  exportJSON, exportCSV, exportPropertiesCSV, exportTenantsCSV,
  exportVendorsCSV, exportWorkOrdersCSV, importJSON,
  copyStateToClipboard, pasteStateFromClipboard,
  cancelPendingImport, confirmPendingImport,
  _saveUndoSnapshot, undoLastAction,
} from './io.js';
import {
  renderLaunchPlan, toggleLaunchChecklistItem, resetLaunchChecklist,
  focusLaunchDepartment, downloadLaunchPlan,
  startTeamSetup, showUnownedTasks, startWorkOrderSetup, downloadLaunchHandbook,
  focusCoverageArea, loadDemoCompany, startWithDemoCompany, printLaunchPlan,
} from './launchPlan.js';
import { downloadOperationsHandbook, downloadOperationsHandbookHTML, printOperationsHandbook } from './handbook.js';
import {
  openRecurringModal, closeRecurringModal,
  previewRecurringTemplate, applyPendingRecurringTemplate,
} from './views/recurring.js';
import {
  initSync, openSyncModal, closeSyncModal, connectSync, disconnectSync, syncNow,
} from './sync.js';
import { openPrivacyModal, closePrivacyModal } from './privacy.js';
import { stampTaskIdentity } from './taskIdentity.js';
import { DEMO_MODE } from './demoMode.js';
import { initDemoMode, seedShowcaseWorkspace, resetDemo } from './demo.js';

// ── View switcher ─────────────────────────────────────────────────────────────
function switchView(view, tabEl) {
  // The nav tabs are simple HTML buttons. When someone clicks a tab, this
  // function updates the shared current view, swaps the visible panel, and then
  // asks that feature's renderer to redraw itself from the latest state.
  setCurrentView(view);

  // Hide every major panel before showing the selected one. The panel ids in
  // index.html must follow the pattern "{view}-view" for this to work.
  document.querySelectorAll('.view-panel').forEach(panel => {
    panel.classList.remove('active');
  });
  document.getElementById(`${view}-view`).classList.add('active');

  // Keep the nav highlight in sync with the visible panel.
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.classList.remove('active');
  });
  tabEl.classList.add('active');

  // The filter bar only belongs to the Tracking view. Clearing filters when
  // leaving Tracking prevents hidden filters from confusing a new editor/user.
  const filterBar = document.getElementById('filter-bar');
  if (view === 'tracking') {
    filterBar.style.display = 'flex';
  } else {
    filterBar.style.display = 'none';
    clearFilter();
    cancelBulkMode();
  }

  closeOwnerPicker();

  // Non-tracking views render on demand so they always reflect the latest
  // edits made in Tracking, Team Manager, or Work Orders.
  if (view === 'map') {
    renderMapControls();
    renderFlowMap();
  } else if (view === 'team') {
    renderTeamView();
  } else if (view === 'workorders') {
    renderWorkOrdersView();
  } else if (view === 'portfolio') {
    renderPortfolioView();
  }
  demoTourViewChanged();
}

// ── App init ──────────────────────────────────────────────────────────────────
function initApp() {
  initGlossary();
  initControlHelp();
  initBackupReminder(exportJSON);
  // Order matters:
  // 1. Load team/work order/audit/task state from localStorage.
  // 2. Render Tracking, Launch Plan, stats, filters, and legend from that state.
  // 3. Apply company/profile UI after the data-backed panels exist.
  // launchPlan.js, ui.js, tracking.js, and team.js all depend on this sequence.
  //
  // If a future change adds a new saved data type, load it before rendering.
  // If it adds a new visible panel, render it after loadFromStorage().
  loadTeamData();
  loadWorkOrders();
  loadPortfolio();
  loadAuditLog();
  loadFromStorage();
  // Hosted demo (?demo=1): first visit loads the fictional workspace before anything
  // renders, so there is no onboarding screen and no empty first frame.
  initDemoMode();
  if (DEMO_MODE && !localStorage.getItem(COMPANY_KEY)) seedShowcaseWorkspace();
  renderTrackingView();
  renderLaunchPlan();
  updateStats();
  populateOwnerFilter();
  renderLegend();
  renderPortfolioView();
  initWelcomeGuide();
  applyOpsProfile();
  renderLaunchPlan();
  applyNavCompactState();
  initSync();

  // Departments start collapsed — a brand-new company otherwise lands on a
  // wall of 260+ UNOWNED tasks across 17 open departments, which is the
  // opposite of the "start here" guidance the Launch Plan is trying to give.
  // Collapsed headers still show task count and done/blocked totals, and
  // "Expand All" in the filter bar is one click away.

  // A saved company name means the user has already onboarded. Otherwise we
  // show the lightweight setup prompt that personalizes exports and headings.
  const savedName = localStorage.getItem(COMPANY_KEY);
  if (savedName) {
    applyCompanyName(savedName);
  } else {
    showOnboardingModal();
  }

  initDemoTour(view => {
    if(view==='workorders')setWorkOrderFilter('all');
    const tab = document.querySelector(`.nav-tab[data-view="${view}"]`);
    if (tab) switchView(view, tab);
  }, resetDemo);
  document.getElementById('demo-choices')?.addEventListener('click', showDemoChoices);
  window.addEventListener(DEMO_REPLACED_EVENT, resetDemoTour);
  initNotifications();
}

// ── Undo keyboard shortcut (Ctrl+Z / Cmd+Z) ──────────────────────────────────
document.addEventListener('keydown', e => {
  // Undo should feel natural, but it must not steal Ctrl+Z while the user is
  // typing in an input, textarea, or editable field.
  if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
    const active = document.activeElement;
    const isTyping = active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable);
    if (!isTyping) {
      e.preventDefault();
      undoLastAction();
    }
  }
});

// PROJECT BEACON: Bootstrap is the client composition boundary. Keep config
// loading, stable task identity, and persistence hydration in this order.
// ── Bootstrap: load config.json, then start ───────────────────────────────────
function bootstrapWithConfig(config) {
  setOrgData(config.orgData);
  setDefaultAffinities(config.defaultAffinities);
  setOwnerColors(config.ownerColors);
  // Give every task its permanent id and remember its starter name (_configName).
  // User edits can rename tasks later; saved progress is reconnected by id first
  // (see taskIdentity.js), so reworded starter tasks don't orphan anyone's data.
  stampTaskIdentity(config.orgData.departments);
  initApp();
}

document.addEventListener('DOMContentLoaded', () => {
  // The production build (npm run build) inlines config.json into the page as
  // window.__PM_OPS_CONFIG__ so the downloaded dist/ folder works by double-
  // clicking index.html — fetch() of a local file is blocked by every modern
  // browser's file:// CORS policy, so a runtime fetch can never work there.
  // The raw source (GitHub Pages, npm start, python -m http.server) has no
  // such global and falls through to the original fetch, unchanged.
  if (window.__PM_OPS_CONFIG__) {
    bootstrapWithConfig(window.__PM_OPS_CONFIG__);
    return;
  }

  fetch('config.json')
    .then(r => {
      if (!r.ok) throw new Error(`config.json fetch failed: ${r.status}`);
      return r.json();
    })
    .then(bootstrapWithConfig)
    .catch(err => {
      console.error('PM Ops Map: could not load config.json —', err);
      document.getElementById('departments').innerHTML =
        '<p style="padding:2rem;color:#d32f2f">⚠ Could not load config.json. ' +
        'Make sure you are serving this app over HTTP (e.g. <code>npm start</code>).</p>';
    });
});

// ── Expose globals for inline HTML onclick handlers ───────────────────────────
// Dependency map for editors:
// - index.html calls these names from onclick/onchange/oninput attributes.
// - launchPlan.js calls some through window.* for guided next-step buttons.
// - team.js calls window._saveUndoSnapshot before bulk auto-assign.
// Add new UI handlers here when adding inline HTML actions.
// Controls that use data-action (js/actions.js) need no window binding. Each view adds its table here as it is
// converted; the listeners are installed now, before any picker adds its own click-outside listener, so a
// control's action always runs first, as its inline handler did.
registerActions(trackingActions);
registerActions(workOrderActions);
installActionDelegation();

Object.assign(window, {
  // View
  switchView,
  refreshAfterSetupAssignment: () => setupCommit({ refresh: setupRefresh }),
  // Tracking tab: only the modal close buttons that index.html still calls inline.
  // The rest of this screen is wired through data-action (js/actions.js, trackingActions).
  closeTaskNotes,
  closeCustomFields,
  // Map tab: visual operational flow and department detail panels.
  renderMapControls,
  renderFlowMap,
  showDeptPanel,
  closeDeptPanel,
  // Team tab: employees, role fit, auto-assignment, legend, playbooks, and audit.
  renderTeamView,
  selectPaletteColor,
  commitAddEmployee,
  removeEmployee,
  toggleAffinity,
  openRoleTemplatePreview,
  closeRoleTemplatePreview,
  applyPreviewedRoleTemplate,
  applyRoleTemplate,
  runAutoAssign,
  renderLegend,
  openRolePlaybook,
  closeRolePlaybook,
  downloadOpenRolePlaybook,
  openAuditLog,
  closeAuditLog,
  clearAuditLog,
  // Work Orders tab: intake modal and work order lifecycle actions.
  renderWorkOrdersView,
  showNewWorkOrderModal,
  showEditWorkOrderModal,
  closeWorkOrderModal,
  commitNewWorkOrder,
  advanceWorkOrder,
  deleteWorkOrder,
  // Portfolio tab: starter property and vendor registry.
  renderPortfolioView,
  commitAddProperty,
  commitAddTenant,
  commitAddVendor,
  deleteProperty,
  deleteTenant,
  deleteVendor,
  addStarterExample,
  startEditProperty,
  startEditTenant,
  startEditVendor,
  cancelPortfolioEdit,
  recordTenantPayment,
  importPropertiesCSV,
  importTenantsCSV,
  importVendorsCSV,
  // Import/export tools: let users keep ownership of their data with plain files
  // or clipboard transfer instead of needing a hosted database.
  exportJSON,
  exportCSV,
  exportPropertiesCSV,
  exportTenantsCSV,
  exportVendorsCSV,
  exportWorkOrdersCSV,
  importJSON,
  copyStateToClipboard,
  pasteStateFromClipboard,
  cancelPendingImport,
  confirmPendingImport,
  undoLastAction,
  // Undo snapshot (called from team.js runAutoAssign via window)
  _saveUndoSnapshot,
  // Storage
  resetStorage,
  closeResetModal,
  confirmResetStorage,
  toggleNavCompact,
  openBackupsModal,
  closeBackupsModal,
  restoreBackupSnapshot,
  // App-wide UI: onboarding, guide, notifications, counters, filters, and
  // beginner launch-plan actions.
  showOnboardingModal,
  submitCompanyName,
  dismissWelcomeGuide,
  requestNotificationPermission,
  updateBeacons,
  updateStats,
  populateOwnerFilter,
  renderLaunchPlan,
  toggleLaunchChecklistItem,
  resetLaunchChecklist,
  focusLaunchDepartment,
  focusCoverageArea,
  downloadLaunchPlan,
  printLaunchPlan,
  loadDemoCompany,
  startWithDemoCompany,
  startTeamSetup,
  showUnownedTasks,
  startWorkOrderSetup,
  downloadLaunchHandbook,
  downloadOperationsHandbook,
  downloadOperationsHandbookHTML,
  printOperationsHandbook,
  openRecurringModal,
  closeRecurringModal,
  previewRecurringTemplate,
  applyPendingRecurringTemplate,
  // Data & Privacy dialog: where data lives, what to enter, copies you create.
  openPrivacyModal,
  closePrivacyModal,
  // Hosted demo: restore the pristine fictional workspace.
  resetDemo,
  // Team Sync tab: optional self-hosted live sync across devices.
  openSyncModal,
  closeSyncModal,
  connectSync,
  disconnectSync,
  syncNow,
});
