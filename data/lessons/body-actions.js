window.LESSON_PACKS = window.LESSON_PACKS || [];

(function () {
  const C = window.makeLessonCard;
  window.LESSON_PACKS.push({
    id: 'body-actions',
    title: '身体与动作 · 12词',
    badge: '🤸',
    description: '指一指五官、动一动身体，边玩边听懂 12 个动作英文！',
    items: [
      C({ id: 'eye', en: 'Eye', zh: '眼睛', cue: '亮晶晶眨一眨的眼睛', shortEn: 'My eye!', anim: 'anim-float', accepted: ['eye', 'eyes', 'i'] }),
      C({ id: 'ear', en: 'Ear', zh: '耳朵', cue: '听声音的小耳朵', shortEn: 'My ear!', anim: 'anim-wiggle', accepted: ['ear', 'ears'] }),
      C({ id: 'nose', en: 'Nose', zh: '鼻子', cue: '闻花香的小鼻子', shortEn: 'My nose!', anim: 'anim-bounce', accepted: ['nose', 'no'] }),
      C({ id: 'mouth', en: 'Mouth', zh: '嘴巴', cue: '笑眯眯爱说话的嘴巴', shortEn: 'My mouth!', anim: 'anim-float', accepted: ['mouth', 'mouse'] }),
      C({ id: 'hand', en: 'Hand', zh: '小手', cue: '招招手的小手掌', shortEn: 'My hand!', anim: 'anim-wiggle', accepted: ['hand', 'hands'] }),
      C({ id: 'foot', en: 'Foot', zh: '小脚', cue: '踩踩地的小脚丫', shortEn: 'My foot!', anim: 'anim-bounce', accepted: ['foot', 'feet', 'food'] }),
      C({ id: 'jump', en: 'Jump', zh: '跳一跳', cue: '像小兔子一样跳一跳', shortEn: 'Jump, jump!', anim: 'anim-bounce', accepted: ['jump'] }),
      C({ id: 'run', en: 'Run', zh: '跑一跑', cue: '迈开腿快快跑一跑', shortEn: 'Run, run!', anim: 'anim-wiggle', accepted: ['run'] }),
      C({ id: 'clap', en: 'Clap', zh: '拍拍手', cue: '啪啪啪开心地拍拍手', shortEn: 'Clap, clap!', anim: 'anim-bounce', accepted: ['clap', 'club'] }),
      C({ id: 'sleep', en: 'Sleep', zh: '睡觉', cue: '闭上眼睛呼呼睡觉', shortEn: 'Go to sleep!', anim: 'anim-float', accepted: ['sleep'] }),
      C({ id: 'eat', en: 'Eat', zh: '吃东西', cue: '张大嘴巴香香吃东西', shortEn: 'Yum, eat!', anim: 'anim-wiggle', accepted: ['eat', 'it'] }),
      C({ id: 'drink', en: 'Drink', zh: '喝水', cue: '咕嘟咕嘟大口喝水', shortEn: 'Drink water!', anim: 'anim-float', accepted: ['drink'] })
    ],
    roleplay: {
      title: '森林小体操 · 5幕互动',
      steps: [
        {
          promptZh: '小体操开始！先指一指眼睛 Eye，还是鼻子 Nose？',
          promptEn: 'Eye? Or Nose?',
          choices: [
            { labelEn: 'Eye!', labelZh: '眨眨眼睛', artId: 'eye', accepted: ['eye'], replyZh: '眨眨亮晶晶的大眼睛！', replyEn: 'Blink, eye!' },
            { labelEn: 'Nose!', labelZh: '摸摸鼻子', artId: 'nose', accepted: ['nose'], replyZh: '点一点可爱的小鼻子！', replyEn: 'Cute nose!' }
          ]
        },
        {
          promptZh: '听音乐啦！摸摸耳朵 Ear，还是张开嘴巴 Mouth 笑一笑？',
          promptEn: 'Ear? Or Mouth?',
          choices: [
            { labelEn: 'Ear!', labelZh: '拉拉耳朵', artId: 'ear', accepted: ['ear'], replyZh: '竖起小耳朵听得真仔细！', replyEn: 'Good ear!' },
            { labelEn: 'Mouth!', labelZh: '哈哈张嘴笑', artId: 'mouth', accepted: ['mouth'], replyZh: '哈哈笑得真灿烂！', replyEn: 'Happy mouth!' }
          ]
        },
        {
          promptZh: '一起动起来！跳一跳 Jump，还是拍拍手 Clap？',
          promptEn: 'Jump? Or Clap?',
          choices: [
            { labelEn: 'Jump!', labelZh: '原地跳三下', artId: 'jump', accepted: ['jump'], replyZh: '蹦蹦蹦！跳得像小兔子一样高！', replyEn: 'Jump, jump!' },
            { labelEn: 'Clap!', labelZh: '啪啪拍拍手', artId: 'clap', accepted: ['clap'], replyZh: '啪啪啪！拍手节奏真棒！', replyEn: 'Clap, clap!' }
          ]
        },
        {
          promptZh: '运动完有点累啦！想吃东西 Eat，还是喝水 Drink？',
          promptEn: 'Eat? Or Drink?',
          choices: [
            { labelEn: 'Eat!', labelZh: '香香吃东西', artId: 'eat', accepted: ['eat'], replyZh: '啊呜啊呜，补充能量！', replyEn: 'Yum, eat!' },
            { labelEn: 'Drink!', labelZh: '咕嘟喝口水', artId: 'drink', accepted: ['drink'], replyZh: '咕嘟咕嘟，喝水真舒服！', replyEn: 'Good, drink!' }
          ]
        },
        {
          promptZh: '晚上到啦！向伙伴挥挥手 Hand，还是准备睡觉 Sleep？',
          promptEn: 'Hand? Or Sleep?',
          choices: [
            { labelEn: 'Hand!', labelZh: '挥挥小手再见', artId: 'hand', accepted: ['hand'], replyZh: '挥挥手再见！送你 2 颗活力星！', replyEn: 'Bye! Hand!' },
            { labelEn: 'Sleep!', labelZh: '晚安呼呼睡觉', artId: 'sleep', accepted: ['sleep'], replyZh: '晚安小宝贝！送你 2 颗月亮星！', replyEn: 'Good night, sleep!' }
          ]
        }
      ]
    }
  });
})();
