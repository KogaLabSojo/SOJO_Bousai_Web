import { WAREHOUSE } from './warehouse.js';

/** Unity ARscan（消火栓・防火水槽・防災倉庫）をまとめた図鑑データ */
export const EQUIPMENT = [
  {
    id: 'hydrant',
    title: '消火栓',
    short: '火事のとき、消防隊が水を取る設備',
    icon: '🚒',
    images: ['./textures/equipment/hydrant.jpg', './textures/equipment/hydrant-alt.jpg'],
    sections: [
      {
        title: '消火栓って何？',
        body: '消火栓とは、消防隊が火事を消すために使う水を供給する設備だよ！',
      },
      {
        title: 'どんな形があるの？',
        body: '地上の赤い柱のタイプ（地上式）と、マンホールのフタのようになっているタイプ（地下式）があるんだ！他にもいろんな形のマンホールがあるから、みんなで探してみてね！',
      },
    ],
    trivia: '消火栓からは1分間に、みんなの家のお風呂10杯分以上の水を吸い上げることができるよ！',
    arLabel: '消火栓（地上式のイメージ）',
  },
  {
    id: 'watertank',
    title: '防火水槽',
    short: '地中に水をためておく消防用の設備',
    icon: '💧',
    images: ['./textures/equipment/watertank.jpg'],
    sections: [
      {
        title: '防火水槽って何？',
        body: '「防火水槽（ぼうかすいそう）」とは、火災が発生したとき、消防活動に必要な水をたくわえておく地下の設備のことだよ！',
      },
      {
        title: 'なぜ大事？',
        body: '多くは地中に埋まっていて、普段は目につきにくいけど、とても重要な役割を果たしているよ！',
      },
    ],
    trivia:
      '防火水槽にはみんなの家のお風呂200杯分以上の水がためてあるよ！だから消防車から40分間水を出し続けることができるんだ！',
    quiz: {
      question: '写真に「駐車禁止」と書かれているけど、それはなぜ？みんなで考えてみよう！',
      answer:
        '火災のとき消防車がすぐに水を使えるよう、防火水槽の近くには車を止めないようにしているんだ。入口やフタの上をふさがないことが大切だよ。',
    },
    arLabel: '防火水槽（地下タンクのイメージ）',
  },
  {
    id: 'warehouse',
    title: WAREHOUSE.title,
    short: '災害時の食料や道具をためておく倉庫',
    icon: '🏚️',
    place: WAREHOUSE.place,
    images: [],
    sections: WAREHOUSE.intro,
    trivia: '広安小学校の防災倉庫。鍵を持っている人が開けて、中の物を運び出すよ。',
    hasInventory: true,
    hasMarkerScan: true,
    arLabel: '防災倉庫（イメージ）',
  },
];

export function getEquipment(id) {
  return EQUIPMENT.find((e) => e.id === id) || null;
}
