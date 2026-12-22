(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var COLORS = [
    'pink', 'blue', 'paper', 'green', 'orange', 'paper',
    'pink', 'green', 'blue', 'orange', 'pink', 'paper', 'blue'
  ];
  var INTRO_MARKS = ['م', '✳', 'ح', '01', '/', '02', '⇄', '🛡', '03', '⌘', '•', '×', '!'];
  var COL_GROUPS = [
    [0, 1],
    [2, 3, 4],
    [5, 6],
    [7, 8, 9],
    [10, 11, 12]
  ];
  var AREAS = [
    'name', 'face', 'craft', 'tape', 'wave', 'work',
    'skate', 'stack', 'notes', 'git', 'years', 'off', 'hello'
  ];

  /* Firewall ACL ports: true = BLOCKED (default secure least-privilege posture) */
  var FW_RULES = [
    { port: '22',   proto: 'SSH',   blocked: true,  freq: 196 },
    { port: '53',   proto: 'DNS',   blocked: false, freq: 392 },
    { port: '80',   proto: 'HTTP',  blocked: true,  freq: 220 },
    { port: '443',  proto: 'HTTPS', blocked: false, freq: 523 },
    { port: '445',  proto: 'SMB',   blocked: true,  freq: 174 },
    { port: '3306', proto: 'MySQL', blocked: true,  freq: 185 },
    { port: '3389', proto: 'RDP',   blocked: true,  freq: 165 },
    { port: '8080', proto: 'API',   blocked: false, freq: 440 }
  ];

  var PACKET_MODES = [
    { id: 'http', label: 'HTTP مفتوح',  ms: 38,  pauseMs: 80,  stroke: 'none', dash: 'none', labelText: '38 ms · غير مشفّر' },
    { id: 'tls',  label: 'TLS 1.3',      ms: 64,  pauseMs: 220, stroke: 'ring', dash: 'none', labelText: '64 ms · مصافحة مشفّرة' },
    { id: 'vpn',  label: 'VPN + IPSec',  ms: 112, pauseMs: 360, stroke: 'box',  dash: '5 3',  labelText: '112 ms · نفق معزول' }
  ];

  var PORTRAIT_MQ = window.matchMedia('(max-aspect-ratio: 11/10)');
  var REDUCED_MQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  var COL_GAP = 32;

  var data = window.PORTFOLIO_DATA;
  var wallEl;
  var spreadEl;
  var homeTiles = [];

  /* Spread state */
  var selectedIndex = null;
  var currentTopic = null;
  var isTransitioning = false;
  var currentLayoutMode = null;
  var pageIndex = 0;
  var pageCount = 1;

  /* Firewall demo state */
  var fwScanRate = 120;
  var fwScanning = false;
  var fwAudioCtx = null;
  var fwTimer = null;
  var fwCurrentIdx = 0;
  var activePadEls = [];
  var activeScanBtn = null;
  var activeFwCounter = null;

  /* Subnet demo state */
  var currentCidr = 24;

  /* Packet tracer state */
  var packetModeIdx = 1;
  var packetRaf = null;
  var activePacketGroup = null;
  var activeLatencyEl = null;

  var githubAbort = null;

  /* Contact form preserved state */
  var draftEmail = '';
  var draftMessage = '';
  var draftStatus = '';

  /* Intro cover state */
  var introCleanup = null;

  function prefersReducedMotion() {
    return REDUCED_MQ.matches;
  }

  function isPortrait() {
    return PORTRAIT_MQ.matches;
  }

  function isRtl() {
    return document.documentElement.getAttribute('dir') === 'rtl';
  }

  function validGithubUsername() {
    var u = (data && data.profile && data.profile.githubUsername || '').trim();
    return /^[A-Za-z0-9-]{1,39}$/.test(u) ? u : '';
  }

  function configuredEmail() {
    return (data && data.profile && data.profile.contactEmail || '').trim();
  }

  function getStory(topicKey) {
    var story = data.stories[topicKey];
    if (topicKey === 'github' && validGithubUsername() && story.configured) {
      return story.configured;
    }
    return story;
  }

  /* ---- CCNA Subnet math & 32-bit visual mask SVG ---- */
  function computeSubnet(cidr) {
    var c = Math.max(22, Math.min(30, cidr));
    var maskInt = c === 0 ? 0 : (0xffffffff << (32 - c)) >>> 0;
    var octets = [
      (maskInt >>> 24) & 255,
      (maskInt >>> 16) & 255,
      (maskInt >>> 8) & 255,
      maskInt & 255
    ];
    var total = Math.pow(2, 32 - c);
    var usable = Math.max(2, total - 2);
    return {
      cidr: c,
      mask: octets.join('.'),
      total: total,
      usable: usable,
      sample: '192.168.10.0/' + c
    };
  }

  function drawSubnetMask(svg, cidr) {
    svg.setAttribute('viewBox', '0 0 240 78');
    svg.setAttribute('direction', 'ltr');
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var frag = document.createDocumentFragment();
    var c = Math.max(0, Math.min(32, cidr));
    var barW = 5.2;
    var gap = 1.65;
    var octetGap = 6.5;

    for (var i = 0; i < 32; i++) {
      var octetIdx = Math.floor(i / 8);
      var x = 2 + i * (barW + gap) + octetIdx * octetGap;
      var isNetworkBit = i < c;
      var h = isNetworkBit ? 58 : 16;
      var y = isNetworkBit ? 10 : 31;

      var rect = document.createElementNS(SVG_NS, 'rect');
      rect.setAttribute('x', x.toFixed(2));
      rect.setAttribute('y', y.toFixed(2));
      rect.setAttribute('width', barW.toFixed(2));
      rect.setAttribute('height', h.toFixed(2));
      rect.setAttribute('fill', 'currentColor');
      if (!isNetworkBit) {
        rect.setAttribute('fill-opacity', '0.28');
      }
      frag.appendChild(rect);

      if (i % 8 === 7 && i < 31) {
        var dot = document.createElementNS(SVG_NS, 'circle');
        dot.setAttribute('cx', (x + barW + gap / 2 + octetGap / 2).toFixed(2));
        dot.setAttribute('cy', '71');
        dot.setAttribute('r', '2');
        dot.setAttribute('fill', 'currentColor');
        dot.setAttribute('fill-opacity', '0.55');
        frag.appendChild(dot);
      }
    }
    svg.appendChild(frag);
  }

  /* ---- Live Riyadh clock ---- */
  function startClock() {
    var clockEl = document.getElementById('local-clock');
    if (!clockEl) return;
    var tz = (data && data.profile && data.profile.timeZone) || 'Asia/Riyadh';
    var fmt;
    try {
      fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: tz,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
    } catch (e) {
      fmt = new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
    }
    function tick() {
      var str = fmt.format(new Date());
      clockEl.textContent = str;
      clockEl.setAttribute('datetime', str);
    }
    tick();
    window.setInterval(tick, 10000);
  }

  /* ---- Sync editable profile fields to home intro tile ---- */
  function syncProfileToHome() {
    if (!data || !data.profile) return;
    var introTile = homeTiles[0];
    if (!introTile) return;
    var locSpan = introTile.querySelector('.meta > span');
    if (locSpan && data.profile.location) {
      locSpan.textContent = data.profile.location;
    }
    var bigEl = introTile.querySelector('.intro-big');
    if (bigEl && data.profile.firstName && data.profile.lastName) {
      bigEl.textContent = '';
      bigEl.appendChild(document.createTextNode(data.profile.firstName));
      bigEl.appendChild(document.createElement('br'));
      bigEl.appendChild(document.createTextNode(data.profile.lastName));
      var burst = document.createElement('span');
      burst.className = 'burst';
      burst.setAttribute('aria-hidden', 'true');
      bigEl.appendChild(burst);
    }
  }

  /* ---- Intro cascade ---- */
  function runIntroIfFresh() {
    if (prefersReducedMotion()) return;
    var seen = false;
    try {
      seen = window.sessionStorage.getItem('mohammedPosterSeen') === '1';
      window.sessionStorage.setItem('mohammedPosterSeen', '1');
    } catch (e) {
      seen = false;
    }
    if (seen) return;

    var cover = document.createElement('div');
    cover.className = 'intro-cover grid-layer';
    cover.setAttribute('aria-hidden', 'true');

    var maskEls = new Array(13);
    COL_GROUPS.forEach(function (indices, cIdx) {
      var col = document.createElement('div');
      col.className = 'col col-' + (cIdx + 1);
      indices.forEach(function (i) {
        var mask = document.createElement('div');
        var color = COLORS[(3 * i + 4) % 13];
        mask.className = 'mask tile--' + color;
        mask.setAttribute('data-area', AREAS[i]);
        var mark = document.createElement('span');
        mark.className = 'mask-mark';
        mark.textContent = INTRO_MARKS[i];
        mask.appendChild(mark);
        col.appendChild(mask);
        maskEls[i] = mask;
      });
      cover.appendChild(col);
    });

    document.body.insertBefore(cover, document.querySelector('.grain'));

    var vw = window.innerWidth || 1;
    var vh = window.innerHeight || 1;
    var order = homeTiles.map(function (el, i) {
      var r = el.getBoundingClientRect();
      return { i: i, score: (vw - r.right) / vw + 0.65 * (r.top / vh) };
    });
    order.sort(function (a, b) {
      return a.score - b.score || a.i - b.i;
    });

    var anims = [];
    order.forEach(function (entry, j) {
      var i = entry.i;
      var delay = 120 + 62 * j;
      var axis = i % 2 === 0 ? 'Y' : 'X';
      var a1 = maskEls[i].animate(
        [
          { transform: 'perspective(1100px) rotate' + axis + '(0deg)' },
          { transform: 'perspective(1100px) rotate' + axis + '(90deg)' }
        ],
        { delay: delay, duration: 190, easing: 'ease-in', fill: 'both' }
      );
      var a2 = homeTiles[i].animate(
        [
          { transform: 'perspective(1100px) rotate' + axis + '(-90deg)' },
          { transform: 'perspective(1100px) rotate' + axis + '(0deg)' }
        ],
        {
          delay: delay + 190,
          duration: 340,
          easing: 'cubic-bezier(0.14, 0.82, 0.25, 1)',
          fill: 'backwards'
        }
      );
      anims.push(a1, a2);
    });

    var cleaned = false;
    function finishIntro() {
      if (cleaned) return;
      cleaned = true;
      window.removeEventListener('keydown', onInterrupt, true);
      window.removeEventListener('pointerdown', onInterrupt, true);
      window.removeEventListener('resize', onInterrupt, true);
      anims.forEach(function (a) {
        try { a.cancel(); } catch (e) {}
      });
      homeTiles.forEach(function (t) {
        t.style.transform = '';
      });
      if (cover.parentNode) cover.parentNode.removeChild(cover);
      introCleanup = null;
    }

    function onInterrupt() {
      finishIntro();
    }

    introCleanup = finishIntro;
    window.addEventListener('keydown', onInterrupt, true);
    window.addEventListener('pointerdown', onInterrupt, true);
    window.addEventListener('resize', onInterrupt, true);

    Promise.all(
      anims.map(function (a) {
        return a.finished.catch(function () {});
      })
    ).then(finishIntro);
  }

  /* ---- Demo teardown ---- */
  function stopFirewallScan() {
    if (fwTimer !== null) {
      window.clearTimeout(fwTimer);
      fwTimer = null;
    }
    fwScanning = false;
    if (fwAudioCtx) {
      var ctx = fwAudioCtx;
      fwAudioCtx = null;
      try { ctx.close(); } catch (e) {}
    }
    activePadEls.forEach(function (p) {
      p.classList.remove('is-step');
    });
    if (activeScanBtn) {
      activeScanBtn.textContent = 'فحص الحزم';
      activeScanBtn.setAttribute('aria-pressed', 'false');
    }
  }

  function stopPacketAnim() {
    if (packetRaf !== null) {
      window.cancelAnimationFrame(packetRaf);
      packetRaf = null;
    }
  }

  function abortGithub() {
    if (githubAbort) {
      try { githubAbort.abort(); } catch (e) {}
      githubAbort = null;
    }
  }

  function teardownDemos() {
    stopFirewallScan();
    stopPacketAnim();
    abortGithub();
    activePadEls = [];
    activeScanBtn = null;
    activeFwCounter = null;
    activePacketGroup = null;
    activeLatencyEl = null;
  }

  function syncFwCounter() {
    if (!activeFwCounter) return;
    var blockedCount = 0;
    for (var i = 0; i < FW_RULES.length; i++) {
      if (FW_RULES[i].blocked) blockedCount += 1;
    }
    activeFwCounter.textContent = 'محظور: ' + blockedCount + ' / ' + FW_RULES.length;
  }

  /* ---- Firewall ACL sweep ---- */
  function playScanTick(blocked, freq) {
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!fwAudioCtx) {
      try {
        fwAudioCtx = new AudioCtx();
      } catch (e) {
        return;
      }
    }
    if (fwAudioCtx.state === 'suspended') {
      fwAudioCtx.resume().catch(function () {});
    }
    var now = fwAudioCtx.currentTime;
    var osc = fwAudioCtx.createOscillator();
    var gain = fwAudioCtx.createGain();
    osc.type = blocked ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(blocked ? 0.06 : 0.08, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    osc.connect(gain);
    gain.connect(fwAudioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  function startFirewallScan() {
    stopFirewallScan();
    fwScanning = true;
    fwCurrentIdx = 0;
    if (activeScanBtn) {
      activeScanBtn.textContent = 'إيقاف الفحص';
      activeScanBtn.setAttribute('aria-pressed', 'true');
    }

    function step() {
      if (!fwScanning) return;
      var idx = fwCurrentIdx;
      var rule = FW_RULES[idx];
      activePadEls.forEach(function (pad, pi) {
        pad.classList.toggle('is-step', pi === idx);
      });
      playScanTick(rule.blocked, rule.freq);
      fwCurrentIdx = (fwCurrentIdx + 1) % FW_RULES.length;
      var delayMs = Math.round(60000 / fwScanRate);
      fwTimer = window.setTimeout(step, delayMs);
    }

    step();
  }

  /* ---- Packet hop & encryption tracer animation ---- */
  function drawPacketShape(group, mode) {
    while (group.firstChild) group.removeChild(group.firstChild);

    if (mode.stroke === 'box') {
      var outer = document.createElementNS(SVG_NS, 'rect');
      outer.setAttribute('x', '-13');
      outer.setAttribute('y', '-13');
      outer.setAttribute('width', '26');
      outer.setAttribute('height', '26');
      outer.setAttribute('fill', 'none');
      outer.setAttribute('stroke', 'currentColor');
      outer.setAttribute('stroke-width', '2.5');
      outer.setAttribute('stroke-dasharray', mode.dash);
      group.appendChild(outer);
    } else if (mode.stroke === 'ring') {
      var ring = document.createElementNS(SVG_NS, 'circle');
      ring.setAttribute('cx', '0');
      ring.setAttribute('cy', '0');
      ring.setAttribute('r', '12');
      ring.setAttribute('fill', 'none');
      ring.setAttribute('stroke', 'currentColor');
      ring.setAttribute('stroke-width', '2.5');
      group.appendChild(ring);
    }

    var core = document.createElementNS(SVG_NS, 'rect');
    core.setAttribute('x', '-6');
    core.setAttribute('y', '-6');
    core.setAttribute('width', '12');
    core.setAttribute('height', '12');
    core.setAttribute('fill', 'currentColor');
    group.appendChild(core);
  }

  function updateLatencyReadout() {
    if (!activeLatencyEl) return;
    var mode = PACKET_MODES[packetModeIdx];
    activeLatencyEl.textContent = '';
    activeLatencyEl.appendChild(document.createTextNode(mode.ms + ' ms'));
    var sub = document.createElement('span');
    sub.className = 'code-sub';
    sub.textContent = mode.labelText.split(' · ')[1];
    activeLatencyEl.appendChild(sub);
  }

  function runPacketTrace() {
    if (!activePacketGroup) return;
    stopPacketAnim();
    var mode = PACKET_MODES[packetModeIdx];
    drawPacketShape(activePacketGroup, mode);
    updateLatencyReadout();

    var grp = activePacketGroup;
    var reduced = prefersReducedMotion();
    if (reduced) {
      grp.setAttribute('transform', 'translate(278 44)');
      return;
    }

    /* Node X positions: 42 (Flutter) -> 120 (Router) -> 200 (Firewall) -> 278 (Laravel) */
    var seg1 = 360;
    var seg2 = 340;
    var inspectPause = mode.pauseMs;
    var seg3 = 380;
    var total = seg1 + seg2 + inspectPause + seg3;
    var start = performance.now();

    function ease(t) {
      return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    }

    function frame(now) {
      var elapsed = now - start;
      var x = 42;
      var y = 44;

      if (elapsed < seg1) {
        var u1 = ease(elapsed / seg1);
        x = 42 + (120 - 42) * u1;
        y = 44 - 10 * Math.sin(Math.PI * u1);
      } else if (elapsed < seg1 + seg2) {
        var u2 = ease((elapsed - seg1) / seg2);
        x = 120 + (200 - 120) * u2;
        y = 44 - 10 * Math.sin(Math.PI * u2);
      } else if (elapsed < seg1 + seg2 + inspectPause) {
        var up = (elapsed - seg1 - seg2) / inspectPause;
        x = 200;
        y = 44 - 5 * Math.abs(Math.sin(up * Math.PI * 2));
      } else if (elapsed < total) {
        var u3 = ease((elapsed - seg1 - seg2 - inspectPause) / seg3);
        x = 200 + (278 - 200) * u3;
        y = 44 - 10 * Math.sin(Math.PI * u3);
      } else {
        grp.setAttribute('transform', 'translate(278 44)');
        packetRaf = null;
        return;
      }

      grp.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')');
      packetRaf = window.requestAnimationFrame(frame);
    }

    packetRaf = window.requestAnimationFrame(frame);
  }

  /* ---- Layout placement calculation ---- */
  function getPlacement(s, portrait) {
    var cols = s <= 1 ? '2-3' : s <= 4 ? '4-5' : '1-2';
    var sheet;
    var reserved;
    if (portrait) {
      if (s === 7) {
        sheet = 'top3';
        reserved = [0, 1, 9, 10];
      } else if (s === 3 || s === 4 || s === 6 || s === 8 || s === 11 || s === 12) {
        sheet = 'top4';
        reserved = [0, 1, 2, 5, 9, 10];
      } else {
        sheet = 'bot3';
        reserved = [3, 4, 6, 8, 11, 12];
      }
    } else {
      sheet = s === 7 ? 'top3' : (s === 3 || s === 4 || s === 6 || s === 8 || s === 11 || s === 12) ? 'top4' : 'bot3';
      if (s <= 1) {
        reserved = [2, 3, 4, 5, 6];
      } else if (s <= 4) {
        reserved = [7, 8, 9, 10, 11, 12];
      } else {
        reserved = [0, 1, 2, 3, 4];
      }
    }
    return { cols: cols, sheet: sheet, reserved: new Set(reserved) };
  }

  /* ---- Build a single supporting block inside a back cell ---- */
  function renderBlock(cell, block, ctxRefs) {
    if (!block) return;

    if (block.type === 'title') {
      var h2 = document.createElement('h2');
      h2.className = 'back-title fit-text';
      h2.textContent = block.text;
      cell.appendChild(h2);
      return;
    }

    if (block.type === 'fact') {
      var p = document.createElement('div');
      p.className = 'back-fact fit-text';
      p.textContent = block.text;
      cell.appendChild(p);
      return;
    }

    if (block.type === 'photo') {
      var img = document.createElement('img');
      img.src = block.src;
      img.alt = block.alt || '';
      img.referrerPolicy = 'no-referrer';
      cell.appendChild(img);
      return;
    }

    if (block.type === 'topic') {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pill';
      btn.textContent = block.label;
      btn.addEventListener('click', function () {
        switchTopic(block.to);
      });
      cell.appendChild(btn);
      return;
    }

    if (block.type === 'external') {
      var a = document.createElement('a');
      a.className = 'ext';
      a.href = block.href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = block.label;
      cell.appendChild(a);
      return;
    }

    if (block.type === 'subnet') {
      var svg = document.createElementNS(SVG_NS, 'svg');
      svg.setAttribute('class', 'back-svg');
      svg.setAttribute('aria-hidden', 'true');
      drawSubnetMask(svg, block.cidr || 24);
      cell.appendChild(svg);
      return;
    }

    if (block.type === 'subnet-info') {
      var wrapInfo = document.createElement('div');
      wrapInfo.className = 'subnet-readout';
      ctxRefs.subnetReadout = wrapInfo;
      renderSubnetReadout(wrapInfo, currentCidr);
      cell.appendChild(wrapInfo);
      return;
    }

    if (block.type === 'code') {
      var code = document.createElement('div');
      code.className = 'back-code';
      if (block.kind === 'latency') {
        activeLatencyEl = code;
        updateLatencyReadout();
      } else {
        code.textContent = block.text;
      }
      cell.appendChild(code);
      return;
    }

    if (block.type === 'meter') {
      var m = document.createElement('div');
      m.className = 'meter';
      var num = document.createElement('div');
      num.className = 'meter-num';
      num.textContent = block.value + '%';
      var lbl = document.createElement('div');
      lbl.className = 'meter-label';
      lbl.textContent = block.label;
      var track = document.createElement('div');
      track.className = 'meter-track';
      var fill = document.createElement('div');
      fill.className = 'meter-fill';
      fill.style.width = block.value + '%';
      track.appendChild(fill);
      m.appendChild(num);
      m.appendChild(lbl);
      m.appendChild(track);
      cell.appendChild(m);
      return;
    }

    if (block.type === 'control') {
      if (block.kind === 'buttons') {
        var fwWrap = document.createElement('div');
        fwWrap.className = 'pads-wrap';

        var meta = document.createElement('div');
        meta.className = 'pads-meta';
        var titleLbl = document.createElement('span');
        titleLbl.textContent = 'قواعد ACL';
        var countLbl = document.createElement('span');
        activeFwCounter = countLbl;
        meta.appendChild(titleLbl);
        meta.appendChild(countLbl);

        var grid = document.createElement('div');
        grid.className = 'pads';
        activePadEls = [];

        FW_RULES.forEach(function (rule, idx) {
          var pad = document.createElement('button');
          pad.type = 'button';
          pad.className = 'pad';
          pad.setAttribute('aria-pressed', rule.blocked ? 'true' : 'false');
          pad.setAttribute('aria-label', 'منفذ ' + rule.port + ' ' + rule.proto);

          var pNum = document.createElement('span');
          pNum.textContent = rule.port;
          var pProto = document.createElement('span');
          pProto.className = 'pad-proto';
          pProto.textContent = rule.proto;
          var pState = document.createElement('span');
          pState.className = 'pad-state';
          pState.textContent = rule.blocked ? 'محظور' : 'مسموح';

          pad.appendChild(pNum);
          pad.appendChild(pProto);
          pad.appendChild(pState);

          pad.addEventListener('click', function () {
            FW_RULES[idx].blocked = !FW_RULES[idx].blocked;
            var isBlk = FW_RULES[idx].blocked;
            pad.setAttribute('aria-pressed', isBlk ? 'true' : 'false');
            pState.textContent = isBlk ? 'محظور' : 'مسموح';
            syncFwCounter();
          });

          grid.appendChild(pad);
          activePadEls.push(pad);
        });

        fwWrap.appendChild(meta);
        fwWrap.appendChild(grid);
        syncFwCounter();
        cell.appendChild(fwWrap);
        return;
      }

      if (block.kind === 'play') {
        var scanBtn = document.createElement('button');
        scanBtn.type = 'button';
        scanBtn.className = 'pill';
        scanBtn.textContent = fwScanning ? 'إيقاف الفحص' : 'فحص الحزم';
        scanBtn.setAttribute('aria-pressed', fwScanning ? 'true' : 'false');
        scanBtn.addEventListener('click', function () {
          if (fwScanning) {
            stopFirewallScan();
          } else {
            startFirewallScan();
          }
        });
        activeScanBtn = scanBtn;
        cell.appendChild(scanBtn);
        return;
      }

      if (block.kind === 'subnet-viz') {
        var sigSvg = document.createElementNS(SVG_NS, 'svg');
        sigSvg.setAttribute('class', 'back-svg');
        sigSvg.setAttribute('role', 'img');
        sigSvg.setAttribute('aria-label', 'قناع الشبكة الفرعية 32 بت');
        drawSubnetMask(sigSvg, currentCidr);
        ctxRefs.subnetSvg = sigSvg;
        cell.appendChild(sigSvg);
        return;
      }

      if (block.kind === 'topology') {
        var tSvg = document.createElementNS(SVG_NS, 'svg');
        tSvg.setAttribute('class', 'back-svg');
        tSvg.setAttribute('viewBox', '0 0 320 96');
        tSvg.setAttribute('role', 'img');
        tSvg.setAttribute('aria-label', 'مخطط مسار الحزمة عبر الشبكة');

        var linkLine = document.createElementNS(SVG_NS, 'line');
        linkLine.setAttribute('x1', '42');
        linkLine.setAttribute('y1', '44');
        linkLine.setAttribute('x2', '278');
        linkLine.setAttribute('y2', '44');
        linkLine.setAttribute('stroke', 'currentColor');
        linkLine.setAttribute('stroke-width', '2');
        linkLine.setAttribute('stroke-dasharray', '4 4');
        tSvg.appendChild(linkLine);

        var nodes = [
          { x: 42,  label: 'Flutter' },
          { x: 120, label: 'CCNA' },
          { x: 200, label: 'Firewall' },
          { x: 278, label: 'Laravel' }
        ];

        nodes.forEach(function (n) {
          var box = document.createElementNS(SVG_NS, 'rect');
          box.setAttribute('x', String(n.x - 16));
          box.setAttribute('y', '28');
          box.setAttribute('width', '32');
          box.setAttribute('height', '32');
          box.setAttribute('fill', 'var(--tile-bg)');
          box.setAttribute('stroke', 'currentColor');
          box.setAttribute('stroke-width', '2.5');
          tSvg.appendChild(box);

          var txt = document.createElementNS(SVG_NS, 'text');
          txt.setAttribute('x', String(n.x));
          txt.setAttribute('y', '82');
          txt.setAttribute('text-anchor', 'middle');
          txt.setAttribute('fill', 'currentColor');
          txt.setAttribute('font-size', '11');
          txt.setAttribute('font-family', 'IBM Plex Mono, monospace');
          txt.setAttribute('font-weight', '600');
          txt.textContent = n.label;
          tSvg.appendChild(txt);
        });

        var pGrp = document.createElementNS(SVG_NS, 'g');
        pGrp.setAttribute('transform', 'translate(42 44)');
        drawPacketShape(pGrp, PACKET_MODES[packetModeIdx]);
        tSvg.appendChild(pGrp);
        activePacketGroup = pGrp;

        cell.appendChild(tSvg);
        return;
      }

      if (block.kind === 'send') {
        var jBtn = document.createElement('button');
        jBtn.type = 'button';
        jBtn.className = 'pill';
        jBtn.textContent = 'إرسال حزمة';
        jBtn.addEventListener('click', runPacketTrace);
        cell.appendChild(jBtn);
        return;
      }

      if (block.kind === 'modes') {
        var wrap = document.createElement('div');
        wrap.className = 'landings';
        wrap.setAttribute('role', 'group');
        wrap.setAttribute('aria-label', 'وضع التشفير');
        var buttons = [];
        PACKET_MODES.forEach(function (mode, mIdx) {
          var lb = document.createElement('button');
          lb.type = 'button';
          lb.className = 'landing-btn';
          lb.textContent = mode.label;
          lb.setAttribute('aria-pressed', packetModeIdx === mIdx ? 'true' : 'false');
          lb.addEventListener('click', function () {
            packetModeIdx = mIdx;
            buttons.forEach(function (other, idx) {
              other.setAttribute('aria-pressed', idx === mIdx ? 'true' : 'false');
            });
            runPacketTrace();
          });
          buttons.push(lb);
          wrap.appendChild(lb);
        });
        cell.appendChild(wrap);
        return;
      }
    }

    if (block.type === 'stepper') {
      var st = document.createElement('div');
      st.className = 'stepper';
      var val = document.createElement('div');
      val.className = 'stepper-val';
      val.setAttribute('aria-live', 'polite');

      var sub = document.createElement('div');
      sub.className = 'stepper-sub';

      var row = document.createElement('div');
      row.className = 'stepper-row';
      var dec = document.createElement('button');
      dec.type = 'button';
      dec.className = 'step-btn';
      dec.textContent = '−';
      var incBtn = document.createElement('button');
      incBtn.type = 'button';
      incBtn.className = 'step-btn';
      incBtn.textContent = '+';

      if (block.kind === 'rate') {
        dec.setAttribute('aria-label', 'تقليل سرعة الفحص');
        incBtn.setAttribute('aria-label', 'زيادة سرعة الفحص');
        sub.textContent = 'حزمة / دقيقة';
        function syncRate() {
          val.textContent = String(fwScanRate);
          dec.disabled = fwScanRate <= 60;
          incBtn.disabled = fwScanRate >= 240;
        }
        dec.addEventListener('click', function () {
          if (fwScanRate > 60) {
            fwScanRate = Math.max(60, fwScanRate - 20);
            syncRate();
          }
        });
        incBtn.addEventListener('click', function () {
          if (fwScanRate < 240) {
            fwScanRate = Math.min(240, fwScanRate + 20);
            syncRate();
          }
        });
        syncRate();
      } else {
        dec.setAttribute('aria-label', 'تقليل قناع CIDR');
        incBtn.setAttribute('aria-label', 'زيادة قناع CIDR');
        sub.textContent = 'بادئة الشبكة (CIDR)';
        function syncCidr() {
          val.textContent = '/' + currentCidr;
          dec.disabled = currentCidr <= 22;
          incBtn.disabled = currentCidr >= 30;
          if (ctxRefs.subnetSvg) {
            drawSubnetMask(ctxRefs.subnetSvg, currentCidr);
          }
          if (ctxRefs.subnetReadout) {
            renderSubnetReadout(ctxRefs.subnetReadout, currentCidr);
          }
        }
        dec.addEventListener('click', function () {
          if (currentCidr > 22) {
            currentCidr -= 1;
            syncCidr();
          }
        });
        incBtn.addEventListener('click', function () {
          if (currentCidr < 30) {
            currentCidr += 1;
            syncCidr();
          }
        });
        syncCidr();
      }

      row.appendChild(dec);
      row.appendChild(incBtn);
      st.appendChild(val);
      st.appendChild(sub);
      st.appendChild(row);
      cell.appendChild(st);
      return;
    }

    if (block.type === 'repos') {
      var username = validGithubUsername();
      var list = document.createElement('div');
      list.className = 'repo-list';

      function renderFallback() {
        list.textContent = '';
        var link = document.createElement('a');
        link.className = 'ext';
        link.href = 'https://github.com/' + encodeURIComponent(username);
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'github.com/' + username;
        list.appendChild(link);
      }

      renderFallback();
      cell.appendChild(list);

      abortGithub();
      if (typeof AbortController !== 'undefined') {
        githubAbort = new AbortController();
      }
      var signal = githubAbort ? githubAbort.signal : undefined;
      window.fetch(
        'https://api.github.com/users/' + encodeURIComponent(username) + '/repos?sort=updated&per_page=3',
        { signal: signal }
      )
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.json();
        })
        .then(function (repos) {
          if (!Array.isArray(repos) || repos.length === 0) return;
          if (!list.isConnected) return;
          list.textContent = '';
          repos.slice(0, 3).forEach(function (repo) {
            if (!repo || typeof repo.name !== 'string' || !repo.name) return;
            var aLink = document.createElement('a');
            aLink.className = 'ext';
            aLink.href =
              'https://github.com/' +
              encodeURIComponent(username) +
              '/' +
              encodeURIComponent(repo.name);
            aLink.target = '_blank';
            aLink.rel = 'noopener noreferrer';
            aLink.textContent = repo.name;
            list.appendChild(aLink);
          });
          if (!list.firstChild) renderFallback();
        })
        .catch(function () {});
      return;
    }

    if (block.type === 'field') {
      var label = document.createElement('label');
      label.className = 'field';
      var textSpan = document.createElement('span');
      textSpan.className = 'field-label';
      if (block.kind === 'email') {
        textSpan.textContent = 'بريدك الإلكتروني';
        var input = document.createElement('input');
        input.type = 'email';
        input.name = 'email';
        input.required = true;
        input.autocomplete = 'email';
        input.maxLength = 150;
        input.setAttribute('form', 'contact-form');
        input.value = draftEmail;
        input.addEventListener('input', function () {
          draftEmail = input.value;
        });
        ctxRefs.emailInput = input;
        label.appendChild(textSpan);
        label.appendChild(input);
      } else {
        textSpan.textContent = 'تفاصيل المشروع';
        var ta = document.createElement('textarea');
        ta.name = 'message';
        ta.required = true;
        ta.maxLength = 1500;
        ta.setAttribute('form', 'contact-form');
        ta.value = draftMessage;
        ta.addEventListener('input', function () {
          ta.setCustomValidity('');
          draftMessage = ta.value;
        });
        ctxRefs.messageInput = ta;
        label.appendChild(textSpan);
        label.appendChild(ta);
      }
      cell.appendChild(label);
      return;
    }

    if (block.type === 'submit') {
      var emailAddr = configuredEmail();
      var subBtn = document.createElement('button');
      subBtn.type = 'submit';
      subBtn.className = 'pill';
      subBtn.setAttribute('form', 'contact-form');
      subBtn.textContent = emailAddr ? 'إرسال بريد' : 'حفظ المسودة';
      cell.appendChild(subBtn);
      return;
    }

    if (block.type === 'status') {
      var stEl = document.createElement('div');
      stEl.className = 'status-text';
      stEl.setAttribute('aria-live', 'polite');
      var configured = configuredEmail();
      var initialMsg = configured
        ? 'تُفتح الرسالة في تطبيق البريد للمراجعة قبل الإرسال.'
        : 'وضع تجريبي: تُحفظ المسودة على جهازك كملف نصي.';
      stEl.textContent = draftStatus || initialMsg;
      ctxRefs.statusEl = stEl;
      cell.appendChild(stEl);
    }
  }

  function renderSubnetReadout(container, cidr) {
    var info = computeSubnet(cidr);
    container.textContent = '';

    var rows = [
      { k: 'القناع', v: info.mask },
      { k: 'الأجهزة المتاحة', v: String(info.usable) },
      { k: 'النطاق', v: info.sample }
    ];

    rows.forEach(function (item) {
      var row = document.createElement('div');
      row.className = 'subnet-row';
      var kEl = document.createElement('span');
      kEl.className = 'subnet-key';
      kEl.textContent = item.k;
      var vEl = document.createElement('span');
      vEl.className = 'subnet-val';
      vEl.textContent = item.v;
      row.appendChild(kEl);
      row.appendChild(vEl);
      container.appendChild(row);
    });
  }

  /* ---- Build the entire spread DOM ---- */
  function buildSpreadDOM(s, topicKey, openedByKey) {
    var portrait = isPortrait();
    currentLayoutMode = portrait ? 'portrait' : 'wide';
    var placement = getPlacement(s, portrait);
    var story = getStory(topicKey);
    var titleBlock = story.blocks[0];
    var titleText = titleBlock && titleBlock.text ? titleBlock.text : topicKey;

    spreadEl.innerHTML = '';
    spreadEl.setAttribute('data-cols', placement.cols);
    spreadEl.setAttribute('data-sheet', placement.sheet);
    spreadEl.setAttribute('aria-label', titleText);

    var ctxRefs = {};

    /* Semantic form element for contact topic */
    if (topicKey === 'hello') {
      var form = document.createElement('form');
      form.id = 'contact-form';
      form.style.position = 'absolute';
      form.style.width = '0';
      form.style.height = '0';
      form.style.overflow = 'hidden';
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var em = ctxRefs.emailInput;
        var ms = ctxRefs.messageInput;
        var st = ctxRefs.statusEl;
        if (!em || !ms) return;
        if (!em.checkValidity()) {
          em.reportValidity();
          em.focus();
          return;
        }
        if (ms.value.trim().length === 0) {
          ms.setCustomValidity('يرجى كتابة تفاصيل المشروع.');
          ms.reportValidity();
          ms.focus();
          return;
        }
        ms.setCustomValidity('');
        var body = ms.value + '\n\nللتواصل: ' + em.value;
        var addr = configuredEmail();
        if (addr && /^[^\s@?&]+@[^\s@?&]+$/.test(addr)) {
          var addrParts = addr.split('@');
          var mailto =
            'mailto:' +
            encodeURIComponent(addrParts[0]) +
            '@' +
            encodeURIComponent(addrParts[1]) +
            '?subject=' +
            encodeURIComponent('استفسار عن مشروع تقني') +
            '&body=' +
            encodeURIComponent(body);
          var link = document.createElement('a');
          link.href = mailto;
          link.style.display = 'none';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        } else {
          var blob = new Blob([body], { type: 'text/plain;charset=utf-8' });
          var url = URL.createObjectURL(blob);
          var dl = document.createElement('a');
          dl.href = url;
          dl.download = 'project-draft.txt';
          dl.style.display = 'none';
          document.body.appendChild(dl);
          dl.click();
          document.body.removeChild(dl);
          window.setTimeout(function () {
            URL.revokeObjectURL(url);
          }, 1000);
          draftStatus = 'تم حفظ المسودة على جهازك.';
          if (st) st.textContent = draftStatus;
        }
      });
      spreadEl.appendChild(form);
    }

    var backCells = new Array(13);
    var closeBtn = null;
    var blockCursor = 0;

    COL_GROUPS.forEach(function (indices, cIdx) {
      var col = document.createElement('div');
      col.className = 'col col-' + (cIdx + 1);
      indices.forEach(function (j) {
        var cell = document.createElement('div');
        cell.setAttribute('data-i', String(j));
        cell.setAttribute('data-area', AREAS[j]);

        if (j === s) {
          cell.className = 'back back--selected';
          closeBtn = document.createElement('button');
          closeBtn.type = 'button';
          closeBtn.className = 'pill' + (openedByKey ? ' is-key-focus' : '');
          closeBtn.setAttribute('aria-label', 'إغلاق والعودة إلى المعرض');
          var xSpan = document.createElement('span');
          xSpan.className = 'close-x';
          xSpan.setAttribute('aria-hidden', 'true');
          xSpan.textContent = '×';
          closeBtn.appendChild(xSpan);
          closeBtn.appendChild(document.createTextNode('إغلاق'));
          closeBtn.addEventListener('blur', function () {
            closeBtn.classList.remove('is-key-focus');
          });
          closeBtn.addEventListener('click', closeSpread);
          cell.appendChild(closeBtn);
        } else if (placement.reserved.has(j)) {
          cell.className = 'back back--blank';
          cell.setAttribute('aria-hidden', 'true');
        } else {
          var color = COLORS[(j + 2 * s) % 13];
          cell.className = 'back back--' + color;
          var block = story.blocks[blockCursor];
          blockCursor += 1;
          renderBlock(cell, block, ctxRefs);
        }

        col.appendChild(cell);
        backCells[j] = cell;
      });
      spreadEl.appendChild(col);
    });

    /* Reading sheet with transform-based RTL pagination */
    var sheet = document.createElement('article');
    sheet.className = 'sheet';
    sheet.setAttribute('aria-label', titleText);

    var inner = document.createElement('div');
    inner.className = 'sheet-inner';

    var frame = document.createElement('div');
    frame.className = 'prose-frame';

    var prose = document.createElement('div');
    prose.className = 'prose';
    story.article.forEach(function (para) {
      var p = document.createElement('p');
      var pipeIdx = para.indexOf('|');
      if (pipeIdx !== -1) {
        var strong = document.createElement('strong');
        strong.className = 'subhead';
        strong.textContent = para.slice(0, pipeIdx);
        p.appendChild(strong);
        p.appendChild(document.createTextNode(para.slice(pipeIdx + 1)));
      } else {
        p.textContent = para;
      }
      prose.appendChild(p);
    });

    frame.addEventListener(
      'wheel',
      function (e) {
        e.preventDefault();
      },
      { passive: false }
    );

    frame.appendChild(prose);

    var pager = document.createElement('div');
    pager.className = 'pager';
    pager.hidden = true;

    var backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'pager-btn';
    backBtn.textContent = 'السابق';

    var countEl = document.createElement('span');
    countEl.className = 'pager-count';
    countEl.setAttribute('aria-live', 'polite');
    countEl.textContent = '1 / 1';

    var nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'pager-btn';
    nextBtn.textContent = 'التالي';

    backBtn.addEventListener('click', function () {
      goPage(pageIndex - 1, backBtn, nextBtn);
    });
    nextBtn.addEventListener('click', function () {
      goPage(pageIndex + 1, nextBtn, backBtn);
    });

    pager.appendChild(backBtn);
    pager.appendChild(countEl);
    pager.appendChild(nextBtn);

    inner.appendChild(frame);
    inner.appendChild(pager);
    sheet.appendChild(inner);
    spreadEl.appendChild(sheet);

    return {
      backCells: backCells,
      sheet: sheet,
      closeBtn: closeBtn,
      prose: prose,
      frame: frame,
      pager: pager,
      backBtn: backBtn,
      nextBtn: nextBtn,
      countEl: countEl
    };
  }

  /* ---- Binary-search text fitting for Arabic titles & short fact cells ---- */
  function fitShortLabels() {
    var nodes = Array.prototype.slice.call(spreadEl.querySelectorAll('.fit-text'));
    if (!nodes.length) return;

    var items = [];
    for (var idx = 0; idx < nodes.length; idx++) {
      var el = nodes[idx];
      var parent = el.parentElement;
      if (!parent || parent.clientHeight === 0 || parent.clientWidth === 0) continue;
      items.push({
        el: el,
        lo: 10,
        hi: Math.min(110, parent.clientHeight * 0.56),
        maxH: parent.clientHeight * 0.88
      });
    }
    if (!items.length) return;

    for (var step = 0; step < 9; step++) {
      for (var w = 0; w < items.length; w++) {
        var mid = (items[w].lo + items[w].hi) / 2;
        items[w].mid = mid;
        items[w].el.style.fontSize = mid + 'px';
      }
      for (var r = 0; r < items.length; r++) {
        var it = items[r];
        var fits =
          it.el.scrollWidth <= it.el.clientWidth + 1 &&
          it.el.scrollHeight <= it.maxH;
        if (fits) {
          it.lo = it.mid;
        } else {
          it.hi = it.mid;
        }
      }
    }

    for (var f = 0; f < items.length; f++) {
      var finalSize = Math.floor(items[f].lo * 0.96 * 10) / 10;
      items[f].el.style.fontSize = finalSize + 'px';
    }
  }

  /* ---- Cross-browser RTL pagination measurement ---- */
  function applyPageTransform(prose, frame) {
    var stride = frame.clientWidth + COL_GAP;
    var shift = isRtl() ? pageIndex * stride : -pageIndex * stride;
    prose.style.transform = pageIndex === 0 ? 'translateX(0px)' : 'translateX(' + shift + 'px)';
  }

  function paginateArticle() {
    var frame = spreadEl.querySelector('.prose-frame');
    var prose = spreadEl.querySelector('.prose');
    var pager = spreadEl.querySelector('.pager');
    if (!frame || !prose || !pager) return;
    var backBtn = pager.children[0];
    var countEl = pager.children[1];
    var nextBtn = pager.children[2];

    prose.style.transition = 'none';
    prose.style.transform = 'translateX(0px)';
    pager.hidden = true;

    var cw = frame.clientWidth;
    if (cw <= 0) {
      pageCount = 1;
      pageIndex = 0;
      return;
    }

    var frameRect = frame.getBoundingClientRect();
    var paras = prose.querySelectorAll('p');
    var maxSpan = cw;
    var rtl = isRtl();

    for (var i = 0; i < paras.length; i++) {
      var pr = paras[i].getBoundingClientRect();
      var span = rtl ? frameRect.right - pr.left : pr.right - frameRect.left;
      if (span > maxSpan) maxSpan = span;
    }

    if (prose.scrollWidth > maxSpan) {
      maxSpan = prose.scrollWidth;
    }

    pageCount = Math.max(1, Math.round((maxSpan + COL_GAP) / (cw + COL_GAP)));
    if (maxSpan <= cw + 6) {
      pageCount = 1;
    }

    if (pageCount <= 1) {
      pager.hidden = true;
      pageIndex = 0;
      prose.style.transform = 'translateX(0px)';
      return;
    }

    pager.hidden = false;
    pageIndex = Math.max(0, Math.min(pageIndex, pageCount - 1));
    applyPageTransform(prose, frame);
    countEl.textContent = (pageIndex + 1) + ' / ' + pageCount;
    backBtn.disabled = pageIndex === 0;
    nextBtn.disabled = pageIndex >= pageCount - 1;

    window.requestAnimationFrame(function () {
      prose.style.transition = '';
    });
  }

  function goPage(nextIdx, pressedBtn, otherBtn) {
    var frame = spreadEl.querySelector('.prose-frame');
    var prose = spreadEl.querySelector('.prose');
    var pager = spreadEl.querySelector('.pager');
    if (!frame || !prose || !pager || pager.hidden) return;
    var clamped = Math.max(0, Math.min(nextIdx, pageCount - 1));
    if (clamped === pageIndex) return;
    pageIndex = clamped;
    applyPageTransform(prose, frame);
    var backBtn = pager.children[0];
    var countEl = pager.children[1];
    var nextBtn = pager.children[2];
    countEl.textContent = (pageIndex + 1) + ' / ' + pageCount;
    backBtn.disabled = pageIndex === 0;
    nextBtn.disabled = pageIndex >= pageCount - 1;
    if (pressedBtn && pressedBtn.disabled && otherBtn) {
      otherBtn.focus({ preventScroll: true });
    }
  }

  /* ---- Open spread from home ---- */
  function openSpread(s, topicKey, openedByKey) {
    if (isTransitioning || selectedIndex !== null) return;
    if (introCleanup) introCleanup();

    selectedIndex = s;
    currentTopic = topicKey;
    pageIndex = 0;
    draftStatus = '';

    var vw = window.innerWidth || 1;
    var vh = window.innerHeight || 1;
    var rects = homeTiles.map(function (t) {
      return t.getBoundingClientRect();
    });

    wallEl.inert = true;
    wallEl.setAttribute('aria-hidden', 'true');

    var built = buildSpreadDOM(s, topicKey, openedByKey);
    spreadEl.hidden = false;

    fitShortLabels();
    paginateArticle();

    if (built.closeBtn) {
      built.closeBtn.focus({ preventScroll: true });
    }

    if (prefersReducedMotion()) {
      wallEl.classList.add('wall--covered');
      return;
    }

    isTransitioning = true;
    var xs = rects[s].left;
    var ys = rects[s].top;
    var anims = [];

    for (var i = 0; i < 13; i++) {
      var delay = 290 * Math.hypot((rects[i].left - xs) / vw, (rects[i].top - ys) / vh);
      var dir = i < s ? 1 : -1;
      var outAnim = homeTiles[i].animate(
        [
          { transform: 'perspective(1100px) rotateY(0deg)' },
          { transform: 'perspective(1100px) rotateY(' + (dir * 90) + 'deg)' }
        ],
        { delay: delay, duration: 185, easing: 'ease-in', fill: 'both' }
      );
      var inAnim = built.backCells[i].animate(
        [
          { transform: 'perspective(1100px) rotateY(' + (-dir * 90) + 'deg)' },
          { transform: 'perspective(1100px) rotateY(0deg)' }
        ],
        {
          delay: delay + 185,
          duration: 270,
          easing: 'cubic-bezier(0.16, 0.72, 0.32, 1)',
          fill: 'backwards'
        }
      );
      anims.push(outAnim, inAnim);
    }

    var sheetAnim = built.sheet.animate(
      [{ opacity: 0 }, { opacity: 1 }],
      { delay: 380, duration: 270, easing: 'ease-out', fill: 'backwards' }
    );
    anims.push(sheetAnim);

    Promise.all(
      anims.map(function (a) {
        return a.finished.catch(function () {});
      })
    ).then(function () {
      wallEl.classList.add('wall--covered');
      anims.forEach(function (a) {
        try { a.cancel(); } catch (e) {}
      });
      isTransitioning = false;
    });
  }

  /* ---- Switch topic inside open spread ---- */
  function switchTopic(nextTopic) {
    if (isTransitioning || selectedIndex === null) return;
    teardownDemos();
    currentTopic = nextTopic;
    pageIndex = 0;
    draftStatus = '';

    var built = buildSpreadDOM(selectedIndex, nextTopic, false);
    fitShortLabels();
    paginateArticle();

    if (built.closeBtn) {
      built.closeBtn.focus({ preventScroll: true });
    }

    if (prefersReducedMotion()) return;

    isTransitioning = true;
    var anims = [];
    anims.push(
      built.sheet.animate(
        [{ opacity: 0 }, { opacity: 1 }],
        { duration: 300, easing: 'ease-out', fill: 'backwards' }
      )
    );

    var staggerIdx = 0;
    for (var i = 0; i < 13; i++) {
      if (i === selectedIndex) continue;
      anims.push(
        built.backCells[i].animate(
          [
            { transform: 'perspective(1000px) rotateX(85deg)' },
            { transform: 'perspective(1000px) rotateX(0deg)' }
          ],
          {
            delay: staggerIdx * 12,
            duration: 340,
            easing: 'ease-out',
            fill: 'backwards'
          }
        )
      );
      staggerIdx += 1;
    }

    Promise.all(
      anims.map(function (a) {
        return a.finished.catch(function () {});
      })
    ).then(function () {
      anims.forEach(function (a) {
        try { a.cancel(); } catch (e) {}
      });
      isTransitioning = false;
    });
  }

  /* ---- Close spread back to home poster ---- */
  function closeSpread() {
    if (isTransitioning || selectedIndex === null) return;
    teardownDemos();

    var s = selectedIndex;
    wallEl.classList.remove('wall--covered');

    function finishClose() {
      spreadEl.hidden = true;
      spreadEl.innerHTML = '';
      spreadEl.removeAttribute('data-cols');
      spreadEl.removeAttribute('data-sheet');
      spreadEl.removeAttribute('aria-label');
      homeTiles.forEach(function (t) {
        t.style.transform = '';
      });
      wallEl.inert = false;
      wallEl.removeAttribute('aria-hidden');
      selectedIndex = null;
      currentTopic = null;
      currentLayoutMode = null;
      isTransitioning = false;
      if (homeTiles[s]) {
        homeTiles[s].focus({ preventScroll: true });
      }
    }

    if (prefersReducedMotion()) {
      finishClose();
      return;
    }

    isTransitioning = true;
    var vw = window.innerWidth || 1;
    var vh = window.innerHeight || 1;
    var rects = homeTiles.map(function (t) {
      return t.getBoundingClientRect();
    });
    var xs = rects[s].left;
    var ys = rects[s].top;

    var backCells = new Array(13);
    spreadEl.querySelectorAll('.back').forEach(function (el) {
      var idx = parseInt(el.getAttribute('data-i'), 10);
      backCells[idx] = el;
    });
    var sheet = spreadEl.querySelector('.sheet');
    var anims = [];

    if (sheet) {
      anims.push(
        sheet.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 115,
          easing: 'ease-out',
          fill: 'forwards'
        })
      );
    }

    for (var i = 0; i < 13; i++) {
      var delay = 290 * Math.hypot((rects[i].left - xs) / vw, (rects[i].top - ys) / vh);
      var dir = i < s ? -1 : 1;
      if (backCells[i]) {
        anims.push(
          backCells[i].animate(
            [
              { transform: 'perspective(1100px) rotateY(0deg)' },
              { transform: 'perspective(1100px) rotateY(' + (dir * 90) + 'deg)' }
            ],
            { delay: delay, duration: 185, easing: 'ease-in', fill: 'both' }
          )
        );
      }
      anims.push(
        homeTiles[i].animate(
          [
            { transform: 'perspective(1100px) rotateY(' + (-dir * 90) + 'deg)' },
            { transform: 'perspective(1100px) rotateY(0deg)' }
          ],
          {
            delay: delay + 185,
            duration: 270,
            easing: 'cubic-bezier(0.16, 0.72, 0.32, 1)',
            fill: 'backwards'
          }
        )
      );
    }

    Promise.all(
      anims.map(function (a) {
        return a.finished.catch(function () {});
      })
    ).then(function () {
      anims.forEach(function (a) {
        try { a.cancel(); } catch (e) {}
      });
      finishClose();
    });
  }

  /* ---- Resize & orientation handling ---- */
  var resizeRaf = null;
  function handleResize() {
    if (selectedIndex === null) return;
    if (resizeRaf !== null) window.cancelAnimationFrame(resizeRaf);
    resizeRaf = window.requestAnimationFrame(function () {
      resizeRaf = null;
      if (selectedIndex === null) return;
      var nextMode = isPortrait() ? 'portrait' : 'wide';
      if (nextMode !== currentLayoutMode) {
        var wasFocusedField = null;
        if (document.activeElement && document.activeElement.name) {
          wasFocusedField = document.activeElement.name;
        }
        var wasScanning = fwScanning;
        if (wasScanning) stopFirewallScan();
        stopPacketAnim();
        abortGithub();
        buildSpreadDOM(selectedIndex, currentTopic, false);
        if (wasScanning) startFirewallScan();
        if (wasFocusedField) {
          var fieldEl = spreadEl.querySelector('[name="' + wasFocusedField + '"]');
          if (fieldEl) fieldEl.focus({ preventScroll: true });
        }
      }
      fitShortLabels();
      paginateArticle();
    });
  }

  /* ---- Keyboard navigation inside open spread (RTL aware) ---- */
  function handleKeydown(e) {
    if (selectedIndex === null || isTransitioning) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeSpread();
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    var active = document.activeElement;
    if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA')) return;

    if (isRtl()) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPage(pageIndex + 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goPage(pageIndex - 1);
      }
    } else {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goPage(pageIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPage(pageIndex - 1);
      }
    }
  }

  /* ---- Init ---- */
  function init() {
    wallEl = document.getElementById('wall');
    spreadEl = document.getElementById('spread');
    if (!wallEl || !spreadEl || !data) return;

    homeTiles = Array.prototype.slice.call(wallEl.querySelectorAll('.tile'));
    homeTiles.sort(function (a, b) {
      return parseInt(a.getAttribute('data-i'), 10) - parseInt(b.getAttribute('data-i'), 10);
    });

    syncProfileToHome();

    var homeSubnet = document.getElementById('home-subnet-svg');
    if (homeSubnet) {
      drawSubnetMask(homeSubnet, 24);
    }

    startClock();

    homeTiles.forEach(function (tile) {
      tile.addEventListener('click', function (e) {
        var idx = parseInt(tile.getAttribute('data-i'), 10);
        var topic = tile.getAttribute('data-topic');
        var openedByKey = e.detail === 0;
        openSpread(idx, topic, openedByKey);
      });
    });

    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeydown);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        if (selectedIndex !== null) {
          fitShortLabels();
          paginateArticle();
        }
      });
    }

    runIntroIfFresh();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
