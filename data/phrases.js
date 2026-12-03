/*
  指差し会話シート　翻訳データ
  =====================================================================
  ・翻訳の文章はすべて、このファイルにまとめています。
  ・「const PHRASES =」の後ろは JSON と同じ形です。
  ・"checked": false … 未確認の訳（看護師モードで「未確認」の印が出ます）
    "checked": true  … ネイティブや医療通訳の方に確認してもらった訳
  ・{n} {x} {h12} などの { } で囲んだ部分は、数字や時刻が入る場所です。消さないでください。
  ・直し方や、言語の足し方は README.md に書いてあります。
  ・直したあとに公開するときは、sw.js の VERSION も必ず変えてください
    （変えないと、タブレットに新しい版が届きません）。
  =====================================================================
*/
const PHRASES = {
  "languages": [
    { "code": "en",   "name": "English",          "jaName": "英語",           "voice": "en-US", "sep": ", " },
    { "code": "zh",   "name": "中文",             "jaName": "中国語（簡体字）", "voice": "zh-CN", "sep": "、" },
    { "code": "ko",   "name": "한국어",           "jaName": "韓国語",         "voice": "ko-KR", "sep": ", " },
    { "code": "vi",   "name": "Tiếng Việt",       "jaName": "ベトナム語",     "voice": "vi-VN", "sep": ", " },
    { "code": "pt",   "name": "Português",        "jaName": "ポルトガル語",   "voice": "pt-BR", "sep": ", " },
    { "code": "easy", "name": "やさしい にほんご", "jaName": "やさしい日本語", "voice": "ja-JP", "sep": "、" }
  ],

  "categories": [
    { "id": "fav", "icon": "⭐", "tab": true, "view": "fav",
      "ja": "よく使う",
      "text": {
        "en":   { "t": "Often used", "checked": false },
        "zh":   { "t": "常用", "checked": false },
        "ko":   { "t": "자주 쓰는 말", "checked": false },
        "vi":   { "t": "Hay dùng", "checked": false },
        "pt":   { "t": "Mais usadas", "checked": false },
        "easy": { "t": "よく つかう", "checked": false }
      }
    },
    { "id": "pain", "icon": "🤕", "tab": true, "view": "pain",
      "ja": "痛み",
      "text": {
        "en":   { "t": "Pain", "checked": false },
        "zh":   { "t": "疼痛", "checked": false },
        "ko":   { "t": "통증", "checked": false },
        "vi":   { "t": "Đau", "checked": false },
        "pt":   { "t": "Dor", "checked": false },
        "easy": { "t": "いたみ", "checked": false }
      }
    },
    { "id": "condition", "icon": "🌡️", "tab": true, "view": "list",
      "ja": "体調",
      "text": {
        "en":   { "t": "How I feel", "checked": false },
        "zh":   { "t": "身体状况", "checked": false },
        "ko":   { "t": "몸 상태", "checked": false },
        "vi":   { "t": "Tình trạng sức khỏe", "checked": false },
        "pt":   { "t": "Como me sinto", "checked": false },
        "easy": { "t": "からだの ちょうし", "checked": false }
      }
    },
    { "id": "request", "icon": "🙋", "tab": true, "view": "list",
      "ja": "してほしいこと",
      "text": {
        "en":   { "t": "Requests", "checked": false },
        "zh":   { "t": "我的请求", "checked": false },
        "ko":   { "t": "부탁", "checked": false },
        "vi":   { "t": "Yêu cầu", "checked": false },
        "pt":   { "t": "Pedidos", "checked": false },
        "easy": { "t": "して ほしい こと", "checked": false }
      }
    },
    { "id": "nurse", "icon": "👩‍⚕️", "tab": true, "view": "list",
      "ja": "看護師から",
      "text": {
        "en":   { "t": "From the nurse", "checked": false },
        "zh":   { "t": "护士说的话", "checked": false },
        "ko":   { "t": "간호사가 하는 말", "checked": false },
        "vi":   { "t": "Lời của y tá", "checked": false },
        "pt":   { "t": "Da enfermagem", "checked": false },
        "easy": { "t": "かんごしから", "checked": false }
      }
    },
    { "id": "food", "icon": "🍚", "tab": true, "view": "list",
      "ja": "食事",
      "text": {
        "en":   { "t": "Meals", "checked": false },
        "zh":   { "t": "饮食", "checked": false },
        "ko":   { "t": "식사", "checked": false },
        "vi":   { "t": "Bữa ăn", "checked": false },
        "pt":   { "t": "Refeições", "checked": false },
        "easy": { "t": "しょくじ", "checked": false }
      }
    },
    { "id": "number", "icon": "🔢", "tab": true, "view": "number",
      "ja": "数字・時間",
      "text": {
        "en":   { "t": "Numbers & time", "checked": false },
        "zh":   { "t": "数字・时间", "checked": false },
        "ko":   { "t": "숫자・시간", "checked": false },
        "vi":   { "t": "Số và giờ", "checked": false },
        "pt":   { "t": "Números e horas", "checked": false },
        "easy": { "t": "かず・じかん", "checked": false }
      }
    },

    { "id": "yesno",     "tab": false, "ja": "はい・いいえ",     "text": {} },
    { "id": "body",      "tab": false, "ja": "体の場所",         "text": {} },
    { "id": "painlevel", "tab": false, "ja": "痛みの強さ",       "text": {} },
    { "id": "paintype",  "tab": false, "ja": "痛みの種類",       "text": {} },
    { "id": "numq",      "tab": false, "ja": "数字・時間の質問", "text": {} },
    { "id": "unit",      "tab": false, "ja": "単位",             "text": {} },
    { "id": "time",      "tab": false, "ja": "時間のことば",     "text": {} },
    { "id": "ui",        "tab": false, "ja": "画面の文字",       "text": {} }
  ],

  "phrases": [

    { "id": "yes", "category": "yesno", "icon": "○",
      "ja": "はい",
      "text": {
        "en":   { "t": "Yes", "checked": false },
        "zh":   { "t": "是的", "checked": false },
        "ko":   { "t": "네", "checked": false },
        "vi":   { "t": "Có", "checked": false },
        "pt":   { "t": "Sim", "checked": false },
        "easy": { "t": "はい", "checked": false }
      }
    },
    { "id": "no", "category": "yesno", "icon": "✕",
      "ja": "いいえ",
      "text": {
        "en":   { "t": "No", "checked": false },
        "zh":   { "t": "不是", "checked": false },
        "ko":   { "t": "아니요", "checked": false },
        "vi":   { "t": "Không", "checked": false },
        "pt":   { "t": "Não", "checked": false },
        "easy": { "t": "いいえ", "checked": false }
      }
    },
    { "id": "dontknow", "category": "yesno", "icon": "？",
      "ja": "わからない",
      "text": {
        "en":   { "t": "I don't know", "checked": false },
        "zh":   { "t": "不知道", "checked": false },
        "ko":   { "t": "모르겠어요", "checked": false },
        "vi":   { "t": "Tôi không biết", "checked": false },
        "pt":   { "t": "Não sei", "checked": false },
        "easy": { "t": "わかりません", "checked": false }
      }
    },

    { "id": "c_nausea", "category": "condition", "icon": "🤢",
      "ja": "気持ちが悪い（吐き気がする）",
      "text": {
        "en":   { "t": "I feel sick (nauseous)", "checked": false },
        "zh":   { "t": "我恶心，想吐", "checked": false },
        "ko":   { "t": "속이 메스꺼워요", "checked": false },
        "vi":   { "t": "Tôi buồn nôn", "checked": false },
        "pt":   { "t": "Estou enjoado(a)", "checked": false },
        "easy": { "t": "きもちが わるいです（はきそうです）", "checked": false }
      }
    },
    { "id": "c_vomited", "category": "condition", "icon": "🤮",
      "ja": "吐きました",
      "text": {
        "en":   { "t": "I threw up", "checked": false },
        "zh":   { "t": "我吐了", "checked": false },
        "ko":   { "t": "토했어요", "checked": false },
        "vi":   { "t": "Tôi đã nôn", "checked": false },
        "pt":   { "t": "Vomitei", "checked": false },
        "easy": { "t": "はきました", "checked": false }
      }
    },
    { "id": "c_breath", "category": "condition", "icon": "💨",
      "ja": "息が苦しい",
      "text": {
        "en":   { "t": "It is hard to breathe", "checked": false },
        "zh":   { "t": "我呼吸困难", "checked": false },
        "ko":   { "t": "숨쉬기가 힘들어요", "checked": false },
        "vi":   { "t": "Tôi khó thở", "checked": false },
        "pt":   { "t": "Estou com falta de ar", "checked": false },
        "easy": { "t": "いきが くるしいです", "checked": false }
      }
    },
    { "id": "c_cold", "category": "condition", "icon": "🥶",
      "ja": "寒い",
      "text": {
        "en":   { "t": "I feel cold", "checked": false },
        "zh":   { "t": "我觉得冷", "checked": false },
        "ko":   { "t": "추워요", "checked": false },
        "vi":   { "t": "Tôi thấy lạnh", "checked": false },
        "pt":   { "t": "Estou com frio", "checked": false },
        "easy": { "t": "さむいです", "checked": false }
      }
    },
    { "id": "c_hot", "category": "condition", "icon": "🥵",
      "ja": "暑い",
      "text": {
        "en":   { "t": "I feel hot", "checked": false },
        "zh":   { "t": "我觉得热", "checked": false },
        "ko":   { "t": "더워요", "checked": false },
        "vi":   { "t": "Tôi thấy nóng", "checked": false },
        "pt":   { "t": "Estou com calor", "checked": false },
        "easy": { "t": "あついです", "checked": false }
      }
    },
    { "id": "c_itchy", "category": "condition", "icon": "🦟",
      "ja": "かゆい",
      "text": {
        "en":   { "t": "I feel itchy", "checked": false },
        "zh":   { "t": "我觉得痒", "checked": false },
        "ko":   { "t": "가려워요", "checked": false },
        "vi":   { "t": "Tôi bị ngứa", "checked": false },
        "pt":   { "t": "Estou com coceira", "checked": false },
        "easy": { "t": "かゆいです", "checked": false }
      }
    },
    { "id": "c_nosleep", "category": "condition", "icon": "🛏️",
      "ja": "眠れない",
      "text": {
        "en":   { "t": "I can't sleep", "checked": false },
        "zh":   { "t": "我睡不着", "checked": false },
        "ko":   { "t": "잠을 못 자겠어요", "checked": false },
        "vi":   { "t": "Tôi không ngủ được", "checked": false },
        "pt":   { "t": "Não consigo dormir", "checked": false },
        "easy": { "t": "ねむれません", "checked": false }
      }
    },
    { "id": "c_dizzy", "category": "condition", "icon": "😵",
      "ja": "めまいがする",
      "text": {
        "en":   { "t": "I feel dizzy", "checked": false },
        "zh":   { "t": "我头晕", "checked": false },
        "ko":   { "t": "어지러워요", "checked": false },
        "vi":   { "t": "Tôi bị chóng mặt", "checked": false },
        "pt":   { "t": "Estou tonto(a)", "checked": false },
        "easy": { "t": "めが まわります（ふらふらします）", "checked": false }
      }
    },
    { "id": "c_tired", "category": "condition", "icon": "😩",
      "ja": "体がだるい",
      "text": {
        "en":   { "t": "I feel weak and tired", "checked": false },
        "zh":   { "t": "我浑身无力", "checked": false },
        "ko":   { "t": "몸이 나른하고 기운이 없어요", "checked": false },
        "vi":   { "t": "Tôi thấy mệt mỏi, uể oải", "checked": false },
        "pt":   { "t": "Estou fraco(a) e cansado(a)", "checked": false },
        "easy": { "t": "からだが だるいです", "checked": false }
      }
    },
    { "id": "c_fever", "category": "condition", "icon": "🤒",
      "ja": "熱っぽい",
      "text": {
        "en":   { "t": "I think I have a fever", "checked": false },
        "zh":   { "t": "我好像发烧了", "checked": false },
        "ko":   { "t": "열이 나는 것 같아요", "checked": false },
        "vi":   { "t": "Hình như tôi bị sốt", "checked": false },
        "pt":   { "t": "Acho que estou com febre", "checked": false },
        "easy": { "t": "ねつが あるかも しれません", "checked": false }
      }
    },
    { "id": "c_cough", "category": "condition", "icon": "😷",
      "ja": "せきが出る",
      "text": {
        "en":   { "t": "I have a cough", "checked": false },
        "zh":   { "t": "我咳嗽", "checked": false },
        "ko":   { "t": "기침이 나요", "checked": false },
        "vi":   { "t": "Tôi bị ho", "checked": false },
        "pt":   { "t": "Estou com tosse", "checked": false },
        "easy": { "t": "せきが でます", "checked": false }
      }
    },
    { "id": "c_diarrhea", "category": "condition", "icon": "🚽",
      "ja": "下痢をしている",
      "text": {
        "en":   { "t": "I have diarrhea", "checked": false },
        "zh":   { "t": "我拉肚子", "checked": false },
        "ko":   { "t": "설사를 해요", "checked": false },
        "vi":   { "t": "Tôi bị tiêu chảy", "checked": false },
        "pt":   { "t": "Estou com diarreia", "checked": false },
        "easy": { "t": "げりです（うんちが みずの ようです）", "checked": false }
      }
    },
    { "id": "c_constipation", "category": "condition", "icon": "🧻",
      "ja": "便が出ない（便秘）",
      "text": {
        "en":   { "t": "I am constipated", "checked": false },
        "zh":   { "t": "我便秘", "checked": false },
        "ko":   { "t": "변비가 있어요", "checked": false },
        "vi":   { "t": "Tôi bị táo bón", "checked": false },
        "pt":   { "t": "Estou com prisão de ventre", "checked": false },
        "easy": { "t": "うんちが でません", "checked": false }
      }
    },
    { "id": "c_anxious", "category": "condition", "icon": "😟",
      "ja": "不安です",
      "text": {
        "en":   { "t": "I feel anxious", "checked": false },
        "zh":   { "t": "我很不安", "checked": false },
        "ko":   { "t": "불안해요", "checked": false },
        "vi":   { "t": "Tôi thấy lo lắng", "checked": false },
        "pt":   { "t": "Estou ansioso(a)", "checked": false },
        "easy": { "t": "しんぱいです（こわいです）", "checked": false }
      }
    },
    { "id": "c_ok", "category": "condition", "icon": "🙂",
      "ja": "大丈夫です",
      "text": {
        "en":   { "t": "I'm OK", "checked": false },
        "zh":   { "t": "我没事", "checked": false },
        "ko":   { "t": "괜찮아요", "checked": false },
        "vi":   { "t": "Tôi ổn", "checked": false },
        "pt":   { "t": "Estou bem", "checked": false },
        "easy": { "t": "だいじょうぶです", "checked": false }
      }
    },
    { "id": "c_better", "category": "condition", "icon": "👍",
      "ja": "少し良くなった",
      "text": {
        "en":   { "t": "I feel a little better", "checked": false },
        "zh":   { "t": "我好一点了", "checked": false },
        "ko":   { "t": "조금 나아졌어요", "checked": false },
        "vi":   { "t": "Tôi thấy đỡ hơn một chút", "checked": false },
        "pt":   { "t": "Estou um pouco melhor", "checked": false },
        "easy": { "t": "すこし よく なりました", "checked": false }
      }
    },
    { "id": "c_worse", "category": "condition", "icon": "👎",
      "ja": "悪くなった",
      "text": {
        "en":   { "t": "I feel worse", "checked": false },
        "zh":   { "t": "我更难受了", "checked": false },
        "ko":   { "t": "더 안 좋아졌어요", "checked": false },
        "vi":   { "t": "Tôi thấy tệ hơn", "checked": false },
        "pt":   { "t": "Estou pior", "checked": false },
        "easy": { "t": "もっと わるく なりました", "checked": false }
      }
    },

    { "id": "r_toilet", "category": "request", "icon": "🚻",
      "ja": "トイレに行きたい",
      "text": {
        "en":   { "t": "I need to use the toilet", "checked": false },
        "zh":   { "t": "我想上厕所", "checked": false },
        "ko":   { "t": "화장실에 가고 싶어요", "checked": false },
        "vi":   { "t": "Tôi muốn đi vệ sinh", "checked": false },
        "pt":   { "t": "Quero ir ao banheiro", "checked": false },
        "easy": { "t": "トイレに いきたいです", "checked": false }
      }
    },
    { "id": "r_water", "category": "request", "icon": "🚰",
      "ja": "水が飲みたい",
      "text": {
        "en":   { "t": "I want some water", "checked": false },
        "zh":   { "t": "我想喝水", "checked": false },
        "ko":   { "t": "물을 마시고 싶어요", "checked": false },
        "vi":   { "t": "Tôi muốn uống nước", "checked": false },
        "pt":   { "t": "Quero beber água", "checked": false },
        "easy": { "t": "みずが のみたいです", "checked": false }
      }
    },
    { "id": "r_nurse", "category": "request", "icon": "👩‍⚕️",
      "ja": "看護師を呼んでください",
      "text": {
        "en":   { "t": "Please call a nurse", "checked": false },
        "zh":   { "t": "请叫护士来", "checked": false },
        "ko":   { "t": "간호사를 불러 주세요", "checked": false },
        "vi":   { "t": "Xin hãy gọi y tá", "checked": false },
        "pt":   { "t": "Por favor, chame a enfermeira", "checked": false },
        "easy": { "t": "かんごしさんを よんで ください", "checked": false }
      }
    },
    { "id": "r_doctor", "category": "request", "icon": "👨‍⚕️",
      "ja": "医師と話したい",
      "text": {
        "en":   { "t": "I want to talk to a doctor", "checked": false },
        "zh":   { "t": "我想和医生谈谈", "checked": false },
        "ko":   { "t": "의사와 이야기하고 싶어요", "checked": false },
        "vi":   { "t": "Tôi muốn nói chuyện với bác sĩ", "checked": false },
        "pt":   { "t": "Quero falar com o médico", "checked": false },
        "easy": { "t": "いしゃと はなしたいです", "checked": false }
      }
    },
    { "id": "r_family", "category": "request", "icon": "📞",
      "ja": "家族に連絡したい",
      "text": {
        "en":   { "t": "I want to contact my family", "checked": false },
        "zh":   { "t": "我想联系家人", "checked": false },
        "ko":   { "t": "가족에게 연락하고 싶어요", "checked": false },
        "vi":   { "t": "Tôi muốn liên lạc với gia đình", "checked": false },
        "pt":   { "t": "Quero falar com minha família", "checked": false },
        "easy": { "t": "かぞくに れんらく したいです", "checked": false }
      }
    },
    { "id": "r_interpreter", "category": "request", "icon": "🗣️",
      "ja": "通訳がほしい",
      "text": {
        "en":   { "t": "I need an interpreter", "checked": false },
        "zh":   { "t": "我需要翻译", "checked": false },
        "ko":   { "t": "통역사가 필요해요", "checked": false },
        "vi":   { "t": "Tôi cần phiên dịch", "checked": false },
        "pt":   { "t": "Preciso de um intérprete", "checked": false },
        "easy": { "t": "つうやくの ひとが ほしいです", "checked": false }
      }
    },
    { "id": "r_painkiller", "category": "request", "icon": "💊",
      "ja": "痛み止めがほしい",
      "text": {
        "en":   { "t": "I want pain medicine", "checked": false },
        "zh":   { "t": "我想要止痛药", "checked": false },
        "ko":   { "t": "진통제를 주세요", "checked": false },
        "vi":   { "t": "Tôi muốn thuốc giảm đau", "checked": false },
        "pt":   { "t": "Quero remédio para dor", "checked": false },
        "easy": { "t": "いたみどめの くすりが ほしいです", "checked": false }
      }
    },
    { "id": "r_position", "category": "request", "icon": "🔄",
      "ja": "体の向きを変えたい",
      "text": {
        "en":   { "t": "I want to change my position", "checked": false },
        "zh":   { "t": "我想翻身", "checked": false },
        "ko":   { "t": "자세를 바꾸고 싶어요", "checked": false },
        "vi":   { "t": "Tôi muốn đổi tư thế", "checked": false },
        "pt":   { "t": "Quero mudar de posição", "checked": false },
        "easy": { "t": "からだの むきを かえたいです", "checked": false }
      }
    },
    { "id": "r_situp", "category": "request", "icon": "🪑",
      "ja": "起き上がりたい",
      "text": {
        "en":   { "t": "I want to sit up", "checked": false },
        "zh":   { "t": "我想坐起来", "checked": false },
        "ko":   { "t": "일어나 앉고 싶어요", "checked": false },
        "vi":   { "t": "Tôi muốn ngồi dậy", "checked": false },
        "pt":   { "t": "Quero me sentar", "checked": false },
        "easy": { "t": "おきあがりたいです", "checked": false }
      }
    },
    { "id": "r_blanket", "category": "request", "icon": "🧣",
      "ja": "毛布がほしい",
      "text": {
        "en":   { "t": "I want a blanket", "checked": false },
        "zh":   { "t": "我想要毯子", "checked": false },
        "ko":   { "t": "담요를 주세요", "checked": false },
        "vi":   { "t": "Tôi muốn có chăn", "checked": false },
        "pt":   { "t": "Quero um cobertor", "checked": false },
        "easy": { "t": "もうふが ほしいです", "checked": false }
      }
    },
    { "id": "r_light", "category": "request", "icon": "💡",
      "ja": "電気を消してください",
      "text": {
        "en":   { "t": "Please turn off the light", "checked": false },
        "zh":   { "t": "请关灯", "checked": false },
        "ko":   { "t": "불을 꺼 주세요", "checked": false },
        "vi":   { "t": "Xin hãy tắt đèn", "checked": false },
        "pt":   { "t": "Por favor, apague a luz", "checked": false },
        "easy": { "t": "でんきを けして ください", "checked": false }
      }
    },
    { "id": "r_rest", "category": "request", "icon": "😴",
      "ja": "休みたい",
      "text": {
        "en":   { "t": "I want to rest", "checked": false },
        "zh":   { "t": "我想休息", "checked": false },
        "ko":   { "t": "쉬고 싶어요", "checked": false },
        "vi":   { "t": "Tôi muốn nghỉ ngơi", "checked": false },
        "pt":   { "t": "Quero descansar", "checked": false },
        "easy": { "t": "やすみたいです", "checked": false }
      }
    },
    { "id": "r_slowly", "category": "request", "icon": "🐢",
      "ja": "ゆっくり話してください",
      "text": {
        "en":   { "t": "Please speak slowly", "checked": false },
        "zh":   { "t": "请说慢一点", "checked": false },
        "ko":   { "t": "천천히 말해 주세요", "checked": false },
        "vi":   { "t": "Xin hãy nói chậm lại", "checked": false },
        "pt":   { "t": "Por favor, fale devagar", "checked": false },
        "easy": { "t": "ゆっくり はなして ください", "checked": false }
      }
    },
    { "id": "r_pray", "category": "request", "icon": "🙏",
      "ja": "お祈りをしたい",
      "text": {
        "en":   { "t": "I want to pray", "checked": false },
        "zh":   { "t": "我想祈祷", "checked": false },
        "ko":   { "t": "기도하고 싶어요", "checked": false },
        "vi":   { "t": "Tôi muốn cầu nguyện", "checked": false },
        "pt":   { "t": "Quero rezar", "checked": false },
        "easy": { "t": "おいのりを したいです", "checked": false }
      }
    },
    { "id": "r_phone", "category": "request", "icon": "🔋",
      "ja": "携帯電話を充電したい",
      "text": {
        "en":   { "t": "I want to charge my phone", "checked": false },
        "zh":   { "t": "我想给手机充电", "checked": false },
        "ko":   { "t": "휴대폰을 충전하고 싶어요", "checked": false },
        "vi":   { "t": "Tôi muốn sạc điện thoại", "checked": false },
        "pt":   { "t": "Quero carregar meu celular", "checked": false },
        "easy": { "t": "スマホを じゅうでん したいです", "checked": false }
      }
    },
    { "id": "r_shower", "category": "request", "icon": "🚿",
      "ja": "シャワーを浴びたい",
      "text": {
        "en":   { "t": "I want to take a shower", "checked": false },
        "zh":   { "t": "我想洗澡", "checked": false },
        "ko":   { "t": "샤워하고 싶어요", "checked": false },
        "vi":   { "t": "Tôi muốn tắm", "checked": false },
        "pt":   { "t": "Quero tomar banho", "checked": false },
        "easy": { "t": "シャワーを あびたいです", "checked": false }
      }
    },

    { "id": "n_temp", "category": "nurse", "icon": "🌡️",
      "ja": "熱を測ります",
      "text": {
        "en":   { "t": "I will take your temperature", "checked": false },
        "zh":   { "t": "我来给您量体温", "checked": false },
        "ko":   { "t": "체온을 재겠습니다", "checked": false },
        "vi":   { "t": "Tôi sẽ đo nhiệt độ cho bạn", "checked": false },
        "pt":   { "t": "Vou medir sua temperatura", "checked": false },
        "easy": { "t": "ねつを はかります", "checked": false }
      }
    },
    { "id": "n_bp", "category": "nurse", "icon": "🩺",
      "ja": "血圧を測ります",
      "text": {
        "en":   { "t": "I will check your blood pressure", "checked": false },
        "zh":   { "t": "我来给您量血压", "checked": false },
        "ko":   { "t": "혈압을 재겠습니다", "checked": false },
        "vi":   { "t": "Tôi sẽ đo huyết áp cho bạn", "checked": false },
        "pt":   { "t": "Vou medir sua pressão", "checked": false },
        "easy": { "t": "けつあつを はかります", "checked": false }
      }
    },
    { "id": "n_spo2", "category": "nurse", "icon": "☝️",
      "ja": "指で酸素を測ります",
      "text": {
        "en":   { "t": "I will check your oxygen level with a clip on your finger", "checked": false },
        "zh":   { "t": "我来给您测血氧（夹在手指上）", "checked": false },
        "ko":   { "t": "손가락에 끼워서 산소를 재겠습니다", "checked": false },
        "vi":   { "t": "Tôi sẽ kẹp ngón tay để đo nồng độ oxy", "checked": false },
        "pt":   { "t": "Vou medir seu oxigênio com um aparelho no dedo", "checked": false },
        "easy": { "t": "ゆびで さんそを はかります", "checked": false }
      }
    },
    { "id": "n_iv", "category": "nurse", "icon": "💉",
      "ja": "点滴をします",
      "text": {
        "en":   { "t": "I will start your IV drip", "checked": false },
        "zh":   { "t": "我来给您打点滴", "checked": false },
        "ko":   { "t": "수액(링거)을 놓겠습니다", "checked": false },
        "vi":   { "t": "Tôi sẽ truyền dịch cho bạn", "checked": false },
        "pt":   { "t": "Vou colocar o soro na veia", "checked": false },
        "easy": { "t": "てんてきを します", "checked": false }
      }
    },
    { "id": "n_blood", "category": "nurse", "icon": "🩸",
      "ja": "採血をします",
      "text": {
        "en":   { "t": "I will take a blood sample", "checked": false },
        "zh":   { "t": "我来给您抽血", "checked": false },
        "ko":   { "t": "채혈하겠습니다", "checked": false },
        "vi":   { "t": "Tôi sẽ lấy máu xét nghiệm", "checked": false },
        "pt":   { "t": "Vou colher seu sangue", "checked": false },
        "easy": { "t": "ちを とります（けつえきの けんさ）", "checked": false }
      }
    },
    { "id": "n_medicine", "category": "nurse", "icon": "💊",
      "ja": "お薬です",
      "text": {
        "en":   { "t": "This is your medicine", "checked": false },
        "zh":   { "t": "这是您的药", "checked": false },
        "ko":   { "t": "약입니다", "checked": false },
        "vi":   { "t": "Đây là thuốc của bạn", "checked": false },
        "pt":   { "t": "Este é o seu remédio", "checked": false },
        "easy": { "t": "くすりです", "checked": false }
      }
    },
    { "id": "n_meal", "category": "nurse", "icon": "🍱",
      "ja": "食事です",
      "text": {
        "en":   { "t": "Here is your meal", "checked": false },
        "zh":   { "t": "这是您的饭", "checked": false },
        "ko":   { "t": "식사입니다", "checked": false },
        "vi":   { "t": "Đây là bữa ăn của bạn", "checked": false },
        "pt":   { "t": "Aqui está a sua refeição", "checked": false },
        "easy": { "t": "ごはんです", "checked": false }
      }
    },
    { "id": "n_test", "category": "nurse", "icon": "🏥",
      "ja": "検査に行きます",
      "text": {
        "en":   { "t": "We are going for a test", "checked": false },
        "zh":   { "t": "我们去做检查", "checked": false },
        "ko":   { "t": "검사하러 갑니다", "checked": false },
        "vi":   { "t": "Chúng ta đi làm xét nghiệm", "checked": false },
        "pt":   { "t": "Vamos fazer um exame", "checked": false },
        "easy": { "t": "けんさに いきます", "checked": false }
      }
    },
    { "id": "n_wait", "category": "nurse", "icon": "✋",
      "ja": "少し待ってください",
      "text": {
        "en":   { "t": "Please wait a moment", "checked": false },
        "zh":   { "t": "请稍等", "checked": false },
        "ko":   { "t": "잠시만 기다려 주세요", "checked": false },
        "vi":   { "t": "Xin vui lòng đợi một chút", "checked": false },
        "pt":   { "t": "Por favor, espere um pouco", "checked": false },
        "easy": { "t": "すこし まって ください", "checked": false }
      }
    },
    { "id": "n_inpain", "category": "nurse", "icon": "🤕",
      "ja": "痛いですか？",
      "text": {
        "en":   { "t": "Are you in pain?", "checked": false },
        "zh":   { "t": "您疼吗？", "checked": false },
        "ko":   { "t": "아프세요?", "checked": false },
        "vi":   { "t": "Bạn có đau không?", "checked": false },
        "pt":   { "t": "Está com dor?", "checked": false },
        "easy": { "t": "いたいですか？", "checked": false }
      }
    },
    { "id": "n_feeling", "category": "nurse", "icon": "💬",
      "ja": "気分はどうですか？",
      "text": {
        "en":   { "t": "How are you feeling?", "checked": false },
        "zh":   { "t": "您感觉怎么样？", "checked": false },
        "ko":   { "t": "몸은 좀 어떠세요?", "checked": false },
        "vi":   { "t": "Bạn thấy trong người thế nào?", "checked": false },
        "pt":   { "t": "Como está se sentindo?", "checked": false },
        "easy": { "t": "きぶんは どうですか？", "checked": false }
      }
    },
    { "id": "n_liedown", "category": "nurse", "icon": "🛌",
      "ja": "横になってください",
      "text": {
        "en":   { "t": "Please lie down", "checked": false },
        "zh":   { "t": "请躺下", "checked": false },
        "ko":   { "t": "누워 주세요", "checked": false },
        "vi":   { "t": "Xin hãy nằm xuống", "checked": false },
        "pt":   { "t": "Por favor, deite-se", "checked": false },
        "easy": { "t": "よこに なって ください", "checked": false }
      }
    },
    { "id": "n_breathe", "category": "nurse", "icon": "🌬️",
      "ja": "大きく息を吸ってください",
      "text": {
        "en":   { "t": "Please take a deep breath", "checked": false },
        "zh":   { "t": "请深呼吸", "checked": false },
        "ko":   { "t": "숨을 크게 들이쉬세요", "checked": false },
        "vi":   { "t": "Xin hãy hít thở sâu", "checked": false },
        "pt":   { "t": "Respire fundo, por favor", "checked": false },
        "easy": { "t": "おおきく いきを すって ください", "checked": false }
      }
    },
    { "id": "n_wipe", "category": "nurse", "icon": "🧽",
      "ja": "体をふきます",
      "text": {
        "en":   { "t": "I will wipe your body clean", "checked": false },
        "zh":   { "t": "我来给您擦身体", "checked": false },
        "ko":   { "t": "몸을 닦아 드리겠습니다", "checked": false },
        "vi":   { "t": "Tôi sẽ lau người cho bạn", "checked": false },
        "pt":   { "t": "Vou limpar o seu corpo", "checked": false },
        "easy": { "t": "からだを ふきます", "checked": false }
      }
    },
    { "id": "n_nofood", "category": "nurse", "icon": "🚫",
      "ja": "何も食べたり飲んだりしないでください",
      "text": {
        "en":   { "t": "Please do not eat or drink anything", "checked": false },
        "zh":   { "t": "请不要吃东西，也不要喝水", "checked": false },
        "ko":   { "t": "아무것도 먹거나 마시지 마세요", "checked": false },
        "vi":   { "t": "Xin đừng ăn uống gì cả", "checked": false },
        "pt":   { "t": "Por favor, não coma nem beba nada", "checked": false },
        "easy": { "t": "なにも たべないで、のまないで ください", "checked": false }
      }
    },
    { "id": "n_nowalk", "category": "nurse", "icon": "🚶",
      "ja": "一人で歩かないでください。呼んでください",
      "text": {
        "en":   { "t": "Please do not walk alone. Call us", "checked": false },
        "zh":   { "t": "请不要一个人走动，请叫我们", "checked": false },
        "ko":   { "t": "혼자 걷지 마시고 저희를 불러 주세요", "checked": false },
        "vi":   { "t": "Xin đừng tự đi một mình. Hãy gọi chúng tôi", "checked": false },
        "pt":   { "t": "Por favor, não ande sozinho(a). Chame-nos", "checked": false },
        "easy": { "t": "ひとりで あるかないで ください。よんで ください", "checked": false }
      }
    },
    { "id": "n_callbutton", "category": "nurse", "icon": "🔔",
      "ja": "用があるときは、このボタンを押してください",
      "text": {
        "en":   { "t": "If you need help, press this button", "checked": false },
        "zh":   { "t": "有需要的时候，请按这个按钮", "checked": false },
        "ko":   { "t": "필요할 때 이 버튼을 눌러 주세요", "checked": false },
        "vi":   { "t": "Khi cần giúp, xin hãy bấm nút này", "checked": false },
        "pt":   { "t": "Se precisar de ajuda, aperte este botão", "checked": false },
        "easy": { "t": "ようが あるときは、この ボタンを おして ください", "checked": false }
      }
    },
    { "id": "n_callinterp", "category": "nurse", "icon": "🗣️",
      "ja": "通訳を呼びます",
      "text": {
        "en":   { "t": "I will call an interpreter", "checked": false },
        "zh":   { "t": "我去叫翻译", "checked": false },
        "ko":   { "t": "통역사를 부르겠습니다", "checked": false },
        "vi":   { "t": "Tôi sẽ gọi phiên dịch", "checked": false },
        "pt":   { "t": "Vou chamar um intérprete", "checked": false },
        "easy": { "t": "つうやくの ひとを よびます", "checked": false }
      }
    },
    { "id": "n_wristband", "category": "nurse", "icon": "🏷️",
      "ja": "腕のバンドを確認します",
      "text": {
        "en":   { "t": "I will check your wristband", "checked": false },
        "zh":   { "t": "我来确认一下您的手腕带", "checked": false },
        "ko":   { "t": "손목 밴드를 확인하겠습니다", "checked": false },
        "vi":   { "t": "Tôi sẽ kiểm tra vòng đeo tay của bạn", "checked": false },
        "pt":   { "t": "Vou verificar a sua pulseira", "checked": false },
        "easy": { "t": "うでの バンドを みます", "checked": false }
      }
    },

    { "id": "f_allergy", "category": "food", "icon": "⚠️",
      "ja": "食べ物のアレルギーがあります",
      "text": {
        "en":   { "t": "I have a food allergy", "checked": false },
        "zh":   { "t": "我有食物过敏", "checked": false },
        "ko":   { "t": "음식 알레르기가 있어요", "checked": false },
        "vi":   { "t": "Tôi bị dị ứng thực phẩm", "checked": false },
        "pt":   { "t": "Tenho alergia alimentar", "checked": false },
        "easy": { "t": "たべものの アレルギーが あります", "checked": false }
      }
    },
    { "id": "f_cannot", "category": "food", "icon": "🚫",
      "ja": "食べられないものがあります",
      "text": {
        "en":   { "t": "There are foods I cannot eat", "checked": false },
        "zh":   { "t": "有些东西我不能吃", "checked": false },
        "ko":   { "t": "못 먹는 음식이 있어요", "checked": false },
        "vi":   { "t": "Có món tôi không ăn được", "checked": false },
        "pt":   { "t": "Há alimentos que não posso comer", "checked": false },
        "easy": { "t": "たべられない ものが あります", "checked": false }
      }
    },
    { "id": "f_pork", "category": "food", "icon": "🐖",
      "ja": "豚肉が食べられません",
      "text": {
        "en":   { "t": "I cannot eat pork", "checked": false },
        "zh":   { "t": "我不能吃猪肉", "checked": false },
        "ko":   { "t": "돼지고기를 못 먹어요", "checked": false },
        "vi":   { "t": "Tôi không ăn được thịt lợn", "checked": false },
        "pt":   { "t": "Não posso comer carne de porco", "checked": false },
        "easy": { "t": "ぶたにくが たべられません", "checked": false }
      }
    },
    { "id": "f_beef", "category": "food", "icon": "🐄",
      "ja": "牛肉が食べられません",
      "text": {
        "en":   { "t": "I cannot eat beef", "checked": false },
        "zh":   { "t": "我不能吃牛肉", "checked": false },
        "ko":   { "t": "소고기를 못 먹어요", "checked": false },
        "vi":   { "t": "Tôi không ăn được thịt bò", "checked": false },
        "pt":   { "t": "Não posso comer carne de vaca", "checked": false },
        "easy": { "t": "ぎゅうにくが たべられません", "checked": false }
      }
    },
    { "id": "f_alcohol", "category": "food", "icon": "🍶",
      "ja": "お酒がだめです（料理に使うお酒・みりんも）",
      "text": {
        "en":   { "t": "I cannot have alcohol, even in cooking", "checked": false },
        "zh":   { "t": "我不能沾酒（包括做菜用的料酒）", "checked": false },
        "ko":   { "t": "술을 못 먹어요 (요리에 넣는 술도 안 돼요)", "checked": false },
        "vi":   { "t": "Tôi không dùng được rượu (kể cả rượu nấu ăn)", "checked": false },
        "pt":   { "t": "Não posso consumir álcool, nem na comida", "checked": false },
        "easy": { "t": "おさけが だめです（りょうりに つかう おさけも）", "checked": false }
      }
    },
    { "id": "f_vegetarian", "category": "food", "icon": "🥦",
      "ja": "肉を食べません（ベジタリアン）",
      "text": {
        "en":   { "t": "I do not eat meat (vegetarian)", "checked": false },
        "zh":   { "t": "我不吃肉（素食）", "checked": false },
        "ko":   { "t": "고기를 안 먹어요 (채식)", "checked": false },
        "vi":   { "t": "Tôi không ăn thịt (ăn chay)", "checked": false },
        "pt":   { "t": "Não como carne (vegetariano/a)", "checked": false },
        "easy": { "t": "にくを たべません（ベジタリアン）", "checked": false }
      }
    },
    { "id": "f_halal", "category": "food", "icon": "🍽️",
      "ja": "ハラールの食事が必要です",
      "text": {
        "en":   { "t": "I need halal food", "checked": false },
        "zh":   { "t": "我需要清真食品", "checked": false },
        "ko":   { "t": "할랄 음식이 필요해요", "checked": false },
        "vi":   { "t": "Tôi cần đồ ăn halal", "checked": false },
        "pt":   { "t": "Preciso de comida halal", "checked": false },
        "easy": { "t": "ハラールの しょくじが ひつようです", "checked": false }
      }
    },
    { "id": "f_fasting", "category": "food", "icon": "🌙",
      "ja": "今は断食中です（ラマダンなど）",
      "text": {
        "en":   { "t": "I am fasting now (for example, Ramadan)", "checked": false },
        "zh":   { "t": "我现在在斋戒（例如斋月）", "checked": false },
        "ko":   { "t": "지금 금식 중이에요 (라마단 등)", "checked": false },
        "vi":   { "t": "Tôi đang nhịn ăn (ví dụ: tháng Ramadan)", "checked": false },
        "pt":   { "t": "Estou em jejum agora (por exemplo, Ramadã)", "checked": false },
        "easy": { "t": "いまは だんじき（ラマダン など）を しています", "checked": false }
      }
    },
    { "id": "f_seafood", "category": "food", "icon": "🦐",
      "ja": "魚介類が食べられません",
      "text": {
        "en":   { "t": "I cannot eat seafood", "checked": false },
        "zh":   { "t": "我不能吃海鲜", "checked": false },
        "ko":   { "t": "해산물을 못 먹어요", "checked": false },
        "vi":   { "t": "Tôi không ăn được hải sản", "checked": false },
        "pt":   { "t": "Não posso comer frutos do mar", "checked": false },
        "easy": { "t": "さかなや えびが たべられません", "checked": false }
      }
    },
    { "id": "f_egg", "category": "food", "icon": "🥚",
      "ja": "卵が食べられません",
      "text": {
        "en":   { "t": "I cannot eat eggs", "checked": false },
        "zh":   { "t": "我不能吃鸡蛋", "checked": false },
        "ko":   { "t": "달걀을 못 먹어요", "checked": false },
        "vi":   { "t": "Tôi không ăn được trứng", "checked": false },
        "pt":   { "t": "Não posso comer ovo", "checked": false },
        "easy": { "t": "たまごが たべられません", "checked": false }
      }
    },
    { "id": "f_milk", "category": "food", "icon": "🥛",
      "ja": "牛乳・乳製品がだめです",
      "text": {
        "en":   { "t": "I cannot have milk or dairy products", "checked": false },
        "zh":   { "t": "我不能吃牛奶和奶制品", "checked": false },
        "ko":   { "t": "우유와 유제품을 못 먹어요", "checked": false },
        "vi":   { "t": "Tôi không dùng được sữa và các món từ sữa", "checked": false },
        "pt":   { "t": "Não posso consumir leite nem derivados", "checked": false },
        "easy": { "t": "ぎゅうにゅうが だめです", "checked": false }
      }
    },
    { "id": "f_wheat", "category": "food", "icon": "🌾",
      "ja": "小麦が食べられません",
      "text": {
        "en":   { "t": "I cannot eat wheat", "checked": false },
        "zh":   { "t": "我不能吃小麦", "checked": false },
        "ko":   { "t": "밀가루를 못 먹어요", "checked": false },
        "vi":   { "t": "Tôi không ăn được lúa mì", "checked": false },
        "pt":   { "t": "Não posso comer trigo", "checked": false },
        "easy": { "t": "こむぎが たべられません", "checked": false }
      }
    },
    { "id": "f_hungry", "category": "food", "icon": "😋",
      "ja": "おなかがすいた",
      "text": {
        "en":   { "t": "I am hungry", "checked": false },
        "zh":   { "t": "我饿了", "checked": false },
        "ko":   { "t": "배고파요", "checked": false },
        "vi":   { "t": "Tôi đói", "checked": false },
        "pt":   { "t": "Estou com fome", "checked": false },
        "easy": { "t": "おなかが すきました", "checked": false }
      }
    },
    { "id": "f_noappetite", "category": "food", "icon": "😶",
      "ja": "食欲がない",
      "text": {
        "en":   { "t": "I have no appetite", "checked": false },
        "zh":   { "t": "我没有食欲", "checked": false },
        "ko":   { "t": "입맛이 없어요", "checked": false },
        "vi":   { "t": "Tôi không muốn ăn", "checked": false },
        "pt":   { "t": "Estou sem apetite", "checked": false },
        "easy": { "t": "たべたく ありません", "checked": false }
      }
    },
    { "id": "f_full", "category": "food", "icon": "😌",
      "ja": "おなかがいっぱいです",
      "text": {
        "en":   { "t": "I am full", "checked": false },
        "zh":   { "t": "我吃饱了", "checked": false },
        "ko":   { "t": "배불러요", "checked": false },
        "vi":   { "t": "Tôi no rồi", "checked": false },
        "pt":   { "t": "Estou satisfeito(a)", "checked": false },
        "easy": { "t": "おなかが いっぱいです", "checked": false }
      }
    },
    { "id": "f_swallow", "category": "food", "icon": "😖",
      "ja": "飲み込みにくい",
      "text": {
        "en":   { "t": "It is hard to swallow", "checked": false },
        "zh":   { "t": "我吞咽困难", "checked": false },
        "ko":   { "t": "삼키기가 힘들어요", "checked": false },
        "vi":   { "t": "Tôi khó nuốt", "checked": false },
        "pt":   { "t": "Tenho dificuldade para engolir", "checked": false },
        "easy": { "t": "のみこむのが むずかしいです", "checked": false }
      }
    },
    { "id": "f_spoon", "category": "food", "icon": "🍴",
      "ja": "スプーンとフォークがほしい",
      "text": {
        "en":   { "t": "I would like a spoon and fork", "checked": false },
        "zh":   { "t": "我想要勺子和叉子", "checked": false },
        "ko":   { "t": "숟가락과 포크를 주세요", "checked": false },
        "vi":   { "t": "Tôi muốn có thìa và nĩa", "checked": false },
        "pt":   { "t": "Quero colher e garfo", "checked": false },
        "easy": { "t": "スプーンと フォークが ほしいです", "checked": false }
      }
    },

    { "id": "b_head", "category": "body", "icon": "",
      "ja": "頭",
      "text": {
        "en":   { "t": "Head", "checked": false },
        "zh":   { "t": "头", "checked": false },
        "ko":   { "t": "머리", "checked": false },
        "vi":   { "t": "Đầu", "checked": false },
        "pt":   { "t": "Cabeça", "checked": false },
        "easy": { "t": "あたま", "checked": false }
      }
    },
    { "id": "b_eyes", "category": "body", "icon": "👁️",
      "ja": "目",
      "text": {
        "en":   { "t": "Eyes", "checked": false },
        "zh":   { "t": "眼睛", "checked": false },
        "ko":   { "t": "눈", "checked": false },
        "vi":   { "t": "Mắt", "checked": false },
        "pt":   { "t": "Olhos", "checked": false },
        "easy": { "t": "め", "checked": false }
      }
    },
    { "id": "b_ears", "category": "body", "icon": "👂",
      "ja": "耳",
      "text": {
        "en":   { "t": "Ears", "checked": false },
        "zh":   { "t": "耳朵", "checked": false },
        "ko":   { "t": "귀", "checked": false },
        "vi":   { "t": "Tai", "checked": false },
        "pt":   { "t": "Ouvidos", "checked": false },
        "easy": { "t": "みみ", "checked": false }
      }
    },
    { "id": "b_mouth", "category": "body", "icon": "🦷",
      "ja": "口・歯",
      "text": {
        "en":   { "t": "Mouth / teeth", "checked": false },
        "zh":   { "t": "嘴・牙齿", "checked": false },
        "ko":   { "t": "입・이", "checked": false },
        "vi":   { "t": "Miệng / răng", "checked": false },
        "pt":   { "t": "Boca / dentes", "checked": false },
        "easy": { "t": "くち・は", "checked": false }
      }
    },
    { "id": "b_throat", "category": "body", "icon": "🗣️",
      "ja": "のど",
      "text": {
        "en":   { "t": "Throat", "checked": false },
        "zh":   { "t": "喉咙", "checked": false },
        "ko":   { "t": "목구멍", "checked": false },
        "vi":   { "t": "Cổ họng", "checked": false },
        "pt":   { "t": "Garganta", "checked": false },
        "easy": { "t": "のど", "checked": false }
      }
    },
    { "id": "b_neck", "category": "body", "icon": "",
      "ja": "首",
      "text": {
        "en":   { "t": "Neck", "checked": false },
        "zh":   { "t": "脖子", "checked": false },
        "ko":   { "t": "목", "checked": false },
        "vi":   { "t": "Cổ", "checked": false },
        "pt":   { "t": "Pescoço", "checked": false },
        "easy": { "t": "くび", "checked": false }
      }
    },
    { "id": "b_chest", "category": "body", "icon": "",
      "ja": "胸",
      "text": {
        "en":   { "t": "Chest", "checked": false },
        "zh":   { "t": "胸部", "checked": false },
        "ko":   { "t": "가슴", "checked": false },
        "vi":   { "t": "Ngực", "checked": false },
        "pt":   { "t": "Peito", "checked": false },
        "easy": { "t": "むね", "checked": false }
      }
    },
    { "id": "b_stomach", "category": "body", "icon": "",
      "ja": "おなか（上のほう）",
      "text": {
        "en":   { "t": "Upper stomach", "checked": false },
        "zh":   { "t": "上腹部", "checked": false },
        "ko":   { "t": "윗배", "checked": false },
        "vi":   { "t": "Bụng trên", "checked": false },
        "pt":   { "t": "Parte de cima da barriga", "checked": false },
        "easy": { "t": "おなか（うえの ほう）", "checked": false }
      }
    },
    { "id": "b_lowerabdomen", "category": "body", "icon": "",
      "ja": "おなか（下のほう）",
      "text": {
        "en":   { "t": "Lower stomach", "checked": false },
        "zh":   { "t": "下腹部", "checked": false },
        "ko":   { "t": "아랫배", "checked": false },
        "vi":   { "t": "Bụng dưới", "checked": false },
        "pt":   { "t": "Parte de baixo da barriga", "checked": false },
        "easy": { "t": "おなか（したの ほう）", "checked": false }
      }
    },
    { "id": "b_back", "category": "body", "icon": "",
      "ja": "背中",
      "text": {
        "en":   { "t": "Back", "checked": false },
        "zh":   { "t": "背部", "checked": false },
        "ko":   { "t": "등", "checked": false },
        "vi":   { "t": "Lưng", "checked": false },
        "pt":   { "t": "Costas", "checked": false },
        "easy": { "t": "せなか", "checked": false }
      }
    },
    { "id": "b_lowerback", "category": "body", "icon": "",
      "ja": "腰",
      "text": {
        "en":   { "t": "Lower back", "checked": false },
        "zh":   { "t": "腰部", "checked": false },
        "ko":   { "t": "허리", "checked": false },
        "vi":   { "t": "Thắt lưng", "checked": false },
        "pt":   { "t": "Região lombar", "checked": false },
        "easy": { "t": "こし", "checked": false }
      }
    },
    { "id": "b_hip", "category": "body", "icon": "",
      "ja": "おしり",
      "text": {
        "en":   { "t": "Buttocks", "checked": false },
        "zh":   { "t": "臀部", "checked": false },
        "ko":   { "t": "엉덩이", "checked": false },
        "vi":   { "t": "Mông", "checked": false },
        "pt":   { "t": "Nádegas", "checked": false },
        "easy": { "t": "おしり", "checked": false }
      }
    },
    { "id": "b_arm", "category": "body", "icon": "",
      "ja": "腕",
      "text": {
        "en":   { "t": "Arm", "checked": false },
        "zh":   { "t": "手臂", "checked": false },
        "ko":   { "t": "팔", "checked": false },
        "vi":   { "t": "Cánh tay", "checked": false },
        "pt":   { "t": "Braço", "checked": false },
        "easy": { "t": "うで", "checked": false }
      }
    },
    { "id": "b_hand", "category": "body", "icon": "",
      "ja": "手",
      "text": {
        "en":   { "t": "Hand", "checked": false },
        "zh":   { "t": "手", "checked": false },
        "ko":   { "t": "손", "checked": false },
        "vi":   { "t": "Bàn tay", "checked": false },
        "pt":   { "t": "Mão", "checked": false },
        "easy": { "t": "て", "checked": false }
      }
    },
    { "id": "b_leg", "category": "body", "icon": "",
      "ja": "脚",
      "text": {
        "en":   { "t": "Leg", "checked": false },
        "zh":   { "t": "腿", "checked": false },
        "ko":   { "t": "다리", "checked": false },
        "vi":   { "t": "Chân", "checked": false },
        "pt":   { "t": "Perna", "checked": false },
        "easy": { "t": "あし", "checked": false }
      }
    },
    { "id": "b_foot", "category": "body", "icon": "",
      "ja": "足（足首から下）",
      "text": {
        "en":   { "t": "Foot", "checked": false },
        "zh":   { "t": "脚", "checked": false },
        "ko":   { "t": "발", "checked": false },
        "vi":   { "t": "Bàn chân", "checked": false },
        "pt":   { "t": "Pé", "checked": false },
        "easy": { "t": "あしの さき", "checked": false }
      }
    },

    { "id": "pl0", "category": "painlevel", "icon": "",
      "ja": "痛くない",
      "text": {
        "en":   { "t": "No pain", "checked": false },
        "zh":   { "t": "不疼", "checked": false },
        "ko":   { "t": "안 아파요", "checked": false },
        "vi":   { "t": "Không đau", "checked": false },
        "pt":   { "t": "Sem dor", "checked": false },
        "easy": { "t": "いたくない", "checked": false }
      }
    },
    { "id": "pl1", "category": "painlevel", "icon": "",
      "ja": "少し痛い",
      "text": {
        "en":   { "t": "A little pain", "checked": false },
        "zh":   { "t": "有点疼", "checked": false },
        "ko":   { "t": "조금 아파요", "checked": false },
        "vi":   { "t": "Hơi đau", "checked": false },
        "pt":   { "t": "Dor leve", "checked": false },
        "easy": { "t": "すこし いたい", "checked": false }
      }
    },
    { "id": "pl2", "category": "painlevel", "icon": "",
      "ja": "痛い",
      "text": {
        "en":   { "t": "Some pain", "checked": false },
        "zh":   { "t": "疼", "checked": false },
        "ko":   { "t": "아파요", "checked": false },
        "vi":   { "t": "Đau vừa", "checked": false },
        "pt":   { "t": "Dor moderada", "checked": false },
        "easy": { "t": "いたい", "checked": false }
      }
    },
    { "id": "pl3", "category": "painlevel", "icon": "",
      "ja": "かなり痛い",
      "text": {
        "en":   { "t": "Quite bad pain", "checked": false },
        "zh":   { "t": "比较疼", "checked": false },
        "ko":   { "t": "꽤 아파요", "checked": false },
        "vi":   { "t": "Khá đau", "checked": false },
        "pt":   { "t": "Dor forte", "checked": false },
        "easy": { "t": "かなり いたい", "checked": false }
      }
    },
    { "id": "pl4", "category": "painlevel", "icon": "",
      "ja": "とても痛い",
      "text": {
        "en":   { "t": "Very bad pain", "checked": false },
        "zh":   { "t": "非常疼", "checked": false },
        "ko":   { "t": "많이 아파요", "checked": false },
        "vi":   { "t": "Rất đau", "checked": false },
        "pt":   { "t": "Dor muito forte", "checked": false },
        "easy": { "t": "とても いたい", "checked": false }
      }
    },
    { "id": "pl5", "category": "painlevel", "icon": "",
      "ja": "がまんできない",
      "text": {
        "en":   { "t": "Worst pain, I can't bear it", "checked": false },
        "zh":   { "t": "疼得受不了", "checked": false },
        "ko":   { "t": "참을 수 없이 아파요", "checked": false },
        "vi":   { "t": "Đau không chịu nổi", "checked": false },
        "pt":   { "t": "Dor insuportável", "checked": false },
        "easy": { "t": "がまん できない", "checked": false }
      }
    },

    { "id": "pt_throbbing", "category": "paintype", "icon": "💓",
      "ja": "ズキズキする",
      "text": {
        "en":   { "t": "Throbbing", "checked": false },
        "zh":   { "t": "一跳一跳地疼", "checked": false },
        "ko":   { "t": "욱신거려요", "checked": false },
        "vi":   { "t": "Đau giật từng cơn", "checked": false },
        "pt":   { "t": "Latejante", "checked": false },
        "easy": { "t": "ずきずき いたい", "checked": false }
      }
    },
    { "id": "pt_prickling", "category": "paintype", "icon": "📌",
      "ja": "チクチクする",
      "text": {
        "en":   { "t": "Prickling", "checked": false },
        "zh":   { "t": "针扎似的刺痛", "checked": false },
        "ko":   { "t": "따끔따끔해요", "checked": false },
        "vi":   { "t": "Đau châm chích", "checked": false },
        "pt":   { "t": "Em agulhadas", "checked": false },
        "easy": { "t": "ちくちく いたい", "checked": false }
      }
    },
    { "id": "pt_stabbing", "category": "paintype", "icon": "🔪",
      "ja": "刺すように痛い",
      "text": {
        "en":   { "t": "Sharp, stabbing", "checked": false },
        "zh":   { "t": "像刀扎一样疼", "checked": false },
        "ko":   { "t": "찌르는 듯이 아파요", "checked": false },
        "vi":   { "t": "Đau như dao đâm", "checked": false },
        "pt":   { "t": "Aguda, como uma facada", "checked": false },
        "easy": { "t": "さされる ような いたみ", "checked": false }
      }
    },
    { "id": "pt_burning", "category": "paintype", "icon": "🔥",
      "ja": "ヒリヒリ・焼けるように痛い",
      "text": {
        "en":   { "t": "Burning", "checked": false },
        "zh":   { "t": "火辣辣地疼", "checked": false },
        "ko":   { "t": "화끈거리고 쓰려요", "checked": false },
        "vi":   { "t": "Đau rát", "checked": false },
        "pt":   { "t": "Ardência, queimação", "checked": false },
        "easy": { "t": "ひりひり いたい（やける かんじ）", "checked": false }
      }
    },
    { "id": "pt_dull", "category": "paintype", "icon": "🧱",
      "ja": "重い感じ（鈍い痛み）",
      "text": {
        "en":   { "t": "Heavy, dull", "checked": false },
        "zh":   { "t": "闷痛，沉重的感觉", "checked": false },
        "ko":   { "t": "묵직하게 아파요", "checked": false },
        "vi":   { "t": "Đau âm ỉ, nặng nề", "checked": false },
        "pt":   { "t": "Pesada, surda", "checked": false },
        "easy": { "t": "おもい かんじ", "checked": false }
      }
    },
    { "id": "pt_squeezing", "category": "paintype", "icon": "✊",
      "ja": "しめつけられる",
      "text": {
        "en":   { "t": "Tight, squeezing", "checked": false },
        "zh":   { "t": "紧缩感，压迫感", "checked": false },
        "ko":   { "t": "조이는 듯이 아파요", "checked": false },
        "vi":   { "t": "Đau thắt, bó chặt", "checked": false },
        "pt":   { "t": "Aperto, pressão", "checked": false },
        "easy": { "t": "しめつけられる かんじ", "checked": false }
      }
    },
    { "id": "pt_numb", "category": "paintype", "icon": "⚡",
      "ja": "しびれる",
      "text": {
        "en":   { "t": "Numb, tingling", "checked": false },
        "zh":   { "t": "发麻", "checked": false },
        "ko":   { "t": "저려요", "checked": false },
        "vi":   { "t": "Tê, tê bì", "checked": false },
        "pt":   { "t": "Dormência, formigamento", "checked": false },
        "easy": { "t": "しびれる", "checked": false }
      }
    },
    { "id": "pt_constant", "category": "paintype", "icon": "➡️",
      "ja": "ずっと痛い",
      "text": {
        "en":   { "t": "It hurts all the time", "checked": false },
        "zh":   { "t": "一直疼", "checked": false },
        "ko":   { "t": "계속 아파요", "checked": false },
        "vi":   { "t": "Đau liên tục", "checked": false },
        "pt":   { "t": "Dói o tempo todo", "checked": false },
        "easy": { "t": "ずっと いたい", "checked": false }
      }
    },
    { "id": "pt_comesgoes", "category": "paintype", "icon": "🔁",
      "ja": "ときどき痛い",
      "text": {
        "en":   { "t": "It comes and goes", "checked": false },
        "zh":   { "t": "时疼时不疼", "checked": false },
        "ko":   { "t": "아팠다 안 아팠다 해요", "checked": false },
        "vi":   { "t": "Lúc đau lúc không", "checked": false },
        "pt":   { "t": "Vai e volta", "checked": false },
        "easy": { "t": "ときどき いたい", "checked": false }
      }
    },
    { "id": "pt_moving", "category": "paintype", "icon": "🚶",
      "ja": "動くと痛い",
      "text": {
        "en":   { "t": "It hurts when I move", "checked": false },
        "zh":   { "t": "一动就疼", "checked": false },
        "ko":   { "t": "움직이면 아파요", "checked": false },
        "vi":   { "t": "Cử động thì đau", "checked": false },
        "pt":   { "t": "Dói quando me mexo", "checked": false },
        "easy": { "t": "うごくと いたい", "checked": false }
      }
    },

    { "id": "q_now", "category": "numq", "icon": "⏱️",
      "ja": "今",
      "text": {
        "en":   { "t": "Now", "checked": false },
        "zh":   { "t": "现在", "checked": false },
        "ko":   { "t": "지금", "checked": false },
        "vi":   { "t": "Bây giờ", "checked": false },
        "pt":   { "t": "Agora", "checked": false },
        "easy": { "t": "いま", "checked": false }
      }
    },
    { "id": "q_since", "category": "numq", "icon": "📅",
      "ja": "いつからですか？",
      "text": {
        "en":   { "t": "Since when?", "checked": false },
        "zh":   { "t": "从什么时候开始的？", "checked": false },
        "ko":   { "t": "언제부터요?", "checked": false },
        "vi":   { "t": "Từ khi nào?", "checked": false },
        "pt":   { "t": "Desde quando?", "checked": false },
        "easy": { "t": "いつからですか？", "checked": false }
      }
    },
    { "id": "q_howmany", "category": "numq", "icon": "🔁",
      "ja": "何回ですか？",
      "text": {
        "en":   { "t": "How many times?", "checked": false },
        "zh":   { "t": "几次？", "checked": false },
        "ko":   { "t": "몇 번이요?", "checked": false },
        "vi":   { "t": "Mấy lần?", "checked": false },
        "pt":   { "t": "Quantas vezes?", "checked": false },
        "easy": { "t": "なんかいですか？", "checked": false }
      }
    },
    { "id": "q_whattime", "category": "numq", "icon": "🕒",
      "ja": "何時ですか？",
      "text": {
        "en":   { "t": "What time?", "checked": false },
        "zh":   { "t": "几点？", "checked": false },
        "ko":   { "t": "몇 시요?", "checked": false },
        "vi":   { "t": "Mấy giờ?", "checked": false },
        "pt":   { "t": "Que horas?", "checked": false },
        "easy": { "t": "なんじですか？", "checked": false }
      }
    },
    { "id": "q_howlong", "category": "numq", "icon": "⏳",
      "ja": "どのくらいの時間ですか？",
      "text": {
        "en":   { "t": "How long?", "checked": false },
        "zh":   { "t": "多长时间？", "checked": false },
        "ko":   { "t": "얼마 동안이요?", "checked": false },
        "vi":   { "t": "Bao lâu?", "checked": false },
        "pt":   { "t": "Quanto tempo?", "checked": false },
        "easy": { "t": "どのくらいの じかんですか？", "checked": false }
      }
    },

    { "id": "u_times", "category": "unit", "icon": "",
      "ja": "{n}回",
      "text": {
        "en":   { "t": "{n} time(s)", "checked": false },
        "zh":   { "t": "{n}次", "checked": false },
        "ko":   { "t": "{n}번", "checked": false },
        "vi":   { "t": "{n} lần", "checked": false },
        "pt":   { "t": "{n} vez(es)", "checked": false },
        "easy": { "t": "{n}かい", "checked": false }
      }
    },
    { "id": "u_minutes", "category": "unit", "icon": "",
      "ja": "{n}分",
      "text": {
        "en":   { "t": "{n} minute(s)", "checked": false },
        "zh":   { "t": "{n}分钟", "checked": false },
        "ko":   { "t": "{n}분", "checked": false },
        "vi":   { "t": "{n} phút", "checked": false },
        "pt":   { "t": "{n} minuto(s)", "checked": false },
        "easy": { "t": "{n}ふん", "checked": false }
      }
    },
    { "id": "u_hours", "category": "unit", "icon": "",
      "ja": "{n}時間",
      "text": {
        "en":   { "t": "{n} hour(s)", "checked": false },
        "zh":   { "t": "{n}小时", "checked": false },
        "ko":   { "t": "{n}시간", "checked": false },
        "vi":   { "t": "{n} giờ", "checked": false },
        "pt":   { "t": "{n} hora(s)", "checked": false },
        "easy": { "t": "{n}じかん", "checked": false }
      }
    },
    { "id": "u_days", "category": "unit", "icon": "",
      "ja": "{n}日間",
      "text": {
        "en":   { "t": "{n} day(s)", "checked": false },
        "zh":   { "t": "{n}天", "checked": false },
        "ko":   { "t": "{n}일", "checked": false },
        "vi":   { "t": "{n} ngày", "checked": false },
        "pt":   { "t": "{n} dia(s)", "checked": false },
        "easy": { "t": "{n}にちかん", "checked": false }
      }
    },
    { "id": "u_weeks", "category": "unit", "icon": "",
      "ja": "{n}週間",
      "text": {
        "en":   { "t": "{n} week(s)", "checked": false },
        "zh":   { "t": "{n}周", "checked": false },
        "ko":   { "t": "{n}주", "checked": false },
        "vi":   { "t": "{n} tuần", "checked": false },
        "pt":   { "t": "{n} semana(s)", "checked": false },
        "easy": { "t": "{n}しゅうかん", "checked": false }
      }
    },
    { "id": "u_tablets", "category": "unit", "icon": "",
      "ja": "{n}錠",
      "text": {
        "en":   { "t": "{n} tablet(s)", "checked": false },
        "zh":   { "t": "{n}片", "checked": false },
        "ko":   { "t": "{n}알", "checked": false },
        "vi":   { "t": "{n} viên", "checked": false },
        "pt":   { "t": "{n} comprimido(s)", "checked": false },
        "easy": { "t": "{n}つぶ", "checked": false }
      }
    },
    { "id": "u_celsius", "category": "unit", "icon": "",
      "ja": "{n}℃",
      "text": {
        "en":   { "t": "{n} °C", "checked": false },
        "zh":   { "t": "{n}℃", "checked": false },
        "ko":   { "t": "{n}도", "checked": false },
        "vi":   { "t": "{n} độ", "checked": false },
        "pt":   { "t": "{n} °C", "checked": false },
        "easy": { "t": "{n}ど", "checked": false }
      }
    },

    { "id": "t_ago", "category": "time", "icon": "",
      "ja": "{x}前",
      "text": {
        "en":   { "t": "{x} ago", "checked": false },
        "zh":   { "t": "{x}前", "checked": false },
        "ko":   { "t": "{x} 전", "checked": false },
        "vi":   { "t": "{x} trước", "checked": false },
        "pt":   { "t": "há {x}", "checked": false },
        "easy": { "t": "{x} まえ", "checked": false }
      }
    },
    { "id": "t_later", "category": "time", "icon": "",
      "ja": "{x}後",
      "text": {
        "en":   { "t": "in {x}", "checked": false },
        "zh":   { "t": "{x}后", "checked": false },
        "ko":   { "t": "{x} 후", "checked": false },
        "vi":   { "t": "{x} nữa", "checked": false },
        "pt":   { "t": "daqui a {x}", "checked": false },
        "easy": { "t": "{x} あと", "checked": false }
      }
    },
    { "id": "t_yesterday", "category": "time", "icon": "",
      "ja": "昨日",
      "text": {
        "en":   { "t": "Yesterday", "checked": false },
        "zh":   { "t": "昨天", "checked": false },
        "ko":   { "t": "어제", "checked": false },
        "vi":   { "t": "Hôm qua", "checked": false },
        "pt":   { "t": "Ontem", "checked": false },
        "easy": { "t": "きのう", "checked": false }
      }
    },
    { "id": "t_today", "category": "time", "icon": "",
      "ja": "今日",
      "text": {
        "en":   { "t": "Today", "checked": false },
        "zh":   { "t": "今天", "checked": false },
        "ko":   { "t": "오늘", "checked": false },
        "vi":   { "t": "Hôm nay", "checked": false },
        "pt":   { "t": "Hoje", "checked": false },
        "easy": { "t": "きょう", "checked": false }
      }
    },
    { "id": "t_tomorrow", "category": "time", "icon": "",
      "ja": "明日",
      "text": {
        "en":   { "t": "Tomorrow", "checked": false },
        "zh":   { "t": "明天", "checked": false },
        "ko":   { "t": "내일", "checked": false },
        "vi":   { "t": "Ngày mai", "checked": false },
        "pt":   { "t": "Amanhã", "checked": false },
        "easy": { "t": "あした", "checked": false }
      }
    },
    { "id": "t_am", "category": "time", "icon": "",
      "ja": "午前",
      "text": {
        "en":   { "t": "AM", "checked": false },
        "zh":   { "t": "上午", "checked": false },
        "ko":   { "t": "오전", "checked": false },
        "vi":   { "t": "Sáng", "checked": false },
        "pt":   { "t": "Manhã", "checked": false },
        "easy": { "t": "ごぜん", "checked": false }
      }
    },
    { "id": "t_pm", "category": "time", "icon": "",
      "ja": "午後",
      "text": {
        "en":   { "t": "PM", "checked": false },
        "zh":   { "t": "下午", "checked": false },
        "ko":   { "t": "오후", "checked": false },
        "vi":   { "t": "Chiều", "checked": false },
        "pt":   { "t": "Tarde", "checked": false },
        "easy": { "t": "ごご", "checked": false }
      }
    },
    { "id": "t_clock", "category": "time", "icon": "",
      "ja": "{ampm}{h12}時{m}分",
      "text": {
        "en":   { "t": "{h12}:{mm} {ampm}", "checked": false },
        "zh":   { "t": "{ampm}{h12}点{m}分", "checked": false },
        "ko":   { "t": "{ampm} {h12}시 {m}분", "checked": false },
        "vi":   { "t": "{h24} giờ {mm}", "checked": false },
        "pt":   { "t": "{h24}h{mm}", "checked": false },
        "easy": { "t": "{ampm} {h12}じ {m}ふん", "checked": false }
      }
    },
    { "id": "t_clockhour", "category": "time", "icon": "",
      "ja": "{ampm}{h12}時",
      "text": {
        "en":   { "t": "{h12} {ampm}", "checked": false },
        "zh":   { "t": "{ampm}{h12}点", "checked": false },
        "ko":   { "t": "{ampm} {h12}시", "checked": false },
        "vi":   { "t": "{h24} giờ", "checked": false },
        "pt":   { "t": "{h24}h", "checked": false },
        "easy": { "t": "{ampm} {h12}じ", "checked": false }
      }
    },

    { "id": "ui_chooseLang", "category": "ui", "icon": "",
      "ja": "言語を選んでください",
      "text": {
        "en":   { "t": "Please choose your language", "checked": false },
        "zh":   { "t": "请选择您的语言", "checked": false },
        "ko":   { "t": "언어를 선택해 주세요", "checked": false },
        "vi":   { "t": "Vui lòng chọn ngôn ngữ của bạn", "checked": false },
        "pt":   { "t": "Escolha o seu idioma", "checked": false },
        "easy": { "t": "ことばを えらんで ください", "checked": false }
      }
    },
    { "id": "ui_whereHurts", "category": "ui", "icon": "",
      "ja": "どこが痛いですか？",
      "text": {
        "en":   { "t": "Where does it hurt?", "checked": false },
        "zh":   { "t": "哪里疼？", "checked": false },
        "ko":   { "t": "어디가 아파요?", "checked": false },
        "vi":   { "t": "Bạn đau ở đâu?", "checked": false },
        "pt":   { "t": "Onde dói?", "checked": false },
        "easy": { "t": "どこが いたいですか？", "checked": false }
      }
    },
    { "id": "ui_howMuch", "category": "ui", "icon": "",
      "ja": "どのくらい痛いですか？",
      "text": {
        "en":   { "t": "How bad is the pain?", "checked": false },
        "zh":   { "t": "有多疼？", "checked": false },
        "ko":   { "t": "얼마나 아파요?", "checked": false },
        "vi":   { "t": "Đau đến mức nào?", "checked": false },
        "pt":   { "t": "Quanto dói?", "checked": false },
        "easy": { "t": "どのくらい いたいですか？", "checked": false }
      }
    },
    { "id": "ui_whatKind", "category": "ui", "icon": "",
      "ja": "どんな痛みですか？",
      "text": {
        "en":   { "t": "What kind of pain?", "checked": false },
        "zh":   { "t": "是什么样的疼？", "checked": false },
        "ko":   { "t": "어떻게 아파요?", "checked": false },
        "vi":   { "t": "Đau như thế nào?", "checked": false },
        "pt":   { "t": "Como é a dor?", "checked": false },
        "easy": { "t": "どんな いたみですか？", "checked": false }
      }
    },
    { "id": "ui_front", "category": "ui", "icon": "",
      "ja": "前",
      "text": {
        "en":   { "t": "Front", "checked": false },
        "zh":   { "t": "正面", "checked": false },
        "ko":   { "t": "앞", "checked": false },
        "vi":   { "t": "Phía trước", "checked": false },
        "pt":   { "t": "Frente", "checked": false },
        "easy": { "t": "まえ", "checked": false }
      }
    },
    { "id": "ui_rear", "category": "ui", "icon": "",
      "ja": "後ろ",
      "text": {
        "en":   { "t": "Back side", "checked": false },
        "zh":   { "t": "背面", "checked": false },
        "ko":   { "t": "뒤", "checked": false },
        "vi":   { "t": "Phía sau", "checked": false },
        "pt":   { "t": "Atrás", "checked": false },
        "easy": { "t": "うしろ", "checked": false }
      }
    },
    { "id": "ui_otherPlaces", "category": "ui", "icon": "",
      "ja": "ほかの場所",
      "text": {
        "en":   { "t": "Other places", "checked": false },
        "zh":   { "t": "其他部位", "checked": false },
        "ko":   { "t": "다른 곳", "checked": false },
        "vi":   { "t": "Chỗ khác", "checked": false },
        "pt":   { "t": "Outros lugares", "checked": false },
        "easy": { "t": "ほかの ところ", "checked": false }
      }
    },
    { "id": "ui_show", "category": "ui", "icon": "",
      "ja": "見せる",
      "text": {
        "en":   { "t": "Show", "checked": false },
        "zh":   { "t": "显示", "checked": false },
        "ko":   { "t": "보여 주기", "checked": false },
        "vi":   { "t": "Hiển thị", "checked": false },
        "pt":   { "t": "Mostrar", "checked": false },
        "easy": { "t": "みせる", "checked": false }
      }
    },
    { "id": "ui_clear", "category": "ui", "icon": "",
      "ja": "消す",
      "text": {
        "en":   { "t": "Clear", "checked": false },
        "zh":   { "t": "清除", "checked": false },
        "ko":   { "t": "지우기", "checked": false },
        "vi":   { "t": "Xóa", "checked": false },
        "pt":   { "t": "Limpar", "checked": false },
        "easy": { "t": "けす", "checked": false }
      }
    },
    { "id": "ui_number", "category": "ui", "icon": "",
      "ja": "数",
      "text": {
        "en":   { "t": "Number", "checked": false },
        "zh":   { "t": "数字", "checked": false },
        "ko":   { "t": "숫자", "checked": false },
        "vi":   { "t": "Số", "checked": false },
        "pt":   { "t": "Número", "checked": false },
        "easy": { "t": "かず", "checked": false }
      }
    },
    { "id": "ui_clock", "category": "ui", "icon": "",
      "ja": "時刻",
      "text": {
        "en":   { "t": "Time", "checked": false },
        "zh":   { "t": "时间", "checked": false },
        "ko":   { "t": "시각", "checked": false },
        "vi":   { "t": "Giờ", "checked": false },
        "pt":   { "t": "Horário", "checked": false },
        "easy": { "t": "なんじ", "checked": false }
      }
    },
    { "id": "ui_minutes", "category": "ui", "icon": "",
      "ja": "分",
      "text": {
        "en":   { "t": "Minutes", "checked": false },
        "zh":   { "t": "分钟", "checked": false },
        "ko":   { "t": "분", "checked": false },
        "vi":   { "t": "Phút", "checked": false },
        "pt":   { "t": "Minutos", "checked": false },
        "easy": { "t": "ふん", "checked": false }
      }
    },
    { "id": "ui_favEmpty", "category": "ui", "icon": "",
      "ja": "まだありません。フレーズをタップすると、よく使うものがここに出ます。",
      "text": {
        "en":   { "t": "Nothing here yet.", "checked": false },
        "zh":   { "t": "暂时没有。", "checked": false },
        "ko":   { "t": "아직 없어요.", "checked": false },
        "vi":   { "t": "Chưa có gì.", "checked": false },
        "pt":   { "t": "Ainda não há nada.", "checked": false },
        "easy": { "t": "まだ ありません。", "checked": false }
      }
    }
  ]
};
