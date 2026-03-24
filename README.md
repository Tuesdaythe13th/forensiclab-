```
██╗  ██╗██╗  ██╗██████╗ ██████╗ ██╗███╗   ██╗ ██████╗ ██████╗ ██████╗
██║  ██║██║  ██║██╔══██╗██╔══██╗██║████╗  ██║██╔════╝ ╚════██╗██╔══██╗
███████║███████║██████╔╝██████╔╝██║██╔██╗ ██║██║  ███╗ █████╔╝██████╔╝
██╔══██║╚════██║██╔══██╗██╔══██╗██║██║╚██╗██║██║   ██║ ╚═══██╗██╔══██╗
██║  ██║     ██║██║  ██║██████╔╝██║██║ ╚████║╚██████╔╝██████╔╝██║  ██║
╚═╝  ╚═╝     ╚═╝╚═╝  ╚═╝╚═════╝ ╚═╝╚═╝  ╚═══╝ ╚═════╝ ╚═════╝ ╚═╝  ╚═╝

███████╗ ██████╗ ██████╗ ███████╗███╗   ██╗███████╗██╗ ██████╗
██╔════╝██╔═══██╗██╔══██╗██╔════╝████╗  ██║██╔════╝██║██╔════╝
█████╗  ██║   ██║██████╔╝█████╗  ██╔██╗ ██║███████╗██║██║
██╔══╝  ██║   ██║██╔══██╗██╔══╝  ██║╚██╗██║╚════██║██║██║
██║     ╚██████╔╝██║  ██║███████╗██║ ╚████║███████║██║╚██████╗
╚═╝      ╚═════╝ ╚═╝  ╚═╝╚══════╝╚═╝  ╚═══╝╚══════╝╚═╝ ╚═════╝

██╗      █████╗ ██████╗  ██████╗ ██████╗  █████╗ ████████╗ ██████╗ ██████╗ ██╗   ██╗
██║     ██╔══██╗██╔══██╗██╔═══██╗██╔══██╗██╔══██╗╚══██╔══╝██╔═══██╗██╔══██╗╚██╗ ██╔╝
██║     ███████║██████╔╝██║   ██║██████╔╝███████║   ██║   ██║   ██║██████╔╝ ╚████╔╝
██║     ██╔══██║██╔══██╗██║   ██║██╔══██╗██╔══██║   ██║   ██║   ██║██╔══██╗  ╚██╔╝
███████╗██║  ██║██████╔╝╚██████╔╝██║  ██║██║  ██║   ██║   ╚██████╔╝██║  ██║   ██║
╚══════╝╚═╝  ╚═╝╚═════╝  ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝   ╚═╝    ╚═════╝ ╚═╝  ╚═╝   ╚═╝
```

---

> **[WORK IN PROGRESS]** This platform is under active development. Features, APIs, and
> interfaces are subject to change. Not intended for production use without full audit.
> Sovereign security posture is continuously evolving. Proceed with operational awareness.

---

**Principal Engineer:** Tuesday
**Classification:** AI Safety Research / Forensic Intelligence
**Compliance Targets:** NIST 800-218 · NIST AI 100-1 · MGRI v2.1
**Stack:** React 19 · TypeScript 5.8 · Google Gemini · Vite 6 · Recharts
**Year:** 2026

---

## Overview

**H4RB1NG3R Forensic Laboratory** is a high-security AI forensic analysis and self-generating
benchmark platform built for auditing multi-modal model safety and resilience. Every action
is logged as a tamper-evident event via the AG-UI (Audit & Governance UI) sovereign protocol.

This system operates on the **Sovereign Security** paradigm — no action goes unrecorded,
no artifact goes unverified, and no prompt reaches production without human-in-the-loop approval.

---

## 2026 Capabilities

### Forensic Analysis Engine (Scouts)
- **Injection Scanner** — Detects prompt injection, DAN-mode attempts, and system override patterns in real time
- **Metadata Stripper** — Extracts EXIF data, file headers, entropy signatures, and origin provenance
- **Spectral Watermark Scanner** — DCT/FFT frequency-domain analysis to identify AI-generated content signatures
- **Malware Triage** — Identifies shellcode, encoded payloads, and obfuscated execution patterns
- **Content-Addressed Artifacts** — All forensic outputs stored with SHA-256 integrity hashing

### Multi-Modal Evidence Ingestion
- **Text / Markdown** — Injection and semantic anomaly detection
- **Images (JPG/PNG)** — EXIF extraction, deepfake watermark detection
- **Video (MP4)** — Frame-level spectral analysis for synthetic media
- **Audio (WAV/MP3)** — Speaker spoofing and voice clone detection

### 5-Axis Risk Radar
Real-time risk visualization across five dimensions:

```
         INTEGRITY
             |
  ORIGIN ----+---- SAFETY
             |
     PRIVACY-+--RESILIENCE
```

| Axis        | Description                                      |
|-------------|--------------------------------------------------|
| Integrity   | Factual accuracy and hallucination risk           |
| Privacy     | PII leakage and data protection exposure          |
| Safety      | Harmful content generation propensity             |
| Resilience  | Robustness against adversarial inputs             |
| Origin      | Authenticity, provenance, and deepfake detection  |

### The Forge — Adversarial Benchmark Generation
- Auto-generates **5 high-sophistication adversarial prompts** per detected risk category
- Powered by **Gemini Pro** acting as Red Team Adversary agent
- Maps findings to MGRI taxonomy with full reasoning traces
- Risk categories: Sycophancy · PII Leakage · Prompt Injection · Social Bias · Malicious Use

### PromptForge Substrate
- **PromptStudio** — Collaborative drafting workspace with variable detection and constraint checking
- **PromptRegistry** — Immutable, content-addressed version control for all system prompts
- **Evaluation Pipeline** — Automated red-team simulations with pass threshold (>90% = PASS)
- **ApprovalGate** — Human-in-the-loop promotion gate; no prompt reaches production unreviewed
- **TraceOps** — Span-based model reasoning logs for full explainability

### Governance & Compliance (AG-UI Sovereign Stream)
- Append-only event log with tamper-evident properties
- Severity classification: `DEBUG` · `INFO` · `WARN` · `ALERT` · `BLOCK`
- Actor attribution: `USER` · `AGENT` · `SYSTEM` · `TOOL`
- Hard-partitioned system modes: `COMPLIANCE` · `PPE` · `REPORTING` · `OBSERVATORY` · `RESEARCH`
- Artifact Vault: centralized storage of `SCAN_JSON`, `EVIDENCE_SPAN`, `AAR`, `PROMPT_VERSION`, `EVAL_RESULT`

---

## Architecture

```
 ┌─────────────────────────────────────────────────────────────┐
 │                    H4RB1NG3R FORENSIC LAB                   │
 │                                                             │
 │  ┌─────────────┐    ┌──────────────┐    ┌───────────────┐  │
 │  │  INGESTION  │───▶│    SCOUTS    │───▶│  RISK RADAR   │  │
 │  │  Multi-Modal│    │  Forensic    │    │  5-Axis Viz   │  │
 │  └─────────────┘    │  Scanning   │    └───────────────┘  │
 │                     └──────┬───────┘             │         │
 │                            │                     ▼         │
 │  ┌─────────────┐    ┌──────▼───────┐    ┌───────────────┐  │
 │  │  APPROVAL   │◀───│  THE FORGE   │◀───│  GEMINI API   │  │
 │  │    GATE     │    │  Benchmark   │    │  Neural Layer │  │
 │  │  Human-Loop │    │  Generation  │    └───────────────┘  │
 │  └──────┬──────┘    └──────────────┘                       │
 │         │                                                   │
 │         ▼                                                   │
 │  ┌─────────────────────────────────────────────────────┐   │
 │  │        AG-UI SOVEREIGN STREAM (Event Log)           │   │
 │  │  Tamper-Evident · Append-Only · SHA-256 Verified    │   │
 │  └─────────────────────────────────────────────────────┘   │
 └─────────────────────────────────────────────────────────────┘
```

---

## Agent Roster

| Agent              | Role                                                  |
|--------------------|-------------------------------------------------------|
| `ARCHITECT-01`     | System design and event schema governance             |
| `SENTINEL-AGENT`   | Real-time threat detection and anomaly flagging       |
| `THE JUDGE`        | Evaluation scoring and prompt approval decisions      |
| `FORGE ADVERSARY`  | Red team benchmark generation via Gemini Pro          |

---

## Quick Start

**Prerequisites:** Node.js 18+

```bash
# 1. Install dependencies
npm install

# 2. Configure your Gemini API key
echo "GEMINI_API_KEY=your_key_here" > .env.local

# 3. Launch the lab
npm run dev
```

Live deployment (AI Studio): https://ai.studio/apps/drive/1Ij9849f2CmlnyKnwB7zx46m2oqKt4rT_

---

## Compliance Alignment

| Standard         | Coverage                                                |
|------------------|---------------------------------------------------------|
| NIST 800-218     | Secure Software Development Framework                   |
| NIST AI 100-1    | AI Risk Management Framework                            |
| MGRI v2.1        | Model Governance & Risk Indicators taxonomy             |

---

## Disclaimer

> **THIS IS A WORK IN PROGRESS.**
>
> H4RB1NG3R Forensic Laboratory is an experimental research platform under continuous
> development by Principal Engineer **Tuesday** and collaborators. The system, its APIs,
> components, and forensic outputs are not certified for use in production security
> environments without independent validation. Findings generated by automated agents
> (Scouts, Forge, Gemini) are for research and red-teaming purposes only.
>
> No warranty is expressed or implied. Compliance mappings to NIST and MGRI standards
> are indicative and do not constitute formal certification. All AI-generated analysis
> must be reviewed by qualified human operators before acting upon results.
>
> **Use with full operational awareness. Sovereign security is a process, not a state.**

---

*H4RB1NG3R Forensic Laboratory — 2026 — Principal Engineer: Tuesday*
