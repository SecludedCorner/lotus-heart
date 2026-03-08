// 84 題題庫：7 組 × 12 題，每次從每組隨機抽 1 題 = 7 題
// 同組內計分結構相同，保證任意組合都能覆蓋全部 7 維度 × 8 MBTI = 56 面向
//
// 七個維度：執迷(attachment)、自卑(self-doubt)、包容(acceptance)、
//          倦怠(weariness)、覺察(awareness)、慈悲(compassion)、信心(faith)

const questionGroups = [
  // ===== 第一組：心理負擔 =====
  // A={compassion:3, weariness:2}, B={attachment:3, awareness:1},
  // C={self-doubt:3, weariness:1}, D={awareness:1, weariness:1, attachment:1}
  {
    theme: '心理負擔',
    questions: [
      { id: 101, text: '最近，什麼事情最讓你心裡沉甸甸的？', options: [
        { text: '一直在付出，卻覺得自己快被掏空了', scores: { compassion: 3, weariness: 2 } },
        { text: '想改變現狀，但就是跨不出那一步', scores: { attachment: 3, awareness: 1 } },
        { text: '不管怎麼努力，都覺得自己不夠好', scores: { 'self-doubt': 3, weariness: 1 } },
        { text: '說不上來，就是覺得生活少了點什麼', scores: { awareness: 1, weariness: 1, attachment: 1 } }
      ]},
      { id: 102, text: '如果可以卸下一個重擔，你最想放下什麼？', options: [
        { text: '那些別人對我的期待和依賴', scores: { compassion: 3, weariness: 2 } },
        { text: '一直捨不得離開的某個習慣或狀態', scores: { attachment: 3, awareness: 1 } },
        { text: '心裡那個「我不夠好」的聲音', scores: { 'self-doubt': 3, weariness: 1 } },
        { text: '一種說不清的沉重感', scores: { awareness: 1, weariness: 1, attachment: 1 } }
      ]},
      { id: 103, text: '深夜睡不著時，腦海裡最常浮現的是？', options: [
        { text: '今天是不是又對誰付出太多了', scores: { compassion: 3, weariness: 2 } },
        { text: '那件一直想做卻沒有行動的事', scores: { attachment: 3, awareness: 1 } },
        { text: '自己哪裡還可以再做得更好', scores: { 'self-doubt': 3, weariness: 1 } },
        { text: '不是什麼具體的事，就是莫名的焦慮', scores: { awareness: 1, weariness: 1, attachment: 1 } }
      ]},
      { id: 104, text: '朋友問「最近還好嗎？」，你心裡真正的答案是？', options: [
        { text: '有點累，但不好意思說出口', scores: { compassion: 3, weariness: 2 } },
        { text: '不太好，但我也不知道該怎麼改變', scores: { attachment: 3, awareness: 1 } },
        { text: '還好吧，但心裡總覺得不踏實', scores: { 'self-doubt': 3, weariness: 1 } },
        { text: '說不上好不好，就是有點空空的', scores: { awareness: 1, weariness: 1, attachment: 1 } }
      ]},
      { id: 105, text: '如果可以讓一個人完全理解你，你最想讓他看見？', options: [
        { text: '我的付出其實讓我很疲憊', scores: { compassion: 3, weariness: 2 } },
        { text: '我被困在一個不喜歡的狀態裡', scores: { attachment: 3, awareness: 1 } },
        { text: '我對自己有多嚴格、多不放過自己', scores: { 'self-doubt': 3, weariness: 1 } },
        { text: '我心裡那種模模糊糊的不安', scores: { awareness: 1, weariness: 1, attachment: 1 } }
      ]},
      { id: 106, text: '回顧最近一個月，消耗你最多能量的是？', options: [
        { text: '照顧別人的情緒和需求', scores: { compassion: 3, weariness: 2 } },
        { text: '和自己的拖延與猶豫拉扯', scores: { attachment: 3, awareness: 1 } },
        { text: '對自己的批評和懷疑', scores: { 'self-doubt': 3, weariness: 1 } },
        { text: '一種持續的低落，但說不出原因', scores: { awareness: 1, weariness: 1, attachment: 1 } }
      ]},
      { id: 107, text: '你心裡有個一直沒說出口的煩惱，它最接近？', options: [
        { text: '我付出了很多，但沒人看見', scores: { compassion: 3, weariness: 2 } },
        { text: '我知道該改變，卻一直在原地打轉', scores: { attachment: 3, awareness: 1 } },
        { text: '我真的很怕自己不夠好', scores: { 'self-doubt': 3, weariness: 1 } },
        { text: '我覺得生活在運轉，但我好像不在裡面', scores: { awareness: 1, weariness: 1, attachment: 1 } }
      ]},
      { id: 108, text: '如果把此刻的心情寫成一封信，最重要的一句話是？', options: [
        { text: '我好累，可以不用再為別人堅強嗎？', scores: { compassion: 3, weariness: 2 } },
        { text: '為什麼我明明不喜歡現狀，卻走不開？', scores: { attachment: 3, awareness: 1 } },
        { text: '我到底要多努力，才能覺得自己可以？', scores: { 'self-doubt': 3, weariness: 1 } },
        { text: '我好像漏掉了什麼重要的東西，但不知道是什麼', scores: { awareness: 1, weariness: 1, attachment: 1 } }
      ]},
      { id: 109, text: '你覺得現在生活中最大的「卡住」是？', options: [
        { text: '付出太多，已經不知道怎麼為自己充電', scores: { compassion: 3, weariness: 2 } },
        { text: '明明看到問題了，卻缺少行動的勇氣', scores: { attachment: 3, awareness: 1 } },
        { text: '心裡有個聲音一直在說我不夠好', scores: { 'self-doubt': 3, weariness: 1 } },
        { text: '沒有明確的問題，就是覺得不對勁', scores: { awareness: 1, weariness: 1, attachment: 1 } }
      ]},
      { id: 110, text: '最近最讓你嘆氣的事情是？', options: [
        { text: '又在替別人操心了，自己的事反而擱著', scores: { compassion: 3, weariness: 2 } },
        { text: '又一次對自己妥協，沒有做出改變', scores: { attachment: 3, awareness: 1 } },
        { text: '又在跟別人比較，覺得自己差很遠', scores: { 'self-doubt': 3, weariness: 1 } },
        { text: '就是覺得日子過得很乏味', scores: { awareness: 1, weariness: 1, attachment: 1 } }
      ]},
      { id: 111, text: '如果可以對過去一週的自己說一句話，你會說？', options: [
        { text: '你不用總是照顧別人，先照顧好自己吧', scores: { compassion: 3, weariness: 2 } },
        { text: '不要再拖了，踏出去就對了', scores: { attachment: 3, awareness: 1 } },
        { text: '你已經夠好了，不需要再證明什麼', scores: { 'self-doubt': 3, weariness: 1 } },
        { text: '停下來想想，你真正想要的是什麼', scores: { awareness: 1, weariness: 1, attachment: 1 } }
      ]},
      { id: 112, text: '有一種情緒最近常常出現，它是？', options: [
        { text: '疲憊——不是身體累，是心累', scores: { compassion: 3, weariness: 2 } },
        { text: '無力——知道方向卻動不了', scores: { attachment: 3, awareness: 1 } },
        { text: '焦慮——總覺得自己做得不夠', scores: { 'self-doubt': 3, weariness: 1 } },
        { text: '茫然——不知道自己到底怎麼了', scores: { awareness: 1, weariness: 1, attachment: 1 } }
      ]}
    ]
  },

  // ===== 第二組：人際角色 =====
  // A={compassion:3, self-doubt:1}, B={awareness:3, faith:1},
  // C={compassion:2, self-doubt:2, attachment:1}, D={faith:2, awareness:1}
  {
    theme: '人際角色',
    questions: [
      { id: 201, text: '在人際關係中，你最常扮演的角色是？', options: [
        { text: '傾聽者——大家有心事都來找我', scores: { compassion: 3, 'self-doubt': 1 } },
        { text: '分析者——幫大家看清問題、理清思路', scores: { awareness: 3, faith: 1 } },
        { text: '照顧者——默默付出，不太表達自己的需要', scores: { compassion: 2, 'self-doubt': 2, attachment: 1 } },
        { text: '推動者——帶大家往前走、做決定', scores: { faith: 2, awareness: 1 } }
      ]},
      { id: 202, text: '朋友圈裡，別人最常用什麼方式需要你？', options: [
        { text: '需要有人聽他說話的時候就會找我', scores: { compassion: 3, 'self-doubt': 1 } },
        { text: '遇到複雜問題會來問我怎麼分析', scores: { awareness: 3, faith: 1 } },
        { text: '需要有人幫忙處理麻煩事就想到我', scores: { compassion: 2, 'self-doubt': 2, attachment: 1 } },
        { text: '需要有人拍板做決定的時候靠我', scores: { faith: 2, awareness: 1 } }
      ]},
      { id: 203, text: '在一個團隊裡，你自然而然會做的事是？', options: [
        { text: '關注每個人的狀態，確保沒人被忽略', scores: { compassion: 3, 'self-doubt': 1 } },
        { text: '觀察全局，指出大家沒注意到的問題', scores: { awareness: 3, faith: 1 } },
        { text: '主動接下別人不想做的事，讓大家輕鬆些', scores: { compassion: 2, 'self-doubt': 2, attachment: 1 } },
        { text: '設定目標和方向，推動進度', scores: { faith: 2, awareness: 1 } }
      ]},
      { id: 204, text: '當朋友之間起衝突，你通常會？', options: [
        { text: '兩邊都聽，讓他們覺得被理解', scores: { compassion: 3, 'self-doubt': 1 } },
        { text: '客觀分析來龍去脈，找出問題所在', scores: { awareness: 3, faith: 1 } },
        { text: '先安撫大家的情緒，自己的立場先放一邊', scores: { compassion: 2, 'self-doubt': 2, attachment: 1 } },
        { text: '直接提出解決方案，不想拖太久', scores: { faith: 2, awareness: 1 } }
      ]},
      { id: 205, text: '你和別人相處時，最怕的是？', options: [
        { text: '對方難過了我卻不知道怎麼幫', scores: { compassion: 3, 'self-doubt': 1 } },
        { text: '對方看不到問題的本質，一直繞圈', scores: { awareness: 3, faith: 1 } },
        { text: '自己的付出被當成理所當然', scores: { compassion: 2, 'self-doubt': 2, attachment: 1 } },
        { text: '大家猶豫不決，事情停滯不前', scores: { faith: 2, awareness: 1 } }
      ]},
      { id: 206, text: '在聚會中，你通常是那個？', options: [
        { text: '默默觀察誰需要被關心，然後走過去', scores: { compassion: 3, 'self-doubt': 1 } },
        { text: '聊天時總是拋出讓人思考的觀點', scores: { awareness: 3, faith: 1 } },
        { text: '忙前忙後張羅一切，但不太會享受', scores: { compassion: 2, 'self-doubt': 2, attachment: 1 } },
        { text: '提議下一步做什麼、去哪裡的人', scores: { faith: 2, awareness: 1 } }
      ]},
      { id: 207, text: '別人最常對你說的話是？', options: [
        { text: '「跟你聊完心情好多了」', scores: { compassion: 3, 'self-doubt': 1 } },
        { text: '「你怎麼什麼都看得那麼透」', scores: { awareness: 3, faith: 1 } },
        { text: '「你真的太好了，不用這麼辛苦」', scores: { compassion: 2, 'self-doubt': 2, attachment: 1 } },
        { text: '「還好有你在，不然不知道怎麼辦」', scores: { faith: 2, awareness: 1 } }
      ]},
      { id: 208, text: '你對人際關係最大的期待是？', options: [
        { text: '真心的連結——彼此能說出真正的感受', scores: { compassion: 3, 'self-doubt': 1 } },
        { text: '有深度的交流——能一起思考人生的大問題', scores: { awareness: 3, faith: 1 } },
        { text: '被看見——希望有人也來照顧我', scores: { compassion: 2, 'self-doubt': 2, attachment: 1 } },
        { text: '共同成長——一起變得更好', scores: { faith: 2, awareness: 1 } }
      ]},
      { id: 209, text: '你在關係中最容易感到疲累的時刻是？', options: [
        { text: '聽了太多別人的困擾，自己也跟著沉重', scores: { compassion: 3, 'self-doubt': 1 } },
        { text: '明明看到問題，但對方聽不進去', scores: { awareness: 3, faith: 1 } },
        { text: '一直付出，但很少收到回報', scores: { compassion: 2, 'self-doubt': 2, attachment: 1 } },
        { text: '帶著大家走了好遠，但沒人感謝你', scores: { faith: 2, awareness: 1 } }
      ]},
      { id: 210, text: '如果用一個詞形容你在關係中的位置？', options: [
        { text: '港灣——讓人靠岸休息的地方', scores: { compassion: 3, 'self-doubt': 1 } },
        { text: '燈塔——照亮方向的人', scores: { awareness: 3, faith: 1 } },
        { text: '橋樑——連結所有人，自己卻承受重量', scores: { compassion: 2, 'self-doubt': 2, attachment: 1 } },
        { text: '引擎——讓事情動起來的力量', scores: { faith: 2, awareness: 1 } }
      ]},
      { id: 211, text: '在關係中，你最不擅長的是？', options: [
        { text: '拒絕別人的請求，害怕讓人失望', scores: { compassion: 3, 'self-doubt': 1 } },
        { text: '表達柔軟的情感，總是用分析代替關心', scores: { awareness: 3, faith: 1 } },
        { text: '開口求助，覺得自己應該能搞定', scores: { compassion: 2, 'self-doubt': 2, attachment: 1 } },
        { text: '放慢腳步，配合別人的節奏', scores: { faith: 2, awareness: 1 } }
      ]},
      { id: 212, text: '回想一段讓你印象深刻的友誼，你在其中是？', options: [
        { text: '那個永遠願意傾聽的人', scores: { compassion: 3, 'self-doubt': 1 } },
        { text: '那個在關鍵時刻提供觀點的人', scores: { awareness: 3, faith: 1 } },
        { text: '那個做最多卻說最少的人', scores: { compassion: 2, 'self-doubt': 2, attachment: 1 } },
        { text: '那個在迷茫時帶大家找到方向的人', scores: { faith: 2, awareness: 1 } }
      ]}
    ]
  },

  // ===== 第三組：放下 =====
  // A={attachment:3, awareness:1}, B={acceptance:3, compassion:1},
  // C={awareness:2, faith:1, acceptance:1}, D={self-doubt:2, attachment:1}
  {
    theme: '放下',
    questions: [
      { id: 301, text: '面對「放下」這件事，你心裡最真實的感覺？', options: [
        { text: '道理都懂，但真的做不到', scores: { attachment: 3, awareness: 1 } },
        { text: '不需要刻意放下，接受它就好', scores: { acceptance: 3, compassion: 1 } },
        { text: '在慢慢學，有些東西已經能放下了', scores: { awareness: 2, faith: 1, acceptance: 1 } },
        { text: '其實不太知道自己該放下什麼', scores: { 'self-doubt': 2, attachment: 1 } }
      ]},
      { id: 302, text: '對你來說，「放手」最難的部分是？', options: [
        { text: '明明知道該放了，手就是不肯鬆開', scores: { attachment: 3, awareness: 1 } },
        { text: '其實我不覺得特別難，時候到了就放了', scores: { acceptance: 3, compassion: 1 } },
        { text: '需要一些時間，但我相信自己會走到那裡', scores: { awareness: 2, faith: 1, acceptance: 1 } },
        { text: '不確定放了之後自己還剩下什麼', scores: { 'self-doubt': 2, attachment: 1 } }
      ]},
      { id: 303, text: '當一段關係走到盡頭，你通常會？', options: [
        { text: '拖很久，即使知道該結束了', scores: { attachment: 3, awareness: 1 } },
        { text: '感謝這段經歷，然後祝福對方', scores: { acceptance: 3, compassion: 1 } },
        { text: '傷心一陣子，但會慢慢走出來', scores: { awareness: 2, faith: 1, acceptance: 1 } },
        { text: '反覆想到底是不是自己的問題', scores: { 'self-doubt': 2, attachment: 1 } }
      ]},
      { id: 304, text: '面對人生的「不得不」，你的態度比較像？', options: [
        { text: '嘴上說接受了，但心裡還在抗拒', scores: { attachment: 3, awareness: 1 } },
        { text: '順其自然，生命自有安排', scores: { acceptance: 3, compassion: 1 } },
        { text: '試著找到其中的意義', scores: { awareness: 2, faith: 1, acceptance: 1 } },
        { text: '不知道該怎麼面對，覺得很迷茫', scores: { 'self-doubt': 2, attachment: 1 } }
      ]},
      { id: 305, text: '你和「過去」的關係是？', options: [
        { text: '常常被拉回去，走不出來', scores: { attachment: 3, awareness: 1 } },
        { text: '過去就過去了，活在當下比較重要', scores: { acceptance: 3, compassion: 1 } },
        { text: '學著從過去汲取智慧，不再被它綁住', scores: { awareness: 2, faith: 1, acceptance: 1 } },
        { text: '老覺得過去的某個選擇是錯的', scores: { 'self-doubt': 2, attachment: 1 } }
      ]},
      { id: 306, text: '如果把「執著」比喻成一個東西，你覺得像？', options: [
        { text: '一面牆——我知道它在，但翻不過去', scores: { attachment: 3, awareness: 1 } },
        { text: '一片落葉——風來了，自然就走了', scores: { acceptance: 3, compassion: 1 } },
        { text: '一本書——翻到這一章就可以合上了', scores: { awareness: 2, faith: 1, acceptance: 1 } },
        { text: '一面鏡子——裡面的人讓我不安', scores: { 'self-doubt': 2, attachment: 1 } }
      ]},
      { id: 307, text: '有人對你說「你太執著了」，你的反應是？', options: [
        { text: '我知道，但我就是沒辦法', scores: { attachment: 3, awareness: 1 } },
        { text: '也許吧，但我覺得順其自然就好', scores: { acceptance: 3, compassion: 1 } },
        { text: '嗯，我正在學著放手', scores: { awareness: 2, faith: 1, acceptance: 1 } },
        { text: '我不確定，也許我自己看不清楚', scores: { 'self-doubt': 2, attachment: 1 } }
      ]},
      { id: 308, text: '關於「失去」，你最深的感受是？', options: [
        { text: '害怕失去，所以拼命抓住', scores: { attachment: 3, awareness: 1 } },
        { text: '失去也是一種獲得，我能接受', scores: { acceptance: 3, compassion: 1 } },
        { text: '失去讓我成長，雖然過程很痛', scores: { awareness: 2, faith: 1, acceptance: 1 } },
        { text: '每次失去都讓我更懷疑自己', scores: { 'self-doubt': 2, attachment: 1 } }
      ]},
      { id: 309, text: '你覺得阻礙你前進的最大障礙是？', options: [
        { text: '對熟悉事物的依賴，不敢踏入未知', scores: { attachment: 3, awareness: 1 } },
        { text: '其實沒什麼大障礙，我跟自己相處得不錯', scores: { acceptance: 3, compassion: 1 } },
        { text: '正在一個一個克服，路上有進步', scores: { awareness: 2, faith: 1, acceptance: 1 } },
        { text: '對自己的不確定，不知道哪條路才對', scores: { 'self-doubt': 2, attachment: 1 } }
      ]},
      { id: 310, text: '對於曾經很在意但已過去的事，你會？', options: [
        { text: '嘴上說放下了，但偶爾還是會被觸動', scores: { attachment: 3, awareness: 1 } },
        { text: '真的放下了，想起來也只是淡淡的', scores: { acceptance: 3, compassion: 1 } },
        { text: '現在能帶著理解回顧，不再那麼痛', scores: { awareness: 2, faith: 1, acceptance: 1 } },
        { text: '其實不太確定自己到底有沒有放下', scores: { 'self-doubt': 2, attachment: 1 } }
      ]},
      { id: 311, text: '生命中有個東西你一直捨不得丟，它是？', options: [
        { text: '一個已經不再適合我的身份或關係', scores: { attachment: 3, awareness: 1 } },
        { text: '沒有耶，我覺得需要的時候自然會出現', scores: { acceptance: 3, compassion: 1 } },
        { text: '一個曾經的遺憾，但我正在學著和它和解', scores: { awareness: 2, faith: 1, acceptance: 1 } },
        { text: '一個我一直在追但不確定值不值得的東西', scores: { 'self-doubt': 2, attachment: 1 } }
      ]},
      { id: 312, text: '關於「堅持」和「放下」的界線，你的看法？', options: [
        { text: '我通常堅持太久，錯過了該放手的時機', scores: { attachment: 3, awareness: 1 } },
        { text: '順著感覺走就好，不需要想那麼多', scores: { acceptance: 3, compassion: 1 } },
        { text: '慢慢學會分辨，越來越知道什麼時候該轉彎', scores: { awareness: 2, faith: 1, acceptance: 1 } },
        { text: '我常分不清楚，怕放錯、也怕堅持錯', scores: { 'self-doubt': 2, attachment: 1 } }
      ]}
    ]
  },

  // ===== 第四組：撐不住時 =====
  // A={weariness:2, faith:1, attachment:1}, B={compassion:2, faith:1},
  // C={self-doubt:2, awareness:1, weariness:1}, D={weariness:2, compassion:1, self-doubt:1}
  {
    theme: '撐不住時',
    questions: [
      { id: 401, text: '當你覺得快撐不住的時候，你通常會？', options: [
        { text: '咬牙撐過去，告訴自己不能倒', scores: { weariness: 2, faith: 1, attachment: 1 } },
        { text: '找信任的人聊聊，讓自己不那麼孤單', scores: { compassion: 2, faith: 1 } },
        { text: '開始懷疑自己走的路到底對不對', scores: { 'self-doubt': 2, awareness: 1, weariness: 1 } },
        { text: '讓自己崩潰一下，哭完再站起來', scores: { weariness: 2, compassion: 1, 'self-doubt': 1 } }
      ]},
      { id: 402, text: '壓力大到快爆炸時，你的第一反應是？', options: [
        { text: '撐住，現在不能倒下', scores: { weariness: 2, faith: 1, attachment: 1 } },
        { text: '打給最親近的人，說「我需要你」', scores: { compassion: 2, faith: 1 } },
        { text: '安靜下來想想，到底是哪裡出了問題', scores: { 'self-doubt': 2, awareness: 1, weariness: 1 } },
        { text: '找個角落大哭一場，釋放情緒', scores: { weariness: 2, compassion: 1, 'self-doubt': 1 } }
      ]},
      { id: 403, text: '你最容易在什麼時刻感到崩潰？', options: [
        { text: '已經撐了很久，但看不到盡頭的時候', scores: { weariness: 2, faith: 1, attachment: 1 } },
        { text: '感覺自己很孤單，沒有人理解的時候', scores: { compassion: 2, faith: 1 } },
        { text: '努力了很久卻質疑方向是否正確的時候', scores: { 'self-doubt': 2, awareness: 1, weariness: 1 } },
        { text: '所有情緒累積到一個點，突然爆發的時候', scores: { weariness: 2, compassion: 1, 'self-doubt': 1 } }
      ]},
      { id: 404, text: '面對困境，你最需要的是？', options: [
        { text: '一個「再撐一下就會好」的信念', scores: { weariness: 2, faith: 1, attachment: 1 } },
        { text: '一個願意陪在身邊的人', scores: { compassion: 2, faith: 1 } },
        { text: '一個讓我釐清狀況的機會', scores: { 'self-doubt': 2, awareness: 1, weariness: 1 } },
        { text: '一個可以安全宣洩的空間', scores: { weariness: 2, compassion: 1, 'self-doubt': 1 } }
      ]},
      { id: 405, text: '生活給了你一個很大的打擊，你的應對方式是？', options: [
        { text: '收起情緒，專注在該做的事上', scores: { weariness: 2, faith: 1, attachment: 1 } },
        { text: '跟重要的人分享，讓他們陪我度過', scores: { compassion: 2, faith: 1 } },
        { text: '退一步去思考，重新評估一切', scores: { 'self-doubt': 2, awareness: 1, weariness: 1 } },
        { text: '先讓自己難過，等情緒過了再說', scores: { weariness: 2, compassion: 1, 'self-doubt': 1 } }
      ]},
      { id: 406, text: '你對「脆弱」這件事的態度是？', options: [
        { text: '脆弱是奢侈品，我沒有脆弱的餘地', scores: { weariness: 2, faith: 1, attachment: 1 } },
        { text: '脆弱的時候需要有人接住你', scores: { compassion: 2, faith: 1 } },
        { text: '脆弱讓我重新思考人生的方向', scores: { 'self-doubt': 2, awareness: 1, weariness: 1 } },
        { text: '脆弱是正常的，允許自己不堅強', scores: { weariness: 2, compassion: 1, 'self-doubt': 1 } }
      ]},
      { id: 407, text: '最低潮的時候，什麼最能幫助你？', options: [
        { text: '專注在一件具體的事情上，不去想太多', scores: { weariness: 2, faith: 1, attachment: 1 } },
        { text: '被人理解、被人擁抱', scores: { compassion: 2, faith: 1 } },
        { text: '一個人靜靜釐清頭緒', scores: { 'self-doubt': 2, awareness: 1, weariness: 1 } },
        { text: '好好大哭一場，把壓力哭出來', scores: { weariness: 2, compassion: 1, 'self-doubt': 1 } }
      ]},
      { id: 408, text: '回想一次你撐過來的經歷，你當時靠的是？', options: [
        { text: '告訴自己不能放棄，硬撐到底', scores: { weariness: 2, faith: 1, attachment: 1 } },
        { text: '身邊有人一直陪著我', scores: { compassion: 2, faith: 1 } },
        { text: '冷靜分析之後，找到了出路', scores: { 'self-doubt': 2, awareness: 1, weariness: 1 } },
        { text: '先讓自己完全垮掉，然後慢慢恢復', scores: { weariness: 2, compassion: 1, 'self-doubt': 1 } }
      ]},
      { id: 409, text: '當一切都不順利的時候，你會跟自己說？', options: [
        { text: '再撐一下，再撐一下就好', scores: { weariness: 2, faith: 1, attachment: 1 } },
        { text: '去找個人聊聊吧，不要一個人扛', scores: { compassion: 2, faith: 1 } },
        { text: '停下來想想，是不是方向錯了', scores: { 'self-doubt': 2, awareness: 1, weariness: 1 } },
        { text: '沒關係，先讓自己休息', scores: { weariness: 2, compassion: 1, 'self-doubt': 1 } }
      ]},
      { id: 410, text: '你覺得自己處理壓力的方式健康嗎？', options: [
        { text: '不太健康，但我習慣了硬撐', scores: { weariness: 2, faith: 1, attachment: 1 } },
        { text: '還好，至少我會找人傾訴', scores: { compassion: 2, faith: 1 } },
        { text: '不確定，有時候想太多反而更累', scores: { 'self-doubt': 2, awareness: 1, weariness: 1 } },
        { text: '不太確定，但至少我允許自己難過', scores: { weariness: 2, compassion: 1, 'self-doubt': 1 } }
      ]},
      { id: 411, text: '如果用天氣形容你低潮時的狀態，像是？', options: [
        { text: '暴風雨前的悶熱——壓著、忍著、等著', scores: { weariness: 2, faith: 1, attachment: 1 } },
        { text: '綿綿細雨——需要有人撐傘', scores: { compassion: 2, faith: 1 } },
        { text: '大霧——看不清方向，很迷茫', scores: { 'self-doubt': 2, awareness: 1, weariness: 1 } },
        { text: '傾盆大雨——先淋個痛快再說', scores: { weariness: 2, compassion: 1, 'self-doubt': 1 } }
      ]},
      { id: 412, text: '一個普通的晚上，你突然感到一陣疲憊，你會？', options: [
        { text: '忍著，明天還有事情要做', scores: { weariness: 2, faith: 1, attachment: 1 } },
        { text: '傳訊息給在乎的人，即使只是聊幾句', scores: { compassion: 2, faith: 1 } },
        { text: '問自己：我為什麼這麼累？', scores: { 'self-doubt': 2, awareness: 1, weariness: 1 } },
        { text: '什麼都不做，讓自己放空或大哭', scores: { weariness: 2, compassion: 1, 'self-doubt': 1 } }
      ]}
    ]
  },

  // ===== 第五組：自我認知 =====
  // A={self-doubt:3, awareness:1}, B={self-doubt:1, awareness:2, attachment:1},
  // C={acceptance:3, awareness:1}, D={awareness:2, attachment:1, self-doubt:1}
  {
    theme: '自我認知',
    questions: [
      { id: 501, text: '你怎麼看待自己這個人？', options: [
        { text: '不太確定自己的價值在哪裡', scores: { 'self-doubt': 3, awareness: 1 } },
        { text: '有優點也有不足，但總覺得還差一點', scores: { 'self-doubt': 1, awareness: 2, attachment: 1 } },
        { text: '接受自己的全部，包括不完美的地方', scores: { acceptance: 3, awareness: 1 } },
        { text: '知道自己不錯，但常覺得不被理解', scores: { awareness: 2, attachment: 1, 'self-doubt': 1 } }
      ]},
      { id: 502, text: '早上照鏡子的時候，你對自己的第一個念頭是？', options: [
        { text: '又是覺得不太滿意的一天', scores: { 'self-doubt': 3, awareness: 1 } },
        { text: '還行，但如果某些地方再好一點就好了', scores: { 'self-doubt': 1, awareness: 2, attachment: 1 } },
        { text: '嗯，這就是我，挺好的', scores: { acceptance: 3, awareness: 1 } },
        { text: '真正的我跟鏡子裡的不太一樣', scores: { awareness: 2, attachment: 1, 'self-doubt': 1 } }
      ]},
      { id: 503, text: '你覺得別人眼中的你和真實的你差距大嗎？', options: [
        { text: '真實的我比他們以為的差很多', scores: { 'self-doubt': 3, awareness: 1 } },
        { text: '差不多，但我覺得自己還能更好', scores: { 'self-doubt': 1, awareness: 2, attachment: 1 } },
        { text: '不管差距多少，我都接受這樣的自己', scores: { acceptance: 3, awareness: 1 } },
        { text: '他們看到的只是表面，真正的我沒人懂', scores: { awareness: 2, attachment: 1, 'self-doubt': 1 } }
      ]},
      { id: 504, text: '對自己最誠實的評價是？', options: [
        { text: '我常常覺得自己不夠好', scores: { 'self-doubt': 3, awareness: 1 } },
        { text: '我一直在努力，但總差那麼一點', scores: { 'self-doubt': 1, awareness: 2, attachment: 1 } },
        { text: '我這個人有好有壞，但都是我', scores: { acceptance: 3, awareness: 1 } },
        { text: '我很努力地活著，但好像沒人看見', scores: { awareness: 2, attachment: 1, 'self-doubt': 1 } }
      ]},
      { id: 505, text: '如果給「現在的自己」打分數（1-10），你會給？', options: [
        { text: '很低，我對自己很不滿意', scores: { 'self-doubt': 3, awareness: 1 } },
        { text: '中等偏上，但我知道可以更高', scores: { 'self-doubt': 1, awareness: 2, attachment: 1 } },
        { text: '分數不重要，我接受現在的自己', scores: { acceptance: 3, awareness: 1 } },
        { text: '不知道怎麼打，因為不確定標準是什麼', scores: { awareness: 2, attachment: 1, 'self-doubt': 1 } }
      ]},
      { id: 506, text: '你和「自信」的關係是？', options: [
        { text: '不太熟，我很少覺得自己值得自信', scores: { 'self-doubt': 3, awareness: 1 } },
        { text: '有時有、有時沒有，取決於做得好不好', scores: { 'self-doubt': 1, awareness: 2, attachment: 1 } },
        { text: '自信不需要靠成就，接受自己就是自信', scores: { acceptance: 3, awareness: 1 } },
        { text: '我有自信，但別人好像看不到', scores: { awareness: 2, attachment: 1, 'self-doubt': 1 } }
      ]},
      { id: 507, text: '當有人稱讚你的時候，你通常的反應是？', options: [
        { text: '不太相信，覺得他們只是客氣', scores: { 'self-doubt': 3, awareness: 1 } },
        { text: '開心，但馬上想到還有哪裡可以更好', scores: { 'self-doubt': 1, awareness: 2, attachment: 1 } },
        { text: '真心接受，然後謝謝對方', scores: { acceptance: 3, awareness: 1 } },
        { text: '有點意外，覺得他們終於看到了一小部分', scores: { awareness: 2, attachment: 1, 'self-doubt': 1 } }
      ]},
      { id: 508, text: '你覺得自己最大的優點是什麼？', options: [
        { text: '想了很久，不太確定自己有什麼特別的', scores: { 'self-doubt': 3, awareness: 1 } },
        { text: '有的，但我覺得還不夠突出', scores: { 'self-doubt': 1, awareness: 2, attachment: 1 } },
        { text: '我的優點就是能接受自己的全部', scores: { acceptance: 3, awareness: 1 } },
        { text: '我有很多別人看不到的好', scores: { awareness: 2, attachment: 1, 'self-doubt': 1 } }
      ]},
      { id: 509, text: '關於「和自己相處」，你的感覺是？', options: [
        { text: '不太自在，常常在跟自己過不去', scores: { 'self-doubt': 3, awareness: 1 } },
        { text: '還可以，但總想讓自己變得更好', scores: { 'self-doubt': 1, awareness: 2, attachment: 1 } },
        { text: '很舒服，我是自己最好的朋友', scores: { acceptance: 3, awareness: 1 } },
        { text: '有種孤獨感，好像只有我理解自己', scores: { awareness: 2, attachment: 1, 'self-doubt': 1 } }
      ]},
      { id: 510, text: '你內心最常出現的自我對話是？', options: [
        { text: '「你看看別人，你怎麼這麼差？」', scores: { 'self-doubt': 3, awareness: 1 } },
        { text: '「再努力一點，你可以更好的」', scores: { 'self-doubt': 1, awareness: 2, attachment: 1 } },
        { text: '「你已經很好了，這樣就夠了」', scores: { acceptance: 3, awareness: 1 } },
        { text: '「為什麼沒有人真正看見你？」', scores: { awareness: 2, attachment: 1, 'self-doubt': 1 } }
      ]},
      { id: 511, text: '你覺得自己在別人生命中是什麼樣的存在？', options: [
        { text: '不太確定，也許沒那麼重要吧', scores: { 'self-doubt': 3, awareness: 1 } },
        { text: '應該還不錯，但我可以做得更多', scores: { 'self-doubt': 1, awareness: 2, attachment: 1 } },
        { text: '我是我，不需要在別人生命中扮演特定角色', scores: { acceptance: 3, awareness: 1 } },
        { text: '我付出了很多，但可能沒人注意到', scores: { awareness: 2, attachment: 1, 'self-doubt': 1 } }
      ]},
      { id: 512, text: '如果寫一句最真實的自我介紹，你會寫？', options: [
        { text: '「一個還在尋找自己價值的人」', scores: { 'self-doubt': 3, awareness: 1 } },
        { text: '「正在成為更好版本的自己」', scores: { 'self-doubt': 1, awareness: 2, attachment: 1 } },
        { text: '「不完美，但很完整」', scores: { acceptance: 3, awareness: 1 } },
        { text: '「表面上看起來還好，其實有很多沒說的」', scores: { awareness: 2, attachment: 1, 'self-doubt': 1 } }
      ]}
    ]
  },

  // ===== 第六組：理想的一天 =====
  // A={weariness:3}, B={faith:2, awareness:1},
  // C={compassion:2, self-doubt:1}, D={awareness:2, self-doubt:1, acceptance:1}
  {
    theme: '理想的一天',
    questions: [
      { id: 601, text: '如果有一整天完全屬於你，你最想做什麼？', options: [
        { text: '好好睡一覺，什麼都不想', scores: { weariness: 3 } },
        { text: '做一件一直想做但沒時間做的事', scores: { faith: 2, awareness: 1 } },
        { text: '找一個重要的人好好聊一聊', scores: { compassion: 2, 'self-doubt': 1 } },
        { text: '一個人安靜待著，整理自己的心情', scores: { awareness: 2, 'self-doubt': 1, acceptance: 1 } }
      ]},
      { id: 602, text: '最理想的週末是？', options: [
        { text: '關掉手機，睡到自然醒', scores: { weariness: 3 } },
        { text: '去一個新的地方，做一件有意義的事', scores: { faith: 2, awareness: 1 } },
        { text: '和最在乎的人待在一起', scores: { compassion: 2, 'self-doubt': 1 } },
        { text: '找一間安靜的咖啡廳，寫寫日記想想事情', scores: { awareness: 2, 'self-doubt': 1, acceptance: 1 } }
      ]},
      { id: 603, text: '你最嚮往的生活狀態是？', options: [
        { text: '不忙碌、不需要趕任何東西的日子', scores: { weariness: 3 } },
        { text: '每天都在做自己熱愛的事', scores: { faith: 2, awareness: 1 } },
        { text: '身邊有理解我的人，互相陪伴', scores: { compassion: 2, 'self-doubt': 1 } },
        { text: '有很多獨處的時間，好好認識自己', scores: { awareness: 2, 'self-doubt': 1, acceptance: 1 } }
      ]},
      { id: 604, text: '如果有人送你一張許願券，你會許什麼？', options: [
        { text: '讓我好好休息，不用擔心任何事', scores: { weariness: 3 } },
        { text: '給我勇氣去做那件一直想做的事', scores: { faith: 2, awareness: 1 } },
        { text: '讓我和某個人解開心結', scores: { compassion: 2, 'self-doubt': 1 } },
        { text: '給我一段完全屬於自己的時光', scores: { awareness: 2, 'self-doubt': 1, acceptance: 1 } }
      ]},
      { id: 605, text: '今天沒有任何義務，你第一件想做的事是？', options: [
        { text: '繼續躺著，補償那些睡不夠的日子', scores: { weariness: 3 } },
        { text: '馬上去做一件一直拖著的計畫', scores: { faith: 2, awareness: 1 } },
        { text: '約一個很久沒見的朋友出來聊天', scores: { compassion: 2, 'self-doubt': 1 } },
        { text: '泡一杯茶，坐在窗邊安靜地想事情', scores: { awareness: 2, 'self-doubt': 1, acceptance: 1 } }
      ]},
      { id: 606, text: '你覺得生活中最缺少的是？', options: [
        { text: '休息——真正放鬆的時間', scores: { weariness: 3 } },
        { text: '行動力——去追求真正想要的東西', scores: { faith: 2, awareness: 1 } },
        { text: '陪伴——有人能聽我說話', scores: { compassion: 2, 'self-doubt': 1 } },
        { text: '空間——讓我好好面對自己的時間', scores: { awareness: 2, 'self-doubt': 1, acceptance: 1 } }
      ]},
      { id: 607, text: '如果可以暫停生活一天，你會用來做什麼？', options: [
        { text: '什麼都不做，就只是存在著', scores: { weariness: 3 } },
        { text: '去做一件一直害怕但很想嘗試的事', scores: { faith: 2, awareness: 1 } },
        { text: '跟最重要的人說那些一直沒說出口的話', scores: { compassion: 2, 'self-doubt': 1 } },
        { text: '安靜地回顧自己的人生，想想接下來怎麼走', scores: { awareness: 2, 'self-doubt': 1, acceptance: 1 } }
      ]},
      { id: 608, text: '最讓你充電的活動是？', options: [
        { text: '什麼都不做的放空', scores: { weariness: 3 } },
        { text: '完成一件有成就感的事', scores: { faith: 2, awareness: 1 } },
        { text: '和在乎的人有一段深入的對話', scores: { compassion: 2, 'self-doubt': 1 } },
        { text: '一個人散步或冥想', scores: { awareness: 2, 'self-doubt': 1, acceptance: 1 } }
      ]},
      { id: 609, text: '你最想要的禮物是？', options: [
        { text: '一段不被打擾的長假', scores: { weariness: 3 } },
        { text: '一個學習或體驗新事物的機會', scores: { faith: 2, awareness: 1 } },
        { text: '一封重要的人寫給你的信', scores: { compassion: 2, 'self-doubt': 1 } },
        { text: '一本能幫你看清自己的書', scores: { awareness: 2, 'self-doubt': 1, acceptance: 1 } }
      ]},
      { id: 610, text: '在忙碌的一天結束後，你最想做的是？', options: [
        { text: '直接倒頭就睡', scores: { weariness: 3 } },
        { text: '花一點時間做自己喜歡的事', scores: { faith: 2, awareness: 1 } },
        { text: '和某個人分享今天發生的事', scores: { compassion: 2, 'self-doubt': 1 } },
        { text: '獨自安靜一會兒，消化一天的情緒', scores: { awareness: 2, 'self-doubt': 1, acceptance: 1 } }
      ]},
      { id: 611, text: '如果明天世界暫停一天只有你在，你會？', options: [
        { text: '終於可以好好休息了', scores: { weariness: 3 } },
        { text: '去做那些平常沒辦法做的冒險', scores: { faith: 2, awareness: 1 } },
        { text: '會有點寂寞，會想身邊有個人', scores: { compassion: 2, 'self-doubt': 1 } },
        { text: '好好看看這個世界和自己', scores: { awareness: 2, 'self-doubt': 1, acceptance: 1 } }
      ]},
      { id: 612, text: '對你來說，「幸福」最簡單的定義是？', options: [
        { text: '不累就好', scores: { weariness: 3 } },
        { text: '每天在做對的事', scores: { faith: 2, awareness: 1 } },
        { text: '身邊有懂你的人', scores: { compassion: 2, 'self-doubt': 1 } },
        { text: '內心是清明的', scores: { awareness: 2, 'self-doubt': 1, acceptance: 1 } }
      ]}
    ]
  },

  // ===== 第七組：成長觀 =====
  // A={awareness:3, faith:1}, B={compassion:2, acceptance:2},
  // C={faith:3}, D={acceptance:2, awareness:1}
  {
    theme: '成長觀',
    questions: [
      { id: 701, text: '你覺得「成長」最重要的是什麼？', options: [
        { text: '看清自己，不再逃避真相', scores: { awareness: 3, faith: 1 } },
        { text: '學會溫柔，對自己也對別人', scores: { compassion: 2, acceptance: 2 } },
        { text: '變得更勇敢，敢做選擇、敢承擔', scores: { faith: 3 } },
        { text: '放下不需要的，留下真正重要的', scores: { acceptance: 2, awareness: 1 } }
      ]},
      { id: 702, text: '回顧你走到今天這一路，最大的收穫是？', options: [
        { text: '更了解自己，看到了以前不敢面對的部分', scores: { awareness: 3, faith: 1 } },
        { text: '學會了對別人和自己都更溫柔', scores: { compassion: 2, acceptance: 2 } },
        { text: '變得更有勇氣去面對困難的選擇', scores: { faith: 3 } },
        { text: '學會分辨什麼是真正需要的', scores: { acceptance: 2, awareness: 1 } }
      ]},
      { id: 703, text: '如果可以給年輕時的自己一個建議，你會說？', options: [
        { text: '早點認識真正的自己', scores: { awareness: 3, faith: 1 } },
        { text: '對自己溫柔一點，不要太嚴厲', scores: { compassion: 2, acceptance: 2 } },
        { text: '勇敢一點，不要那麼害怕失敗', scores: { faith: 3 } },
        { text: '少追一些不重要的東西', scores: { acceptance: 2, awareness: 1 } }
      ]},
      { id: 704, text: '你認為什麼是一個人最重要的能力？', options: [
        { text: '自我覺察——知道自己在做什麼、為什麼做', scores: { awareness: 3, faith: 1 } },
        { text: '同理心——能感受到別人的感受', scores: { compassion: 2, acceptance: 2 } },
        { text: '勇氣——在不確定的時候仍然前進', scores: { faith: 3 } },
        { text: '取捨——知道什麼該留、什麼該放', scores: { acceptance: 2, awareness: 1 } }
      ]},
      { id: 705, text: '你最佩服什麼樣的人？', options: [
        { text: '對自己誠實，敢面對不完美的人', scores: { awareness: 3, faith: 1 } },
        { text: '待人溫暖，讓人覺得被接納的人', scores: { compassion: 2, acceptance: 2 } },
        { text: '行動力強，說到做到的人', scores: { faith: 3 } },
        { text: '活得簡單，不被外在綁住的人', scores: { acceptance: 2, awareness: 1 } }
      ]},
      { id: 706, text: '你覺得人生最大的課題是？', options: [
        { text: '認清自己到底是誰', scores: { awareness: 3, faith: 1 } },
        { text: '學會愛——包括愛自己', scores: { compassion: 2, acceptance: 2 } },
        { text: '找到方向然後堅持走下去', scores: { faith: 3 } },
        { text: '懂得什麼時候夠了、什麼時候放手', scores: { acceptance: 2, awareness: 1 } }
      ]},
      { id: 707, text: '如果人生是一所學校，你現在在學的功課是？', options: [
        { text: '面對自己的真實面貌', scores: { awareness: 3, faith: 1 } },
        { text: '接受不完美，對所有人更包容', scores: { compassion: 2, acceptance: 2 } },
        { text: '在迷茫的時候仍然踏出下一步', scores: { faith: 3 } },
        { text: '分辨什麼對我真正重要', scores: { acceptance: 2, awareness: 1 } }
      ]},
      { id: 708, text: '你覺得「智慧」是什麼？', options: [
        { text: '看清事情的本質，不被表象蒙蔽', scores: { awareness: 3, faith: 1 } },
        { text: '用溫柔的方式對待這個世界', scores: { compassion: 2, acceptance: 2 } },
        { text: '在困難面前做出正確的選擇', scores: { faith: 3 } },
        { text: '知道什麼不需要、然後放開它', scores: { acceptance: 2, awareness: 1 } }
      ]},
      { id: 709, text: '你最近的一個成長瞬間是？', options: [
        { text: '突然看清了一個困擾我很久的問題', scores: { awareness: 3, faith: 1 } },
        { text: '在該生氣的時候選擇了理解', scores: { compassion: 2, acceptance: 2 } },
        { text: '做了一個很難但很對的決定', scores: { faith: 3 } },
        { text: '主動放棄了一個不適合的東西', scores: { acceptance: 2, awareness: 1 } }
      ]},
      { id: 710, text: '你覺得未來的自己會感謝現在的你什麼？', options: [
        { text: '開始願意面對真實的自己', scores: { awareness: 3, faith: 1 } },
        { text: '學會了對自己更寬容', scores: { compassion: 2, acceptance: 2 } },
        { text: '在害怕的時候沒有退縮', scores: { faith: 3 } },
        { text: '清理了人生中不需要的雜質', scores: { acceptance: 2, awareness: 1 } }
      ]},
      { id: 711, text: '對你而言，「改變」最好的動力是？', options: [
        { text: '突然清楚地看見了問題所在', scores: { awareness: 3, faith: 1 } },
        { text: '身邊有人用愛推了你一把', scores: { compassion: 2, acceptance: 2 } },
        { text: '內心有一股「不想再這樣了」的決心', scores: { faith: 3 } },
        { text: '意識到有些東西帶著走只會更沉重', scores: { acceptance: 2, awareness: 1 } }
      ]},
      { id: 712, text: '如果要送給未來的自己一句話？', options: [
        { text: '繼續誠實地面對自己，你走在對的路上', scores: { awareness: 3, faith: 1 } },
        { text: '記得溫柔，不管對世界還是對自己', scores: { compassion: 2, acceptance: 2 } },
        { text: '不管多難，不要停下腳步', scores: { faith: 3 } },
        { text: '該放的就放吧，你值得更輕盈的人生', scores: { acceptance: 2, awareness: 1 } }
      ]}
    ]
  }
];

// browser global
