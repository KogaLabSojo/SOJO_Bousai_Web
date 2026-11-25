import * as THREE from 'three';
import { Scenario } from './Scenario.js';
import { getEquipment } from '../content/equipment.js';
import { loadTexture } from '../core/assets.js';

/**
 * 防災設備図鑑の簡易立体。Unity に専用メッシュが無いためスタイライズドで表現する。
 */
export class EquipmentScenario extends Scenario {
  static id = 'equipment';
  static title = '防災設備';
  static placeDistance = 1.8;
  static placeHint = '床にスマホを向けて、リングが出たらタップして配置します。';

  constructor(ctx, equipmentId = 'hydrant') {
    super(ctx);
    this.equipmentId = equipmentId;
    const meta = getEquipment(equipmentId);
    this.meta = meta;
    this.constructor.title = meta?.title || '防災設備';
  }

  async load() {
    const id = this.equipmentId;
    if (id === 'hydrant') await this._buildHydrant();
    else if (id === 'watertank') await this._buildWatertank();
    else await this._buildWarehouse();

    this.label = makeLabel(this.meta?.arLabel || this.meta?.title || '');
    this.label.position.set(0, this.labelY || 1.4, 0);
    this.root.add(this.label);
  }

  async _buildHydrant() {
    const red = new THREE.MeshStandardMaterial({ color: 0xc62828, roughness: 0.35, metalness: 0.25 });
    const yellow = new THREE.MeshStandardMaterial({ color: 0xf9a825, roughness: 0.45, metalness: 0.2 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x333333, roughness: 0.7 });

    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.12, 24), dark);
    base.position.y = 0.06;
    base.castShadow = base.receiveShadow = true;
    this.root.add(base);

    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.7, 24), red);
    body.position.y = 0.47;
    body.castShadow = true;
    this.root.add(body);

    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.08, 24), red);
    cap.position.y = 0.86;
    this.root.add(cap);

    const outlet = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.22, 16), yellow);
    outlet.rotation.z = Math.PI / 2;
    outlet.position.set(0.18, 0.55, 0);
    this.root.add(outlet);

    const valve = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.015, 8, 20), yellow);
    valve.rotation.x = Math.PI / 2;
    valve.position.y = 0.94;
    this.root.add(valve);

    if (this.meta?.images?.[0]) {
      try {
        const tex = await loadTexture(stripDot(this.meta.images[0]));
        const photo = new THREE.Mesh(
          new THREE.PlaneGeometry(0.7, 0.7),
          new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }),
        );
        photo.position.set(0.55, 0.7, 0);
        photo.rotation.y = -0.4;
        this.root.add(photo);
      } catch (_) {
        /* ignore */
      }
    }
    this.labelY = 1.25;
  }

  async _buildWatertank() {
    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(1.1, 48),
      new THREE.MeshStandardMaterial({ color: 0x6d7a68, roughness: 0.95 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    this.root.add(ground);

    const cut = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.9, 0.9),
      new THREE.MeshStandardMaterial({
        color: 0x4a5560,
        transparent: true,
        opacity: 0.35,
        roughness: 0.8,
        side: THREE.DoubleSide,
      }),
    );
    cut.position.set(0, -0.35, 0);
    this.root.add(cut);

    const tank = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.45, 0.7, 32),
      new THREE.MeshStandardMaterial({ color: 0x2e7d9a, roughness: 0.4, metalness: 0.15 }),
    );
    tank.position.y = -0.4;
    tank.castShadow = true;
    this.root.add(tank);

    const water = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.42, 0.45, 32),
      new THREE.MeshStandardMaterial({
        color: 0x4fc3f7,
        transparent: true,
        opacity: 0.55,
        roughness: 0.2,
      }),
    );
    water.position.y = -0.42;
    this.root.add(water);

    const manhole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 0.04, 32),
      new THREE.MeshStandardMaterial({ color: 0x37474f, roughness: 0.7, metalness: 0.3 }),
    );
    manhole.position.y = 0.02;
    this.root.add(manhole);

    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(0.35, 0.45, 0.04),
      new THREE.MeshStandardMaterial({ color: 0xf5f5f5, roughness: 0.8 }),
    );
    sign.position.set(0.55, 0.35, 0);
    this.root.add(sign);
    const ban = new THREE.Mesh(
      new THREE.PlaneGeometry(0.28, 0.28),
      new THREE.MeshBasicMaterial({ color: 0xc62828, side: THREE.DoubleSide }),
    );
    ban.position.set(0.55, 0.38, 0.025);
    this.root.add(ban);

    if (this.meta?.images?.[0]) {
      try {
        const tex = await loadTexture(stripDot(this.meta.images[0]));
        const photo = new THREE.Mesh(
          new THREE.PlaneGeometry(0.8, 0.55),
          new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }),
        );
        photo.position.set(-0.7, 0.55, 0.1);
        photo.rotation.y = 0.35;
        this.root.add(photo);
      } catch (_) {
        /* ignore */
      }
    }
    this.labelY = 1.05;
  }

  async _buildWarehouse() {
    const wall = new THREE.MeshStandardMaterial({ color: 0xd7ccc8, roughness: 0.9 });
    const roof = new THREE.MeshStandardMaterial({ color: 0x546e7a, roughness: 0.75, metalness: 0.2 });
    const accent = new THREE.MeshStandardMaterial({ color: 0xc62828, roughness: 0.55 });

    const box = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.6, 1.4), wall);
    box.position.y = 0.8;
    box.castShadow = box.receiveShadow = true;
    this.root.add(box);

    const roofMesh = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.12, 1.55), roof);
    roofMesh.position.y = 1.66;
    this.root.add(roofMesh);

    const door = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.1, 0.06), new THREE.MeshStandardMaterial({ color: 0x5d4037 }));
    door.position.set(0, 0.55, 0.72);
    this.root.add(door);

    const badge = new THREE.Mesh(new THREE.CircleGeometry(0.22, 32), accent);
    badge.position.set(0, 1.25, 0.72);
    this.root.add(badge);

    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const c = canvas.getContext('2d');
    c.fillStyle = '#c62828';
    c.fillRect(0, 0, 128, 128);
    c.fillStyle = '#fff';
    c.font = 'bold 72px sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('防', 64, 68);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    const mark = new THREE.Mesh(
      new THREE.PlaneGeometry(0.32, 0.32),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true }),
    );
    mark.position.set(0, 1.25, 0.73);
    this.root.add(mark);

    this.labelY = 2.0;
  }

  get hint() {
    return '回り込みながら形を観察してみよう。図鑑に戻るときは「← 図鑑」。';
  }

  get actions() {
    return [{ id: 'back-zukan', label: '図鑑に戻る', primary: true }];
  }

  onAction(id) {
    if (id === 'back-zukan') this.ctx.ui?.returnToZukan?.(this.equipmentId);
  }

  status() {
    const t = this.meta?.trivia || '';
    return `<b>${this.meta?.title || ''}</b><br><small>${t}</small>`;
  }

  update(dt) {
    if (this.label) this.label.rotation.y += dt * 0.15;
  }
}

function makeLabel(text) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 512, 128);
  roundRect(ctx, 8, 16, 496, 96, 24);
  ctx.fillStyle = 'rgba(12, 18, 32, 0.82)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 176, 32, 0.7)';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#f2f5fa';
  ctx.font = '600 36px "Hiragino Sans", "Noto Sans JP", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1.4, 0.35),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }),
  );
  return mesh;
}

function stripDot(path) {
  return String(path || '').replace(/^\.\//, '');
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
