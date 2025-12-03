import { ProjectFolder } from './types';

export const BOOT_SEQUENCE_TEXT = [
  "INITIALIZING KERNEL...",
  "LOADING DRIVERS...",
  "MOUNTING FILE SYSTEM...",
  "BYPASSING SECURITY PROTOCOLS...",
  "ESTABLISHING SECURE CONNECTION...",
  "ACCESS GRANTED.",
  "WELCOME, USER."
];

export const MOCK_FILE_SYSTEM: ProjectFolder = {
  id: 'root',
  name: 'root',
  type: 'folder',
  isOpen: true,
  children: [
    {
      id: 'projects',
      name: 'projects',
      type: 'folder',
      isOpen: true,
      children: [
        {
          id: 'fintech-core',
          name: 'fintech-core.ts',
          type: 'file',
          description: "High-frequency trading algorithm visualization dashboard.",
          status: 'DEPLOYED',
          technologies: ["React", "D3.js", "WebSocket"],
          date: "2024-02-15",
          content: `
import { MarketData } from '@finance/core';

// CLASSIFIED ALGORITHM
// LEVEL 5 CLEARANCE REQUIRED

class TradingBot {
  private riskTolerance: number = 0.05;
  
  public async executeStrategy(market: MarketData): Promise<void> {
    const signal = await this.analyze(market);
    if (signal.confidence > 0.98) {
       console.log("EXECUTING ORDER...");
       // Order execution logic obscured
    }
  }
}
          `
        },
        {
          id: 'cyber-defense',
          name: 'intrusion-detection.exe',
          type: 'file',
          description: "AI-powered anomaly detection for enterprise networks.",
          status: 'CLASSIFIED',
          technologies: ["Python", "TensorFlow", "FastAPI"],
          date: "2023-11-02",
          content: `
# NEURAL NETWORK CONFIGURATION
# MODEL: SENTINEL-X

def detect_anomaly(packet_stream):
    """
    Real-time packet inspection for signature deviations.
    """
    risk_score = model.predict(packet_stream)
    if risk_score > THRESHOLD:
        lockdown_network()
        alert_admin("BREACH DETECTED")

# STATUS: DEPLOYED TO GOVERNMENT SECTOR
          `
        }
      ]
    },
    {
      id: 'about',
      name: 'identity',
      type: 'folder',
      children: [
        {
          id: 'profile',
          name: 'profile.md',
          type: 'file',
          description: "Developer dossier.",
          status: 'DEPLOYED',
          technologies: [],
          date: "1999-01-01",
          content: `
## SUBJECT: UNKNOWN
## ROLE: SENIOR FRONTEND ENGINEER

SPECIALTIES:
- React / TypeScript Architecture
- UI/UX Engineering
- High-Performance Rendering
- Creative Coding

MISSION:
Building digital experiences that blur the line between utility and art.
          `
        }
      ]
    }
  ]
};
