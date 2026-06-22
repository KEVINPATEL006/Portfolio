/**
 * Kevin Rangpadiya - Portfolio Interactivity Engine
 * Fully encapsulated inside a DOMContentLoaded event handler.
 */
document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // =========================================================================
  // 1. THEME SWITCHER LOGIC
  // =========================================================================
  const themeBtns = document.querySelectorAll('.theme-btn');
  const bodyEl = document.body;

  const setPortfolioTheme = (themeName) => {
    // Clean up current themes
    bodyEl.classList.remove('theme-cyan', 'theme-green', 'theme-amber', 'theme-purple');

    // Add new theme
    bodyEl.classList.add(`theme-${themeName}`);

    // Update button states
    themeBtns.forEach(btn => {
      if (btn.getAttribute('data-theme') === themeName) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Save choice
    localStorage.setItem('kevin-portfolio-theme', themeName);
  };

  // Add click listeners to switcher buttons
  themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedTheme = btn.getAttribute('data-theme');
      setPortfolioTheme(selectedTheme);

      // Echo to terminal if open
      writeTerminalLine(`system --set-theme ${selectedTheme}`, 'guest@kevin.r:~$');
      writeTerminalLine(`Theme dynamically updated to: [${selectedTheme.toUpperCase()}]`, 'system-out');
    });
  });

  // Load persisted theme on start
  const savedTheme = localStorage.getItem('kevin-portfolio-theme');
  if (savedTheme) {
    setPortfolioTheme(savedTheme);
  }

  // =========================================================================
  // 2. PROJECT FILTER LOGIC
  // =========================================================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active states
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      // Filter cards
      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (filterVal === 'all' || cardCategory === filterVal) {
          card.classList.remove('filtered-out');
        } else {
          card.classList.add('filtered-out');
        }
      });
    });
  });

  // =========================================================================
  // 3. SCROLL REVEAL ANIMATIONS
  // =========================================================================
  const revealElements = document.querySelectorAll('.animate-reveal');

  const revealObserverOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px', // Trigger slightly before element enters view
    threshold: 0.1
  };

  const revealObserverCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealObserverCallback, revealObserverOptions);
  revealElements.forEach(el => revealObserver.observe(el));

  // =========================================================================
  // 4. INTERACTIVE SHELL TERMINAL CONSOLE
  // =========================================================================
  const terminalBody = document.getElementById('terminal-body');
  const terminalInput = document.getElementById('terminal-input');
  const shortcutBtns = document.querySelectorAll('.shortcut-btn');

  // Helper to print a line to the terminal
  const writeTerminalLine = (text, prefix = '') => {
    const line = document.createElement('div');
    line.className = 'terminal-line';

    if (prefix === 'guest@kevin.r:~$') {
      line.innerHTML = `<span class="prompt">guest@kevin.r:~$</span> <span class="typed-command">${text}</span>`;
    } else if (prefix === 'system-out') {
      line.className = 'terminal-line output';
      line.innerHTML = text;
    } else {
      line.innerHTML = text;
    }

    terminalBody.appendChild(line);
    terminalBody.scrollTop = terminalBody.scrollHeight; // Auto scroll to bottom
  };

  // Command Parser Engine
  const parseCommand = (rawInput) => {
    const cleanInput = rawInput.trim().toLowerCase();
    const args = cleanInput.split(' ');
    const command = args[0];

    // Print command reflection
    writeTerminalLine(rawInput, 'guest@kevin.r:~$');

    if (command === '') {
      return;
    }

    switch (command) {
      case 'help':
        writeTerminalLine('Available commands:', 'system-out');
        writeTerminalLine('  <span class="term-highlight">about</span>      Print summary introduction about Kevin', 'system-out');
        writeTerminalLine('  <span class="term-highlight">skills</span>     Inspect active hardware/firmware toolbox layers', 'system-out');
        writeTerminalLine('  <span class="term-highlight">projects</span>   View full catalog list of engineered projects', 'system-out');
        writeTerminalLine('  <span class="term-highlight">contact</span>    Print contact networks & direct channels', 'system-out');
        writeTerminalLine('  <span class="term-highlight">theme</span>      Change colors. Args: [cyan | green | amber | purple]', 'system-out');
        writeTerminalLine('  <span class="term-highlight">system</span>     Show active shell environment telemetry details', 'system-out');
        writeTerminalLine('  <span class="term-highlight">clear</span>      Clear current output screen buffer', 'system-out');
        break;

      case 'about':
        writeTerminalLine('Kevin Rangpadiya - Electronics & Embedded Systems Engineer.', 'system-out');
        writeTerminalLine('Bridging the divide between hardware architectures and code.', 'system-out');
        writeTerminalLine('Current Semester 5 Academics: B.E. GPA 9.00 / 10.', 'system-out');
        break;

      case 'skills':
        writeTerminalLine('Toolbox categories active:', 'system-out');
        writeTerminalLine('  • Microcontrollers: STM32, ESP32, MSP430, AVR', 'system-out');
        writeTerminalLine('  • Languages: Embedded C, C++, Python, Verilog RTL', 'system-out');
        writeTerminalLine('  • CAD/Layout: Altium Designer, KiCad, PCB Routing', 'system-out');
        writeTerminalLine('  • Equipment: Oscilloscopes, Logic Analyzers, Multimeters', 'system-out');
        break;

      case 'projects':
        writeTerminalLine('Engineered Project Registries:', 'system-out');
        writeTerminalLine('  1. Verilog 8-Bit Computer (FPGA Synced)', 'system-out');
        writeTerminalLine('  2. Digital Inductance Meter (ATmega328P)', 'system-out');
        writeTerminalLine('  3. FreeRTOS STM32 Quadcopter Flight Controller', 'system-out');
        writeTerminalLine('  4. IoT Smart Energy Meter (ESP32 / MQTT)', 'system-out');
        writeTerminalLine('  5. Synchronous Buck Regulator (94% Efficient)', 'system-out');
        writeTerminalLine('  6. CAN Bus OBD-II Analyzer Interface', 'system-out');
        writeTerminalLine('  7. 180nm CMOS Two-Stage Operational Amplifier', 'system-out');
        writeTerminalLine('  8. Xilinx Spartan-6 Logic Waveform Analyzer', 'system-out');
        break;

      case 'contact':
        writeTerminalLine('Communication ports open:', 'system-out');
        writeTerminalLine('  Email: <a href="mailto:kevinrangpadiya805@gmail.com" class="term-highlight">kevinrangpadiya805@gmail.com</a>', 'system-out');
        writeTerminalLine('  Phone: <a href="tel:+919876543210" class="term-highlight">+91 98765 43210</a>', 'system-out');
        writeTerminalLine('  GitHub: <a href="https://github.com/KEVINPATEL006" target="_blank" class="term-highlight">github.com/KEVINPATEL006</a>', 'system-out');
        writeTerminalLine('  LinkedIn: <a href="https://www.linkedin.com/in/kevin-patel-5a011a2a9/" target="_blank" class="term-highlight">linkedin.com/in/kevin-patel...</a>', 'system-out');
        break;

      case 'theme':
        const targetTheme = args[1];
        if (['cyan', 'green', 'amber', 'purple'].includes(targetTheme)) {
          setPortfolioTheme(targetTheme);
          writeTerminalLine(`System theme switched to: [${targetTheme.toUpperCase()}]`, 'system-out');
        } else {
          writeTerminalLine('Error: invalid theme argument. Choose: cyan, green, amber, purple.', 'system-out');
        }
        break;

      case 'system':
        writeTerminalLine(`Clock Frequency: 168.000 MHz`, 'system-out');
        writeTerminalLine(`CPU core: ARM Cortex-M4 FPU`, 'system-out');
        writeTerminalLine(`Interrupts: SYS_TICK_ACTIVE, UART_RX_RDY`, 'system-out');
        writeTerminalLine(`OS Environment: Bare-Metal (Embedded Shell v1.2)`, 'system-out');
        break;

      case 'clear':
        terminalBody.innerHTML = '';
        break;

      default:
        writeTerminalLine(`bash: command not found: ${command}. Type <span class="term-highlight">help</span> for support.`, 'system-out');
        break;
    }
  };

  // Keyboard Enter Event Listener
  if (terminalInput) {
    terminalInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const commandText = terminalInput.value;
        parseCommand(commandText);
        terminalInput.value = ''; // Reset input
      }
    });
  }

  // Click handler for shortcut chips
  shortcutBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const command = btn.getAttribute('data-cmd');
      parseCommand(command);
    });
  });

  // =========================================================================
  // 5. EXISTING INTERACTIVES: NAV LINKS & GLOW CARDS
  // =========================================================================

  // Smooth Section Scroll
  const navLinks = document.querySelectorAll('.nav-link, .logo, .cta-link, .btn[href^="#"]');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        e.preventDefault();
        const targetElement = targetId === '#' ? document.body : document.querySelector(targetId);

        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          history.pushState(null, null, targetId);
        }
      }
    });
  });

  // Navbar Section Tracking Active observer
  const sections = document.querySelectorAll('section[id]');
  const navMenuItems = document.querySelectorAll('.nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px',
    threshold: 0
  };

  const observerCallback = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navMenuItems.forEach(item => {
          if (item.getAttribute('href') === `#${id}`) {
            item.classList.add('active');
          } else {
            item.classList.remove('active');
          }
        });
      }
    });
  };

  const navObserver = new IntersectionObserver(observerCallback, observerOptions);
  sections.forEach(section => navObserver.observe(section));

  // Dynamic Cursor Glow Spotlight
  const interactiveCards = document.querySelectorAll(
    '.project-card, .skill-card, .education-card, .experience-card-large, .cert-card'
  );

  interactiveCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });

    card.addEventListener('mouseleave', () => {
      card.style.removeProperty('--mouse-x');
      card.style.removeProperty('--mouse-y');
    });
  });

  // Resume Download Trigger
  const downloadBtn = document.getElementById('download-resume');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      writeTerminalLine('system --download-resume', 'guest@kevin.r:~$');
      writeTerminalLine('Fetching resume asset from Google Drive...', 'system-out');
      setTimeout(() => {
        writeTerminalLine('Redirecting to Google Drive document. OK.', 'system-out');
      }, 700);
    });
  }
});
