// CURSOR
    const cursor = document.getElementById('cursor');
    document.addEventListener('mousemove', e => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });

    // PARTICLES
    for (let i = 0; i < 35; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const col = Math.random() > 0.5 ? '#ff2d78' : '#0ab4d8';
      p.style.cssText = `left:${Math.random() * 100}vw;bottom:0;background:${col};box-shadow:0 0 5px ${col};animation-duration:${7 + Math.random() * 12}s;animation-delay:${Math.random() * 10}s;--drift:${(Math.random() - .5) * 120}px;`;
      document.body.appendChild(p);
    }

    // MATRIX
    const canvas = document.getElementById('matrix');
    const mc = canvas.getContext('2d');
    let matOn = false, matRAF;

    function startMatrix() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const cols = Math.floor(canvas.width / 16);
      const drops = Array(cols).fill(1);
      /* GANTI KARAKTER MATRIX DI BAWAH INI (HURUF YANG JATUH) */
      const chars = 'KATAKUNCIANDAアイウエオカキ0123456789ABCDEF#@%&*!?';
      matOn = true;
      function draw() {
        if (!matOn) return;
        mc.fillStyle = 'rgba(4,8,13,0.055)';
        mc.fillRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < drops.length; i++) {
          mc.fillStyle = Math.random() < 0.08 ? '#ff2d78' : '#0ab4d8';
          mc.font = '14px "Share Tech Mono",monospace';
          mc.fillText(chars[Math.floor(Math.random() * chars.length)], i * 16, drops[i] * 16);
          if (drops[i] * 16 > canvas.height && Math.random() > 0.975) drops[i] = 0;
          drops[i]++;
        }
        matRAF = requestAnimationFrame(draw);
      }
      draw();
    }
    function stopMatrix() {
      matOn = false;
      cancelAnimationFrame(matRAF);
      mc.clearRect(0, 0, canvas.width, canvas.height);
    }

    // DECRYPT
    function decrypt(el, text, ms, cb) {
      const pool = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@%&*!?';
      let f = 0;
      const total = ms / 16;
      const iv = setInterval(() => {
        let out = '';
        for (let i = 0; i < text.length; i++) {
          if (text[i] === ' ') { out += ' '; continue; }
          out += f > (i / text.length) * total ? text[i] : pool[Math.floor(Math.random() * pool.length)];
        }
        el.textContent = out;
        if (++f > total) { clearInterval(iv); el.textContent = text; cb && cb(); }
      }, 16);
    }

    // SHOW SCREEN
    function show(id) {
      document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
      document.getElementById(id)?.classList.add('active');
    }

    // FLASH
    function flash(cb, col = 'white', hold = 80) {
      const f = document.getElementById('flash');
      f.style.background = col;
      f.style.transition = 'none';
      f.style.opacity = '1';
      setTimeout(() => {
        f.style.transition = 'opacity 0.55s ease';
        f.style.opacity = '0';
        cb && cb();
      }, hold);
    }

    // SHOCKWAVE
    function fireShock(id, delay = 0) {
      setTimeout(() => {
        const el = document.getElementById(id);
        el.style.animation = 'none';
        el.offsetWidth;
        el.style.animation = 'swExpand 0.85s cubic-bezier(0.2,0.6,0.4,1) forwards';
      }, delay);
    }

    // SHAKE
    function shake(ms = 550) {
      document.body.style.animation = 'none';
      document.body.offsetWidth;
      document.body.style.animation = `screenShake ${ms}ms ease`;
      setTimeout(() => { document.body.style.animation = ''; }, ms);
    }

    // BG LINES for himaster screen
    function spawnBgLines() {
      const c = document.getElementById('bgLines');
      c.innerHTML = '';
      [12, 28, 44, 56, 72, 88].forEach((t, i) => {
        const l = document.createElement('div');
        l.className = 'h-line';
        l.style.cssText = `top:${t}%;animation:streakReveal 0.4s ${i * 0.07}s ease forwards;`;
        c.appendChild(l);
      });
    }

    // BG STREAKS for final screen
    function spawnStreaks() {
      const c = document.getElementById('finalStreaks');
      c.innerHTML = '';
      [8, 20, 33, 47, 60, 73, 87].forEach((t, i) => {
        const s = document.createElement('div');
        s.className = 'streak';
        s.style.cssText = `top:${t}%;animation-delay:${i * 0.05}s;`;
        c.appendChild(s);
      });
    }

    // HOLD BUTTON
    const holdBtn = document.getElementById('holdBtn');
    const btnFill = document.getElementById('btnFill');
    let hIv, hProg = 0, holding = false;

    const introLogo = document.querySelector('.intro-logo');

    function startHold() {
      if (holding) return;
      holding = true;
      holdBtn.style.animation = 'none';
      holdBtn.style.background = '#ff1a6e';

      // Logo starts beating
      introLogo.classList.add('holding');

      hIv = setInterval(() => {
        hProg += 100 / (3000 / 50);
        const p = Math.min(hProg, 100) / 100;
        btnFill.style.transform = `scaleX(${p})`;

        // Logo grows progressively as progress increases: 1x → 1.6x
        const scale = 1 + p * 0.6;
        introLogo.style.setProperty('--logo-scale', scale);

        if (hProg >= 100) {
          clearInterval(hIv);
          hProg = 0; holding = false;
          launch();
        }
      }, 50);
    }

    function cancelHold() {
      if (!holding) return;
      holding = false;
      clearInterval(hIv);
      hProg = 0;
      btnFill.style.transition = 'transform 0.4s ease';
      btnFill.style.transform = 'scaleX(0)';
      setTimeout(() => { btnFill.style.transition = ''; }, 400);
      holdBtn.style.background = '';
      holdBtn.style.animation = '';
      // Logo returns to normal
      introLogo.classList.remove('holding');
      introLogo.style.removeProperty('--logo-scale');
    }

    holdBtn.addEventListener('mousedown', startHold);
    holdBtn.addEventListener('touchstart', e => { e.preventDefault(); startHold(); });
    holdBtn.addEventListener('mouseup', cancelHold);
    holdBtn.addEventListener('mouseleave', cancelHold);
    holdBtn.addEventListener('touchend', cancelHold);

    // ── MAIN SEQUENCE ──
    function launch() {
      flash(() => { show('s-anim'); runSeq(); });
    }

    function runSeq() {
      const r1 = document.getElementById('ring1');
      const r2 = document.getElementById('ring2');
      const r3 = document.getElementById('ring3');
      const sw = document.getElementById('sweep');
      const dt = document.getElementById('dText');

      // Matrix on
      canvas.style.opacity = '0';
      startMatrix();
      setTimeout(() => { canvas.style.opacity = '0.65'; }, 150);

      // T+0.8: rings
      setTimeout(() => {
        [r1, r2, r3].forEach((r, i) => {
          setTimeout(() => {
            r.style.transition = 'all 1.4s cubic-bezier(0.15,0,0.35,1)';
            r.style.opacity = i === 2 ? '0.35' : '1';
            r.style.transform = 'translate(-50%,-50%) scale(1)';
          }, i * 200);
        });
      }, 800);

      // T+2.2: sweep
      setTimeout(() => {
        sw.style.opacity = '1';
        sw.style.transition = 'top 1.8s linear';
        sw.style.top = '100vh';
      }, 2200);

      // T+3.2: decrypt
      setTimeout(() => {
        dt.style.opacity = '1';
        /* GANTI TEKS EFEK HACKER/DECRYPT DI BAWAH INI */
        decrypt(dt, '[TEKS DECRYPT ANDA]', 2000);
      }, 3200);

      // T+6: HIMASTER — double flash
      setTimeout(() => {
        stopMatrix();
        canvas.style.opacity = '0';

        const f = document.getElementById('flash');
        // Flash 1 — pink
        f.style.transition = 'none'; f.style.background = '#ff2d78'; f.style.opacity = '0.8';
        setTimeout(() => { f.style.transition = 'opacity 0.08s'; f.style.opacity = '0'; }, 60);
        // Flash 2 — white
        setTimeout(() => {
          f.style.transition = 'none'; f.style.background = 'white'; f.style.opacity = '1';
          setTimeout(() => {
            f.style.transition = 'opacity 0.5s ease'; f.style.opacity = '0';
            show('s-himaster');
            spawnBgLines();
            setTimeout(() => {
              document.getElementById('hmWord').classList.add('slam');
              fireShock('sw1', 0);
              fireShock('sw2', 130);
              shake(600);
            }, 60);
          }, 70);
        }, 130);
      }, 6000);

      // T+9: WE ARE — triple impact
      setTimeout(() => {
        const f = document.getElementById('flash');
        f.style.transition = 'none'; f.style.background = '#ff2d78'; f.style.opacity = '0.7';
        setTimeout(() => { f.style.transition = 'opacity 0.07s'; f.style.opacity = '0'; }, 55);
        setTimeout(() => {
          f.style.transition = 'none'; f.style.background = 'white'; f.style.opacity = '1';
          setTimeout(() => {
            f.style.transition = 'opacity 0.55s'; f.style.opacity = '0';
            show('s-weare');
            setTimeout(() => {
              document.getElementById('wl1').classList.add('in');
              setTimeout(() => {
                document.getElementById('wl2').classList.add('in');
                fireShock('sw1', 0);
                fireShock('sw2', 160);
                shake(550);
              }, 180);
              setTimeout(() => { document.getElementById('wl3').classList.add('in'); }, 520);
            }, 50);
          }, 65);
        }, 110);
      }, 8000);

      // T+12.5: welcome
      setTimeout(() => {
        flash(() => { show('s-welcome'); animWelcome(); });
      }, 12000);

      // T+17.5: final — PUNCH
      setTimeout(() => { animFinal(); }, 23000);
    }

    function animWelcome() {
      const el = document.getElementById('s-welcome');
      Array.from(el.children).forEach((c, i) => {
        c.style.opacity = '0';
        c.style.transform = 'translateY(28px)';
        c.style.transition = `opacity 0.65s ${i * 0.12}s, transform 0.65s ${i * 0.12}s`;
        setTimeout(() => { c.style.opacity = '1'; c.style.transform = 'translateY(0)'; }, 40);
      });
    }

    function animFinal() {
      const f = document.getElementById('flash');

      // Sequence: pink → off → white → off → white (sustained)
      f.style.transition = 'none'; f.style.background = '#ff2d78'; f.style.opacity = '0.75';
      setTimeout(() => { f.style.transition = 'opacity 0.08s'; f.style.opacity = '0'; }, 60);

      setTimeout(() => {
        f.style.transition = 'none'; f.style.background = 'white'; f.style.opacity = '1';
      }, 140);
      setTimeout(() => { f.style.transition = 'opacity 0.09s'; f.style.opacity = '0'; }, 200);

      setTimeout(() => {
        f.style.transition = 'none'; f.style.background = 'white'; f.style.opacity = '0.9';
      }, 270);
      setTimeout(() => {
        f.style.transition = 'opacity 0.85s ease'; f.style.opacity = '0';
        show('s-final');

        // Burst + streaks
        document.getElementById('finalBurst').classList.add('fire');
        spawnStreaks();

        // Shocks
        fireShock('sw1', 40);
        fireShock('sw2', 200);
        shake(750);

        // Content punches in
        setTimeout(() => {
          document.getElementById('finalContent').classList.add('punch');
        }, 160);
      }, 330);
    }

    window.addEventListener('resize', () => {
      if (matOn) { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    });