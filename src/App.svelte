<script>
  import { requestDevice, sendData, readData } from "./lib/webusb";
  let device = null;
  let message = '';
  let received = '';

  async function connect() {
    try {
      device = await requestDevice();
      message = 'Device connected!';
    } catch (e) {
      message = 'Connection failed.';
    }
  }

  async function send() {
    if (device) {
      await sendData(device, 'Hello USB!');
      received = await readData(device);
    }
  }
</script>

<main>
  <h1>WebUSB with Svelte</h1>
  <button on:click={connect}>Connect USB Device</button>
  <button on:click={send} disabled={!device}>Send & Receive</button>
  <p>{message}</p>
  <p>Received: {received}</p>
</main>
