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
    "entity": "Microsoft Azure",
    "technology": "Sovereign Cloud",
    "role": "Air-Gapped Perimeter",
    "deliverable": "Deploying fully disconnected cloud perimeters for classified industrial assets."
  },
  {
    "entity": "Groq",
    "technology": "LPU Architecture",
    "role": "Sub-millisecond Execution",
    "deliverable": "Deterministic hardware execution for ultra-low latency physical actuation."
  },
  {
    "entity": "Google DeepMind",
    "technology": "Gemini 1.5 Pro",
    "role": "Million-Token Context",
    "deliverable": "Maintaining massive context windows for complex industrial supply chain logic."
  },
  {
    "entity": "Mistral AI",
    "technology": "Mistral Large",
    "role": "Sovereign Deployment Specialist",
    "deliverable": "Highly efficient reasoning pipelines designed for localized European infrastructure."
  },
  {
    "entity": "Cohere",
    "technology": "Command R+",
    "role": "Enterprise RAG Retrieval",
    "deliverable": "Connecting frontier models directly to internal industrial manuals and databases."
  },
  {
    "entity": "Scale AI",
    "technology": "Donovan",
    "role": "Physical Data Structuring",
    "deliverable": "Structuring raw IoT telemetry into high-quality training sets for fine-tuning."
  },
  {
    "entity": "Palantir",
    "technology": "AIP",
    "role": "Defense & Heavy Industry",
    "deliverable": "Integrating LLMs into highly regulated military and industrial environments."
  },
  {
    "entity": "Databricks",
    "technology": "DBRX",
    "role": "Unified Analytics Edge",
    "deliverable": "Processing high-throughput IoT streams alongside open-source LLM inference."
  },
  {
    "entity": "Together AI",
    "technology": "Inference Engine",
    "role": "Scalable Model Routing",
    "deliverable": "Dynamic routing of queries across mixed model swarms for optimal efficiency."
  },
  {
    "entity": "CoreWeave",
    "technology": "Sovereign GPU",
    "role": "High-Density Compute",
    "deliverable": "Providing the raw H100 density required for large-scale physical simulations."
  },
  {
    "entity": "AWS",
    "technology": "Inferentia / Trainium",
    "role": "Silicon-Level Efficiency",
    "deliverable": "Custom silicon designed for cost-effective deployment of massive model swarms."
  },
  {
    "entity": "Hugging Face",
    "technology": "TGI Edge",
    "role": "Open Source Tooling",
    "deliverable": "Standardizing the deployment formats for compressed edge-optimized weights."
  },
  {
    "entity": "Cerebras",
    "technology": "CS-3",
    "role": "Wafer-Scale AI",
    "deliverable": "Massive monolithic compute resources for training physical world simulations."
  },
  {
    "entity": "AI21 Labs",
    "technology": "Jamba",
    "role": "State Space Models",
    "deliverable": "Utilizing Mamba architecture for infinite context processing without memory explosion."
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
