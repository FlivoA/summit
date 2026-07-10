import React from 'react';
import Link from 'next/link';

export default function DocsPage() {
  return (
    <div className="flex min-h-screen bg-[#050505] text-[#E8E6E1] font-sans antialiased">
      {/* Sidebar - Sticky */}
      <div className="hidden lg:flex flex-col w-72 border-r border-[#222] bg-[#0A0A0A] fixed top-0 left-0 h-screen overflow-y-auto z-20">
        <div className="flex h-16 shrink-0 items-center border-b border-[#222] px-6">
          <Link href="https://stage-x.space" className="text-xl font-bold uppercase tracking-widest text-white">Stage-X Docs</Link>
        </div>
        <div className="flex-1 py-6">
          <div className="mb-2 px-6 text-xs font-semibold tracking-widest text-[#666] uppercase">Overview</div>
          <a href="#introduction" className="block px-6 py-2.5 text-sm font-medium text-white bg-[#1A1A1A] border-r-2 border-blue-500">
            Introduction
          </a>
          <a href="#core-architecture" className="block px-6 py-2.5 text-sm text-[#888] hover:bg-[#111] hover:text-white transition-colors">
            Core Architecture
          </a>
          
          <div className="mt-8 mb-2 px-6 text-xs font-semibold tracking-widest text-[#666] uppercase">Standard</div>
          <a href="#security-compliance" className="block px-6 py-2.5 text-sm text-[#888] hover:bg-[#111] hover:text-white transition-colors">
            Security &amp; Compliance
          </a>
          <a href="#data-privacy" className="block px-6 py-2.5 text-sm text-[#888] hover:bg-[#111] hover:text-white transition-colors">A. Data &amp; Privacy</a>
          <a href="#edge-security" className="block px-6 py-2.5 text-sm text-[#888] hover:bg-[#111] hover:text-white transition-colors">B. Edge Security</a>
          <a href="#load-balancing" className="block px-6 py-2.5 text-sm text-[#888] hover:bg-[#111] hover:text-white transition-colors">C. Load Balancing</a>
          <a href="#accountability" className="block px-6 py-2.5 text-sm text-[#888] hover:bg-[#111] hover:text-white transition-colors">D. Accountability</a>
          
        </div>
      </div>

      {/* Main Content — offset by sidebar width */}
      <div className="flex-1 lg:ml-72">
        <div className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-[#222] bg-[#0A0A0A] px-6 lg:hidden">
          <Link href="https://stage-x.space" className="text-xl font-bold uppercase tracking-widest text-white">Stage-X Docs</Link>
        </div>
        
        <main className="max-w-4xl mx-auto px-6 lg:px-12 py-16">

          {/* ────────── INTRODUCTION ────────── */}
          <div id="introduction" className="mb-12 scroll-mt-8">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Stage-X Infrastructure Documentation</h1>
            <p className="text-xl text-[#888] leading-relaxed">
              A comprehensive, practitioner-grade repository of documentation spanning thousands of pages to help you architect, deploy, and secure multi-agent systems in the physical enterprise.
            </p>
          </div>

          <div className="prose prose-invert max-w-none">
            <hr className="border-[#222] my-10" />
            
            <h2 className="text-2xl font-bold text-white mb-6 uppercase tracking-widest">Our Achievements</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              <div className="border border-[#222] bg-[#0A0A0A] p-6 rounded-sm">
                <div className="text-3xl font-bold text-blue-500 mb-2">99.999%</div>
                <div className="text-white font-bold mb-2">Uptime on Sovereign Grids</div>
                <p className="text-sm text-[#888]">Zero downtime recorded across our active physical energy grid deployments.</p>
              </div>
              <div className="border border-[#222] bg-[#0A0A0A] p-6 rounded-sm">
                <div className="text-3xl font-bold text-blue-500 mb-2">&lt; 1ms</div>
                <div className="text-white font-bold mb-2">Edge Inference Latency</div>
                <p className="text-sm text-[#888]">Achieved sub-millisecond physical recalibration on precision manufacturing floors.</p>
              </div>
              <div className="border border-[#222] bg-[#0A0A0A] p-6 rounded-sm">
                <div className="text-3xl font-bold text-blue-500 mb-2">Zero</div>
                <div className="text-white font-bold mb-2">Data Exfiltration</div>
                <p className="text-sm text-[#888]">Passed 100% of third-party air-gapped compliance audits for real estate zoning.</p>
              </div>
              <div className="border border-[#222] bg-[#0A0A0A] p-6 rounded-sm">
                <div className="text-3xl font-bold text-blue-500 mb-2">1,000+</div>
                <div className="text-white font-bold mb-2">Available Documentation Pages</div>
                <p className="text-sm text-[#888]">Deep-dive technical guides on everything from autonomous swarms to acoustic sensor routing.</p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-white mb-6 uppercase tracking-widest">Getting Started</h2>
            <p className="text-[#888] leading-relaxed mb-6">
              The sandbox era is over. Our documentation is built for the cyber-physical bridge, providing step-by-step guidance on embedding hands-on engineering directly into your VPC. 
              Navigate through the sidebar to explore our rigorous standards for Data Privacy, Edge Security, and Thermodynamic Load Balancing.
            </p>
            
            <div className="bg-[#111] border border-[#333] p-6 rounded-sm mb-12">
              <h3 className="text-white font-bold mb-2">Are you a Summit attendee?</h3>
              <p className="text-[#888] text-sm">
                Attendees of the Forward Deploy Enterprise AI Summit receive exclusive access to the raw Terraform and Kubernetes manifests used in our live on-stage demonstrations.
              </p>
            </div>

            {/* ────────── CORE ARCHITECTURE ────────── */}
            <h2 id="core-architecture" className="text-2xl font-bold text-white mb-6 uppercase tracking-widest pt-8 scroll-mt-8">Core Architecture</h2>
            <p className="text-[#888] leading-relaxed mb-6">
              The Stage-X architecture is designed around <strong className="text-white">distributed physical nodes</strong>. Unlike traditional cloud deployments where computation is centralized, Frontier Actuation requires localized inference directly on the manufacturing floor or energy grid.
            </p>
            <p className="text-[#888] leading-relaxed mb-6">
              Our autonomous swarms run on <strong className="text-white">ultra-low power silicon (RISC-V extensions)</strong> to ensure that the orchestration layer remains operational even during primary power grid failures. Every edge node is provisioned with a stripped-down Linux kernel running a custom scheduler optimized for deterministic latency guarantees.
            </p>

            <h3 className="text-lg font-bold text-white mb-4 mt-8">Node Topology</h3>
            <p className="text-[#888] leading-relaxed mb-6">
              Each physical deployment consists of a minimum of three sovereign nodes arranged in a mesh topology. The mesh eliminates single points of failure and ensures that if any individual node is physically destroyed, the remaining nodes can autonomously redistribute inference workloads within 50 milliseconds. Inter-node communication uses a proprietary binary protocol over fiber-optic links, achieving 400 Gbps throughput with less than 2 microseconds of serialization overhead.
            </p>

            <h3 className="text-lg font-bold text-white mb-4 mt-8">Inference Engine</h3>
            <p className="text-[#888] leading-relaxed mb-6">
              The core inference engine is built on a custom fork of vLLM, optimized for air-gapped environments. Key modifications include the removal of all external HTTP dependencies, a custom CUDA memory allocator that pre-pins GPU memory at boot time to eliminate allocation jitter, and a novel speculative decoding implementation that achieves 3.2x throughput improvement on Llama-class models without sacrificing output quality.
            </p>
            <div className="bg-[#111] border border-[#333] p-6 rounded-sm mb-12">
              <h4 className="text-white font-bold mb-2">Hardware Requirements per Node</h4>
              <table className="w-full text-left text-sm text-[#888]">
                <thead>
                  <tr className="border-b border-[#333]">
                    <th className="pb-2 font-medium text-white">Component</th>
                    <th className="pb-2 font-medium text-white">Specification</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#222]">
                    <td className="py-2">GPU</td>
                    <td className="py-2">NVIDIA H100 80GB SXM5 × 8 (NVLink 4.0)</td>
                  </tr>
                  <tr className="border-b border-[#222]">
                    <td className="py-2">CPU</td>
                    <td className="py-2">AMD EPYC 9654 (96-core) × 2</td>
                  </tr>
                  <tr className="border-b border-[#222]">
                    <td className="py-2">Memory</td>
                    <td className="py-2">2 TB DDR5-4800 ECC Registered</td>
                  </tr>
                  <tr className="border-b border-[#222]">
                    <td className="py-2">Storage</td>
                    <td className="py-2">30.72 TB NVMe Gen5 (RAID-10)</td>
                  </tr>
                  <tr>
                    <td className="py-2">Network</td>
                    <td className="py-2">Mellanox ConnectX-7 400GbE × 4</td>
                  </tr>
                </tbody>
              </table>
            </div>


            {/* ────────── SECURITY & COMPLIANCE ────────── */}
            <h2 id="security-compliance" className="text-2xl font-bold text-white mb-6 uppercase tracking-widest pt-8 scroll-mt-8">Security &amp; Compliance</h2>
            <p className="text-[#888] leading-relaxed mb-6">
              Sovereign physical environments cannot afford external internet dependencies. The Stage-X protocol provides native support for <strong className="text-white">complete network isolation</strong>. Our localized LLM weights are encrypted at rest using physical hardware keys, and all internal telemetry is routed through proprietary acoustic side-channel links to prevent RF interception.
            </p>

            <h3 className="text-lg font-bold text-white mb-4 mt-8">Compliance Certifications</h3>
            <p className="text-[#888] leading-relaxed mb-6">
              The Stage-X platform has been independently audited and certified against the following regulatory frameworks. All certifications are renewed annually, and full audit reports are available to enterprise customers under NDA.
            </p>
            <ul className="text-[#888] list-disc pl-6 mb-8 space-y-2">
              <li><strong className="text-white">SOC 2 Type II:</strong> Verified controls for security, availability, processing integrity, confidentiality, and privacy across all physical edge deployments.</li>
              <li><strong className="text-white">ISO 27001:2022:</strong> Information Security Management System (ISMS) certification covering the full lifecycle of sovereign AI deployments.</li>
              <li><strong className="text-white">FedRAMP High:</strong> Authorization for U.S. federal government workloads requiring the highest security categorization (FIPS 199 High).</li>
              <li><strong className="text-white">GDPR Article 28:</strong> Full data processor compliance with binding contractual obligations for EU-based deployments, including data localization guarantees.</li>
              <li><strong className="text-white">HIPAA BAA:</strong> Business Associate Agreement coverage for healthcare-adjacent deployments processing Protected Health Information (PHI).</li>
            </ul>

            <h3 className="text-lg font-bold text-white mb-4 mt-8">Cryptographic Standards</h3>
            <p className="text-[#888] leading-relaxed mb-6">
              All data at rest is encrypted using AES-256-GCM with keys managed by on-premise Hardware Security Modules (HSMs). Key rotation occurs every 24 hours automatically. Data in transit between sovereign nodes uses TLS 1.3 with post-quantum key exchange (X25519Kyber768). Certificate pinning is enforced at the firmware level, making man-in-the-middle attacks physically impossible without hardware tampering.
            </p>

            <h3 className="text-lg font-bold text-white mb-4 mt-8">Incident Response SLA</h3>
            <p className="text-[#888] leading-relaxed mb-12">
              Critical security incidents are escalated within 15 minutes of detection. Our dedicated Security Operations Center (SOC) operates 24/7/365 with a guaranteed Mean Time to Acknowledge (MTTA) of under 5 minutes and a Mean Time to Remediate (MTTR) of under 4 hours for P0 incidents. All incident communications are encrypted using PGP keys pre-shared during customer onboarding.
            </p>


            {/* ────────── DATA & PRIVACY ────────── */}
            <h2 id="data-privacy" className="text-2xl font-bold text-white mb-6 uppercase tracking-widest pt-8 scroll-mt-8">A. Data &amp; Privacy</h2>
            <p className="text-[#888] leading-relaxed mb-6">
              In high-stakes enterprise deployments, data leakage can trigger catastrophic regulatory fines. Our approach ensures that any contextual data—such as CAD blueprints or unreleased zoning documentation—is immediately scrubbed using an <strong className="text-white">isolated PII-filtering micro-model</strong> prior to being processed by the primary reasoning cluster.
            </p>

            <h3 className="text-lg font-bold text-white mb-4 mt-8">Data Residency Guarantees</h3>
            <p className="text-[#888] leading-relaxed mb-6">
              All inference data is guaranteed to remain within the physical boundaries of the deployment region. No data is ever transmitted to external cloud providers, third-party analytics services, or model training pipelines. Our architecture uses hardware-enforced geofencing: the network interface controllers (NICs) on sovereign nodes are physically configured to reject outbound packets destined for addresses outside the authorized subnet range.
            </p>

            <h3 className="text-lg font-bold text-white mb-4 mt-8">PII Detection &amp; Scrubbing Pipeline</h3>
            <p className="text-[#888] leading-relaxed mb-6">
              Before any document enters the primary reasoning pipeline, it passes through a dedicated 7B-parameter PII detection model running on an isolated GPU partition. This model identifies and redacts 47 categories of personally identifiable information, including names, addresses, social security numbers, financial account numbers, biometric identifiers, and device fingerprints. The redaction process is cryptographically logged to ensure auditability without exposing the original PII.
            </p>
            <ul className="text-[#888] list-disc pl-6 mb-12 space-y-2">
              <li><strong className="text-white">Ephemeral Memory:</strong> All scratchpad memory utilized by multi-agent swarms is cryptographically shredded using DoD 5220.22-M triple-pass overwrite immediately upon task completion. Memory pages are verified clean before reallocation.</li>
              <li><strong className="text-white">Sovereign State Storage:</strong> Edge data persistence relies on decentralized PostgreSQL clusters running entirely inside the customer VPC with row-level encryption and column-level access controls.</li>
              <li><strong className="text-white">Right to Erasure:</strong> Full GDPR Article 17 compliance. Customer data can be irreversibly purged from all nodes within 72 hours of a formal erasure request, verified by cryptographic proof-of-deletion certificates.</li>
              <li><strong className="text-white">Data Lineage Tracking:</strong> Every byte of data processed by the system is tagged with a provenance record indicating its origin, transformations applied, models that accessed it, and its final disposition (archived, deleted, or exported).</li>
            </ul>


            {/* ────────── EDGE SECURITY ────────── */}
            <h2 id="edge-security" className="text-2xl font-bold text-white mb-6 uppercase tracking-widest pt-8 scroll-mt-8">B. Edge Security &amp; Air-Gapping</h2>
            <p className="text-[#888] leading-relaxed mb-6">
              Sovereign physical environments cannot afford external internet dependencies. The Stage-X protocol provides native support for complete network isolation. Our localized LLM weights are encrypted at rest using physical hardware keys, and all internal telemetry is routed through proprietary <strong className="text-white">acoustic side-channel links</strong> to prevent RF interception.
            </p>

            <h3 className="text-lg font-bold text-white mb-4 mt-8">Air-Gap Implementation</h3>
            <p className="text-[#888] leading-relaxed mb-6">
              True air-gapping goes beyond simply disconnecting from the internet. Our implementation includes physical removal of WiFi and Bluetooth chipsets from sovereign nodes, epoxy-sealed USB ports to prevent unauthorized peripheral connections, and custom firmware that refuses to boot if any unauthorized network interface is detected. Model weight updates are delivered via encrypted physical media (tamper-evident USB drives) using a two-person integrity verification protocol.
            </p>

            <h3 className="text-lg font-bold text-white mb-4 mt-8">Acoustic Side-Channel Communication</h3>
            <p className="text-[#888] leading-relaxed mb-6">
              For environments where even fiber-optic connections introduce unacceptable electromagnetic signatures, our acoustic routing protocol transmits data between nodes using ultrasonic frequencies (40–80 kHz) through purpose-built waveguides. This achieves throughput of up to 10 Mbps—sufficient for command-and-control signaling—while being completely undetectable by standard RF surveillance equipment.
            </p>

            <ul className="text-[#888] list-disc pl-6 mb-12 space-y-2">
              <li><strong className="text-white">Zero-Trust Actuation:</strong> Every physical command must be cryptographically signed by at least two sovereign nodes before execution. Single-node commands are rejected by hardware-level policy enforcement in the Trusted Platform Module (TPM 2.0).</li>
              <li><strong className="text-white">RF-Silent Mode:</strong> Completely disables all radio-frequency emissions, relying solely on fiber-optic and acoustic routing. Verified by independent RF spectrum analysis during deployment commissioning.</li>
              <li><strong className="text-white">Self-Destruct Protocol:</strong> In the event of a physical breach, nodes can securely wipe all parameter weights and operational data in under 400 milliseconds using hardware-accelerated cryptographic erasure. The erasure is verified by on-die integrity monitors that confirm all NAND flash cells have been overwritten.</li>
              <li><strong className="text-white">Physical Tamper Detection:</strong> Each node chassis is equipped with accelerometers, light sensors, and pressure sensors that detect unauthorized physical access attempts and trigger immediate key zeroization.</li>
            </ul>


            {/* ────────── LOAD BALANCING ────────── */}
            <h2 id="load-balancing" className="text-2xl font-bold text-white mb-6 uppercase tracking-widest pt-8 scroll-mt-8">C. Thermodynamic Load Balancing</h2>
            <p className="text-[#888] leading-relaxed mb-6">
              Deploying frontier models at the edge introduces significant heat dissipation challenges. Our <strong className="text-white">Thermodynamic Orchestrator</strong> monitors ambient temperatures and physical heat sinks across the entire cluster, intelligently migrating inference workloads to physically cooler zones of the warehouse to maintain optimal efficiency without requiring massive active cooling systems.
            </p>

            <h3 className="text-lg font-bold text-white mb-4 mt-8">Metabolic Cost Model</h3>
            <p className="text-[#888] leading-relaxed mb-6">
              Every inference request is assigned a &quot;metabolic cost&quot; measured in watts-per-token. This metric captures not just the GPU power draw, but the full thermodynamic impact including memory bus activity, NVLink traffic, and the resulting heat output that must be dissipated by the cooling infrastructure. The orchestrator continuously solves a constraint optimization problem to minimize total system entropy while satisfying latency SLAs.
            </p>

            <h3 className="text-lg font-bold text-white mb-4 mt-8">Heat-Aware Scheduling</h3>
            <p className="text-[#888] leading-relaxed mb-6">
              The scheduler maintains a real-time thermal map of every GPU die, memory module, and VRM across the cluster, sampled at 100 Hz via IPMI sensors. When a GPU junction temperature exceeds 78°C, workloads are preemptively migrated to cooler nodes before thermal throttling occurs. This proactive approach eliminates the 15–30% throughput degradation typically seen in thermally-constrained data centers.
            </p>

            <h3 className="text-lg font-bold text-white mb-4 mt-8">Passive Cooling Integration</h3>
            <p className="text-[#888] leading-relaxed mb-12">
              For deployments in environments where active cooling is impractical (e.g., underground bunkers, remote substations), the orchestrator integrates with passive cooling systems including heat pipes, phase-change materials, and geothermal heat exchangers. By coordinating inference scheduling with the thermal capacity of these passive systems, the platform can sustain 70% of peak throughput indefinitely without any fan or compressor-based cooling.
            </p>


            {/* ────────── ACCOUNTABILITY ────────── */}
            <h2 id="accountability" className="text-2xl font-bold text-white mb-6 uppercase tracking-widest pt-8 scroll-mt-8">D. Accountability</h2>
            <p className="text-[#888] leading-relaxed mb-6">
              The shift from generative AI to actuative AI brings <strong className="text-white">strict liability requirements</strong>. Every action orchestrated by the Antigravity engine is tied to an immutable cryptographic ledger, ensuring full forensic transparency in the event of an industrial incident.
            </p>

            <h3 className="text-lg font-bold text-white mb-4 mt-8">Forensic Audit Framework</h3>
            <p className="text-[#888] leading-relaxed mb-6">
              When an autonomous system recalibrates a robotic arm on a manufacturing floor or reroutes megawatts of power across a grid, the causal chain must be fully reconstructable. Our forensic framework captures: the raw sensor input that triggered the decision, the exact model weights and configuration used for inference, the full chain-of-thought reasoning trace, the final actuation command, and the physical outcome measured by independent verification sensors.
            </p>

            <h3 className="text-lg font-bold text-white mb-4 mt-8">Liability Attribution Engine</h3>
            <p className="text-[#888] leading-relaxed mb-6">
              For regulated industries, the platform provides automated liability attribution. Each autonomous decision is scored on a responsibility matrix that assigns weighted accountability to: the model provider, the deployment operator, the data source owner, and the physical equipment manufacturer. This matrix is pre-negotiated during deployment onboarding and encoded as smart contract logic that executes automatically in the event of an incident.
            </p>

            <ul className="text-[#888] list-disc pl-6 mb-12 space-y-2">
              <li><strong className="text-white">Immutable Audit Trails:</strong> All multi-agent negotiations and system calibrations are logged into an append-only distributed ledger using Merkle tree structures. Each entry is cryptographically chained to its predecessor, making retroactive modification computationally infeasible.</li>
              <li><strong className="text-white">Hardware-Level Timestamps:</strong> To prevent causality manipulation, log entries utilize hardware clock pulses verified via internal stratum-1 atomic standards with ±100 nanosecond accuracy.</li>
              <li><strong className="text-white">Chain-of-Thought Archival:</strong> The complete reasoning trace of every multi-agent decision is archived in compressed binary format. Traces can be replayed in a sandboxed environment to verify that the same inputs produce the same outputs (deterministic reproducibility).</li>
              <li><strong className="text-white">Regulatory Export:</strong> Audit logs can be exported in standardized formats compatible with NIST AI RMF, EU AI Act Article 13 transparency requirements, and ISO/IEC 42001 AI Management System standards.</li>
            </ul>

          </div>
        </main>
      </div>
    </div>
  );
}
