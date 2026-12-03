// Reconstructed from your published prototype; editable React source.
export let SOUND_MOODS = {
  calm: {
    label: "Calm",
    chord: [110, 164.81, 277.18],
    bell: [440, 554.37, 659.25, 830.61],
  },
  warm: {
    label: "Warm",
    chord: [146.83, 220, 369.99],
    bell: [392, 493.88, 587.33, 783.99],
  },
  night: {
    label: "Night",
    chord: [130.81, 196, 311.13],
    bell: [349.23, 466.16, 523.25, 698.46],
  },
  bright: {
    label: "Bright",
    chord: [196, 293.66, 493.88],
    bell: [587.33, 739.99, 880, 1174.66],
  },
};
export let audio = new (class {
  ctx = null;
  master;
  amb;
  sfxBus;
  noiseBuf = null;
  pad = [];
  bellTimer = null;
  sources = new Map();
  volume = 0.7;
  muted = false;
  mood = "calm";
  trackStops = 0;
  start() {
    if (this.ctx) {
      "suspended" === this.ctx.state && this.ctx.resume();
      return this.ctx;
    }
    try {
      let e = new AudioContext();
      this.ctx = e;
      this.master = e.createGain();
      this.master.gain.value = this.muted ? 0 : this.volume;
      this.master.connect(e.destination);
      this.sfxBus = e.createGain();
      this.sfxBus.gain.value = 0.9;
      this.sfxBus.connect(this.master);
      this.amb = e.createGain();
      this.amb.gain.value = 0;
      this.amb.connect(this.master);
      let t = e.createBuffer(1, e.sampleRate, e.sampleRate),
        i = t.getChannelData(0);
      for (let e = 0; e < i.length; e++) i[e] = 2 * Math.random() - 1;
      for (let e of ((this.noiseBuf = t),
      this.buildAmbient(),
      this.sources.keys()))
        this.spawnSource(e);
      return e;
    } catch {
      return null;
    }
  }
  get bus() {
    return this.sfxBus;
  }
  get noise() {
    return this.noiseBuf;
  }
  get context() {
    return this.ctx;
  }
  buildAmbient() {
    let e = this.ctx,
      t = e.createBiquadFilter();
    t.type = "lowpass";
    t.frequency.value = 700;
    let i = e.createOscillator(),
      n = e.createGain();
    i.frequency.value = 0.07;
    n.gain.value = 260;
    i.connect(n).connect(t.frequency);
    i.start();
    t.connect(this.amb);
    this.pad = SOUND_MOODS[this.mood].chord.map((i, n) => {
      let r = e.createOscillator();
      r.type = 1 === n ? "triangle" : "sine";
      r.frequency.value = i;
      r.detune.value = (n - 1) * 6;
      let a = e.createGain();
      a.gain.value = 0.16;
      r.connect(a).connect(t);
      r.start();
      return r;
    });
    this.amb.gain.setTargetAtTime(0.5, e.currentTime, 2.5);
    this.bellTimer = setInterval(() => {
      if (!this.ctx || this.muted || 0.45 > Math.random()) return;
      let e = SOUND_MOODS[this.mood].bell;
      this.tone(
        this.ctx.currentTime,
        2.4,
        e[Math.floor(Math.random() * e.length)],
        1e-4,
        0.018,
        "sine",
        this.amb,
      );
    }, 3800);
  }
  setVolume(e) {
    this.volume = e;
    this.ctx &&
      this.master.gain.setTargetAtTime(
        this.muted ? 0 : e,
        this.ctx.currentTime,
        0.05,
      );
  }
  setMuted(e) {
    this.muted = e;
    this.ctx &&
      this.master.gain.setTargetAtTime(
        e ? 0 : this.volume,
        this.ctx.currentTime,
        0.05,
      );
  }
  setMood(e) {
    this.mood = e;
    this.ctx &&
      SOUND_MOODS[e].chord.forEach((e, t) =>
        this.pad[t]?.frequency.setTargetAtTime(e, this.ctx.currentTime, 1.4),
      );
  }
  burst(e, t, i, n, r, a = "bandpass", s) {
    let o = this.ctx;
    if (!o || !this.noiseBuf) return;
    let l = o.createBufferSource();
    l.buffer = this.noiseBuf;
    l.playbackRate.value = 0.8 + 0.4 * Math.random();
    let c = o.createBiquadFilter();
    c.type = a;
    c.frequency.value = i;
    c.Q.value = n;
    let h = o.createGain();
    h.gain.setValueAtTime(1e-4, e);
    h.gain.exponentialRampToValueAtTime(Math.max(r, 2e-4), e + 0.004);
    h.gain.exponentialRampToValueAtTime(1e-4, e + t);
    l.connect(c)
      .connect(h)
      .connect(s ?? this.sfxBus);
    l.start(e, 0.5 * Math.random(), t + 0.05);
  }
  tone(e, t, i, n, r, a = "sine", s) {
    let o = this.ctx;
    if (!o) return;
    let l = o.createOscillator();
    l.type = a;
    l.frequency.setValueAtTime(i, e);
    n > 1 && l.frequency.exponentialRampToValueAtTime(n, e + t);
    let c = o.createGain();
    c.gain.setValueAtTime(1e-4, e);
    c.gain.exponentialRampToValueAtTime(
      Math.max(r, 2e-4),
      e + Math.min(0.02, t / 3),
    );
    c.gain.exponentialRampToValueAtTime(1e-4, e + t);
    l.connect(c).connect(s ?? this.sfxBus);
    l.start(e);
    l.stop(e + t + 0.05);
  }
  note(e, t = 0.045) {
    let i = this.start();
    if (!i) return;
    let n = Math.max(0, Math.floor(e)),
      r =
        261.63 * 2 ** (([0, 2, 4, 7, 9][n % 5] + 12 * Math.floor(n / 5)) / 12),
      a = i.currentTime;
    this.tone(a, 0.9, r, 0, t, "sine");
    this.tone(a, 0.4, 2 * r, 0, 0.3 * t, "triangle");
  }
  footstep() {
    let e = this.start();
    if (!e) return;
    let t = e.currentTime;
    this.burst(t, 0.09, 260 + 90 * Math.random(), 0.8, 0.07, "lowpass");
    this.tone(t, 0.08, 90 + 20 * Math.random(), 50, 0.05);
  }
  sfx(e, t = 1) {
    let i = this.start();
    if (!i) return;
    let n = i.currentTime,
      r = Math.min(1.5, Math.max(0.2, t));
    switch (e) {
      case "paper":
        this.burst(n, 0.18, 3200, 0.7, 0.06 * r);
        break;
      case "click":
        this.burst(n, 0.03, 2600, 3, 0.05);
        this.tone(n, 0.05, 700, 400, 0.03);
        break;
      case "thread":
        this.burst(n, 0.22, 5200, 2, 0.04 * r);
        break;
      case "clay":
        this.burst(n, 0.16, 380, 1.2, 0.1 * r, "lowpass");
        this.tone(n, 0.12, 150, 70, 0.06);
        break;
      case "ceramic":
        this.tone(
          n,
          0.35,
          1480 + 400 * Math.random(),
          1200,
          0.07 * r,
          "triangle",
        );
        this.burst(n, 0.06, 4800, 5, 0.1 * r);
        break;
      case "throw":
        this.burst(n, 0.3, 700, 0.6, 0.06, "bandpass");
        break;
      case "shatter":
        for (let e = 0; e < 9; e++)
          this.burst(
            n + 0.022 * e + 0.02 * Math.random(),
            0.1,
            3e3 + 4500 * Math.random(),
            6,
            0.1 * r,
          );
        this.tone(n, 0.5, 1800, 600, 0.05, "triangle");
        break;
      case "fire":
        for (let e = 0; e < 18; e++)
          this.burst(
            n + 0.05 * e + 0.04 * Math.random(),
            0.05,
            1800 + 2600 * Math.random(),
            2,
            0.045 * r,
          );
        break;
      case "ember":
        this.burst(n, 0.03, 4800, 6, 0.03);
        break;
      case "tear":
        this.burst(n, 0.7, 2600, 0.5, 0.09 * r, "highpass");
        this.burst(n + 0.1, 0.45, 1200, 0.8, 0.06 * r);
        break;
      case "drip":
        this.tone(n, 0.18, 900 + 300 * Math.random(), 220, 0.05);
        break;
      case "door":
        this.tone(n, 0.6, 70, 40, 0.18);
        this.burst(n, 0.3, 300, 0.7, 0.1, "lowpass");
        break;
      case "whoosh":
        this.burst(n, 0.9, 900, 0.6, 0.09 * r, "bandpass");
        break;
      case "thud":
        this.tone(n, 0.3, 120, 45, 0.18 * r);
        this.burst(n, 0.12, 200, 0.8, 0.08, "lowpass");
        break;
      case "cdIn":
        this.tone(n, 0.25, 320, 180, 0.07);
        this.burst(n, 0.4, 1200, 1.5, 0.05);
        this.burst(n + 0.38, 0.05, 3e3, 4, 0.08);
        break;
      case "cdOut":
        this.burst(n, 0.35, 1400, 1.2, 0.05);
        this.tone(n + 0.3, 0.2, 520, 880, 0.05);
        break;
      case "laser":
        this.tone(n, 0.5, 600, 1400, 0.025, "sawtooth");
        break;
      case "chime":
        [523.25, 659.25, 783.99].forEach((e, t) =>
          this.tone(n + 0.12 * t, 1.6, e, 0, 0.05),
        );
    }
  }
  burnLoop() {
    let e = this.start();
    if (!e) return () => {};
    let t = e.createOscillator();
    t.type = "sawtooth";
    t.frequency.setValueAtTime(70, e.currentTime);
    t.frequency.exponentialRampToValueAtTime(260, e.currentTime + 3);
    let i = e.createBiquadFilter();
    i.type = "lowpass";
    i.frequency.value = 520;
    let n = e.createGain();
    n.gain.setValueAtTime(1e-4, e.currentTime);
    n.gain.exponentialRampToValueAtTime(0.035, e.currentTime + 0.4);
    t.connect(i).connect(n).connect(this.sfxBus);
    t.start();
    let r = setInterval(
      () => this.burst(e.currentTime, 0.02, 3800, 5, 0.03),
      140,
    );
    return () => {
      clearInterval(r);
      n.gain.setTargetAtTime(1e-4, e.currentTime, 0.12);
      t.stop(e.currentTime + 0.6);
    };
  }
  listener(e, t, i, n) {
    let r = this.ctx;
    if (!r) return;
    let a = r.listener;
    a.positionX &&
      ((a.positionX.value = e),
      (a.positionY.value = t),
      (a.positionZ.value = i),
      (a.forwardX.value = -Math.sin(n)),
      (a.forwardY.value = 0),
      (a.forwardZ.value = -Math.cos(n)),
      (a.upX.value = 0),
      (a.upY.value = 1),
      (a.upZ.value = 0));
  }
  spawnSource(e) {
    let t = this.ctx,
      i = this.sources.get(e);
    if (!t || !i || i.nodes) return;
    let n = t.createOscillator();
    n.type = "sine";
    n.frequency.value = i.freq;
    let r = t.createPanner();
    r.panningModel = "HRTF";
    r.distanceModel = "inverse";
    r.refDistance = 1.2;
    r.rolloffFactor = 2.1;
    r.positionX.value = i.x;
    r.positionY.value = i.y;
    r.positionZ.value = i.z;
    let a = t.createGain();
    a.gain.value = 0.09;
    n.connect(a).connect(r).connect(this.master);
    n.start();
    i.nodes = {
      osc: n,
      panner: r,
      gain: a,
    };
  }
  addSource(e, t, i, n, r) {
    this.sources.has(e) ||
      (this.sources.set(e, {
        x: t,
        y: i,
        z: n,
        freq: r,
      }),
      this.spawnSource(e));
  }
  removeSource(e) {
    let t = this.sources.get(e);
    if (t) {
      try {
        t.nodes?.osc.stop();
        t.nodes?.panner.disconnect();
      } catch {}
      this.sources.delete(e);
    }
  }
  playTrack(e) {
    let t = this.start();
    if (!t) return () => {};
    let i = ((e) => {
        let t = 0x811c9dc5;
        for (let i of e) t = Math.imul(t ^ (i.codePointAt(0) ?? 0), 0x1000193);
        return t >>> 0;
      })(e),
      n = () => (i = (Math.imul(1664525, i) + 0x3c6ef35f) >>> 0) / 0x100000000,
      r = 110 * 2 ** (Math.floor(7 * n()) / 12),
      a = 0.5 > n() ? [0, 3, 5, 7, 10] : [0, 2, 4, 7, 9],
      s = 60 / (82 + Math.floor(38 * n())) / 2,
      o = 0;
    this.trackStops++;
    this.amb.gain.setTargetAtTime(0.12, t.currentTime, 0.4);
    let l = setInterval(() => {
      let e = t.currentTime + 0.04;
      o % 2 == 0 && this.tone(e, 0.22, 130, 48, 0.1);
      o % 4 == 2 && this.burst(e, 0.05, 6200, 6, 0.03);
      o % 16 == 0 &&
        a
          .slice(0, 3)
          .forEach((t) =>
            this.tone(e, 12 * s, r * 2 ** (t / 12), 0, 0.03, "triangle"),
          );
      let i = a[Math.floor(n() * a.length)] + 12 * (0.3 > n());
      0.78 > n() &&
        this.tone(e, 1.8 * s, 4 * r * 2 ** (i / 12), 0, 0.035, "triangle");
      o % 8 == 0 &&
        this.tone(
          e,
          6 * s,
          r * 2 ** (a[Math.floor(3 * n())] / 12),
          0,
          0.07,
          "sine",
        );
      o++;
    }, 1e3 * s);
    return () => {
      clearInterval(l);
      this.trackStops = Math.max(0, this.trackStops - 1);
      !this.trackStops &&
        this.ctx &&
        this.amb.gain.setTargetAtTime(0.5, this.ctx.currentTime, 1.2);
    };
  }
})();
export let materialSounds = new (class {
  ctx = null;
  noise = null;
  master = null;
  last = 0;
  enabled = true;
  ensure() {
    let e = audio.start();
    return e
      ? ((this.ctx = e),
        (this.noise = audio.noise),
        (this.master = audio.bus),
        e)
      : null;
  }
  burst(e, t, i, n, r, a = "bandpass") {
    let s = this.ctx;
    if (!s || !this.noise || !this.master || !this.enabled) return;
    let o = s.createBufferSource();
    o.buffer = this.noise;
    o.playbackRate.value = 0.8 + 0.4 * Math.random();
    let l = s.createBiquadFilter();
    l.type = a;
    l.frequency.value = i;
    l.Q.value = n;
    let c = s.createGain();
    c.gain.setValueAtTime(1e-4, e);
    c.gain.exponentialRampToValueAtTime(r, e + 0.004);
    c.gain.exponentialRampToValueAtTime(1e-4, e + t);
    o.connect(l).connect(c).connect(this.master);
    o.start(e, 0.5 * Math.random(), t + 0.05);
  }
  tone(e, t, i, n, r, a = "sine") {
    let s = this.ctx;
    if (!s || !this.master || !this.enabled) return;
    let o = s.createOscillator();
    o.type = a;
    o.frequency.setValueAtTime(i, e);
    o.frequency.exponentialRampToValueAtTime(n, e + t);
    let l = s.createGain();
    l.gain.setValueAtTime(1e-4, e);
    l.gain.exponentialRampToValueAtTime(r, e + 0.01);
    l.gain.exponentialRampToValueAtTime(1e-4, e + t);
    o.connect(l).connect(this.master);
    o.start(e);
    o.stop(e + t + 0.05);
  }
  knit(e = 0.5) {
    let t = this.ensure();
    if (!t) return;
    let i = t.currentTime;
    this.burst(i, 0.05, 2400, 3, 0.22);
    this.tone(i, 0.06, 180, 90, 0.08, "triangle");
    for (let t = 1; t <= 8; t++)
      this.burst(i + (e * t) / 9, 0.025, 4200 + 1800 * Math.random(), 6, 0.06);
  }
  pop() {
    let e = this.ensure();
    e && this.tone(e.currentTime, 0.09, 520 + 300 * Math.random(), 160, 0.06);
  }
  squish() {
    let e = this.ensure();
    if (!e) return;
    let t = e.currentTime;
    t - this.last < 0.12 ||
      ((this.last = t),
      this.burst(t, 0.16, 360 + 160 * Math.random(), 1.2, 0.1, "lowpass"),
      this.tone(t, 0.12, 150 + 40 * Math.random(), 70, 0.07));
  }
})();
