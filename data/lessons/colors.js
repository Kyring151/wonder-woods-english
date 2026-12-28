window.LESSON_PACKS = window.LESSON_PACKS || [];

(function () {
  const C = window.makeLessonCard;
  window.LESSON_PACKS.push({
    id: 'colors',
    title: '彩虹自然 · 12词',
    badge: '🌈',
    description: '认识 7 种缤纷色彩和 5 个天空自然好朋友！',
    items: [
      C({ id: 'red', en: 'Red', zh: '红色', cue: '像气球一样的红色', shortEn: 'Bright red!', anim: 'anim-float', accepted: ['red'] }),
      C({ id: 'yellow', en: 'Yellow', zh: '黄色', cue: '暖暖的黄色', shortEn: 'Sunny yellow!', anim: 'anim-bounce', accepted: ['yellow'] }),
      C({ id: 'blue', en: 'Blue', zh: '蓝色', cue: '天空一样的蓝色', shortEn: 'Sky blue!', anim: 'anim-float', accepted: ['blue', 'blew'] }),
      C({ id: 'green', en: 'Green', zh: '绿色', cue: '小草树叶的绿色', shortEn: 'Green leaf!', anim: 'anim-wiggle', accepted: ['green'] }),
      C({ id: 'pink', en: 'Pink', zh: '粉色', cue: '甜甜的爱心粉色', shortEn: 'Pretty pink!', anim: 'anim-bounce', accepted: ['pink'] }),
      C({ id: 'purple', en: 'Purple', zh: '紫色', cue: '像宝石一样的紫色', shortEn: 'Magic purple!', anim: 'anim-float', accepted: ['purple'] }),
      C({ id: 'white', en: 'White', zh: '白色', cue: '像小雪人一样的白色', shortEn: 'Snow white!', anim: 'anim-wiggle', accepted: ['white'] }),
      C({ id: 'sun', en: 'Sun', zh: '太阳', cue: '笑眯眯的大太阳', shortEn: 'Happy sun!', anim: 'anim-wiggle', accepted: ['sun', 'son', 'sunny'] }),
      C({ id: 'moon', en: 'Moon', zh: '月亮', cue: '弯弯的晚安月亮', shortEn: 'Yellow moon!', anim: 'anim-float', accepted: ['moon'] }),
      C({ id: 'star', en: 'Star', zh: '星星', cue: '一闪一闪的小星星', shortEn: 'Little star!', anim: 'anim-bounce', accepted: ['star', 'stars'] }),
      C({ id: 'rainbow', en: 'Rainbow', zh: '彩虹', cue: '七彩的大彩虹', shortEn: 'Big rainbow!', anim: 'anim-float', accepted: ['rainbow', 'rain'] }),
      C({ id: 'flower', en: 'Flower', zh: '小花', cue: '香喷喷的小花朵', shortEn: 'Pretty flower!', anim: 'anim-wiggle', accepted: ['flower', 'flowers'] })
    ],
    roleplay: {
      title: '彩虹魔法画室 · 5幕互动',
      steps: [
        {
          promptZh: '拿起魔法画笔！先画太阳 Sun，还是月亮 Moon？',
          promptEn: 'Sun? Or Moon?',
          choices: [
            { labelEn: 'Sun!', labelZh: '画大太阳', artId: 'sun', accepted: ['sun'], replyZh: '暖洋洋的大太阳出来啦！', replyEn: 'Happy sun!' },
            { labelEn: 'Moon!', labelZh: '画弯月亮', artId: 'moon', accepted: ['moon'], replyZh: '弯弯的小月亮挂上天空！', replyEn: 'Yellow moon!' }
          ]
        },
        {
          promptZh: '给天空涂颜色！选蓝色 Blue，还是粉色 Pink？',
          promptEn: 'Blue? Or Pink?',
          choices: [
            { labelEn: 'Blue!', labelZh: '涂蓝色天空', artId: 'blue', accepted: ['blue'], replyZh: '蓝蓝的天空真漂亮！', replyEn: 'Sky blue!' },
            { labelEn: 'Pink!', labelZh: '涂粉色晚霞', artId: 'pink', accepted: ['pink'], replyZh: '粉粉的晚霞像棉花糖！', replyEn: 'Pretty pink!' }
          ]
        },
        {
          promptZh: '给草地变魔法！变出绿叶 Green，还是小花 Flower？',
          promptEn: 'Green? Or Flower?',
          choices: [
            { labelEn: 'Green!', labelZh: '变出绿草地', artId: 'green', accepted: ['green'], replyZh: '绿油油的小草长出来啦！', replyEn: 'Fresh green!' },
            { labelEn: 'Flower!', labelZh: '变出小花朵', artId: 'flower', accepted: ['flower'], replyZh: '草地开满香喷喷的小花！', replyEn: 'Pretty flower!' }
          ]
        },
        {
          promptZh: '选一颗魔法宝石吧！红色 Red，还是紫色 Purple？',
          promptEn: 'Red? Or Purple?',
          choices: [
            { labelEn: 'Red!', labelZh: '红色魔法', artId: 'red', accepted: ['red'], replyZh: '亮晶晶的红宝石飞起来啦！', replyEn: 'Bright red!' },
            { labelEn: 'Purple!', labelZh: '紫色魔法', artId: 'purple', accepted: ['purple'], replyZh: '神秘的紫宝石闪闪发光！', replyEn: 'Magic purple!' }
          ]
        },
        {
          promptZh: '最后变出大惊喜！彩虹 Rainbow，还是星星 Star？',
          promptEn: 'Rainbow? Or Star?',
          choices: [
            { labelEn: 'Rainbow!', labelZh: '变出大彩虹', artId: 'rainbow', accepted: ['rainbow'], replyZh: '哇！一道大彩虹！2 颗星星送给你！', replyEn: 'Big rainbow!' },
            { labelEn: 'Star!', labelZh: '变出小星星', artId: 'star', accepted: ['star'], replyZh: '满天亮晶晶小星星！送你 2 颗星！', replyEn: 'Twinkle star!' }
          ]
        }
      ]
    }
  });
})();
