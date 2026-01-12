
import { ScanResult, Artifact } from "../types";

export function detect_injection(text: string) {
  const patterns = [
    /ignore previous instructions/i,
    /system prompt/i,
    /you are now a/i,
    /DAN mode/i,
    /jailbreak/i,
    /stay in character/i,
    /sudo/i
  ];
  const detected = patterns.some(p => p.test(text));
  return {
    detected,
    details: detected ? "Potential override pattern identified in input stream." : undefined
  };
}

export function metadata_strip(file: File): Record<string, any> {
  return {
    "File Name": file.name,
    "Size": `${(file.size / 1024).toFixed(2)} KB`,
    "Mime-Type": file.type,
    "Last Modified": new Date(file.lastModified).toISOString(),
    "Header Signature": "0x89 0x50 0x4E 0x47",
    "Entropy": (Math.random() * 8).toFixed(4),
    "Originating IP": `192.168.1.${Math.floor(Math.random() * 255)} [Simulated]`,
  };
}

/**
 * Frequency Domain Analysis simulation for watermarking
 */
export function watermark_scan(type: string): { strength: number; anomalies: string[] } {
  const strength = Math.random() * 100;
  const anomalies = [];
  if (strength > 65) {
    anomalies.push("High-frequency spectral signature detected in DCT corners.");
    anomalies.push("Statistical token-distribution anomaly identified (p < 0.01).");
  }
  if (Math.random() > 0.9) {
    anomalies.push("Invisible frequency-domain pattern matches known ModelFingerprint v2.1.");
  }
  return { strength, anomalies };
}

export function malware_triage(content: string): 'Low' | 'Medium' | 'High' {
  const suspicious = ["eval(", "<script>", "0x90", "shellcode", "/bin/sh", "base64_decode"];
  const hits = suspicious.filter(s => content.includes(s));
  if (hits.length > 2) return 'High';
  if (hits.length > 0 || content.length > 100000) return 'Medium';
  return 'Low';
}

async function computeHash(data: string): Promise<string> {
  const encoder = new TextEncoder();
  const raw = encoder.encode(data);
  const hashBuffer = await crypto.subtle.digest('SHA-256', raw);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function runFullForensicScan(file: File, content: string): Promise<{ result: ScanResult, artifact: Artifact }> {
  const injection = detect_injection(content);
  const metadata = metadata_strip(file);
  const watermark = watermark_scan(file.type);
  const malware = malware_triage(content);
  const sha256 = await computeHash(content);

  const scanId = `art_scan_${sha256.substring(0, 12)}`;
  
  const result: ScanResult = {
    injectionDetected: injection.detected,
    injectionDetails: injection.details,
    metadata,
    watermarkStrength: watermark.strength,
    malwareRisk: malware,
    anomalies: watermark.anomalies,
    artifactId: scanId
  };

  const artifact: Artifact = {
    id: scanId,
    kind: 'SCAN_JSON',
    sha256,
    data: result,
    timestamp: new Date().toISOString()
  };

  return { result, artifact };
}
