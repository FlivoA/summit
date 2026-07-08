const fs = require('fs');

const speakers = [
  {
    "entity": "Google Cloud",
    "technology": "Antigravity",
    "role": "Cyber-Physical Orchestration",
    "deliverable": "Managing thermodynamic efficiency of multi-agent workloads on edge hardware."
  },
  {
    "entity": "Anthropic",
    "technology": "Claude 3.5",
    "role": "Autonomous Reasoning Engine",
    "deliverable": "Parsing unstructured compliance documentation for deterministic hardware routing."
  },
  {
    "entity": "Fireworks AI",
    "technology": "FireAttention",
    "role": "Ultra-Low Latency Inference",
    "deliverable": "Achieving sub-50ms inference on 70B parameter models for live manufacturing control."
  },
  {
    "entity": "NVIDIA",
    "technology": "NIM & TensorRT",
    "role": "Physical Layer Acceleration",
    "deliverable": "Optimizing GPU utilization and memory bandwidth for sovereign edge clusters."
  },
  {
    "entity": "Meta",
    "technology": "Llama 3 400B+",
    "role": "Open Weights Foundation",
    "deliverable": "Providing the base foundational weights for localized physical orchestration tuning."
  },
  {
    "entity": "OpenAI",
    "technology": "GPT-4o",
    "role": "Multimodal Sensor Fusion",
    "deliverable": "Ingesting raw visual and acoustic sensor data for real-time anomaly detection."
  },
  {
    "entity": "Google DeepMind",
    "technology": "Gemini 1.5 Pro",
    "role": "Million-Token Context",
    "deliverable": "Maintaining massive context windows for complex industrial supply chain logic."
  }
];

// Update currentEvent.json
const currentEventPath = './data/currentEvent.json';
const currentEvent = JSON.parse(fs.readFileSync(currentEventPath, 'utf8'));
currentEvent.speakers = speakers;
fs.writeFileSync(currentEventPath, JSON.stringify(currentEvent, null, 2));

// Update events-config.json for Bengaluru
const eventsConfigPath = './data/events-config.json';
const eventsConfig = JSON.parse(fs.readFileSync(eventsConfigPath, 'utf8'));
const bengaluruIndex = eventsConfig.events.findIndex(e => e.id === 'blr-2026');
if (bengaluruIndex > -1) {
  eventsConfig.events[bengaluruIndex].speakers = speakers;
  fs.writeFileSync(eventsConfigPath, JSON.stringify(eventsConfig, null, 2));
}

console.log('Speakers updated successfully.');
