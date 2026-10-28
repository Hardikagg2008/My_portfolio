/**
 * HARDIK AGGARWAL - S.H.I.E.L.D. AVENGERS INITIATIVE INTERACTIVE SYSTEM
 * Features:
 * - Dynamic Tesseract Energy Canvas Particle Matrix
 * - Web Audio API Stark HUD Sound Synthesizer (Zero external assets required!)
 * - 3D Perspective Hologram Tilt on Agent ID Card
 * - S.H.I.E.L.D. Clearance Level Protocol Engine (Lvl 1 Cadet, Lvl 4 Agent, Lvl 7 Fury)
 * - "AVENGERS ASSEMBLE" Shockwave & Particle Warp Mode
 * - Stark Terminal Code Simulator & Live Diagnostics
 * - Encrypted Transmission Dispatch Protocol
 */

document.addEventListener('DOMContentLoaded', () => {
  initAudioSynthesizer();
  initTesseractCanvas();
  initCard3DTilt();
  initTypewriterBanner();
  initClearanceProtocol();
  initAssembleMode();
  initStarkTerminal();
  initCommLinkTransmission();
  initMobileNav();
  initSmoothScrollAudio();
});

/* ==========================================================================
   1. WEB AUDIO API STARK HUD SOUND SYNTHESIZER
   Synthesizes authentic sci-fi interface blips, sweeps, and sonic pulses
   ========================================================================== */
let audioCtx = null;
let sfxEnabled = true;

function initAudioSynthesizer() {
  const sfxBtn = document.getElementById('sfx-toggle');
  
  function getAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  // Play subtle HUD click
  window.playHudSound = function(type = 'click') {
    if (!sfxEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    if (type === 'click') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1400, now);
      osc.frequency.exponentialRampToValueAtTime(700, now + 0.05);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    } 
    else if (type === 'hover') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(900, now);
      osc.frequency.linearRampToValueAtTime(1100, now + 0.03);

      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.03);
    } 
    else if (type === 'terminal') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(550, now);
      osc.frequency.setValueAtTime(880, now + 0.04);

      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    }
    else if (type === 'success') {
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C, E, G, High C
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.06);

        gain.gain.setValueAtTime(0.08, now + idx * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.15);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 0.15);
      });
    }
    else if (type === 'assemble') {
      // Epic deep cinematic sub-bass surge and harmonic high-voltage sweep
      const oscSub = ctx.createOscillator();
      const gainSub = ctx.createGain();
      oscSub.type = 'sawtooth';
      oscSub.frequency.setValueAtTime(65, now);
      oscSub.frequency.exponentialRampToValueAtTime(180, now + 0.4);
      oscSub.frequency.exponentialRampToValueAtTime(40, now + 1.2);

      gainSub.gain.setValueAtTime(0.2, now);
      gainSub.gain.linearRampToValueAtTime(0.25, now + 0.3);
      gainSub.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

      oscSub.connect(gainSub);
      gainSub.connect(ctx.destination);
      oscSub.start(now);
      oscSub.stop(now + 1.2);

      // High shimmer chord
      [800, 1200, 1600].forEach((freq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.linearRampToValueAtTime(freq * 1.5, now + 0.5);

        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.8);
      });
    }
  };

  if (sfxBtn) {
    sfxBtn.addEventListener('click', () => {
      sfxEnabled = !sfxEnabled;
      sfxBtn.classList.toggle('muted', !sfxEnabled);
      if (sfxEnabled) {
        window.playHudSound('click');
      }
    });
  }
}

/* ==========================================================================
   2. TESSERACT ENERGY CANVAS PARTICLE SYSTEM
   Cosmic glowing particles & connected energy lines with interactive warp mode
   ========================================================================== */
let warpSpeedMode = false;

function initTesseractCanvas() {
  const canvas = document.getElementById('tesseract-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particleCount = Math.min(Math.floor((width * height) / 16000), 75);
  const particles = [];

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.radius = Math.random() * 2 + 1;
      this.baseSpeedX = (Math.random() - 0.5) * 0.6;
      this.baseSpeedY = (Math.random() - 0.5) * 0.6;
      this.speedX = this.baseSpeedX;
      this.speedY = this.baseSpeedY;
      this.alpha = Math.random() * 0.6 + 0.2;
      this.pulseSpeed = Math.random() * 0.02 + 0.01;
      // Tesseract colors: Electric Cyan (#00e5ff) or Space Stone Blue (#0077ff)
      this.color = Math.random() > 0.4 ? '0, 229, 255' : '0, 119, 255';
    }
    update() {
      if (warpSpeedMode) {
        this.x += this.speedX * 8;
        this.y += this.speedY * 8;
      } else {
        this.x += this.speedX;
        this.y += this.speedY;
      }

      // Pulse alpha
      this.alpha += Math.sin(Date.now() * this.pulseSpeed * 0.05) * 0.005;
      if (this.alpha < 0.1) this.alpha = 0.1;
      if (this.alpha > 0.8) this.alpha = 0.8;

      if (this.x < 0) this.x = width;
      if (this.x > width) this.x = 0;
      if (this.y < 0) this.y = height;
      if (this.y > height) this.y = 0;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, warpSpeedMode ? this.radius * 2 : this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
      ctx.shadowBlur = warpSpeedMode ? 18 : 8;
      ctx.shadowColor = `rgba(${this.color}, 0.8)`;
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Draw connecting energy lines
    const maxDist = 120;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.hypot(dx, dy);

        if (dist < maxDist) {
          const lineAlpha = (1 - dist / maxDist) * 0.25;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0, 229, 255, ${lineAlpha})`;
          ctx.lineWidth = warpSpeedMode ? 1.5 : 0.75;
          ctx.shadowBlur = 0;
          ctx.stroke();
        }
      }
    }

    // Draw & update particles
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    requestAnimationFrame(animate);
  }

  animate();
}

/* ==========================================================================
   3. 3D PERSPECTIVE TILT ON S.H.I.E.L.D. AGENT ID CARD
   ========================================================================== */
function initCard3DTilt() {
  const wrap = document.getElementById('card-3d-wrap');
  const card = document.getElementById('shield-card');
  if (!wrap || !card) return;

  wrap.addEventListener('mousemove', (e) => {
    const rect = wrap.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -14;
    const rotateY = ((x - centerX) / centerX) * 14;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

    // Shift holographic sheen
    const sheen = card.querySelector('.card-hologram-sheen');
    if (sheen) {
      sheen.style.background = `linear-gradient(${135 + rotateY * 2}deg, rgba(255, 255, 255, 0.25) 0%, transparent 40%, rgba(0, 229, 255, 0.2) 60%, transparent 100%)`;
    }
  });

  wrap.addEventListener('mouseenter', () => {
    if (window.playHudSound) window.playHudSound('hover');
  });

  wrap.addEventListener('mouseleave', () => {
    card.style.transform = `rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    const sheen = card.querySelector('.card-hologram-sheen');
    if (sheen) {
      sheen.style.background = `linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, transparent 40%, rgba(0, 229, 255, 0.12) 60%, transparent 100%)`;
    }
  });
}

/* ==========================================================================
   4. TERMINAL TYPEWRITER BANNER (HERO)
   ========================================================================== */
function initTypewriterBanner() {
  const elem = document.getElementById('typewriter-text');
  if (!elem) return;

  const messages = [
    'ACCESSING AVENGERS INITIATIVE ARCHIVES...',
    'CADET: HARDIK AGGARWAL // PROTOCOL 2012',
    'BASE: NEWTON SCHOOL OF TECHNOLOGY, ADYPU PUNE',
    'ARSENAL: PYTHON • C++ • GIT • SYSTEMS & AI ESSENTIALS',
    'COMMUNICATION TRAIT: PUBLIC SPEAKING & ORATING',
    'MISSION OBJECTIVE: CONFIDENT ARCHITECT OF THE FUTURE'
  ];

  let msgIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typeSpeed = 50;

  function type() {
    const currentMsg = messages[msgIdx];

    if (isDeleting) {
      elem.textContent = currentMsg.substring(0, charIdx - 1);
      charIdx--;
      typeSpeed = 25;
    } else {
      elem.textContent = currentMsg.substring(0, charIdx + 1);
      charIdx++;
      typeSpeed = 50;
    }

    if (!isDeleting && charIdx === currentMsg.length) {
      isDeleting = true;
      typeSpeed = 2200; // Pause at end of line
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      msgIdx = (msgIdx + 1) % messages.length;
      typeSpeed = 400; // Pause before new line
    }

    setTimeout(type, typeSpeed);
  }

  type();
}

/* ==========================================================================
   5. CLEARANCE LEVEL PROTOCOL ENGINE (LEVEL 1, 4, 7)
   ========================================================================== */
function initClearanceProtocol() {
  const clearanceBtn = document.getElementById('clearance-btn');
  const clearanceMenu = document.getElementById('clearance-menu');
  const lvlText = document.getElementById('current-lvl-text');
  const options = document.querySelectorAll('.clearance-opt');

  if (!clearanceBtn || !clearanceMenu) return;

  clearanceBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = clearanceMenu.classList.toggle('open');
    clearanceBtn.setAttribute('aria-expanded', isOpen);
    if (window.playHudSound) window.playHudSound('click');
  });

  document.addEventListener('click', () => {
    clearanceMenu.classList.remove('open');
    clearanceBtn.setAttribute('aria-expanded', 'false');
  });

  options.forEach(opt => {
    opt.addEventListener('click', (e) => {
      e.stopPropagation();
      const lvl = opt.getAttribute('data-lvl');
      document.body.setAttribute('data-clearance', lvl);
      if (lvlText) lvlText.textContent = lvl;

      options.forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
      clearanceMenu.classList.remove('open');
      clearanceBtn.setAttribute('aria-expanded', 'false');

      if (window.playHudSound) {
        window.playHudSound('terminal');
      }

      // Feedback notice in terminal output if available
      const termOutput = document.getElementById('terminal-output');
      if (termOutput) {
        const line = document.createElement('span');
        line.className = 'term-log-line output-gold';
        line.textContent = `>> SECURITY LEVEL SHIFTED TO LEVEL ${lvl}. PROTOCOL SYNCHRONIZED.`;
        termOutput.appendChild(line);
      }
    });
  });
}

/* ==========================================================================
   6. "AVENGERS ASSEMBLE" SHOCKWAVE TRIGGER
   ========================================================================== */
function initAssembleMode() {
  const assembleBtn = document.getElementById('assemble-btn');
  const shockwave = document.getElementById('assemble-shockwave');

  if (!assembleBtn || !shockwave) return;

  assembleBtn.addEventListener('click', () => {
    // Sonic trigger
    if (window.playHudSound) window.playHudSound('assemble');

    // Visual shockwave
    shockwave.classList.remove('active');
    void shockwave.offsetWidth; // force reflow
    shockwave.classList.add('active');

    // Temporary warp speed for canvas particles
    warpSpeedMode = true;
    setTimeout(() => {
      warpSpeedMode = false;
    }, 1500);

    // Terminal log
    const termOutput = document.getElementById('terminal-output');
    if (termOutput) {
      const line = document.createElement('span');
      line.className = 'term-log-line output-success';
      line.textContent = '>> [ALERT] "AVENGERS ASSEMBLE" DIRECTIVE BROADCAST ACROSS ALL FREQUENCIES!';
      termOutput.appendChild(line);
      termOutput.scrollTop = termOutput.scrollHeight;
    }
  });
}

/* ==========================================================================
   7. STARK TERMINAL CODE SIMULATOR & LIVE DIAGNOSTICS
   ========================================================================== */
function initStarkTerminal() {
  const codeDisplay = document.getElementById('terminal-code-display');
  const moduleLabel = document.getElementById('terminal-module-display');
  const outputArea = document.getElementById('terminal-output');
  const runBtn = document.getElementById('run-code-btn');
  const clearBtn = document.getElementById('clear-term-btn');
  const triggerBtns = document.querySelectorAll('.terminal-trigger-btn');

  const moduleData = {
    python: {
      label: 'MODULE: PYTHON_ALGORITHMIC_MATRIX.PY',
      code: `# [STARK LABS PYTHON MODULE: HARDIK AGGARWAL]
# Base: Newton School of Technology, Pune x ADYPU

import sys
import time

def assemble_knowledge():
    arsenal = {
        "candidate": "Hardik Aggarwal",
        "primary_domain": "Python 3.12 Core & Automation",
        "superpower": "Orating & Public Speaking",
        "aspirations": ["Software Developer", "AI/ML Engineer", "Prompt Engineer"]
    }
    print(">> Initializing Python Neural Loop...")
    for skill, detail in arsenal.items():
        print(f"   [SYNCED] {skill.upper()}: {detail}")
    return "STATUS: OPTIMAL EXECUTION"

if __name__ == "__main__":
    assemble_knowledge()`,
      logs: [
        '>> Compiling bytecode with Python 3.12.2 JIT compiler...',
        '>> Initializing Python Neural Loop...',
        '   [SYNCED] CANDIDATE: Hardik Aggarwal',
        '   [SYNCED] PRIMARY_DOMAIN: Python 3.12 Core & Automation',
        '   [SYNCED] SUPERPOWER: Orating & Public Speaking',
        '   [SYNCED] ASPIRATIONS: [\'Software Developer\', \'AI/ML Engineer\', \'Prompt Engineer\']',
        '>> [SUCCESS] Execution finished in 18ms. Memory footprint: 4.2 MB.'
      ]
    },
    cpp: {
      label: 'MODULE: CPP_SYSTEMS_OPTIMIZER.CPP',
      code: `// [STARK LABS C++ HIGH-VELOCITY CORE]
// Developer: Hardik Aggarwal (NST Pune, ADYPU)

#include <iostream>
#include <vector>
#include <string>

int main() {
    std::ios_base::sync_with_stdio(false);
    std::cin.tie(NULL);

    std::cout << ">> [C++20 PROTOCOL] Low-Level System Optimization\\n";
    std::cout << ">> Pointer arithmetic & memory architecture verified.\\n";
    std::cout << ">> Speed: Deterministic | Efficiency: Maximum\\n";
    std::cout << ">> Candidate Status: Actively building high-performance systems.\\n";
    return 0;
}`,
      logs: [
        '>> Invoking g++ -O3 -std=c++20 main.cpp -o hardik_core',
        '>> Linking standard library and systems headers...',
        '>> [C++20 PROTOCOL] Low-Level System Optimization',
        '>> Pointer arithmetic & memory architecture verified.',
        '>> Speed: Deterministic | Efficiency: Maximum',
        '>> Candidate Status: Actively building high-performance systems.',
        '>> Binary size: 14.8 KB. Return Code: 0 (SUCCESS).'
      ]
    },
    git: {
      label: 'MODULE: GIT_VERSION_DEFENSE.SH',
      code: `#!/usr/bin/env bash
# [S.H.I.E.L.D. GIT PROTOCOL // HARDIK AGGARWAL]

git status
git branch -a
git log --oneline -n 3
# Commit history: Continuous commits, clean branch isolation, zero conflict.`,
      logs: [
        '>> git checkout -b feature/avengers-initiative-2026',
        '>> Switched to a new branch \'feature/avengers-initiative-2026\'',
        '>> git status: On branch feature/avengers-initiative-2026',
        '>> Changes staged for commit: 4 files modified (Python, C++, Git, AI Essentials)',
        '>> [SYNC] Pushing encrypted commits to remote GitHub repository...',
        '>> Remote tracking branch updated: Everything up to date.'
      ]
    },
    ai: {
      label: 'MODULE: SYSTEMS_AI_FOUNDATIONS.PY',
      code: `# [S.H.I.E.L.D. COGNITIVE MATRIX & SYSTEMS ESSENTIALS]
# Hardik Aggarwal - Forward-looking Cognitive Architect

class CognitiveMatrix:
    def __init__(self):
        self.systems = "Operating Systems & Hardware Synergy"
        self.ai_foundations = "Neural Layers, Prompt Engineering & LLM Steerability"
        self.vision = "Next-Generation Intelligent Software"

    def execute_directive(self):
        return f"Synthesizing {self.systems} with {self.ai_foundations}."

matrix = CognitiveMatrix()
print(matrix.execute_directive())`,
      logs: [
        '>> Loading Systems & AI Essentials Tensor Matrix...',
        '>> Evaluating OS interrupts, thread orchestration, and hardware models...',
        '>> Neural weight checkpoint: 100% synchronized.',
        '>> Synthesizing Operating Systems & Hardware Synergy with Neural Layers, Prompt Engineering & LLM Steerability.',
        '>> [COGNITIVE MATRIX ONLINE] Target ready for future AI/ML deployment.'
      ]
    }
  };

  let activeModuleKey = 'python';

  function loadModule(key) {
    activeModuleKey = key;
    const mod = moduleData[key] || moduleData.python;
    if (moduleLabel) moduleLabel.textContent = mod.label;
    if (codeDisplay) codeDisplay.textContent = mod.code;
    if (window.playHudSound) window.playHudSound('terminal');
  }

  triggerBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const modKey = btn.getAttribute('data-module');
      loadModule(modKey);
      const termElem = document.getElementById('stark-terminal');
      if (termElem) {
        termElem.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      runSimulation();
    });
  });

  function runSimulation() {
    if (!outputArea) return;
    if (window.playHudSound) window.playHudSound('terminal');

    const mod = moduleData[activeModuleKey] || moduleData.python;
    outputArea.innerHTML = '';

    mod.logs.forEach((logText, idx) => {
      setTimeout(() => {
        const line = document.createElement('span');
        line.className = 'term-log-line ' + (logText.includes('SUCCESS') ? 'output-success' : logText.includes('ALERT') ? 'output-gold' : 'output-info');
        line.textContent = logText;
        outputArea.appendChild(line);
        outputArea.scrollTop = outputArea.scrollHeight;
        if (idx === mod.logs.length - 1 && window.playHudSound) {
          window.playHudSound('success');
        }
      }, idx * 180);
    });
  }

  if (runBtn) {
    runBtn.addEventListener('click', runSimulation);
  }

  if (clearBtn && outputArea) {
    clearBtn.addEventListener('click', () => {
      outputArea.innerHTML = '<span class="term-log-line output-info">&gt;&gt; TERMINAL LOG CLEARED. STARK-OS READY.</span>';
      if (window.playHudSound) window.playHudSound('click');
    });
  }
}

/* ==========================================================================
   8. S.H.I.E.L.D. COMM LINK TRANSMISSION FORM
   ========================================================================== */
function initCommLinkTransmission() {
  const form = document.getElementById('shield-comm-form');
  const feedback = document.getElementById('transmission-feedback');
  const transmitBtn = document.getElementById('transmit-btn');

  if (!form || !feedback) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('agent-name');
    const emailInput = document.getElementById('agent-email');
    const subjectInput = document.getElementById('mission-subject');
    const msgInput = document.getElementById('transmission-msg');

    if (!nameInput.value || !emailInput.value || !msgInput.value) {
      feedback.className = 'transmission-feedback show-error';
      feedback.textContent = '>> [ERROR] MISSING REQUIRED TRANSMISSION TELEMETRY. COMPLETE ALL FIELDS.';
      if (window.playHudSound) window.playHudSound('terminal');
      return;
    }

    if (transmitBtn) {
      transmitBtn.disabled = true;
      transmitBtn.style.opacity = '0.7';
    }

    feedback.className = 'transmission-feedback show-success';
    feedback.textContent = '>> [ENCRYPTING] Transmitting satellite dispatch to Cadet Hardik Aggarwal...';

    if (window.playHudSound) window.playHudSound('terminal');

    setTimeout(() => {
      feedback.textContent = `>> [TRANSMISSION CONFIRMED] Dispatch from "${nameInput.value}" received by S.H.I.E.L.D. Channel 7. Hardik will respond via encrypted frequency (${emailInput.value}).`;
      if (window.playHudSound) window.playHudSound('success');

      form.reset();
      if (transmitBtn) {
        transmitBtn.disabled = false;
        transmitBtn.style.opacity = '1';
      }
    }, 1200);
  });
}

/* ==========================================================================
   9. MOBILE NAVIGATION DRAWER
   ========================================================================== */
function initMobileNav() {
  const toggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');

  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    if (window.playHudSound) window.playHudSound('click');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

/* ==========================================================================
   10. INTERACTIVE AUDIO ON BUTTONS & HOVERS
   ========================================================================== */
function initSmoothScrollAudio() {
  const clickableSelectors = '.hud-btn, .hud-primary-btn, .hud-secondary-btn, .nav-link, .uplink-item, .clearance-opt';
  document.querySelectorAll(clickableSelectors).forEach(el => {
    el.addEventListener('click', () => {
      if (window.playHudSound) window.playHudSound('click');
    });
    el.addEventListener('mouseenter', () => {
      if (window.playHudSound) window.playHudSound('hover');
    });
  });
}
