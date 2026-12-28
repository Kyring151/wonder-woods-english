window.LESSON_PACKS = window.LESSON_PACKS || [];

(function () {
  const C = window.makeLessonCard;
  window.LESSON_PACKS.push({
    id: 'animals',
    title: '动物小镇 · 16词',
    badge: '🦊',
    description: '认识 16 位可爱动物好朋友，一起开热闹的森林派对！',
    items: [
      C({ id: 'rabbit', en: 'Rabbit', zh: '小兔子', cue: '长耳朵蹦蹦跳的小兔子', shortEn: 'Cute rabbit!', anim: 'anim-bounce', accepted: ['rabbit', 'bunny'] }),
      C({ id: 'fox', en: 'Fox', zh: '小狐狸', cue: '聪明温柔的小狐狸', shortEn: 'Orange fox!', anim: 'anim-wiggle', accepted: ['fox', 'box'] }),
      C({ id: 'cat', en: 'Cat', zh: '小猫咪', cue: '喵喵叫的小猫咪', shortEn: 'Meow, cat!', anim: 'anim-float', accepted: ['cat', 'kitty', 'meow'] }),
      C({ id: 'dog', en: 'Dog', zh: '小狗狗', cue: '汪汪摇尾巴的小狗狗', shortEn: 'Woof, dog!', anim: 'anim-bounce', accepted: ['dog', 'puppy'] }),
      C({ id: 'elephant', en: 'Elephant', zh: '大象', cue: '长长鼻子的大象', shortEn: 'Big elephant!', anim: 'anim-wiggle', accepted: ['elephant'] }),
      C({ id: 'duck', en: 'Duck', zh: '小鸭子', cue: '嘎嘎游泳的小黄鸭', shortEn: 'Quack, duck!', anim: 'anim-float', accepted: ['duck', 'quack'] }),
      C({ id: 'lion', en: 'Lion', zh: '狮子', cue: '威风凛凛的大狮子', shortEn: 'Roar, lion!', anim: 'anim-bounce', accepted: ['lion', 'line'] }),
      C({ id: 'panda', en: 'Panda', zh: '熊猫', cue: '圆滚滚爱吃竹子的熊猫', shortEn: 'Cute panda!', anim: 'anim-wiggle', accepted: ['panda'] }),
      C({ id: 'tiger', en: 'Tiger', zh: '老虎', cue: '额头有花纹的大老虎', shortEn: 'Big tiger!', anim: 'anim-bounce', accepted: ['tiger'] }),
      C({ id: 'monkey', en: 'Monkey', zh: '小猴子', cue: '爱吃香蕉的小猴子', shortEn: 'Happy monkey!', anim: 'anim-wiggle', accepted: ['monkey'] }),
      C({ id: 'bear', en: 'Bear', zh: '小熊', cue: '毛茸茸爱吃蜂蜜的小熊', shortEn: 'Brown bear!', anim: 'anim-float', accepted: ['bear', 'pear'] }),
      C({ id: 'frog', en: 'Frog', zh: '青蛙', cue: '呱呱跳的小青蛙', shortEn: 'Green frog!', anim: 'anim-bounce', accepted: ['frog'] }),
      C({ id: 'bird', en: 'Bird', zh: '小鸟', cue: '叽叽喳喳飞的小鸟', shortEn: 'Blue bird!', anim: 'anim-float', accepted: ['bird'] }),
      C({ id: 'fish', en: 'Fish', zh: '小鱼', cue: '吐泡泡游泳的小鱼', shortEn: 'Swim, fish!', anim: 'anim-wiggle', accepted: ['fish'] }),
      C({ id: 'pig', en: 'Pig', zh: '小猪', cue: '粉粉圆鼻子的小猪', shortEn: 'Pink pig!', anim: 'anim-bounce', accepted: ['pig', 'big'] }),
      C({ id: 'cow', en: 'Cow', zh: '奶牛', cue: '哞哞产牛奶的大奶牛', shortEn: 'Moo, cow!', anim: 'anim-float', accepted: ['cow', 'moo'] })
    ],
    roleplay: {
      title: '动物小镇派对 · 5幕互动',
      steps: [
        {
          promptZh: '咚咚咚谁敲门啦？先请小猫 Cat 还是小狗 Dog 进来？',
          promptEn: 'Cat? Or Dog?',
          choices: [
            { labelEn: 'Hello, Cat!', labelZh: '你好小猫咪', artId: 'cat', accepted: ['cat', 'hello'], replyZh: '喵喵！小猫咪说你好呀！', replyEn: 'Meow! Hello!' },
            { labelEn: 'Hello, Dog!', labelZh: '你好小狗狗', artId: 'dog', accepted: ['dog', 'hello'], replyZh: '汪汪！小狗狗摇尾巴啦！', replyEn: 'Woof! Hello!' }
          ]
        },
        {
          promptZh: '谁最爱吃竹子和蜂蜜呀？选熊猫 Panda 还是小熊 Bear？',
          promptEn: 'Panda? Or Bear?',
          choices: [
            { labelEn: 'Panda!', labelZh: '选大熊猫', artId: 'panda', accepted: ['panda'], replyZh: '圆滚滚的熊猫来抱抱你！', replyEn: 'Cute panda!' },
            { labelEn: 'Bear!', labelZh: '选棕小熊', artId: 'bear', accepted: ['bear'], replyZh: '小熊带来甜甜的蜂蜜！', replyEn: 'Happy bear!' }
          ]
        },
        {
          promptZh: '小池塘里谁在玩水？青蛙 Frog 还是小鱼 Fish？',
          promptEn: 'Frog? Or Fish?',
          choices: [
            { labelEn: 'Frog!', labelZh: '绿青蛙跳跳', artId: 'frog', accepted: ['frog'], replyZh: '呱呱！小青蛙跳得好高！', replyEn: 'Jump, frog!' },
            { labelEn: 'Fish!', labelZh: '小鱼吐泡泡', artId: 'fish', accepted: ['fish'], replyZh: '咕噜噜！小鱼游过来啦！', replyEn: 'Swim, fish!' }
          ]
        },
        {
          promptZh: '森林音乐响起！请大象 Elephant 还是小猴 Monkey 领舞？',
          promptEn: 'Elephant? Or Monkey?',
          choices: [
            { labelEn: 'Elephant!', labelZh: '大象跳舞', artId: 'elephant', accepted: ['elephant'], replyZh: '咚咚哒！大象甩着鼻子跳！', replyEn: 'Big elephant!' },
            { labelEn: 'Monkey!', labelZh: '小猴跳舞', artId: 'monkey', accepted: ['monkey'], replyZh: '嘻嘻！小猴子翻跟头啦！', replyEn: 'Happy monkey!' }
          ]
        },
        {
          promptZh: '派对太开心啦！跟大家一起欢呼一句吧！',
          promptEn: 'I am happy! Or Good job!',
          choices: [
            { labelEn: 'I am happy!', labelZh: '我好开心！', artId: 'rabbit', accepted: ['happy'], replyZh: '耶！动物朋友们送你 2 颗星星！', replyEn: 'So happy!' },
            { labelEn: 'Good job!', labelZh: '大家真棒！', artId: 'lion', accepted: ['good'], replyZh: '大狮子鼓掌夸你真棒！', replyEn: 'Good job!' }
          ]
        }
      ]
    }
  });
})();
