window.LESSON_PACKS = window.LESSON_PACKS || [];

(function () {
  const C = window.makeLessonCard;
  window.LESSON_PACKS.push({
    id: 'food-life',
    title: '美味与生活 · 12词',
    badge: '🍰',
    description: '每天都能看到的 12 个食物与居家宝贝，在生活里随时开口说！',
    items: [
      C({ id: 'milk', en: 'Milk', zh: '牛奶', cue: '白白的营养牛奶', shortEn: 'Drink milk!', anim: 'anim-float', accepted: ['milk'] }),
      C({ id: 'egg', en: 'Egg', zh: '鸡蛋', cue: '圆滚滚的鸡蛋', shortEn: 'Yummy egg!', anim: 'anim-wiggle', accepted: ['egg', 'eggs'] }),
      C({ id: 'bread', en: 'Bread', zh: '面包', cue: '软软香香的面包', shortEn: 'Soft bread!', anim: 'anim-bounce', accepted: ['bread', 'red'] }),
      C({ id: 'cake', en: 'Cake', zh: '蛋糕', cue: '过生日吃的奶油蛋糕', shortEn: 'Sweet cake!', anim: 'anim-bounce', accepted: ['cake', 'take'] }),
      C({ id: 'icecream', en: 'Ice Cream', zh: '冰淇淋', cue: '凉凉甜甜的冰淇淋', shortEn: 'Yum, ice cream!', anim: 'anim-wiggle', accepted: ['ice cream', 'icecream', 'ice', 'cream'] }),
      C({ id: 'water', en: 'Water', zh: '水', cue: '清凉解渴的小水滴', shortEn: 'Drink water!', anim: 'anim-float', accepted: ['water'] }),
      C({ id: 'book', en: 'Book', zh: '绘本', cue: '藏着故事的图画书', shortEn: 'Read a book!', anim: 'anim-float', accepted: ['book', 'look'] }),
      C({ id: 'ball', en: 'Ball', zh: '皮球', cue: '圆圆弹跳的大皮球', shortEn: 'Big ball!', anim: 'anim-bounce', accepted: ['ball', 'all'] }),
      C({ id: 'bed', en: 'Bed', zh: '小床', cue: '软绵绵的温暖小床', shortEn: 'My bed!', anim: 'anim-float', accepted: ['bed', 'bad'] }),
      C({ id: 'cup', en: 'Cup', zh: '水杯', cue: '装水喝牛奶的小水杯', shortEn: 'My cup!', anim: 'anim-wiggle', accepted: ['cup', 'up'] }),
      C({ id: 'hat', en: 'Hat', zh: '帽子', cue: '遮太阳的黄色小帽子', shortEn: 'Yellow hat!', anim: 'anim-bounce', accepted: ['hat', 'cat'] }),
      C({ id: 'toothbrush', en: 'Brush', zh: '牙刷', cue: '刷白牙齿的小牙刷', shortEn: 'Brush teeth!', anim: 'anim-wiggle', accepted: ['brush', 'toothbrush'] })
    ],
    roleplay: {
      title: '开心的一天 · 5幕互动',
      steps: [
        {
          promptZh: '早上起床吃早餐！想喝牛奶 Milk，还是吃鸡蛋 Egg？',
          promptEn: 'Milk? Or Egg?',
          choices: [
            { labelEn: 'Milk!', labelZh: '喝营养牛奶', artId: 'milk', accepted: ['milk'], replyZh: '咕嘟咕嘟，长高高！', replyEn: 'Yummy milk!' },
            { labelEn: 'Egg!', labelZh: '吃圆圆鸡蛋', artId: 'egg', accepted: ['egg'], replyZh: '香喷喷的鸡蛋吃光光！', replyEn: 'Good egg!' }
          ]
        },
        {
          promptZh: '吃完早餐准备出门玩！带上帽子 Hat，还是皮球 Ball？',
          promptEn: 'Hat? Or Ball?',
          choices: [
            { labelEn: 'Hat!', labelZh: '戴黄色小帽', artId: 'hat', accepted: ['hat'], replyZh: '戴上帽子真帅气！', replyEn: 'Nice hat!' },
            { labelEn: 'Ball!', labelZh: '带大皮球玩', artId: 'ball', accepted: ['ball'], replyZh: '拍皮球咯，真开心！', replyEn: 'Play ball!' }
          ]
        },
        {
          promptZh: '下午茶点心时间！选蛋糕 Cake，还是冰淇淋 Ice Cream？',
          promptEn: 'Cake? Or Ice Cream?',
          choices: [
            { labelEn: 'Cake!', labelZh: '吃奶油蛋糕', artId: 'cake', accepted: ['cake'], replyZh: '甜甜的草莓蛋糕真好吃！', replyEn: 'Sweet cake!' },
            { labelEn: 'Ice Cream!', labelZh: '吃冰淇淋', artId: 'icecream', accepted: ['ice', 'cream'], replyZh: '冰冰凉凉的三色冰淇淋！', replyEn: 'Yummy ice cream!' }
          ]
        },
        {
          promptZh: '睡前好习惯！先用牙刷 Brush 刷牙，还是看绘本 Book？',
          promptEn: 'Brush? Or Book?',
          choices: [
            { labelEn: 'Brush!', labelZh: '刷刷小白牙', artId: 'toothbrush', accepted: ['brush'], replyZh: '刷刷刷，牙齿白亮亮！', replyEn: 'Clean! Brush!' },
            { labelEn: 'Book!', labelZh: '听睡前绘本', artId: 'book', accepted: ['book'], replyZh: '翻开绘本听故事咯！', replyEn: 'Good book!' }
          ]
        },
        {
          promptZh: '月亮出来了，躺在小床 Bed 上喝一口温水 Water，道声晚安！',
          promptEn: 'Bed! Good night!',
          choices: [
            { labelEn: 'Bed!', labelZh: '钻进温暖小床', artId: 'bed', accepted: ['bed'], replyZh: '晚安！今天表现满分，送你 2 颗星！', replyEn: 'Good night, bed!' },
            { labelEn: 'Water!', labelZh: '喝一小口水', artId: 'water', accepted: ['water'], replyZh: '好习惯棒棒哒！送你 2 颗星！', replyEn: 'Good night!' }
          ]
        }
      ]
    }
  });
})();
