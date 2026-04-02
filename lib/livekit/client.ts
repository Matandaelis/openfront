// client.ts

// LiveKit client configuration
import { LiveKitClient } from 'livekit-client';

// Initialize the LiveKit client with your settings
const client = new LiveKitClient('wss://your-livekit-server-url', {
    // Your options here
});

export default client;
