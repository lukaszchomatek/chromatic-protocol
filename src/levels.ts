// Each string is a checkpoint. Multiple mechanisms share a room and
// must be completed in order before its airlock will open.
export const levels: [string, string[]][] = [
  ["Activation Chamber", ["S"]],
  ["Cargo Depot", ["B", "BS"]],
  ["Transport Shaft", ["P", "R"]],
  ["Cooling Reservoir", ["W", "WS"]],
  ["Gravity Laboratory", ["G", "GS"]],
  ["Magnetic Foundry", ["M", "AM"]],
  ["Security Perimeter", ["D", "L", "BD"]],
  ["Reactor District", ["DG", "P", "BW", "RG"]],
  ["Quantum Laboratory", ["GWU", "RG", "BAM", "L"]],
  ["Central Core", ["BDS", "BAM", "RG", "GWU", "C"]],
];
