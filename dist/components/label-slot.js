const LABEL_SLOTS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
function labelSlotStyle(slot) {
  return { backgroundColor: `var(--label-${slot}-bg)`, color: `var(--label-${slot}-fg)`, borderColor: `var(--label-${slot})` };
}
export {
  LABEL_SLOTS,
  labelSlotStyle
};
//# sourceMappingURL=label-slot.js.map