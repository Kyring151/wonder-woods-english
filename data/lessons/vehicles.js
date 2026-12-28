window.LESSON_PACKS = window.LESSON_PACKS || [];

(function () {
  const C = window.makeLessonCard;
  window.LESSON_PACKS.push({
    id: 'vehicles',
    title: '交通总动员 · 10词',
    badge: '🚗',
    description: '海陆空 10 种酷炫交通工具，出发去环游世界！',
    items: [
      C({ id: 'car', en: 'Car', zh: '小汽车', cue: '嘀嘀跑的小汽车', shortEn: 'Red car!', anim: 'anim-bounce', accepted: ['car', 'card'] }),
      C({ id: 'bus', en: 'Bus', zh: '大巴士', cue: '黄色的校车大巴士', shortEn: 'Yellow bus!', anim: 'anim-wiggle', accepted: ['bus', 'box'] }),
      C({ id: 'train', en: 'Train', zh: '小火车', cue: '呜呜冒烟的小火车', shortEn: 'Choo-choo, train!', anim: 'anim-bounce', accepted: ['train', 'rain'] }),
      C({ id: 'plane', en: 'Plane', zh: '飞机', cue: '在蓝天飞的大飞机', shortEn: 'Fly, plane!', anim: 'anim-float', accepted: ['plane', 'airplane', 'play'] }),
      C({ id: 'boat', en: 'Boat', zh: '小船', cue: '在水上划的小帆船', shortEn: 'Row, boat!', anim: 'anim-wiggle', accepted: ['boat', 'coat'] }),
      C({ id: 'bike', en: 'Bike', zh: '自行车', cue: '叮铃铃两轮自行车', shortEn: 'Ride a bike!', anim: 'anim-bounce', accepted: ['bike', 'bicycle', 'like'] }),
      C({ id: 'truck', en: 'Truck', zh: '大卡车', cue: '力气超大的大卡车', shortEn: 'Big truck!', anim: 'anim-wiggle', accepted: ['truck', 'duck'] }),
      C({ id: 'taxi', en: 'Taxi', zh: '出租车', cue: '招手就停的出租车', shortEn: 'Yellow taxi!', anim: 'anim-bounce', accepted: ['taxi'] }),
      C({ id: 'firetruck', en: 'Fire Truck', zh: '消防车', cue: '嘟嘟救火的红消防车', shortEn: 'Red fire truck!', anim: 'anim-wiggle', accepted: ['fire truck', 'firetruck', 'fire'] }),
      C({ id: 'rocket', en: 'Rocket', zh: '火箭', cue: '嗖一下飞上太空的火箭', shortEn: 'Go, rocket!', anim: 'anim-float', accepted: ['rocket', 'rock'] })
    ],
    roleplay: {
      title: '小小冒险出发 · 5幕互动',
      steps: [
        {
          promptZh: '早上出门去公园！坐小汽车 Car，还是大巴士 Bus？',
          promptEn: 'Car? Or Bus?',
          choices: [
            { labelEn: 'Car!', labelZh: '坐小汽车', artId: 'car', accepted: ['car'], replyZh: '嘀嘀嘀！小汽车出发啦！', replyEn: 'Beep! Car!' },
            { labelEn: 'Bus!', labelZh: '坐大巴士', artId: 'bus', accepted: ['bus'], replyZh: '大巴士嘟嘟开动咯！', replyEn: 'Big bus!' }
          ]
        },
        {
          promptZh: '前面有一条大河！我们要坐小船 Boat，还是骑车 Bike？',
          promptEn: 'Boat? Or Bike?',
          choices: [
            { labelEn: 'Boat!', labelZh: '划小帆船', artId: 'boat', accepted: ['boat'], replyZh: '哗啦啦，坐小船过河啦！', replyEn: 'Go, boat!' },
            { labelEn: 'Bike!', labelZh: '骑自行车过桥', artId: 'bike', accepted: ['bike'], replyZh: '叮铃铃，骑自行车真凉快！', replyEn: 'Fast bike!' }
          ]
        },
        {
          promptZh: '要去很远的地方玩！坐火车 Train，还是飞机 Plane？',
          promptEn: 'Train? Or Plane?',
          choices: [
            { labelEn: 'Train!', labelZh: '坐小火车', artId: 'train', accepted: ['train'], replyZh: '呜呜咔嚓！小火车跑得快！', replyEn: 'Choo-choo, train!' },
            { labelEn: 'Plane!', labelZh: '坐大飞机', artId: 'plane', accepted: ['plane'], replyZh: '嗖一下飞上云朵啦！', replyEn: 'Fly, plane!' }
          ]
        },
        {
          promptZh: '路上遇到两辆酷车！你想看消防车 Fire Truck 还是大卡车 Truck？',
          promptEn: 'Fire Truck? Or Truck?',
          choices: [
            { labelEn: 'Fire Truck!', labelZh: '看红消防车', artId: 'firetruck', accepted: ['fire', 'firetruck'], replyZh: '嘟嘟嘟！勇敢的红消防车！', replyEn: 'Cool fire truck!' },
            { labelEn: 'Truck!', labelZh: '看大卡车', artId: 'truck', accepted: ['truck'], replyZh: '轰隆隆！大力士大卡车！', replyEn: 'Big truck!' }
          ]
        },
        {
          promptZh: '终极冒险：我们要飞去月亮上看星星啦！坐火箭 Rocket 准备倒数！',
          promptEn: 'Rocket! Go!',
          choices: [
            { labelEn: 'Rocket!', labelZh: '发射大火箭！', artId: 'rocket', accepted: ['rocket'], replyZh: '3、2、1 发射！太酷啦，送你 2 颗星！', replyEn: 'Go, rocket!' },
            { labelEn: 'Taxi!', labelZh: '坐出租车回家', artId: 'taxi', accepted: ['taxi'], replyZh: '嘀嘀，出租车安全送你回家！送你 2 颗星！', replyEn: 'Yellow taxi!' }
          ]
        }
      ]
    }
  });
})();
