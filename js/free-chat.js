// 纯前端离线中英同步儿童对话引擎（动态联动全部 76 个课程词汇）+ 可选摄像头看物
window.WonderFreeChat = (function () {
  // 全部改为短小易懂的“中英同步短语”，绝不用长难英语句子
  const TOPIC_SCRIPTS = {
    hello: {
      zh: '你好呀好朋友！开心吗？跟我一起说“我很开心”：',
      en: 'Hello! I am happy!'
    },
    animal: {
      zh: '猜猜我是谁？长耳朵、蹦蹦跳！小兔子的英文是：',
      en: 'Rabbit! Hop, hop!'
    },
    fruit: {
      zh: '你爱吃哪种水果呀？苹果 Apple，还是香蕉 Banana？',
      en: 'Apple? Or Banana?'
    },
    vehicle: {
      zh: '嘀嘀嘀出发啦！小汽车是 Car，大巴士是 Bus！',
      en: 'Beep! Car! Bus!'
    },
    body: {
      zh: '跟我做动作！拍拍手 Clap，跳一跳 Jump！',
      en: 'Clap, clap! Jump, jump!'
    },
    count: {
      zh: '一起拍手数数 1 到 5 吧！跟我念：',
      en: 'One, two, three, four, five!'
    },
    chant: {
      zh: '一闪一闪亮晶晶，小星星童谣来咯：',
      en: 'Twinkle, twinkle, little star!'
    }
  };

  const GENERAL_RULES = [
    {
      match: ['hello', 'hi', 'morning', '你好', '嗨', '早上好'],
      zh: '你好呀小宝贝！击个掌！',
      en: 'Hello! High five!'
    },
    {
      match: ['happy', 'good', 'great', '开心', '高兴'],
      zh: '我也超级开心！笑眯眯！',
      en: 'Happy! So happy!'
    },
    {
      match: ['one', 'two', 'three', 'four', 'five', '一', '二', '三', '四', '五'],
      zh: '一二三四五，你数得真准！',
      en: 'One, two, three, four, five!'
    },
    {
      match: ['thank', 'thanks', '谢谢'],
      zh: '不客气呀，真有礼貌！',
      en: 'You are welcome!'
    },
    {
      match: ['bye', 'goodbye', '再见', '拜拜'],
      zh: '拜拜啦好朋友，下次见！',
      en: 'Bye-bye!'
    },
    {
      match: ['love', 'like', '喜欢', '爱'],
      zh: '我也最喜欢你啦，抱一抱！',
      en: 'I like you!'
    }
  ];

  const FALLBACK_REPLIES = [
    { zh: '声音真响亮！跟我说一个颜色吧：红色 Red！', en: 'Good voice! Red!' },
    { zh: '真勇敢！再跟我读小猫咪 Cat 吧！', en: 'Super! Cat! Meow!' },
    { zh: '太棒啦！跟我一起欢呼：我是小明星！', en: 'Good job! Star!' }
  ];

  const CAMERA_COLORS = [
    { id: 'red', hex: '#FF5454', zh: '哇，这是红色！跟我念：', en: 'Red! Red!' },
    { id: 'yellow', hex: '#FFD93D', zh: '亮晶晶的黄色！跟我念：', en: 'Yellow! Yellow!' },
    { id: 'blue', hex: '#5BB5FF', zh: '蓝蓝的真漂亮！跟我念：', en: 'Blue! Blue!' },
    { id: 'green', hex: '#5FD175', zh: '森林一样的绿色！跟我念：', en: 'Green! Green!' },
    { id: 'pink', hex: '#FF85B3', zh: '甜甜的粉色宝贝！跟我念：', en: 'Pink! Pink!' },
    { id: 'purple', hex: '#A67BFF', zh: '酷酷的紫色宝贝！跟我念：', en: 'Purple! Purple!' }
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
    // 1. 优先匹配全部 76 个启蒙词卡（说中文或英文都能接住！）
    const hitItem = findMatchingLessonItem(clean);
    if (hitItem) {
      return {
        zh: `太棒啦，你说到${hitItem.zh}啦！来跟我念一遍：`,
        en: `${hitItem.en}! ${hitItem.en}!`,
        itemId: hitItem.id,
        matched: true
      };
    }
    // 2. 匹配高频日常打招呼/数数/礼貌词
    for (const rule of GENERAL_RULES) {
      if (rule.match.some((kw) => clean.includes(kw))) {
        return { en: rule.en, zh: rule.zh, matched: true };
      }
    }
    // 3. 鼓励兜底
    const fb = FALLBACK_REPLIES[fallbackIndex % FALLBACK_REPLIES.length];
    fallbackIndex++;
    return { en: fb.en, zh: fb.zh, matched: false };
  }

  return {
    CAMERA_COLORS,
    getTopicReply,
    generateReply
  };
})();
