import { EQUIPMENT, getEquipment } from '../content/equipment.js';
import { WarehouseGuide } from './WarehouseGuide.js';

/**
 * 防災設備AR図鑑の一覧・詳細 UI。
 */
export class EquipmentZukan {
  /**
   * @param {{
   *   root: HTMLElement,
   *   list: HTMLElement,
   *   detail: HTMLElement,
   *   onBackMenu: () => void,
   *   onOpenAr: (id: string) => void,
   *   onOpenMarker: (id: string) => void,
   * }} opts
   */
  constructor(opts) {
    this.opts = opts;
    this.currentId = null;
    this.guide = null;
    this._renderList();
    opts.root.querySelector('#btn-zukan-back')?.addEventListener('click', () => opts.onBackMenu());
    opts.root.querySelector('#btn-zukan-detail-back')?.addEventListener('click', () => this.showList());
  }

  open() {
    this.opts.root.hidden = false;
    this.showList();
  }

  close() {
    this.opts.root.hidden = true;
    this.currentId = null;
  }

  showList() {
    this.currentId = null;
    this.opts.list.hidden = false;
    this.opts.detail.hidden = true;
  }

  showDetail(id) {
    const item = getEquipment(id);
    if (!item) return;
    this.currentId = id;
    this.opts.list.hidden = true;
    this.opts.detail.hidden = false;
    this._renderDetail(item);
  }

  _renderList() {
    const host = this.opts.list.querySelector('.zukan-cards');
    if (!host) return;
    host.innerHTML = EQUIPMENT.map(
      (e) => `
      <button class="card zukan-card" type="button" data-equipment="${e.id}">
        <span class="card-icon">${e.icon}</span>
        <span class="card-body">
          <strong>${escapeHtml(e.title)}</strong>
          <small>${escapeHtml(e.short)}</small>
        </span>
      </button>`,
    ).join('');
    host.querySelectorAll('[data-equipment]').forEach((btn) => {
      btn.addEventListener('click', () => this.showDetail(btn.dataset.equipment));
    });
  }

  _renderDetail(item) {
    const body = this.opts.detail.querySelector('#zukan-detail-body');
    const title = this.opts.detail.querySelector('#zukan-detail-title');
    if (title) title.textContent = item.title;
    if (!body) return;

    const imgs = (item.images || [])
      .map((src) => `<img class="zukan-photo" src="${src}" alt="${escapeHtml(item.title)}" loading="lazy" />`)
      .join('');

    const sections = (item.sections || [])
      .map(
        (s) => `
      <article class="zukan-section">
        <h3>${escapeHtml(s.title)}</h3>
        <p>${escapeHtml(s.body)}</p>
      </article>`,
      )
      .join('');

    const trivia = item.trivia
      ? `<p class="zukan-trivia"><span>ちなみに</span>${escapeHtml(item.trivia)}</p>`
      : '';

    let quiz = '';
    if (item.quiz) {
      quiz = `
        <div class="zukan-quiz">
          <p class="zukan-quiz-q"><b>ミニクイズ</b> ${escapeHtml(item.quiz.question)}</p>
          <details>
            <summary>答えを見る</summary>
            <p class="zukan-quiz-a">${escapeHtml(item.quiz.answer)}</p>
          </details>
        </div>`;
    }

    const place = item.place ? `<p class="zukan-place">${escapeHtml(item.place)}</p>` : '';

    body.innerHTML = `
      ${place}
      <div class="zukan-photos">${imgs}</div>
      ${sections}
      ${trivia}
      ${quiz}
      <div id="zukan-inventory" class="zukan-inventory" hidden></div>
      <div class="zukan-actions">
        <button type="button" class="primary" id="btn-zukan-ar">ARで立体を見る</button>
        ${item.hasMarkerScan ? '<button type="button" class="ghost" id="btn-zukan-marker">マーカーをスキャン</button>' : ''}
      </div>
    `;

    body.querySelector('#btn-zukan-ar')?.addEventListener('click', () => this.opts.onOpenAr(item.id));
    body.querySelector('#btn-zukan-marker')?.addEventListener('click', () => this.opts.onOpenMarker(item.id));

    const inv = body.querySelector('#zukan-inventory');
    if (item.hasInventory && inv) {
      inv.hidden = false;
      this.guide = new WarehouseGuide(inv);
    }
  }
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
