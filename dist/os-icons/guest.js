const RULES = [
  [/freebsd/, "freebsd"],
  [/openbsd/, "openbsd"],
  [/netbsd/, "netbsd"],
  [/solaris|sunos|illumos/, "solaris"],
  [/darwin|mac ?os|\bos ?x\b|\bapple\b/, "macos"],
  [/^win|windows/, "windows"],
  [/android/, "android"],
  [/photon/, "photon"],
  [/vmkernel|\besxi?\b|vmware/, "esxi"],
  [/proxmox|\bpve\b/, "proxmox"],
  [/ovirt|\brhv\b/, "ovirt"],
  [/docker/, "docker"],
  [/kubernetes|\bk8s\b/, "kubernetes"],
  [/ubuntu/, "ubuntu"],
  [/kali/, "kali"],
  [/debian/, "debian"],
  [/linux ?mint|\bmint\b/, "mint"],
  [/manjaro/, "manjaro"],
  [/\barch(?: ?linux)?\b|archlinux/, "arch"],
  [/alpine/, "alpine"],
  [/gentoo/, "gentoo"],
  [/nixos/, "nixos"],
  [/oracle ?linux|\bol\d/, "oracle-linux"],
  [/amazon ?linux|amzn/, "amazon-linux"],
  [/rocky/, "rocky"],
  [/alma/, "almalinux"],
  [/centos/, "centos"],
  [/fedora/, "fedora"],
  [/opensuse/, "opensuse"],
  [/sles|sled|suse/, "suse"],
  [/rhel|red ?hat/, "rhel"],
  [/linux|coreos|asianux|mandriva|turbolinux/, "linux"]
];
function guestOsToId(guestId) {
  const s = (guestId ?? "").trim().toLowerCase();
  if (!s) return "unknown";
  for (const [re, id] of RULES) if (re.test(s)) return id;
  return "unknown";
}
export {
  guestOsToId
};
//# sourceMappingURL=guest.js.map