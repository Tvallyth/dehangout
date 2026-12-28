"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AdaptiveQuality } from "./adaptiveQuality";

/* Bab 3D realistis: kincir Kinderdijk dibangun prosedural di Three.js —
   badan batu bertekstur canvas, atap jerami, sail lattice berputar,
   matahari senja + bayangan, kanal dengan pantulan cermin, kabut,
   rumah kanal, perahu, ladang tulip instanced.
   Kamera orbit/dolly mengikuti scrub scroll; geser horizontal memutar.
   Lazy: three di-import saat bab mendekati viewport, foto jadi fallback,
   DPR dibatasi, render pause saat di luar layar. Kualitas adaptif:
   FPS bergulir diukur saat bab terlihat; bila berkelanjutan rendah,
   pixelRatio turun bertahap dan terakhir shadow dimatikan (hanya turun,
   tanpa osilasi) supaya HP lemah tetap mulus. */

function canvasTexture(
  size: number,
  draw: (g: CanvasRenderingContext2D, s: number) => void,
  repeat = 1,
) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  draw(g, size);
  return { canvas: c, repeat };
}

export default function Windmill3D() {
  const root = useRef<HTMLElement>(null);
  const mount = useRef<HTMLDivElement>(null);
  const capA = useRef<HTMLParagraphElement>(null);
  const capB = useRef<HTMLParagraphElement>(null);
  const capC = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { p: 0, drag: 0, dragVel: 0 };
    const st = ScrollTrigger.create({
      trigger: root.current,
      start: "top top",
      end: "+=240%",
      pin: true,
      anticipatePin: 1,
      scrub: reduced ? true : 0.45,
      onUpdate: (self) => {
        state.p = self.progress;
        const fade = (el: HTMLParagraphElement | null, a: number, b: number, c: number, d: number) => {
          if (!el) return;
          const t = self.progress;
          const o = t < a || t > d ? 0 : t < b ? (t - a) / (b - a) : t > c ? (d - t) / (d - c) : 1;
          const oo = Math.max(0, Math.min(1, o));
          if (Math.abs(oo - Number(el.dataset.o ?? -1)) < 0.01) return;
          el.dataset.o = String(oo);
          el.style.opacity = String(oo);
          el.style.transform = `translateY(${(1 - oo) * 14}px)`;
        };
        fade(capA.current, 0, 0.04, 0.3, 0.4);
        fade(capB.current, 0.38, 0.48, 0.68, 0.78);
        fade(capC.current, 0.76, 0.86, 1.01, 1.02);
      },
    });

    let disposed = false;
    let cleanup = () => {};
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || disposed) return;
        io.disconnect();
        void init();
      },
      { rootMargin: "1400px" },
    );
    if (root.current) io.observe(root.current);

    async function init() {
      const THREE = await import("three");
      if (disposed || !mount.current) return;
      const el = mount.current;
      const mobile = innerWidth < 640;
      /* Level kualitas adaptif: cap pixelRatio per level; level terakhir
         (3) mempertahankan cap terendah + mematikan shadow. */
      const qualityCaps = mobile ? [1.05, 1.0, 0.9, 0.85] : [1.5, 1.3, 1.15, 1.15];
      const adaptive = new AdaptiveQuality({ maxLevel: qualityCaps.length - 1 });
      const renderer = new THREE.WebGLRenderer({ antialias: !mobile, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(devicePixelRatio, qualityCaps[adaptive.level]));
      renderer.shadowMap.enabled = true;
      /* PCFSoftShadowMap dihapus di three terbaru (fallback diam-diam ke
         PCF + warning console); pakai PCF langsung, hasil render sama. */
      renderer.shadowMap.type = THREE.PCFShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      el.appendChild(renderer.domElement);
      renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .9s ease;touch-action:pan-y;cursor:grab";

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0xc97a52, 0.016);
      const camera = new THREE.PerspectiveCamera(mobile ? 52 : 42, 1, 0.1, 220);

      /* langit senja gradien */
      const sky = new THREE.Mesh(
        new THREE.SphereGeometry(110, 24, 16),
        new THREE.ShaderMaterial({
          side: THREE.BackSide, depthWrite: false, fog: false,
          vertexShader: "varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
          fragmentShader: `varying vec3 vP;
            void main(){ float h=normalize(vP).y;
              vec3 top=vec3(.13,.26,.50); vec3 mid=vec3(.78,.48,.36); vec3 hor=vec3(.98,.70,.44);
              vec3 c=h>.28?mix(mid,top,smoothstep(.28,.75,h)):mix(hor,mid,smoothstep(-.05,.28,h));
              gl_FragColor=vec4(c,1.); }`,
        }),
      );
      scene.add(sky);

      const sun = new THREE.DirectionalLight(0xffb36b, 3.2);
      sun.position.set(-22, 15, -14);
      sun.castShadow = true;
      sun.shadow.mapSize.set(mobile ? 384 : 1024, mobile ? 384 : 1024);
      sun.shadow.camera.left = -26; sun.shadow.camera.right = 26;
      sun.shadow.camera.top = 26; sun.shadow.camera.bottom = -26;
      sun.shadow.bias = -0.0004;
      scene.add(sun, new THREE.HemisphereLight(0x8fb4e8, 0x3d5a34, 0.85));
      const fill = new THREE.DirectionalLight(0xbfd4ff, 0.5);
      fill.position.set(18, 10, 20);
      scene.add(fill);
      /* matahari terlihat */
      const sunDisc = new THREE.Mesh(
        new THREE.CircleGeometry(3.1, 32),
        new THREE.MeshBasicMaterial({ color: 0xffa04e, fog: false }),
      );
      sunDisc.position.set(-52, 17, -78);
      sunDisc.lookAt(0, 6, 30);
      scene.add(sunDisc);

      const tex = (t: { canvas: HTMLCanvasElement; repeat: number }) => {
        const tx = new THREE.CanvasTexture(t.canvas);
        tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
        tx.repeat.set(t.repeat, t.repeat);
        tx.colorSpace = THREE.SRGBColorSpace;
        tx.anisotropy = mobile ? 2 : 4;
        return tx;
      };
      const stoneTex = tex(canvasTexture(256, (g, s) => {
        g.fillStyle = "#8a7a68"; g.fillRect(0, 0, s, s);
        for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) {
          const v = 118 + Math.random() * 42;
          g.fillStyle = `rgb(${v + 18},${v - 2},${v - 34})`;
          g.fillRect(x * 64 + (y % 2) * 32 - 32 + 2, y * 32 + 2, 60, 28);
        }
        for (let i = 0; i < 2600; i++) {
          g.fillStyle = `rgba(${Math.random() > .5 ? "255,240,220" : "40,30,20"},${Math.random() * .16})`;
          g.fillRect(Math.random() * s, Math.random() * s, 2, 2);
        }
      }, 3));
      const thatchTex = tex(canvasTexture(256, (g, s) => {
        g.fillStyle = "#5d4a30"; g.fillRect(0, 0, s, s);
        for (let i = 0; i < 900; i++) {
          const x = Math.random() * s;
          g.strokeStyle = `rgba(${150 + Math.random() * 70},${110 + Math.random() * 50},60,${.35 + Math.random() * .4})`;
          g.beginPath(); g.moveTo(x, Math.random() * s); g.lineTo(x + 3 - Math.random() * 6, Math.random() * s + 26); g.stroke();
        }
      }, 4));
      const woodTex = tex(canvasTexture(256, (g, s) => {
        g.fillStyle = "#6b4a2e"; g.fillRect(0, 0, s, s);
        for (let x = 0; x < 8; x++) {
          g.fillStyle = `rgba(${90 + Math.random() * 40},${58 + Math.random() * 26},34,1)`;
          g.fillRect(x * 32 + 1, 0, 30, s);
          for (let i = 0; i < 26; i++) {
            g.strokeStyle = "rgba(46,28,14,.35)";
            const gx = x * 32 + Math.random() * 30;
            g.beginPath(); g.moveTo(gx, 0); g.bezierCurveTo(gx + 3, s / 3, gx - 3, s * 2 / 3, gx, s); g.stroke();
          }
        }
      }, 2));
      const grassTex = tex(canvasTexture(256, (g, s) => {
        g.fillStyle = "#4a7a3a"; g.fillRect(0, 0, s, s);
        for (let i = 0; i < 5200; i++) {
          g.fillStyle = `rgba(${52 + Math.random() * 60},${110 + Math.random() * 70},44,${.5})`;
          g.fillRect(Math.random() * s, Math.random() * s, 1.6, 4);
        }
      }, 14));
      const waterTex = tex(canvasTexture(256, (g, s) => {
        g.fillStyle = "#17456e"; g.fillRect(0, 0, s, s);
        for (let i = 0; i < 130; i++) {
          g.strokeStyle = `rgba(255,${170 + Math.random() * 60},110,${.08 + Math.random() * .22})`;
          g.lineWidth = 1 + Math.random() * 2;
          const y = Math.random() * s, x = Math.random() * s, w = 18 + Math.random() * 60;
          g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.stroke();
        }
      }, 6));

      const stone = new THREE.MeshStandardMaterial({ map: stoneTex, roughness: .92 });
      const thatch = new THREE.MeshStandardMaterial({ map: thatchTex, roughness: 1 });
      const wood = new THREE.MeshStandardMaterial({ map: woodTex, roughness: .85 });
      const darkWood = new THREE.MeshStandardMaterial({ color: 0x4a3220, roughness: .9 });

      /* tanah polder + kanal */
      const ground = new THREE.Mesh(new THREE.CircleGeometry(70, 40), new THREE.MeshStandardMaterial({ map: grassTex, roughness: 1 }));
      ground.rotation.x = -Math.PI / 2;
      ground.receiveShadow = true;
      scene.add(ground);
      const water = new THREE.Mesh(
        new THREE.PlaneGeometry(120, 13),
        new THREE.MeshStandardMaterial({ map: waterTex, transparent: true, opacity: .86, roughness: .12, metalness: .35 }),
      );
      water.rotation.x = -Math.PI / 2;
      water.position.set(0, 0.06, 11.5);
      scene.add(water);
      const bank = new THREE.Mesh(new THREE.BoxGeometry(120, .5, 1.1), wood);
      bank.position.set(0, .18, 5.2);
      scene.add(bank);

      /* ===== kincir ===== */
      const mill = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 2.85, 9.2, 20), stone);
      body.position.y = 4.6;
      body.castShadow = body.receiveShadow = true;
      mill.add(body);
      const stage = new THREE.Mesh(new THREE.CylinderGeometry(2.75, 2.75, .22, 20), wood);
      stage.position.y = 5.4; stage.castShadow = true;
      mill.add(stage);
      const rail = new THREE.Mesh(new THREE.TorusGeometry(2.68, .045, 6, 40), darkWood);
      rail.rotation.x = Math.PI / 2; rail.position.y = 6.32;
      mill.add(rail);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(2.15, 2.9, 20), thatch);
      cap.position.y = 10.55; cap.castShadow = true;
      mill.add(cap);
      const tail = new THREE.Mesh(new THREE.BoxGeometry(.16, .16, 5.6), darkWood);
      tail.position.set(0, 8.9, -3.4); tail.rotation.x = .42;
      mill.add(tail);
      const door = new THREE.Mesh(new THREE.BoxGeometry(.95, 1.9, .12), darkWood);
      door.position.set(0, .98, 2.78);
      mill.add(door);
      const winMat = new THREE.MeshStandardMaterial({ color: 0xffc46b, emissive: 0xff9a2e, emissiveIntensity: 1.6 });
      [[0, 3.4, 2.42], [-1.15, 6.9, 1.72], [1.15, 6.9, 1.72], [0, 8.3, 1.95]].forEach(([x, y, z]) => {
        const w = new THREE.Mesh(new THREE.PlaneGeometry(.52, .78), winMat);
        w.position.set(x, y, z);
        w.lookAt(x * 3, y, z * 3);
        mill.add(w);
        const frame = new THREE.Mesh(new THREE.BoxGeometry(.64, .9, .06), darkWood);
        frame.position.set(x, y, z - .02);
        frame.lookAt(x * 3, y, z * 3);
        mill.add(frame);
      });

      /* sail lattice */
      const sails = new THREE.Group();
      sails.name = "sails";
      sails.position.set(0, 9.35, 2.05);
      sails.rotation.x = -0.1;
      const cloth = new THREE.MeshStandardMaterial({ color: 0xffe9c4, emissive: 0xa8763a, emissiveIntensity: 1.15, roughness: .95, side: THREE.DoubleSide, transparent: true, opacity: .94 });
      for (let i = 0; i < 4; i++) {
        const sail = new THREE.Group();
        sail.rotation.z = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const spar = new THREE.Mesh(new THREE.BoxGeometry(.17, 7.6, .17), darkWood);
        spar.position.y = 3.4; spar.castShadow = true;
        sail.add(spar);
        const lattice = new THREE.Group();
        lattice.position.set(.95, 4.15, -.12);
        for (const x of [-.85, .85]) {
          const r = new THREE.Mesh(new THREE.BoxGeometry(.08, 5.6, .08), wood);
          r.position.x = x; r.castShadow = true;
          lattice.add(r);
        }
        for (let rI = 0; rI < 7; rI++) {
          const rung = new THREE.Mesh(new THREE.BoxGeometry(1.78, .07, .07), wood);
          rung.position.y = -2.7 + rI * .9;
          lattice.add(rung);
        }
        const sailCloth = new THREE.Mesh(new THREE.PlaneGeometry(1.62, 3.4), cloth);
        sailCloth.position.set(0, .95, .05);
        sailCloth.castShadow = true;
        lattice.add(sailCloth);
        sail.add(lattice);
        sails.add(sail);
      }
      const hub = new THREE.Mesh(new THREE.SphereGeometry(.42, 16, 12), new THREE.MeshStandardMaterial({ color: 0xd94f1e, roughness: .5 }));
      sails.add(hub);
      mill.add(sails);
      mill.position.set(-2.2, 0, 0);
      scene.add(mill);

      /* pantulan di air: siluet pipih + salib sail berputar di permukaan kanal
         (jauh lebih murah daripada clone cermin penuh) */
      const refl = new THREE.Group();
      const reflMat = new THREE.MeshBasicMaterial({ color: 0x8a4a22, transparent: true, opacity: .42, depthWrite: false });
      const reflBody = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 11), reflMat);
      reflBody.rotation.x = -Math.PI / 2;
      refl.add(reflBody);
      const reflSails = new THREE.Group();
      reflSails.name = "reflSails";
      for (let i = 0; i < 4; i++) {
        const arm = new THREE.Mesh(new THREE.PlaneGeometry(.55, 8.6), reflMat);
        arm.rotation.x = -Math.PI / 2;
        arm.position.y = 0;
        const holder = new THREE.Group();
        holder.rotation.y = (i / 4) * Math.PI * 2 + Math.PI / 4;
        arm.position.z = -3.4;
        holder.add(arm);
        reflSails.add(holder);
      }
      reflSails.position.set(0, .02, -3.2);
      refl.add(reflSails);
      refl.position.set(-2.2, .1, 12.6);
      scene.add(refl);
      const mirrorSails = reflSails;

      /* kincir jauh: proxy siluet murah (badan + cap + 4 sail bidang) */
      const farMat = new THREE.MeshStandardMaterial({ color: 0x4a3b30, roughness: 1 });
      for (const [x, z, sc] of [[-26, -22, .8], [24, -30, .95], [-40, -38, .7]] as const) {
        const far = new THREE.Group();
        const fb = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 2.85, 9.2, 10), farMat);
        fb.position.y = 4.6;
        const fc = new THREE.Mesh(new THREE.ConeGeometry(2.15, 2.9, 10), farMat);
        fc.position.y = 10.55;
        far.add(fb, fc);
        for (let i = 0; i < 4; i++) {
          const arm = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 6.4), farMat);
          const holder = new THREE.Group();
          holder.position.set(0, 9.35, 2);
          holder.rotation.z = (i / 4) * Math.PI * 2 + Math.PI / 4;
          arm.position.set(.8, 3.6, 0);
          holder.add(arm);
          far.add(holder);
        }
        far.position.set(x, 0, z);
        far.scale.setScalar(sc);
        scene.add(far);
      }

      /* rumah kanal */
      const houseCols = [0x5a3a2c, 0x3e2c28, 0x6e4530, 0x2e3a4a, 0x7a4a34];
      for (let i = 0; i < 9; i++) {
        const h = 4.6 + ((i * 37) % 3) * 1.1;
        const house = new THREE.Group();
        const box = new THREE.Mesh(
          new THREE.BoxGeometry(2.5, h, 2.4),
          new THREE.MeshStandardMaterial({ color: houseCols[i % houseCols.length], roughness: .95 }),
        );
        box.position.y = h / 2; box.castShadow = true;
        house.add(box);
        const gable = new THREE.Mesh(new THREE.ConeGeometry(1.85, 1.5, 4), darkWood);
        gable.position.y = h + .72; gable.rotation.y = Math.PI / 4; gable.scale.z = .72;
        house.add(gable);
        for (let wy = 0; wy < 3; wy++) for (let wx = 0; wx < 2; wx++) {
          if ((i + wy + wx) % 3 === 0) continue;
          const w = new THREE.Mesh(new THREE.PlaneGeometry(.42, .62), winMat);
          w.position.set(-.6 + wx * 1.2, 1.3 + wy * 1.5, 1.22);
          house.add(w);
        }
        house.position.set(9 + i * 3.1, 0, -7.5 - (i % 2) * 1.6);
        scene.add(house);
      }

      /* perahu kanal */
      const boat = new THREE.Group();
      const hull = new THREE.Mesh(new THREE.BoxGeometry(4.6, .8, 1.5), new THREE.MeshStandardMaterial({ color: 0x24344a, roughness: .7 }));
      hull.position.y = .42; hull.castShadow = true;
      boat.add(hull);
      const bow = new THREE.Mesh(new THREE.ConeGeometry(.78, 1.5, 4), hull.material);
      bow.rotation.z = -Math.PI / 2; bow.rotation.y = Math.PI / 4; bow.scale.y = 1; bow.position.set(3, .42, 0);
      boat.add(bow);
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.9, .95, 1.15), wood);
      cabin.position.set(-.5, 1.25, 0); cabin.castShadow = true;
      boat.add(cabin);
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 3.6, 8), darkWood);
      mast.position.set(1.1, 2.4, 0);
      boat.add(mast);
      boat.position.set(7.5, 0, 10.6);
      boat.rotation.y = -.12;
      scene.add(boat);

      /* ladang tulip instanced */
      const tulipCount = mobile ? 260 : 900;
      const tulips = new THREE.InstancedMesh(
        new THREE.ConeGeometry(.14, .42, 6),
        new THREE.MeshStandardMaterial({ roughness: .8 }),
        tulipCount,
      );
      const dummy = new THREE.Object3D();
      const cols = [0xd93a4e, 0xf2c230, 0xe87aa8, 0xf5f0e6, 0xe85d26];
      for (let i = 0; i < tulipCount; i++) {
        const row = i % 14;
        dummy.position.set(-24 + Math.random() * 20, .32, -14 + row * 1.15 + Math.random() * .5);
        dummy.rotation.set((Math.random() - .5) * .25, 0, (Math.random() - .5) * .25);
        dummy.updateMatrix();
        tulips.setMatrixAt(i, dummy.matrix);
        tulips.setColorAt(i, new THREE.Color(cols[row % cols.length]));
      }
      scene.add(tulips);
      const stems = new THREE.InstancedMesh(
        new THREE.CylinderGeometry(.025, .025, .5, 5),
        new THREE.MeshStandardMaterial({ color: 0x3d6e2e, roughness: 1 }),
        tulipCount,
      );
      for (let i = 0; i < tulipCount; i++) {
        tulips.getMatrixAt(i, dummy.matrix);
        dummy.matrix.decompose(dummy.position, dummy.quaternion, dummy.scale);
        dummy.position.y = .12;
        dummy.updateMatrix();
        stems.setMatrixAt(i, dummy.matrix);
      }
      scene.add(stems);

      /* interaksi geser horizontal */
      let dragging = false, lastX = 0;
      const dom = renderer.domElement;
      const down = (e: PointerEvent) => { dragging = true; lastX = e.clientX; dom.style.cursor = "grabbing"; };
      const move = (e: PointerEvent) => {
        if (!dragging) return;
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        state.drag += dx * 0.005;
        state.dragVel = dx * 0.005;
      };
      const up = () => { dragging = false; dom.style.cursor = "grab"; };
      dom.addEventListener("pointerdown", down);
      addEventListener("pointermove", move, { passive: true });
      addEventListener("pointerup", up);

      let visible = true;
      const visIo = new IntersectionObserver((en) => { visible = en[0].isIntersecting; });
      visIo.observe(el);

      const resize = () => {
        const w = el.clientWidth, h = el.clientHeight;
        /* Hormati level kualitas saat ini (juga bila DPR berubah). */
        renderer.setPixelRatio(Math.min(devicePixelRatio, qualityCaps[adaptive.level]));
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      const applyQuality = (level: number) => {
        if (level >= qualityCaps.length - 1 && renderer.shadowMap.enabled) {
          renderer.shadowMap.enabled = false;
          sun.castShadow = false;
          scene.traverse((o) => {
            const m = o as InstanceType<typeof THREE.Mesh>;
            if (!m.isMesh) return;
            const mat = m.material as InstanceType<typeof THREE.Material> | InstanceType<typeof THREE.Material>[];
            (Array.isArray(mat) ? mat : [mat]).forEach((x) => { x.needsUpdate = true; });
          });
        }
        resize();
      };

      let raf = 0;
      let az = -0.75, radius = mobile ? 41 : 29, height = 6.5;
      const clock = new THREE.Clock();
      let sailAngle = 0;
      let elapsed = 0;
      let shown = false;
      const loop = () => {
        raf = requestAnimationFrame(loop);
        if (!visible || document.hidden) return;
        const dt = Math.min(clock.getDelta(), .05);
        elapsed += dt;
        const t = elapsed;
        if (!dragging) { state.drag += state.dragVel * dt * 60; state.dragVel *= Math.pow(0.94, dt * 60); }
        const p = state.p;
        const ease = p * p * (3 - 2 * p);
        const targetAz = -0.75 + ease * 1.65 + state.drag;
        const targetR = (mobile ? 41 : 29) - ease * (mobile ? 10 : 9);
        const targetH = 6.5 + ease * 5;
        const k = reduced ? 1 : 1 - Math.exp(-dt * 4.2);
        az += (targetAz - az) * k;
        radius += (targetR - radius) * k;
        height += (targetH - height) * k;
        camera.position.set(Math.sin(az) * radius - 2.2, height, Math.cos(az) * radius);
        camera.lookAt(-1.4, 5.6, 0);
        sailAngle += dt * (reduced ? 0.12 : 0.55 + Math.sin(t * 0.35) * 0.08);
        sails.rotation.z = sailAngle;
        mirrorSails.rotation.y = -sailAngle;
        waterTex.offset.x = t * 0.012;
        waterTex.offset.y = Math.sin(t * .4) * .01;
        boat.position.y = Math.sin(t * 1.1) * .07;
        boat.rotation.z = Math.sin(t * .9) * .015;
        renderer.render(scene, camera);
        /* Hanya frame yang benar-benar dirender (bab terlihat, tab aktif)
           yang diukur; penurunan level diterapkan seketika. */
        const nextLevel = adaptive.sample(performance.now());
        if (nextLevel !== null) applyQuality(nextLevel);
        if (!shown) { shown = true; dom.style.opacity = "1"; }
      };
      renderer.compile(scene, camera);
      loop();

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        visIo.disconnect();
        dom.removeEventListener("pointerdown", down);
        removeEventListener("pointermove", move);
        removeEventListener("pointerup", up);
        scene.traverse((o) => {
          const m = o as InstanceType<typeof THREE.Mesh>;
          if (m.isMesh) {
            m.geometry.dispose();
            const mat = m.material as InstanceType<typeof THREE.Material> | InstanceType<typeof THREE.Material>[];
            (Array.isArray(mat) ? mat : [mat]).forEach((x) => x.dispose());
          }
        });
        renderer.dispose();
        dom.remove();
      };
    }

    return () => {
      disposed = true;
      io.disconnect();
      cleanup();
      st.kill();
    };
  }, []);

  const capCls = "absolute left-6 right-6 bottom-32 sm:bottom-24 sm:left-12 sm:right-auto sm:max-w-md lg:left-20";
  return (
    <section id="kinderdijk" ref={root} className="relative h-svh overflow-hidden bg-delft-950 text-paper" aria-label="Kincir angin 3D Kinderdijk saat senja">
      {/* fallback foto sebelum / tanpa WebGL */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/photos/kinderdijk.jpg" alt="" decoding="async" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div ref={mount} className="absolute inset-0" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-delft-950/70 to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-delft-950/85 to-transparent" aria-hidden="true" />
      <div className="pointer-events-none relative z-20 px-6 pt-14 sm:px-12 lg:px-20">
        <p className="text-[0.7rem] font-bold tracking-[0.28em] uppercase">
          <span className="mr-3 inline-flex h-9 w-9 items-center justify-center border-[2.5px] border-oranje font-display text-base font-black text-oranje">3D</span>
          Kinderdijk — hidup
        </p>
        <h2 className="font-display mt-3 text-[13vw] leading-[0.92] font-black tracking-tight [text-shadow:0_3px_22px_rgba(10,36,64,0.75)] sm:text-8xl">
          Putar <em className="text-oranje-soft">kincirnya.</em>
        </h2>
      </div>
      <p ref={capA} className={`${capCls} z-20 text-lg leading-relaxed font-semibold`} style={{ opacity: 1 }}>
        Badan batu, atap jerami, sail lattice — dibangun nyata di 3D,
        berputar diterpa angin senja di atas kanal.
      </p>
      <p ref={capB} className={`${capCls} z-20 text-lg leading-relaxed font-semibold`} style={{ opacity: 0 }}>
        Scroll: kamera mengorbit dan mendekat. Pantulannya menari di air,
        jendela rumah kanal mulai menyala.
      </p>
      <p ref={capC} className={`${capCls} z-20 text-lg leading-relaxed font-semibold`} style={{ opacity: 0 }}>
        Ladang tulip, perahu, tiga kincir jauh di kabut —
        satu lanskap polder yang bernapas.
      </p>
      <p className="pointer-events-none absolute bottom-[max(4.2rem,calc(env(safe-area-inset-bottom)+3.4rem))] right-6 z-20 rounded-full bg-delft-950/70 px-3.5 py-1.5 text-[0.62rem] font-bold tracking-[0.2em] uppercase sm:right-12">
        ↔ Geser untuk memutar
      </p>
    </section>
  );
}
