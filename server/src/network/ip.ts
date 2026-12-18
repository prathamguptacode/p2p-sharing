import os from "os"

export function getLocalIPv4Addresses() {
  const interfaces = os.networkInterfaces();
  const addresses = [];

  for (const [name, iface] of Object.entries(interfaces)) {
    if (iface === undefined) return []
    for (const addr of iface) {
      // Filter for IPv4, non-internal (not loopback) addresses
      if (addr.family === 'IPv4' && !addr.internal) {
        addresses.push({
          interface: name,
          ip: addr.address,
          netmask: addr.netmask,
          cidr: addr.cidr,
          mac: addr.mac,
        });
      }
    }
  }

  return addresses;
}


