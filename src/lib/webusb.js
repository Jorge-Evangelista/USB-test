export async function requestDevice() {
  try {
    const device = await navigator.usb.requestDevice({
      filters: [{ vendorId: 0x0a07 }] // Example: Arduino vendor ID
    });
    await device.open();
    if (device.configuration === null) {
      await device.selectConfiguration(1);
    }
    await device.claimInterface(0);
    return device;
  } catch (err) {
    console.error('USB request failed:', err);
    throw err;
  }
}

export async function sendData(device, data) {
  const encoder = new TextEncoder();
  const result = await device.transferOut(1, encoder.encode(data));
  return result;
}

export async function readData(device) {
  const result = await device.transferIn(1, 64); // endpoint 1, 64 bytes
  const decoder = new TextDecoder();
  return decoder.decode(result.data);
}
