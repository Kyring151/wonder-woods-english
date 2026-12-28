window.LESSON_PACKS = window.LESSON_PACKS || [];

(function () {
  const C = window.makeLessonCard;
  window.LESSON_PACKS.push({
    id: 'fruits',
    title: '水果乐园 · 14词',
    badge: '🍎',
    description: '认识 14 种香甜水果，在水果小店用中英同步轻松点单！',
    items: [
      C({ id: 'apple', en: 'Apple', zh: '苹果', cue: '红红脆脆的苹果', shortEn: 'Red apple!', anim: 'anim-bounce', accepted: ['apple', 'an apple', 'aple', 'app'] }),
      C({ id: 'banana', en: 'Banana', zh: '香蕉', cue: '弯弯黄黄的香蕉', shortEn: 'Yellow banana!', anim: 'anim-wiggle', accepted: ['banana', 'nana', 'bananas'] }),
      C({ id: 'strawberry', en: 'Strawberry', zh: '草莓', cue: '酸酸甜甜的小草莓', shortEn: 'Sweet strawberry!', anim: 'anim-float', accepted: ['strawberry', 'berry'] }),
      C({ id: 'watermelon', en: 'Watermelon', zh: '西瓜', cue: '解渴的大西瓜', shortEn: 'Big watermelon!', anim: 'anim-bounce', accepted: ['watermelon', 'melon'] }),
      C({ id: 'grape', en: 'Grape', zh: '葡萄', cue: '紫色的一串葡萄', shortEn: 'Purple grape!', anim: 'anim-wiggle', accepted: ['grape', 'grapes', 'great'] }),
      C({ id: 'orange', en: 'Orange', zh: '橙子', cue: '香喷喷的圆橙子', shortEn: 'Sweet orange!', anim: 'anim-float', accepted: ['orange', 'oranges'] }),
      C({ id: 'peach', en: 'Peach', zh: '桃子', cue: '粉粉嫩嫩的大桃子', shortEn: 'Pink peach!', anim: 'anim-bounce', accepted: ['peach', 'beach', 'peaches'] }),
      C({ id: 'pear', en: 'Pear', zh: '梨子', cue: '水灵灵的黄梨子', shortEn: 'Yummy pear!', anim: 'anim-wiggle', accepted: ['pear', 'bear', 'pair'] }),
      C({ id: 'cherry', en: 'Cherry', zh: '樱桃', cue: '红彤彤的小樱桃', shortEn: 'Red cherry!', anim: 'anim-float', accepted: ['cherry', 'cherries', 'jerry'] }),
      C({ id: 'mango', en: 'Mango', zh: '芒果', cue: '金黄香甜的大芒果', shortEn: 'Sweet mango!', anim: 'anim-bounce', accepted: ['mango', 'mangoes'] }),
      C({ id: 'pineapple', en: 'Pineapple', zh: '菠萝', cue: '戴绿帽子的大菠萝', shortEn: 'Yellow pineapple!', anim: 'anim-wiggle', accepted: ['pineapple', 'pine apple'] }),
      C({ id: 'lemon', en: 'Lemon', zh: '柠檬', cue: '酸溜溜的黄柠檬', shortEn: 'Yellow lemon!', anim: 'anim-float', accepted: ['lemon', 'lemons'] }),
      C({ id: 'blueberry', en: 'Blueberry', zh: '蓝莓', cue: '圆圆小小的蓝莓', shortEn: 'Blueberry!', anim: 'anim-bounce', accepted: ['blueberry', 'berry', 'blue'] }),
      C({ id: 'kiwi', en: 'Kiwi', zh: '猕猴桃', cue: '里面绿绿的猕猴桃', shortEn: 'Green kiwi!', anim: 'anim-wiggle', accepted: ['kiwi', 'key'] })
    ],
    roleplay: {
      title: '森林水果小店 · 5幕互动',
      steps: [
        {
          promptZh: '欢迎来水果店！想吃苹果 Apple，还是香蕉 Banana？',
          promptEn: 'Apple? Or Banana?',
          choices: [
            { labelEn: 'Apple!', labelZh: '我要苹果', artId: 'apple', accepted: ['apple'], replyZh: '给你脆脆的大红苹果！', replyEn: 'Yummy apple!' },
            { labelEn: 'Banana!', labelZh: '我要香蕉', artId: 'banana', accepted: ['banana'], replyZh: '给你甜甜的黄香蕉！', replyEn: 'Sweet banana!' }
          ]
        },
        {
          promptZh: '选一个粉粉红红的水果吧！桃子 Peach，还是草莓 Strawberry？',
          promptEn: 'Peach? Or Strawberry?',
          choices: [
            { labelEn: 'Peach!', labelZh: '我要桃子', artId: 'peach', accepted: ['peach'], replyZh: '香香的大桃子装好啦！', replyEn: 'Sweet peach!' },
            { labelEn: 'Strawberry!', labelZh: '我要草莓', artId: 'strawberry', accepted: ['strawberry', 'berry'], replyZh: '甜甜的小草莓送给你！', replyEn: 'Yummy strawberry!' }
          ]
        },
        {
          promptZh: '夏天好热呀，吃西瓜 Watermelon 还是芒果 Mango？',
          promptEn: 'Watermelon? Or Mango?',
          choices: [
            { labelEn: 'Watermelon!', labelZh: '我要西瓜', artId: 'watermelon', accepted: ['watermelon', 'melon'], replyZh: '冰甜大西瓜来咯！', replyEn: 'Big watermelon!' },
            { labelEn: 'Mango!', labelZh: '我要芒果', artId: 'mango', accepted: ['mango'], replyZh: '金黄大芒果真香！', replyEn: 'Yummy mango!' }
          ]
        },
        {
          promptZh: '再挑一串小小水果吧！葡萄 Grape 还是樱桃 Cherry？',
          promptEn: 'Grape? Or Cherry?',
          choices: [
            { labelEn: 'Grape!', labelZh: '我要葡萄', artId: 'grape', accepted: ['grape'], replyZh: '一串紫葡萄给你！', replyEn: 'Purple grape!' },
            { labelEn: 'Cherry!', labelZh: '我要樱桃', artId: 'cherry', accepted: ['cherry'], replyZh: '红红小樱桃给你！', replyEn: 'Red cherry!' }
          ]
        },
        {
          promptZh: '水果篮装满啦！有礼貌地说“谢谢”或者“拜拜”吧！',
          promptEn: 'Thank you! Or Bye-bye!',
          choices: [
            { labelEn: 'Thank you!', labelZh: '谢谢你！', artId: 'pineapple', accepted: ['thank', 'thanks'], replyZh: '不客气！送你 2 颗大星星！', replyEn: 'You are welcome!' },
            { labelEn: 'Bye-bye!', labelZh: '拜拜！', artId: 'orange', accepted: ['bye'], replyZh: '拜拜小顾客，演得真棒！', replyEn: 'Bye-bye!' }
          ]
        }
      ]
    }
  });
})();
