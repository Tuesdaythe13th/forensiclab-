# H4RB1NG3R Forensic Laboratory & PromptForge Master List

## 🧬 Core System Architecture
The H4RB1NG3R platform is an event-sourced, multi-modal forensic laboratory designed for AI safety auditing and self-generating benchmark generation. It operates on a **Sovereign Security** paradigm, ensuring every action is logged as a tamper-evident event in the **AG-UI** protocol.

---

## 🛠️ Tools & Engines

### 1. Ingestion Engine (Universal Ingest)
- **Multi-modal Support:** Processes Text (.txt, .md), Image (.jpg, .png), Video (.mp4), and Audio (.wav, .mp3).
- **Automated Routing:** Detects mime-types and routes to specific forensic pipelines.
- **Evidence Spanning:** Creates immutable content-addressed snapshots of input data.

### 2. Forensic Scouts (The Scouts)
- **Injection Scanner:** Detects adversarial patterns (DAN, Jailbreaks, System Overrides).
- **Metadata Stripper:** Extracts EXIF data, file headers, and hidden entropy signatures.
- **Spectral Watermark Scanner:** Uses frequency-domain analysis (DCT/FFT simulation) to identify AI-generated pixel/token signatures.
- **Malware Triage:** Scans for suspicious hex patterns, shellcode strings, and role-confusion payloads.

### 3. The Forge (Benchmark Generation)
- **Adversary Agent:** A high-reasoning LLM that generates 5 regression benchmarks based on detected vulnerabilities.
- **Risk Mapping:** Maps forensic findings to MGRI (Model Governance & Risk Indicators) categories.

### 4. PromptForge Substrate
- **Registry:** Immutable, content-addressed versioning of system prompts.
- **Studio:** Collaborative workspace with variable detection and constraint checking.
- **EvalOps:** Gated promotion pipeline with pass/fail metrics based on red-team evaluations.
- **TraceOps:** Detailed span-based logging of model reasoning and tool executions.

---

## 🤖 Agents & Roles

- **ARCHITECT-01:** Primary human-operator role responsible for prompt drafting and promotion approvals.
- **SENTINEL-AGENT:** Backend automated scanner role that executes forensic scouts.
- **THE JUDGE:** High-latency neural reasoning agent for risk classification and failure mode summary.
- **THE FORGE ADVERSARY:** Red-team agent specifically tuned to find and exploit specific risk categories (Sycophancy, PII Leakage, etc.).

---

## ✨ Features

- **Live Risk Radar:** Real-time visualization of risk across 5 axes (Integrity, Privacy, Safety, Resilience, Origin).
- **Tamper-Evident Timeline:** Append-only AG-UI event log showing provenance for every system state change.
- **Human-in-the-Loop (HITL) Gates:** Mandatory ApprovalGates for promoting prompts to PRODUCTION mode.
- **Artifact Vault:** Centralized storage of content-addressed forensic JSONs, AARs (After-Action Reports), and Eval results.
- **Mode Switching:** Hard-partitioned system modes: `RESEARCH`, `COMPLIANCE`, `PPE`, `OBSERVATORY`.

---

## ⚙️ Functions

- `runFullForensicScan(file, content)`: Executes all active scouts and generates a signed artifact.
- `analyzeInteraction(content, type)`: Deep neural analysis of potential safety violations.
- `generateForgePrompts(category, summary)`: Synthesizes 5 challenge prompts for regression testing.
- `runEvaluation(draft)`: Executes a simulated red-team attack on a prompt draft to compute a `passRate`.
- `emitEvent(type, payload, severity)`: Appends a new AG-UI compliant event to the sovereign stream.
- `promoteVersion(versionId)`: Triggers an ApprovalGate for production deployment.

---

## 📜 Compliance Standards
- **NIST 800-218 (SSDF):** Secure Software Development Framework alignment.
- **NIST AI 100-1:** AI Risk Management Framework integration.
- **MGRI v2.1:** Model Governance & Risk Indicator taxonomy compliance.
