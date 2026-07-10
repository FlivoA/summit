import React from 'react';
import Link from 'next/link';

export default function ApiReferencesPage() {
  return (
    <div className="flex min-h-screen bg-[#050505] text-[#E8E6E1] font-sans antialiased">
      {/* Sidebar - Sticky */}
      <div className="hidden lg:flex flex-col w-72 border-r border-[#222] bg-[#0A0A0A] fixed top-0 left-0 h-screen overflow-y-auto z-20">
        <div className="flex h-16 shrink-0 items-center border-b border-[#222] px-6">
          <Link href="https://stage-x.space" className="text-xl font-bold uppercase tracking-widest text-white">Stage-X API</Link>
        </div>
        <div className="flex-1 py-6">
          <div className="mb-2 px-6 text-xs font-semibold tracking-widest text-[#666] uppercase">Overview</div>
          <a href="#api-references" className="block px-6 py-2.5 text-sm font-medium text-white bg-[#1A1A1A] border-r-2 border-blue-500">
            API References
          </a>
          
          <div className="mt-8 mb-2 px-6 text-xs font-semibold tracking-widest text-[#666] uppercase">Endpoints</div>
          <a href="#api-dispatch" className="block px-6 py-2.5 text-sm text-[#888] hover:bg-[#111] hover:text-white transition-colors">POST /api/dispatch</a>
          <a href="#api-contact" className="block px-6 py-2.5 text-sm text-[#888] hover:bg-[#111] hover:text-white transition-colors">POST /api/contact</a>
          <a href="#api-telemetry" className="block px-6 py-2.5 text-sm text-[#888] hover:bg-[#111] hover:text-white transition-colors">GET /api/telemetry</a>
          <a href="#api-deployments" className="block px-6 py-2.5 text-sm text-[#888] hover:bg-[#111] hover:text-white transition-colors">GET /api/deployments</a>
          <a href="#api-audit" className="block px-6 py-2.5 text-sm text-[#888] hover:bg-[#111] hover:text-white transition-colors">GET /api/audit-log</a>
          
          <div className="mt-8 mb-2 px-6 text-xs font-semibold tracking-widest text-[#666] uppercase">Resources</div>
          <a href="#sdk" className="block px-6 py-2.5 text-sm text-[#888] hover:bg-[#111] hover:text-white transition-colors">SDK & Libraries</a>
          <a href="#changelog" className="block px-6 py-2.5 text-sm text-[#888] hover:bg-[#111] hover:text-white transition-colors">Changelog</a>
        </div>
      </div>

      {/* Main Content — offset by sidebar width */}
      <div className="flex-1 lg:ml-72">
        <div className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-[#222] bg-[#0A0A0A] px-6 lg:hidden">
          <Link href="https://stage-x.space" className="text-xl font-bold uppercase tracking-widest text-white">Stage-X API</Link>
        </div>
        
        <main className="max-w-4xl mx-auto px-6 lg:px-12 py-16">
          <div className="prose prose-invert max-w-none">
            
            {/* ────────── API REFERENCES ────────── */}
            <h1 id="api-references" className="text-3xl md:text-4xl font-bold text-white mb-6 uppercase tracking-widest scroll-mt-8">API References</h1>
            <p className="text-[#888] leading-relaxed mb-6">
              The Stage-X control plane exposes robust, high-performance REST APIs for programmatic actuation. All endpoints are guarded by strict rate-limiting (via Upstash Redis) and require mutual TLS (mTLS) for authentication in physical deployments.
            </p>
            <div className="bg-[#111] border border-[#333] p-4 rounded-sm mb-8">
              <h4 className="text-white font-semibold text-sm mb-2">Base URL</h4>
              <code className="text-blue-400 font-mono text-sm">https://api.stage-x.space/v1</code>
              <p className="text-[#666] text-xs mt-2">All API requests must include the <code className="bg-[#222] px-1 py-0.5 rounded text-white">Authorization: Bearer &lt;API_KEY&gt;</code> header. For sovereign deployments, replace with mTLS client certificate authentication.</p>
            </div>
            <div className="bg-[#111] border border-[#333] p-4 rounded-sm mb-12">
              <h4 className="text-white font-semibold text-sm mb-2">Rate Limits</h4>
              <table className="w-full text-left text-sm text-[#888]">
                <thead>
                  <tr className="border-b border-[#333]">
                    <th className="pb-2 font-medium text-white">Tier</th>
                    <th className="pb-2 font-medium text-white">Requests/sec</th>
                    <th className="pb-2 font-medium text-white">Burst</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#222]">
                    <td className="py-2">Free</td>
                    <td className="py-2">10</td>
                    <td className="py-2">50</td>
                  </tr>
                  <tr className="border-b border-[#222]">
                    <td className="py-2">Pro</td>
                    <td className="py-2">1,000</td>
                    <td className="py-2">5,000</td>
                  </tr>
                  <tr>
                    <td className="py-2">Enterprise (Sovereign)</td>
                    <td className="py-2">Unlimited</td>
                    <td className="py-2">N/A</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* POST /api/dispatch */}
            <div id="api-dispatch" className="bg-[#111] border border-[#333] rounded-sm mb-8 overflow-hidden scroll-mt-8">
              <div className="bg-[#1A1A1A] px-6 py-4 border-b border-[#333] flex items-center justify-between">
                <div>
                  <span className="bg-blue-500/20 text-blue-400 font-bold px-2 py-1 rounded text-xs mr-3">POST</span>
                  <span className="text-white font-mono text-sm">/api/dispatch</span>
                </div>
                <span className="text-[#666] text-xs">V1.0.0</span>
              </div>
              <div className="p-6">
                <p className="text-[#888] text-sm mb-4">
                  The central dispatch controller for the Antigravity multi-agent orchestrator. This endpoint ingests raw sensor telemetry or explicit actuation requests, validates thermodynamic boundaries, and routes the task to the optimal edge node. The dispatch engine evaluates the metabolic cost of each candidate node and selects the one that minimizes total system entropy while meeting the requested latency SLA.
                </p>
                <h4 className="text-white font-semibold text-sm mb-2">Request Headers</h4>
                <div className="bg-[#050505] p-4 rounded-sm border border-[#222] mb-6 overflow-x-auto">
                  <pre className="text-[#A3B6CC] text-xs font-mono">
{`Content-Type: application/json
Authorization: Bearer <API_KEY>
X-Idempotency-Key: <UUID>
X-Request-Priority: CRITICAL | HIGH | LOW`}
                  </pre>
                </div>
                <h4 className="text-white font-semibold text-sm mb-2">Request Body (application/json)</h4>
                <div className="bg-[#050505] p-4 rounded-sm border border-[#222] mb-6 overflow-x-auto">
                  <pre className="text-[#A3B6CC] text-xs font-mono">
{`{
  "payload": {
    "sensor_id": "string (UUID)",
    "timestamp": "ISO8601",
    "metrics": {
      "temperature_celsius": "float",
      "acoustic_resonance_hz": "float",
      "vram_utilization": "float",
      "power_draw_watts": "float",
      "vibration_amplitude_g": "float"
    },
    "priority": "enum (LOW | HIGH | CRITICAL)",
    "target_latency_ms": "integer (optional, default: 100)",
    "callback_url": "string (optional, webhook for async results)"
  },
  "context": {
    "deployment_id": "string (UUID)",
    "region": "string (e.g. us-east-1)",
    "air_gapped": "boolean"
  },
  "signature": "string (HMAC-SHA256)"
}`}
                  </pre>
                </div>
                <h4 className="text-white font-semibold text-sm mb-2">Response (202 Accepted)</h4>
                <div className="bg-[#050505] p-4 rounded-sm border border-[#222] mb-6 overflow-x-auto">
                  <pre className="text-[#A3B6CC] text-xs font-mono">
{`{
  "dispatch_id": "dsp-a7c3e9f1-4b2d-4e8a-9c6f-1d3e5f7a9b0c",
  "status": "QUEUED",
  "estimated_completion_ms": 847,
  "assigned_node": "node-sovereign-03",
  "metabolic_cost_watts": 2847.3,
  "created_at": "2026-07-05T11:30:00.000Z"
}`}
                  </pre>
                </div>

                <h4 className="text-white font-semibold text-sm mb-2">Response Codes</h4>
                <table className="w-full text-left text-sm text-[#888] mb-4">
                  <thead>
                    <tr className="border-b border-[#333]">
                      <th className="pb-2 font-medium text-white w-40">Status</th>
                      <th className="pb-2 font-medium text-white">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-[#222]">
                      <td className="py-2 text-green-400">202 Accepted</td>
                      <td className="py-2">Payload validated and dispatched to swarm. Returns a <code className="bg-[#222] px-1 py-0.5 rounded text-white">dispatch_id</code> for tracking.</td>
                    </tr>
                    <tr className="border-b border-[#222]">
                      <td className="py-2 text-amber-400">400 Bad Request</td>
                      <td className="py-2">Malformed payload or missing required fields. Response body includes field-level validation errors.</td>
                    </tr>
                    <tr className="border-b border-[#222]">
                      <td className="py-2 text-red-400">401 Unauthorized</td>
                      <td className="py-2">Invalid cryptographic signature or missing mTLS certificate.</td>
                    </tr>
                    <tr className="border-b border-[#222]">
                      <td className="py-2 text-amber-400">429 Too Many Requests</td>
                      <td className="py-2">Rate limit exceeded. <code className="bg-[#222] px-1 py-0.5 rounded text-white">Retry-After</code> header indicates backoff duration.</td>
                    </tr>
                    <tr>
                      <td className="py-2 text-red-400">503 Service Unavailable</td>
                      <td className="py-2">All sovereign nodes are thermally throttled or offline. Retry with exponential backoff.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* POST /api/contact */}
            <div id="api-contact" className="bg-[#111] border border-[#333] rounded-sm mb-8 overflow-hidden scroll-mt-8">
              <div className="bg-[#1A1A1A] px-6 py-4 border-b border-[#333] flex items-center justify-between">
                <div>
                  <span className="bg-blue-500/20 text-blue-400 font-bold px-2 py-1 rounded text-xs mr-3">POST</span>
                  <span className="text-white font-mono text-sm">/api/contact</span>
                </div>
                <span className="text-[#666] text-xs">V1.0.0</span>
              </div>
              <div className="p-6">
                <p className="text-[#888] text-sm mb-4">
                  CRM ingestion endpoint for the Forward Deploy Enterprise AI Summit. Processes VIP registration manifests, assigns priority routing tiers, and triggers automated email sequences via Resend.
                </p>
                <h4 className="text-white font-semibold text-sm mb-2">Request Body (application/json)</h4>
                <div className="bg-[#050505] p-4 rounded-sm border border-[#222] mb-6 overflow-x-auto">
                  <pre className="text-[#A3B6CC] text-xs font-mono">
{`{
  "name": "string (required)",
  "email": "string (required, valid email)",
  "company": "string (required)",
  "role": "string (required)",
  "intent": "string (optional)",
  "referral_code": "string (optional)",
  "preferred_event": "string (e.g. bengaluru, dubai)"
}`}
                  </pre>
                </div>
                <h4 className="text-white font-semibold text-sm mb-2">Response (201 Created)</h4>
                <div className="bg-[#050505] p-4 rounded-sm border border-[#222] mb-6 overflow-x-auto">
                  <pre className="text-[#A3B6CC] text-xs font-mono">
{`{
  "contact_id": "cnt-e4a2b8c6-1f3d-4a7e-b9c5-2d4f6a8e0b1c",
  "tier": "VIP | GENERAL",
  "confirmation_sent": true,
  "event": "bengaluru"
}`}
                  </pre>
                </div>
              </div>
            </div>

            {/* GET /api/telemetry */}
            <div id="api-telemetry" className="bg-[#111] border border-[#333] rounded-sm mb-8 overflow-hidden scroll-mt-8">
              <div className="bg-[#1A1A1A] px-6 py-4 border-b border-[#333] flex items-center justify-between">
                <div>
                  <span className="bg-emerald-500/20 text-emerald-400 font-bold px-2 py-1 rounded text-xs mr-3">GET</span>
                  <span className="text-white font-mono text-sm">/api/telemetry</span>
                </div>
                <span className="text-[#666] text-xs">V1.0.0</span>
              </div>
              <div className="p-6">
                <p className="text-[#888] text-sm mb-4">
                  Retrieves real-time telemetry snapshots from sovereign edge nodes. Returns GPU temperatures, VRAM utilization, token throughput, power draw, and acoustic sensor readings. Supports WebSocket upgrade for continuous streaming via the <code className="bg-[#222] px-1 py-0.5 rounded text-white">Upgrade: websocket</code> header.
                </p>
                <h4 className="text-white font-semibold text-sm mb-2">Query Parameters</h4>
                <table className="w-full text-left text-sm text-[#888] mb-6">
                  <thead>
                    <tr className="border-b border-[#333]">
                      <th className="pb-2 font-medium text-white">Param</th>
                      <th className="pb-2 font-medium text-white">Type</th>
                      <th className="pb-2 font-medium text-white">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-[#222]">
                      <td className="py-2 font-mono text-xs">node_id</td>
                      <td className="py-2">string</td>
                      <td className="py-2">Filter by specific sovereign node UUID</td>
                    </tr>
                    <tr className="border-b border-[#222]">
                      <td className="py-2 font-mono text-xs">window</td>
                      <td className="py-2">string</td>
                      <td className="py-2">Time window: <code className="bg-[#222] px-1 py-0.5 rounded text-white">1m</code>, <code className="bg-[#222] px-1 py-0.5 rounded text-white">5m</code>, <code className="bg-[#222] px-1 py-0.5 rounded text-white">1h</code>, <code className="bg-[#222] px-1 py-0.5 rounded text-white">24h</code></td>
                    </tr>
                    <tr>
                      <td className="py-2 font-mono text-xs">metrics</td>
                      <td className="py-2">string[]</td>
                      <td className="py-2">Comma-separated list: <code className="bg-[#222] px-1 py-0.5 rounded text-white">gpu_temp,vram,throughput,power</code></td>
                    </tr>
                  </tbody>
                </table>
                <h4 className="text-white font-semibold text-sm mb-2">Response (200 OK)</h4>
                <div className="bg-[#050505] p-4 rounded-sm border border-[#222] mb-4 overflow-x-auto">
                  <pre className="text-[#A3B6CC] text-xs font-mono">
{`{
  "node_id": "node-sovereign-03",
  "snapshots": [
    {
      "timestamp": "2026-07-05T11:30:00.000Z",
      "gpu_temp_celsius": 72.4,
      "vram_utilization_pct": 87.2,
      "token_throughput_per_sec": 4218,
      "power_draw_watts": 2847.3,
      "acoustic_resonance_hz": 440.0
    }
  ],
  "sampling_rate_hz": 100,
  "window": "5m"
}`}
                  </pre>
                </div>
              </div>
            </div>

            {/* GET /api/deployments */}
            <div id="api-deployments" className="bg-[#111] border border-[#333] rounded-sm mb-8 overflow-hidden scroll-mt-8">
              <div className="bg-[#1A1A1A] px-6 py-4 border-b border-[#333] flex items-center justify-between">
                <div>
                  <span className="bg-emerald-500/20 text-emerald-400 font-bold px-2 py-1 rounded text-xs mr-3">GET</span>
                  <span className="text-white font-mono text-sm">/api/deployments</span>
                </div>
                <span className="text-[#666] text-xs">V1.0.0</span>
              </div>
              <div className="p-6">
                <p className="text-[#888] text-sm mb-4">
                  Lists all active sovereign deployments across regions. Returns deployment metadata including model configuration, GPU allocation, VPC CIDR ranges, health status, and real-time performance metrics. Supports pagination and filtering by status, region, and provider.
                </p>
                <h4 className="text-white font-semibold text-sm mb-2">Query Parameters</h4>
                <table className="w-full text-left text-sm text-[#888] mb-6">
                  <thead>
                    <tr className="border-b border-[#333]">
                      <th className="pb-2 font-medium text-white">Param</th>
                      <th className="pb-2 font-medium text-white">Type</th>
                      <th className="pb-2 font-medium text-white">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-[#222]">
                      <td className="py-2 font-mono text-xs">status</td>
                      <td className="py-2">string</td>
                      <td className="py-2">Filter: <code className="bg-[#222] px-1 py-0.5 rounded text-white">Active</code>, <code className="bg-[#222] px-1 py-0.5 rounded text-white">Provisioning</code>, <code className="bg-[#222] px-1 py-0.5 rounded text-white">Air-Gapped</code>, <code className="bg-[#222] px-1 py-0.5 rounded text-white">Failed</code></td>
                    </tr>
                    <tr className="border-b border-[#222]">
                      <td className="py-2 font-mono text-xs">region</td>
                      <td className="py-2">string</td>
                      <td className="py-2">Cloud region (e.g. <code className="bg-[#222] px-1 py-0.5 rounded text-white">us-east-1</code>, <code className="bg-[#222] px-1 py-0.5 rounded text-white">eu-west-1</code>)</td>
                    </tr>
                    <tr>
                      <td className="py-2 font-mono text-xs">page</td>
                      <td className="py-2">integer</td>
                      <td className="py-2">Page number (default: 1, max page size: 50)</td>
                    </tr>
                  </tbody>
                </table>
                <h4 className="text-white font-semibold text-sm mb-2">Response (200 OK)</h4>
                <div className="bg-[#050505] p-4 rounded-sm border border-[#222] mb-4 overflow-x-auto">
                  <pre className="text-[#A3B6CC] text-xs font-mono">
{`{
  "deployments": [
    {
      "id": "dep-a1b2c3d4",
      "name": "sovereign-prod-east",
      "model": "Llama 3.1 405B",
      "provider": "GCP",
      "region": "us-east-1",
      "status": "Active",
      "gpu_type": "H100 80GB SXM5",
      "gpu_count": 8,
      "vpc_cidr": "10.0.0.0/16",
      "token_throughput": 4218,
      "latency_ms": 12,
      "cost_per_hour": 32.40
    }
  ],
  "total": 12,
  "page": 1,
  "page_size": 50
}`}
                  </pre>
                </div>
              </div>
            </div>

            {/* GET /api/audit-log */}
            <div id="api-audit" className="bg-[#111] border border-[#333] rounded-sm mb-12 overflow-hidden scroll-mt-8">
              <div className="bg-[#1A1A1A] px-6 py-4 border-b border-[#333] flex items-center justify-between">
                <div>
                  <span className="bg-emerald-500/20 text-emerald-400 font-bold px-2 py-1 rounded text-xs mr-3">GET</span>
                  <span className="text-white font-mono text-sm">/api/audit-log</span>
                </div>
                <span className="text-[#666] text-xs">V1.0.0</span>
              </div>
              <div className="p-6">
                <p className="text-[#888] text-sm mb-4">
                  Retrieves the immutable audit trail for a deployment. Returns chronologically-ordered entries covering data-residency checks, PII scrubbing events, policy violations, access audits, and encryption verification. Each entry includes a Merkle proof for independent verification of log integrity.
                </p>
                <h4 className="text-white font-semibold text-sm mb-2">Query Parameters</h4>
                <table className="w-full text-left text-sm text-[#888] mb-6">
                  <thead>
                    <tr className="border-b border-[#333]">
                      <th className="pb-2 font-medium text-white">Param</th>
                      <th className="pb-2 font-medium text-white">Type</th>
                      <th className="pb-2 font-medium text-white">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-[#222]">
                      <td className="py-2 font-mono text-xs">deployment_id</td>
                      <td className="py-2">string</td>
                      <td className="py-2">Required. The UUID of the sovereign deployment.</td>
                    </tr>
                    <tr className="border-b border-[#222]">
                      <td className="py-2 font-mono text-xs">severity</td>
                      <td className="py-2">string</td>
                      <td className="py-2">Filter: <code className="bg-[#222] px-1 py-0.5 rounded text-white">info</code>, <code className="bg-[#222] px-1 py-0.5 rounded text-white">warning</code>, <code className="bg-[#222] px-1 py-0.5 rounded text-white">critical</code></td>
                    </tr>
                    <tr className="border-b border-[#222]">
                      <td className="py-2 font-mono text-xs">type</td>
                      <td className="py-2">string</td>
                      <td className="py-2">Event type: <code className="bg-[#222] px-1 py-0.5 rounded text-white">data-residency</code>, <code className="bg-[#222] px-1 py-0.5 rounded text-white">pii-scrub</code>, <code className="bg-[#222] px-1 py-0.5 rounded text-white">policy-violation</code>, <code className="bg-[#222] px-1 py-0.5 rounded text-white">access-audit</code></td>
                    </tr>
                    <tr>
                      <td className="py-2 font-mono text-xs">since</td>
                      <td className="py-2">ISO8601</td>
                      <td className="py-2">Return entries after this timestamp</td>
                    </tr>
                  </tbody>
                </table>
                <h4 className="text-white font-semibold text-sm mb-2">Response (200 OK)</h4>
                <div className="bg-[#050505] p-4 rounded-sm border border-[#222] mb-4 overflow-x-auto">
                  <pre className="text-[#A3B6CC] text-xs font-mono">
{`{
  "entries": [
    {
      "id": "aud-f8e7d6c5",
      "timestamp": "2026-07-05T11:29:47.123Z",
      "type": "data-residency",
      "severity": "info",
      "message": "Data residency check passed for VPC 10.0.0.0/16",
      "resource": "dep-a1b2c3d4",
      "region": "us-east-1",
      "status": "passed",
      "merkle_proof": "0x7a3f..."
    }
  ],
  "total": 847,
  "has_next_page": true,
  "cursor": "eyJsYXN0X2lkIjoi..."
}`}
                  </pre>
                </div>
              </div>
            </div>

            {/* ────────── SDK & LIBRARIES ────────── */}
            <h2 id="sdk" className="text-2xl font-bold text-white mb-6 uppercase tracking-widest pt-8 scroll-mt-8">SDK &amp; Libraries</h2>
            <p className="text-[#888] leading-relaxed mb-6">
              Official client libraries are available for direct integration with the Stage-X control plane. All SDKs implement automatic retry with exponential backoff, request signing, and type-safe request/response models.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
              <div className="border border-[#222] bg-[#0A0A0A] p-6 rounded-sm">
                <div className="text-blue-400 font-mono font-bold mb-2">Python</div>
                <div className="bg-[#050505] p-3 rounded-sm border border-[#222] mb-3">
                  <code className="text-[#A3B6CC] text-xs font-mono">pip install stagex-sdk</code>
                </div>
                <p className="text-xs text-[#666]">Python 3.10+ · asyncio native · Pydantic v2 models</p>
              </div>
              <div className="border border-[#222] bg-[#0A0A0A] p-6 rounded-sm">
                <div className="text-emerald-400 font-mono font-bold mb-2">Node.js</div>
                <div className="bg-[#050505] p-3 rounded-sm border border-[#222] mb-3">
                  <code className="text-[#A3B6CC] text-xs font-mono">npm install @stagex/sdk</code>
                </div>
                <p className="text-xs text-[#666]">Node 20+ · TypeScript native · Zod schemas</p>
              </div>
              <div className="border border-[#222] bg-[#0A0A0A] p-6 rounded-sm">
                <div className="text-amber-400 font-mono font-bold mb-2">Go</div>
                <div className="bg-[#050505] p-3 rounded-sm border border-[#222] mb-3">
                  <code className="text-[#A3B6CC] text-xs font-mono">go get stagex.space/sdk</code>
                </div>
                <p className="text-xs text-[#666]">Go 1.22+ · context-aware · zero dependencies</p>
              </div>
            </div>

            {/* ────────── CHANGELOG ────────── */}
            <h2 id="changelog" className="text-2xl font-bold text-white mb-6 uppercase tracking-widest pt-8 scroll-mt-8">Changelog</h2>
            <div className="space-y-6 mb-12">
              <div className="border-l-2 border-blue-500 pl-6">
                <div className="text-white font-bold">v1.0.0 — July 2026</div>
                <p className="text-[#888] text-sm mt-1">Initial public release. Core dispatch API, telemetry streaming, audit log endpoints. Python, Node.js, and Go SDKs.</p>
              </div>
              <div className="border-l-2 border-[#333] pl-6">
                <div className="text-white font-bold">v0.9.0 — June 2026</div>
                <p className="text-[#888] text-sm mt-1">Beta release. Added air-gapped deployment support, acoustic routing protocol, and thermodynamic load balancer integration.</p>
              </div>
              <div className="border-l-2 border-[#333] pl-6">
                <div className="text-white font-bold">v0.8.0 — May 2026</div>
                <p className="text-[#888] text-sm mt-1">Alpha release. Internal testing with select enterprise partners. Core sovereign node provisioning and mTLS authentication.</p>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
