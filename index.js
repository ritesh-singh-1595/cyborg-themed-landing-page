document.addEventListener('DOMContentLoaded', () => {
  initUptime();
  initCodeStream();
  initBrainSignalChart();
});

/* 1. Live Ticking Uptime Counter */
function initUptime() {
  const uptimeVal = document.getElementById('uptime-val');
  if (!uptimeVal) return;

  // Let's parse the base time from the layout (15:42:31)
  let hours = 15;
  let minutes = 42;
  let seconds = 31;

  setInterval(() => {
    seconds++;
    if (seconds >= 60) {
      seconds = 0;
      minutes++;
      if (minutes >= 60) {
        minutes = 0;
        hours++;
      }
    }

    // Format with leading zeros
    const hStr = String(hours).padStart(2, '0');
    const mStr = String(minutes).padStart(2, '0');
    const sStr = String(seconds).padStart(2, '0');

    uptimeVal.textContent = `${hStr}:${mStr}:${sStr}`;
  }, 1000);
}

/* 2. Simulated Typing Terminal in Code Stream */
function initCodeStream() {
  const terminal = document.getElementById('terminal-logs');
  if (!terminal) return;

  const startupLogs = [
    '> INITIALIZING AI CORE...',
    '> LOADING NEURAL NETWORKS...',
    '> CONNECTING TO MAINFRAME...',
    '> SYSTEM CHECK... OK',
    '> READY.'
  ];

  const runtimeLogs = [
    '> DOWNLOADING DATASTREAM: SYNC 100%...',
    '> NEURAL SYNC PULSE SENT.',
    '> ANALYZING DATA STREAM PACKETS...',
    '> SYS_LINK: VOLTAGE OPTIMAL.',
    '> MEMORY DUMP: CACHE CLEARED.',
    '> CYBERNETIC INTEGRATION STABLE.',
    '> DETECTING EXTERNAL LOGINS: NONE.',
    '> AI ENGINE ACTIVE & AGENT RUNNING.'
  ];

  let currentLine = 0;

  function typeStartupLine() {
    if (currentLine < startupLogs.length) {
      const lineText = startupLogs[currentLine];
      const p = document.createElement('p');
      terminal.appendChild(p);
      
      let charIndex = 0;
      const typeTimer = setInterval(() => {
        if (charIndex < lineText.length) {
          p.textContent += lineText[charIndex];
          charIndex++;
          // scroll terminal to bottom
          terminal.scrollTop = terminal.scrollHeight;
        } else {
          clearInterval(typeTimer);
          currentLine++;
          setTimeout(typeStartupLine, 600);
        }
      }, 35);
    } else {
      // Start writing runtime log updates at random intervals
      setInterval(writeRuntimeLog, 3000);
    }
  }

  function writeRuntimeLog() {
    // Keep max 7 lines in the terminal to avoid overflow
    while (terminal.children.length >= 7) {
      terminal.removeChild(terminal.firstChild);
    }

    const randomIndex = Math.floor(Math.random() * runtimeLogs.length);
    const lineText = runtimeLogs[randomIndex];
    const p = document.createElement('p');
    p.style.opacity = '0';
    terminal.appendChild(p);

    let charIndex = 0;
    p.style.opacity = '1';
    
    const typeTimer = setInterval(() => {
      if (charIndex < lineText.length) {
        p.textContent += lineText[charIndex];
        charIndex++;
        terminal.scrollTop = terminal.scrollHeight;
      } else {
        clearInterval(typeTimer);
      }
    }, 25);
  }

  // Clear original static mockup, then start typing
  terminal.innerHTML = '';
  typeStartupLine();
}

/* 3. Animate Brain Signal Wave Chart */
function initBrainSignalChart() {
  const bars = document.querySelectorAll('.wave-bar');
  if (bars.length === 0) return;

  setInterval(() => {
    bars.forEach(bar => {
      // Random percentage height between 15% and 100%
      const newHeight = Math.floor(Math.random() * 85) + 15;
      bar.style.height = `${newHeight}%`;
    });
  }, 150);
}
