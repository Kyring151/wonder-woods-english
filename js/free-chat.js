// 纯前端离线中英同步儿童对话引擎（富有语境节奏 + 联动 76 词库 + 音乐盒童谣）
window.WonderFreeChat = (function () {
  const TOPIC_SCRIPTS = {
    hello: {
      zh: '嗨！好朋友，见到你真开心呀！来，挥挥小手跟我大声打招呼吧！',
      en: 'Hello! Hello! I am so happy today!',
      sfx: 'celebrate'
    },
    animal: {
      zh: '嘘，竖起小耳朵猜猜看！谁长着长耳朵，爱吃胡萝卜，蹦蹦跳呀？',
      en: 'Hop, hop, hop! A cute little rabbit!',
      sfx: 'playHopSound'
    },
    fruit: {
      zh: '哇，好香呀！水果篮里有红红的苹果，还有弯弯的香蕉，你最想吃哪一个呢？',
      en: 'Yum, yum! Sweet apple, or yellow banana?',
      sfx: 'pop'
    },
    vehicle: {
      zh: '嘀嘀嘀！小司机准备出发咯！我们今天开小汽车，还是坐大巴士呀？',
      en: 'Beep, beep! Zoom! Fast car, big bus!',
      sfx: 'playCarHorn'
    },
    body: {
      zh: '音乐响起来啦！快站起来跟我一起动一动，拍拍手，高高跳起来！',
      en: 'Clap, clap, clap! Jump up high! Yay!',
      sfx: 'playClapBeat'
    },
    count: {
      zh: '伸出你的小手掌，跟着节拍一起开心地从一数到五吧！准备好了吗？',
      en: 'One! Two! Three! Four! Five! Yay!',
      sfx: 'playCountMelody'
    },
    chant: {
      zh: '小星星音乐盒打开啦，听着音乐，我们一起有节奏地唱小星星吧！',
      en: '🎵 Twinkle, twinkle, little star! How I wonder what you are! Up above the world so high, like a diamond in the sky! ✨',
      sfx: 'playTwinkleMelody'
    }
  };

  const GENERAL_RULES = [
    {
      match: ['hello', 'hi', 'morning', '你好', '嗨', '早上好'],
      zh: '你好呀小宝贝，见到你真开心，击个掌！',
      en: 'Hello! High five!'
    },
    {
      match: ['happy', 'good', 'great', '开心', '高兴'],
      zh: '我也超级开心，一起笑眯眯！',
      en: 'Happy! So happy!'
    },
    {
      match: ['one', 'two', 'three', 'four', 'five', '一', '二', '三', '四', '五'],
      zh: '一二三四五，你数得又准又响亮！',
      en: 'One, two, three, four, five!',
      sfx: 'playCountMelody'
    },
    {
      match: ['thank', 'thanks', '谢谢'],
      zh: '不客气呀，你真是个懂礼貌的小宝贝！',
      en: 'You are welcome!'
    },
    {
      match: ['bye', 'goodbye', '再见', '拜拜'],
      zh: '拜拜啦好朋友，下次再来找我玩哦！',
      en: 'Bye-bye!'
    },
    {
      match: ['love', 'like', '喜欢', '爱'],
      zh: '我也最喜欢你啦，给你一个大拥抱！',
      en: 'I like you!'
    }
  ];

  const FALLBACK_REPLIES = [
    { zh: '声音真响亮！跟我说一个颜色吧：红色 Red！', en: 'Good voice! Red!', itemId: 'red' },
    { zh: '真勇敢！再跟我读小猫咪 Cat 吧！', en: 'Super! Cat!', itemId: 'cat' },
    { zh: '太棒啦！跟我一起念小星星 Star 吧！', en: 'Good job! Star!', itemId: 'star' }
  ];

  const CAMERA_COLORS = [
    { id: 'red', hex: '#FF5454', zh: '这是亮亮的红色，跟我念：', en: 'Red! Red!' },
    { id: 'yellow', hex: '#FFD93D', zh: '温暖的黄色，跟我念：', en: 'Yellow! Yellow!' },
    { id: 'blue', hex: '#5BB5FF', zh: '蓝蓝的真漂亮，跟我念：', en: 'Blue! Blue!' },
    { id: 'green', hex: '#5FD175', zh: '森林一样的绿色，跟我念：', en: 'Green! Green!' },
    { id: 'pink', hex: '#FF85B3', zh: '甜甜的粉色，跟我念：', en: 'Pink! Pink!' },
    { id: 'purple', hex: '#A67BFF', zh: '神奇的紫色，跟我念：', en: 'Purple! Purple!' }
  ];

  let fallbackIndex = 0;

  function getTopicReply(topicKey) {
    return TOPIC_SCRIPTS[topicKey] || TOPIC_SCRIPTS.hello;
  }

  function findMatchingLessonItem(cleanText) {
    const packs = (window.WonderStorage && window.WonderStorage.getAllLessons()) || window.LESSON_PACKS || [];
    for (const pack of packs) {
      for (const item of pack.items || []) {
        const keywords = (item.accepted || []).concat([item.en.toLowerCase(), item.zh]);
        if (keywords.some((kw) => kw && cleanText.includes(String(kw).toLowerCase()))) {
          return item;
        }
      }
    }
    return null;
  }

  function generateReply(userText) {
    const clean = (userText || '').toLowerCase().trim();
    const hitItem = findMatchingLessonItem(clean);
    if (hitItem) {
      return {
        zh: `太棒啦，你说到${hitItem.zh}啦，再跟我念一遍：`,
        en: `${hitItem.en}! ${hitItem.en}!`,
        itemId: hitItem.id,
        matched: true
      };
    }
    for (const rule of GENERAL_RULES) {
      if (rule.match.some((kw) => clean.includes(kw))) {
        return { en: rule.en, zh: rule.zh, sfx: rule.sfx || '', matched: true };
      }
    }
    const fb = FALLBACK_REPLIES[fallbackIndex % FALLBACK_REPLIES.length];
    fallbackIndex++;
    return { en: fb.en, zh: fb.zh, itemId: fb.itemId, matched: false };
  }

  return {
    CAMERA_COLORS,
    getTopicReply,
    generateReply
  };
})();
