const settingsEn = {
  dialog: {
    sections: "Sections",
    apply: "Apply",
    reset: "Reset",
    cancel: "Cancel",
    ok: "OK",
    errors: (n) => n === 1 ? "1 error" : `${n} errors`,
    unsaved: "Unsaved changes"
  },
  row: {
    overridden: "Overridden",
    inherited: "Inherited",
    resetToDefault: "Reset to default",
    resetNamed: (name) => `Reset ${name} to default`
  },
  deviceList: {
    add: "Add",
    edit: "Edit",
    editNamed: (name) => `Edit ${name}`,
    done: "Done",
    remove: "Remove",
    removeNamed: (name) => `Remove ${name}`,
    removeSelected: (n) => `Remove selected (${n})`,
    moveUp: (name) => `Move ${name} up`,
    moveDown: (name) => `Move ${name} down`,
    selectRow: (name) => `Select ${name}`,
    selectAll: "Select all",
    actions: "Actions",
    status: "Status",
    empty: "No devices",
    emptyHint: "Add a device to get started."
  }
};
export {
  settingsEn
};
//# sourceMappingURL=settings.en.js.map