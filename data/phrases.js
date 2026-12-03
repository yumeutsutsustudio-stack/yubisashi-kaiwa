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
    { "code": "en",   "flags": "🇺🇸🇬🇧", "name": "English",          "jaName": "英語",           "voice": "en-US", "sep": ", " },
    { "code": "zh",   "flags": "🇨🇳", "name": "中文",             "jaName": "中国語（簡体字）", "voice": "zh-CN", "sep": "、" },
    { "code": "ko",   "flags": "🇰🇷", "name": "한국어",           "jaName": "韓国語",         "voice": "ko-KR", "sep": ", " },
    { "code": "vi",   "flags": "🇻🇳", "name": "Tiếng Việt",       "jaName": "ベトナム語",     "voice": "vi-VN", "sep": ", " },
    { "code": "pt",   "flags": "🇧🇷🇵🇹", "name": "Português",        "jaName": "ポルトガル語",   "voice": "pt-BR", "sep": ", " },
    { "code": "easy", "flags": "🇯🇵", "name": "やさしい にほんご", "jaName": "やさしい日本語", "voice": "ja-JP", "sep": "、" }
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
    { "id": "pain", "icon": "🤕", "tab": true, "view": "pain", "yesno": true,
      "replies": ["rp_check", "rp_askdoc", "rp_calldoc", "n_wait"],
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
    { "id": "nurse", "icon": "👩‍⚕️", "tab": true, "view": "list", "yesno": true,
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
    { "id": "ask", "icon": "❓", "tab": true, "view": "ask", "yesno": true,
      "groups": [{ "id": "cond", "label": "ui_qg_cond" }, { "id": "hist", "label": "ui_qg_hist" }, { "id": "daily", "label": "ui_qg_daily" }],
      "ja": "看護師からの質問",
      "text": {
        "en":   { "t": "Questions from the nurse", "checked": false },
        "zh":   { "t": "护士的提问", "checked": false },
        "ko":   { "t": "간호사의 질문", "checked": false },
        "vi":   { "t": "Câu hỏi của y tá", "checked": false },
        "pt":   { "t": "Perguntas da enfermagem", "checked": false },
        "easy": { "t": "かんごしからの しつもん", "checked": false }
      }
    },
    { "id": "food", "icon": "🍚", "tab": true, "view": "food",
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
    { "id": "explain", "icon": "📋", "tab": true, "view": "explain", "yesno": true,
      "ja": "検査・処置の説明",
      "text": {
        "en":   { "t": "Tests & procedures", "checked": false },
        "zh":   { "t": "检查・治疗说明", "checked": false },
        "ko":   { "t": "검사・처치 설명", "checked": false },
        "vi":   { "t": "Giải thích xét nghiệm, thủ thuật", "checked": false },
        "pt":   { "t": "Exames e procedimentos", "checked": false },
        "easy": { "t": "けんさ・しょちの せつめい", "checked": false }
      }
    },
    { "id": "history", "icon": "🕘", "tab": true, "view": "history",
      "ja": "会話の履歴",
      "text": {
        "en":   { "t": "History", "checked": false },
        "zh":   { "t": "对话记录", "checked": false },
        "ko":   { "t": "대화 기록", "checked": false },
        "vi":   { "t": "Lịch sử trò chuyện", "checked": false },
        "pt":   { "t": "Histórico", "checked": false },
        "easy": { "t": "これまでの かいわ", "checked": false }
      }
    },

    { "id": "yesno",     "tab": false, "ja": "はい・いいえ",     "text": {} },
    { "id": "body",      "tab": false, "ja": "体の場所",         "text": {} },
    { "id": "painlevel", "tab": false, "ja": "痛みの強さ",       "text": {} },
    { "id": "paintype",  "tab": false, "ja": "痛みの種類",       "text": {} },
    { "id": "numq",      "tab": false, "ja": "数字・時間の質問", "text": {} },
    { "id": "unit",      "tab": false, "ja": "単位",             "text": {} },
    { "id": "time",      "tab": false, "ja": "時間のことば",     "text": {} },
    { "id": "diet",      "tab": false, "ja": "食事の制限",       "replies": ["rp_ok", "rp_kitchen", "rp_thanks"], "text": {} },
    { "id": "proc",      "tab": false, "ja": "検査・処置",       "text": {} },
    { "id": "procstep",  "tab": false, "ja": "説明の手順",       "text": {} },
    { "id": "reply",     "tab": false, "ja": "看護師の返事",     "text": {} },
    { "id": "answer",    "tab": false, "ja": "患者さんの答え",   "text": {} },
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
      "replies": ["rp_bag", "rp_check", "rp_askdoc"],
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
      "replies": ["rp_clean", "rp_check", "rp_askdoc"],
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
      "replies": ["rp_check", "n_spo2", "n_spo2_ear", "rp_raisebed", "rp_calldoc"],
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
      "replies": ["rp_blanket", "rp_warmroom", "n_temp"],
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
      "replies": ["rp_coolroom", "rp_icepack", "n_temp"],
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
      "replies": ["rp_showme", "rp_askdoc"],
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
      "replies": ["rp_dark", "rp_sleepmed", "rp_askdoc", "rp_stay"],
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
      "replies": ["n_liedown", "n_nowalk", "n_bp", "rp_check"],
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
      "replies": ["rp_rest", "n_temp", "rp_askdoc"],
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
      "replies": ["n_temp", "rp_icepack", "rp_askdoc"],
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
      "replies": ["rp_water", "n_temp", "rp_askdoc"],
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
      "replies": ["q_howmany", "q_since", "rp_askdoc"],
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
      "replies": ["q_since", "rp_askdoc"],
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
    { "id": "c_palpitation", "category": "condition", "icon": "💗",
      "replies": ["rp_check", "n_bp", "rp_calldoc"],
      "ja": "胸がドキドキする（動悸）",
      "text": {
        "en":   { "t": "My heart is racing (palpitations)", "checked": false },
        "zh":   { "t": "我心慌，心跳很快", "checked": false },
        "ko":   { "t": "가슴이 두근거려요", "checked": false },
        "vi":   { "t": "Tim tôi đập nhanh (hồi hộp)", "checked": false },
        "pt":   { "t": "Meu coração está acelerado (palpitação)", "checked": false },
        "easy": { "t": "むねが ドキドキ します", "checked": false }
      }
    },
    { "id": "c_bleeding", "category": "condition", "icon": "🩸",
      "replies": ["rp_showme", "rp_check", "rp_calldoc"],
      "ja": "血が出ている",
      "text": {
        "en":   { "t": "I am bleeding", "checked": false },
        "zh":   { "t": "我在出血", "checked": false },
        "ko":   { "t": "피가 나요", "checked": false },
        "vi":   { "t": "Tôi đang bị chảy máu", "checked": false },
        "pt":   { "t": "Estou sangrando", "checked": false },
        "easy": { "t": "ちが でて います", "checked": false }
      }
    },
    { "id": "c_cantpee", "category": "condition", "icon": "🚽",
      "replies": ["q_since", "rp_check", "rp_askdoc"],
      "ja": "おしっこが出にくい",
      "text": {
        "en":   { "t": "It is hard to pass urine", "checked": false },
        "zh":   { "t": "我小便困难", "checked": false },
        "ko":   { "t": "소변이 잘 안 나와요", "checked": false },
        "vi":   { "t": "Tôi khó đi tiểu", "checked": false },
        "pt":   { "t": "Estou com dificuldade para urinar", "checked": false },
        "easy": { "t": "おしっこが でにくいです", "checked": false }
      }
    },
    { "id": "c_swelling", "category": "condition", "icon": "🦶",
      "replies": ["rp_showme", "rp_askdoc"],
      "ja": "むくんでいる・はれている",
      "text": {
        "en":   { "t": "It is swollen", "checked": false },
        "zh":   { "t": "有浮肿、肿起来了", "checked": false },
        "ko":   { "t": "부었어요", "checked": false },
        "vi":   { "t": "Bị sưng", "checked": false },
        "pt":   { "t": "Está inchado", "checked": false },
        "easy": { "t": "むくんで います・はれて います", "checked": false }
      }
    },
    { "id": "c_anxious", "category": "condition", "icon": "😟",
      "replies": ["rp_stay", "rp_docexplain", "n_callinterp"],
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
      "replies": ["rp_good", "n_callbutton"],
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
      "replies": ["rp_good", "rp_rest", "n_callbutton"],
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
      "replies": ["rp_check", "rp_calldoc", "q_since"],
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
      "replies": ["rp_together", "rp_help", "n_wait"],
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
      "replies": ["rp_water", "n_wait", "n_nofood", "rp_askdoc"],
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
      "replies": ["rp_callnurse", "n_wait"],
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
      "replies": ["rp_calldoc", "n_wait", "n_callinterp"],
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
      "replies": ["rp_callfamily", "n_wait", "rp_later"],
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
      "replies": ["n_callinterp", "n_wait"],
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
      "replies": ["rp_askdoc", "rp_bring", "n_wait"],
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
      "replies": ["rp_help", "n_wait"],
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
      "replies": ["rp_help", "rp_raisebed", "n_wait"],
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
      "replies": ["rp_blanket", "n_wait"],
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
      "replies": ["rp_ok", "rp_now"],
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
      "replies": ["rp_ok", "rp_rest", "rp_later"],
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
      "replies": ["rp_slow"],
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
      "replies": ["rp_curtain", "rp_ok"],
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
      "replies": ["rp_charge", "n_wait", "rp_cannot"],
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
      "replies": ["rp_askdoc", "rp_help", "rp_later"],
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
    { "id": "r_change", "category": "request", "icon": "👕",
      "replies": ["rp_bring", "rp_help", "n_wait"],
      "ja": "着替えたい",
      "text": {
        "en":   { "t": "I want to change my clothes", "checked": false },
        "zh":   { "t": "我想换衣服", "checked": false },
        "ko":   { "t": "옷을 갈아입고 싶어요", "checked": false },
        "vi":   { "t": "Tôi muốn thay quần áo", "checked": false },
        "pt":   { "t": "Quero trocar de roupa", "checked": false },
        "easy": { "t": "ふくを きがえたいです", "checked": false }
      }
    },
    { "id": "r_teeth", "category": "request", "icon": "🪥",
      "replies": ["rp_bring", "rp_help"],
      "ja": "歯をみがきたい",
      "text": {
        "en":   { "t": "I want to brush my teeth", "checked": false },
        "zh":   { "t": "我想刷牙", "checked": false },
        "ko":   { "t": "이를 닦고 싶어요", "checked": false },
        "vi":   { "t": "Tôi muốn đánh răng", "checked": false },
        "pt":   { "t": "Quero escovar os dentes", "checked": false },
        "easy": { "t": "はを みがきたいです", "checked": false }
      }
    },
    { "id": "r_walk", "category": "request", "icon": "🚶",
      "replies": ["rp_together", "n_nowalk", "rp_askdoc"],
      "ja": "歩きたい",
      "text": {
        "en":   { "t": "I want to walk", "checked": false },
        "zh":   { "t": "我想走走", "checked": false },
        "ko":   { "t": "걷고 싶어요", "checked": false },
        "vi":   { "t": "Tôi muốn đi bộ", "checked": false },
        "pt":   { "t": "Quero andar", "checked": false },
        "easy": { "t": "あるきたいです", "checked": false }
      }
    },
    { "id": "r_samesex", "category": "request", "icon": "🧑‍⚕️",
      "replies": ["rp_samesex", "n_wait"],
      "ja": "同性の看護師にしてほしい",
      "text": {
        "en":   { "t": "I would prefer a nurse of the same sex", "checked": false },
        "zh":   { "t": "我希望由同性别的护士照顾", "checked": false },
        "ko":   { "t": "같은 성별의 간호사였으면 좋겠어요", "checked": false },
        "vi":   { "t": "Tôi muốn được y tá cùng giới tính chăm sóc", "checked": false },
        "pt":   { "t": "Prefiro ser atendido(a) por alguém do mesmo sexo", "checked": false },
        "easy": { "t": "おなじ せいべつの かんごしが いいです", "checked": false }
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
    { "id": "n_spo2_ear", "category": "nurse", "icon": "👂",
      "ja": "耳で酸素を測ります",
      "text": {
        "en":   { "t": "I will check your oxygen level with a clip on your ear", "checked": false },
        "zh":   { "t": "我来给您测血氧（夹在耳朵上）", "checked": false },
        "ko":   { "t": "귀에 끼워서 산소를 재겠습니다", "checked": false },
        "vi":   { "t": "Tôi sẽ kẹp tai để đo nồng độ oxy", "checked": false },
        "pt":   { "t": "Vou medir seu oxigênio com um aparelho na orelha", "checked": false },
        "easy": { "t": "みみで さんそを はかります", "checked": false }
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
    { "id": "n_inpain", "category": "ask", "icon": "🤕",
      "group": "cond",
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
    { "id": "n_feeling", "category": "ask", "icon": "💬",
      "answers": ["a_good", "a_soso", "a_bad"],
      "group": "cond",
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
    { "id": "n_drugallergy", "category": "ask", "icon": "💊",
      "answers": ["a_write"],
      "group": "hist",
      "ja": "薬のアレルギーはありますか？",
      "text": {
        "en":   { "t": "Are you allergic to any medicine?", "checked": false },
        "zh":   { "t": "您对什么药物过敏吗？", "checked": false },
        "ko":   { "t": "약 알레르기가 있으세요?", "checked": false },
        "vi":   { "t": "Bạn có bị dị ứng thuốc không?", "checked": false },
        "pt":   { "t": "Você tem alergia a algum remédio?", "checked": false },
        "easy": { "t": "くすりの アレルギーは ありますか？", "checked": false }
      }
    },
    { "id": "n_usualmed", "category": "ask", "icon": "🗒️",
      "answers": ["a_showmed", "a_write"],
      "group": "hist",
      "ja": "いつも飲んでいる薬はありますか？",
      "text": {
        "en":   { "t": "Do you take any medicine regularly?", "checked": false },
        "zh":   { "t": "您平时有在吃什么药吗？", "checked": false },
        "ko":   { "t": "평소에 드시는 약이 있으세요?", "checked": false },
        "vi":   { "t": "Bạn có đang uống thuốc gì thường xuyên không?", "checked": false },
        "pt":   { "t": "Você toma algum remédio regularmente?", "checked": false },
        "easy": { "t": "いつも のんで いる くすりは ありますか？", "checked": false }
      }
    },
    { "id": "n_pregnant", "category": "ask", "icon": "🤰",
      "group": "hist",
      "ja": "妊娠している可能性はありますか？",
      "text": {
        "en":   { "t": "Is there any chance you could be pregnant?", "checked": false },
        "zh":   { "t": "您有可能怀孕吗？", "checked": false },
        "ko":   { "t": "임신했을 가능성이 있나요?", "checked": false },
        "vi":   { "t": "Bạn có khả năng đang mang thai không?", "checked": false },
        "pt":   { "t": "Existe a possibilidade de você estar grávida?", "checked": false },
        "easy": { "t": "おなかに あかちゃんが いる かのうせいは ありますか？", "checked": false }
      }
    },
    { "id": "n_stool", "category": "ask", "icon": "🧻",
      "group": "cond",
      "ja": "今日、便は出ましたか？",
      "text": {
        "en":   { "t": "Have you had a bowel movement today?", "checked": false },
        "zh":   { "t": "您今天大便了吗？", "checked": false },
        "ko":   { "t": "오늘 대변을 보셨어요?", "checked": false },
        "vi":   { "t": "Hôm nay bạn đã đi đại tiện chưa?", "checked": false },
        "pt":   { "t": "Você evacuou hoje?", "checked": false },
        "easy": { "t": "きょう、うんちは でましたか？", "checked": false }
      }
    },
    { "id": "q_nausea", "category": "ask", "icon": "🤢",
      "group": "cond",
      "ja": "気持ちが悪いですか？",
      "text": {
        "en":   { "t": "Do you feel sick (nauseous)?", "checked": false },
        "zh":   { "t": "您恶心吗？", "checked": false },
        "ko":   { "t": "속이 메스꺼우세요?", "checked": false },
        "vi":   { "t": "Bạn có buồn nôn không?", "checked": false },
        "pt":   { "t": "Você está enjoado(a)?", "checked": false },
        "easy": { "t": "きもちが わるいですか？", "checked": false }
      }
    },
    { "id": "q_breath", "category": "ask", "icon": "💨",
      "group": "cond",
      "ja": "息が苦しいですか？",
      "text": {
        "en":   { "t": "Is it hard to breathe?", "checked": false },
        "zh":   { "t": "您呼吸困难吗？", "checked": false },
        "ko":   { "t": "숨쉬기 힘드세요?", "checked": false },
        "vi":   { "t": "Bạn có khó thở không?", "checked": false },
        "pt":   { "t": "Está com falta de ar?", "checked": false },
        "easy": { "t": "いきが くるしいですか？", "checked": false }
      }
    },
    { "id": "q_dizzy", "category": "ask", "icon": "😵",
      "group": "cond",
      "ja": "めまいがしますか？",
      "text": {
        "en":   { "t": "Do you feel dizzy?", "checked": false },
        "zh":   { "t": "您头晕吗？", "checked": false },
        "ko":   { "t": "어지러우세요?", "checked": false },
        "vi":   { "t": "Bạn có chóng mặt không?", "checked": false },
        "pt":   { "t": "Você está tonto(a)?", "checked": false },
        "easy": { "t": "めまいが しますか？", "checked": false }
      }
    },
    { "id": "q_cold", "category": "ask", "icon": "🥶",
      "group": "cond",
      "ja": "寒いですか？",
      "text": {
        "en":   { "t": "Are you cold?", "checked": false },
        "zh":   { "t": "您冷吗？", "checked": false },
        "ko":   { "t": "추우세요?", "checked": false },
        "vi":   { "t": "Bạn có lạnh không?", "checked": false },
        "pt":   { "t": "Está com frio?", "checked": false },
        "easy": { "t": "さむいですか？", "checked": false }
      }
    },
    { "id": "q_slept", "category": "ask", "icon": "🛌",
      "group": "cond",
      "ja": "よく眠れましたか？",
      "text": {
        "en":   { "t": "Did you sleep well?", "checked": false },
        "zh":   { "t": "您睡得好吗？", "checked": false },
        "ko":   { "t": "잘 주무셨어요?", "checked": false },
        "vi":   { "t": "Bạn ngủ có ngon không?", "checked": false },
        "pt":   { "t": "Você dormiu bem?", "checked": false },
        "easy": { "t": "よく ねむれましたか？", "checked": false }
      }
    },
    { "id": "q_ate", "category": "ask", "icon": "🍚",
      "answers": ["a_ateall", "a_atehalf", "a_atelittle", "a_atenone"],
      "group": "cond",
      "ja": "食事は食べられましたか？",
      "text": {
        "en":   { "t": "Were you able to eat your meal?", "checked": false },
        "zh":   { "t": "饭吃得下吗？", "checked": false },
        "ko":   { "t": "식사는 하셨어요?", "checked": false },
        "vi":   { "t": "Bạn đã ăn được bữa ăn chưa?", "checked": false },
        "pt":   { "t": "Você conseguiu comer a refeição?", "checked": false },
        "easy": { "t": "しょくじは たべられましたか？", "checked": false }
      }
    },
    { "id": "q_urine", "category": "ask", "icon": "🚽",
      "group": "cond",
      "ja": "おしっこは出ましたか？",
      "text": {
        "en":   { "t": "Have you passed urine?", "checked": false },
        "zh":   { "t": "您小便了吗？", "checked": false },
        "ko":   { "t": "소변은 보셨어요?", "checked": false },
        "vi":   { "t": "Bạn đã đi tiểu chưa?", "checked": false },
        "pt":   { "t": "Você já urinou?", "checked": false },
        "easy": { "t": "おしっこは でましたか？", "checked": false }
      }
    },
    { "id": "q_better", "category": "ask", "icon": "📈",
      "answers": ["c_better", "a_same", "c_worse"],
      "group": "cond",
      "ja": "昨日より良くなりましたか？",
      "text": {
        "en":   { "t": "Do you feel better than yesterday?", "checked": false },
        "zh":   { "t": "比昨天好一些了吗？", "checked": false },
        "ko":   { "t": "어제보다 좋아지셨어요?", "checked": false },
        "vi":   { "t": "Bạn thấy đỡ hơn hôm qua không?", "checked": false },
        "pt":   { "t": "Está melhor do que ontem?", "checked": false },
        "easy": { "t": "きのうより よく なりましたか？", "checked": false }
      }
    },
    { "id": "q_foodallergy", "category": "ask", "icon": "🍤",
      "answers": ["f_seafood", "f_egg", "f_milk", "f_wheat", "f_nuts", "a_write", "a_nothing"],
      "group": "hist",
      "ja": "食べ物のアレルギーはありますか？",
      "text": {
        "en":   { "t": "Do you have any food allergies?", "checked": false },
        "zh":   { "t": "您对什么食物过敏吗？", "checked": false },
        "ko":   { "t": "음식 알레르기가 있으세요?", "checked": false },
        "vi":   { "t": "Bạn có dị ứng thức ăn không?", "checked": false },
        "pt":   { "t": "Você tem alergia a algum alimento?", "checked": false },
        "easy": { "t": "たべものの アレルギーは ありますか？", "checked": false }
      }
    },
    { "id": "q_bloodthin", "category": "ask", "icon": "🩸",
      "group": "hist",
      "ja": "血をさらさらにする薬を飲んでいますか？",
      "text": {
        "en":   { "t": "Do you take blood-thinning medicine?", "checked": false },
        "zh":   { "t": "您在吃抗凝血（让血液变稀）的药吗？", "checked": false },
        "ko":   { "t": "피를 묽게 하는 약을 드세요?", "checked": false },
        "vi":   { "t": "Bạn có đang uống thuốc chống đông máu không?", "checked": false },
        "pt":   { "t": "Você toma remédio para afinar o sangue?", "checked": false },
        "easy": { "t": "ちを さらさらに する くすりを のんで いますか？", "checked": false }
      }
    },
    { "id": "q_illness", "category": "ask", "icon": "🏥",
      "answers": ["a_write"],
      "group": "hist",
      "ja": "今までに大きな病気をしたことがありますか？",
      "text": {
        "en":   { "t": "Have you ever had a serious illness?", "checked": false },
        "zh":   { "t": "您以前得过大病吗？", "checked": false },
        "ko":   { "t": "지금까지 큰 병을 앓은 적이 있으세요?", "checked": false },
        "vi":   { "t": "Bạn đã từng mắc bệnh nặng chưa?", "checked": false },
        "pt":   { "t": "Você já teve alguma doença grave?", "checked": false },
        "easy": { "t": "いままでに おおきな びょうきを した ことが ありますか？", "checked": false }
      }
    },
    { "id": "q_surgery", "category": "ask", "icon": "🩹",
      "answers": ["a_write"],
      "group": "hist",
      "ja": "手術を受けたことがありますか？",
      "text": {
        "en":   { "t": "Have you ever had surgery?", "checked": false },
        "zh":   { "t": "您做过手术吗？", "checked": false },
        "ko":   { "t": "수술을 받은 적이 있으세요?", "checked": false },
        "vi":   { "t": "Bạn đã từng phẫu thuật chưa?", "checked": false },
        "pt":   { "t": "Você já fez alguma cirurgia?", "checked": false },
        "easy": { "t": "しゅじゅつを うけた ことが ありますか？", "checked": false }
      }
    },
    { "id": "q_metal", "category": "ask", "icon": "🧲",
      "group": "hist",
      "ja": "体の中に金属（ペースメーカーなど）がありますか？",
      "text": {
        "en":   { "t": "Do you have any metal inside your body (such as a pacemaker)?", "checked": false },
        "zh":   { "t": "您体内有金属（如心脏起搏器）吗？", "checked": false },
        "ko":   { "t": "몸 안에 금속(심장박동기 등)이 있으세요?", "checked": false },
        "vi":   { "t": "Trong người bạn có kim loại (như máy tạo nhịp tim) không?", "checked": false },
        "pt":   { "t": "Você tem algum metal no corpo (como marca-passo)?", "checked": false },
        "easy": { "t": "からだの なかに きんぞく（ペースメーカー など）が ありますか？", "checked": false }
      }
    },
    { "id": "q_breastfeed", "category": "ask", "icon": "🍼",
      "group": "hist",
      "ja": "授乳中ですか？",
      "text": {
        "en":   { "t": "Are you breastfeeding?", "checked": false },
        "zh":   { "t": "您在哺乳期吗？", "checked": false },
        "ko":   { "t": "모유 수유 중이세요?", "checked": false },
        "vi":   { "t": "Bạn có đang cho con bú không?", "checked": false },
        "pt":   { "t": "Você está amamentando?", "checked": false },
        "easy": { "t": "あかちゃんに おっぱいを あげて いますか？", "checked": false }
      }
    },
    { "id": "q_smoke", "category": "ask", "icon": "🚬",
      "group": "hist",
      "ja": "たばこを吸いますか？",
      "text": {
        "en":   { "t": "Do you smoke?", "checked": false },
        "zh":   { "t": "您抽烟吗？", "checked": false },
        "ko":   { "t": "담배를 피우세요?", "checked": false },
        "vi":   { "t": "Bạn có hút thuốc lá không?", "checked": false },
        "pt":   { "t": "Você fuma?", "checked": false },
        "easy": { "t": "たばこを すいますか？", "checked": false }
      }
    },
    { "id": "q_drink", "category": "ask", "icon": "🍺",
      "group": "hist",
      "ja": "お酒を飲みますか？",
      "text": {
        "en":   { "t": "Do you drink alcohol?", "checked": false },
        "zh":   { "t": "您喝酒吗？", "checked": false },
        "ko":   { "t": "술을 드세요?", "checked": false },
        "vi":   { "t": "Bạn có uống rượu bia không?", "checked": false },
        "pt":   { "t": "Você bebe álcool?", "checked": false },
        "easy": { "t": "おさけを のみますか？", "checked": false }
      }
    },
    { "id": "q_religion", "category": "ask", "icon": "🙏",
      "answers": ["f_pork", "f_alcohol", "f_halal", "f_fasting", "r_pray", "r_samesex", "a_nothing"],
      "group": "hist",
      "ja": "宗教のことで、気をつけてほしいことはありますか？",
      "text": {
        "en":   { "t": "Is there anything we should be careful about because of your religion?", "checked": false },
        "zh":   { "t": "因为宗教的原因，有需要我们注意的事情吗？", "checked": false },
        "ko":   { "t": "종교 때문에 저희가 조심해야 할 것이 있나요?", "checked": false },
        "vi":   { "t": "Có điều gì chúng tôi cần lưu ý vì tôn giáo của bạn không?", "checked": false },
        "pt":   { "t": "Há algo que devemos respeitar por causa da sua religião?", "checked": false },
        "easy": { "t": "しゅうきょうの ことで、きを つけて ほしい ことは ありますか？", "checked": false }
      }
    },
    { "id": "q_touch", "category": "ask", "icon": "✋",
      "group": "daily",
      "ja": "体にさわってもいいですか？",
      "text": {
        "en":   { "t": "May I touch you?", "checked": false },
        "zh":   { "t": "我可以碰一下您的身体吗？", "checked": false },
        "ko":   { "t": "몸을 만져도 될까요?", "checked": false },
        "vi":   { "t": "Tôi có thể chạm vào người bạn không?", "checked": false },
        "pt":   { "t": "Posso tocar em você?", "checked": false },
        "easy": { "t": "からだに さわっても いいですか？", "checked": false }
      }
    },
    { "id": "q_ready", "category": "ask", "icon": "👌",
      "group": "daily",
      "ja": "準備はいいですか？",
      "text": {
        "en":   { "t": "Are you ready?", "checked": false },
        "zh":   { "t": "您准备好了吗？", "checked": false },
        "ko":   { "t": "준비되셨어요?", "checked": false },
        "vi":   { "t": "Bạn sẵn sàng chưa?", "checked": false },
        "pt":   { "t": "Você está pronto(a)?", "checked": false },
        "easy": { "t": "じゅんびは いいですか？", "checked": false }
      }
    },
    { "id": "q_understood", "category": "ask", "icon": "💡",
      "group": "daily",
      "ja": "今の説明はわかりましたか？",
      "text": {
        "en":   { "t": "Did you understand the explanation?", "checked": false },
        "zh":   { "t": "刚才的说明您明白了吗？", "checked": false },
        "ko":   { "t": "방금 설명 이해하셨어요?", "checked": false },
        "vi":   { "t": "Bạn có hiểu lời giải thích vừa rồi không?", "checked": false },
        "pt":   { "t": "Você entendeu a explicação?", "checked": false },
        "easy": { "t": "いまの せつめいは わかりましたか？", "checked": false }
      }
    },
    { "id": "q_toilet", "category": "ask", "icon": "🚻",
      "group": "daily",
      "ja": "トイレに行きますか？",
      "text": {
        "en":   { "t": "Do you want to go to the toilet?", "checked": false },
        "zh":   { "t": "您要去厕所吗？", "checked": false },
        "ko":   { "t": "화장실에 가시겠어요?", "checked": false },
        "vi":   { "t": "Bạn có muốn đi vệ sinh không?", "checked": false },
        "pt":   { "t": "Quer ir ao banheiro?", "checked": false },
        "easy": { "t": "トイレに いきますか？", "checked": false }
      }
    },
    { "id": "q_painmed", "category": "ask", "icon": "💊",
      "group": "daily",
      "ja": "痛み止めを使いますか？",
      "text": {
        "en":   { "t": "Would you like some pain medicine?", "checked": false },
        "zh":   { "t": "您要用止痛药吗？", "checked": false },
        "ko":   { "t": "진통제를 쓰시겠어요?", "checked": false },
        "vi":   { "t": "Bạn có muốn dùng thuốc giảm đau không?", "checked": false },
        "pt":   { "t": "Quer um remédio para dor?", "checked": false },
        "easy": { "t": "いたみどめを つかいますか？", "checked": false }
      }
    },
    { "id": "q_help", "category": "ask", "icon": "🤝",
      "answers": ["r_toilet", "r_water", "r_position", "r_situp", "r_blanket", "r_change", "a_nothing"],
      "group": "daily",
      "ja": "何か手伝うことはありますか？",
      "text": {
        "en":   { "t": "Is there anything I can help you with?", "checked": false },
        "zh":   { "t": "有什么需要我帮忙的吗？", "checked": false },
        "ko":   { "t": "도와드릴 일이 있나요?", "checked": false },
        "vi":   { "t": "Tôi có thể giúp gì cho bạn không?", "checked": false },
        "pt":   { "t": "Posso ajudar em alguma coisa?", "checked": false },
        "easy": { "t": "なにか てつだう ことは ありますか？", "checked": false }
      }
    },
    { "id": "q_interp", "category": "ask", "icon": "🗣️",
      "group": "daily",
      "ja": "通訳が必要ですか？",
      "text": {
        "en":   { "t": "Do you need an interpreter?", "checked": false },
        "zh":   { "t": "您需要翻译吗？", "checked": false },
        "ko":   { "t": "통역이 필요하세요?", "checked": false },
        "vi":   { "t": "Bạn có cần phiên dịch không?", "checked": false },
        "pt":   { "t": "Você precisa de intérprete?", "checked": false },
        "easy": { "t": "つうやくが ひつようですか？", "checked": false }
      }
    },
    { "id": "q_callfamily", "category": "ask", "icon": "📱",
      "group": "daily",
      "ja": "ご家族に連絡してもいいですか？",
      "text": {
        "en":   { "t": "May we contact your family?", "checked": false },
        "zh":   { "t": "我们可以联系您的家人吗？", "checked": false },
        "ko":   { "t": "가족에게 연락해도 될까요?", "checked": false },
        "vi":   { "t": "Chúng tôi có thể liên lạc với gia đình bạn không?", "checked": false },
        "pt":   { "t": "Podemos entrar em contato com a sua família?", "checked": false },
        "easy": { "t": "かぞくに れんらく しても いいですか？", "checked": false }
      }
    },
    { "id": "q_japanfamily", "category": "ask", "icon": "👨‍👩‍👧",
      "group": "daily",
      "ja": "日本に家族や知り合いはいますか？",
      "text": {
        "en":   { "t": "Do you have family or friends in Japan?", "checked": false },
        "zh":   { "t": "您在日本有家人或熟人吗？", "checked": false },
        "ko":   { "t": "일본에 가족이나 아는 사람이 있으세요?", "checked": false },
        "vi":   { "t": "Bạn có gia đình hoặc người quen ở Nhật không?", "checked": false },
        "pt":   { "t": "Você tem família ou conhecidos no Japão?", "checked": false },
        "easy": { "t": "にほんに かぞくや しりあいは いますか？", "checked": false }
      }
    },
    { "id": "q_insurance", "category": "ask", "icon": "💳",
      "group": "daily",
      "ja": "健康保険証を持っていますか？",
      "text": {
        "en":   { "t": "Do you have a health insurance card?", "checked": false },
        "zh":   { "t": "您有健康保险证吗？", "checked": false },
        "ko":   { "t": "건강보험증을 가지고 계세요?", "checked": false },
        "vi":   { "t": "Bạn có thẻ bảo hiểm y tế không?", "checked": false },
        "pt":   { "t": "Você tem cartão do seguro de saúde?", "checked": false },
        "easy": { "t": "けんこうほけんしょうを もって いますか？", "checked": false }
      }
    },
    { "id": "q_valuables", "category": "ask", "icon": "👛",
      "group": "daily",
      "ja": "貴重品（お金・パスポートなど）を持っていますか？",
      "text": {
        "en":   { "t": "Do you have any valuables with you (money, passport, etc.)?", "checked": false },
        "zh":   { "t": "您身上有贵重物品（钱、护照等）吗？", "checked": false },
        "ko":   { "t": "귀중품(돈, 여권 등)을 가지고 계세요?", "checked": false },
        "vi":   { "t": "Bạn có mang theo đồ có giá trị (tiền, hộ chiếu…) không?", "checked": false },
        "pt":   { "t": "Você tem objetos de valor com você (dinheiro, passaporte etc.)?", "checked": false },
        "easy": { "t": "だいじな もの（おかね・パスポート など）を もって いますか？", "checked": false }
      }
    },

    { "id": "f_allergy", "category": "food", "icon": "⚠️",
      "replies": ["rp_whatfood", "rp_kitchen", "rp_thanks"],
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
      "replies": ["rp_whatfood", "rp_kitchen"],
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
    { "id": "f_pork", "category": "diet", "icon": "🐖",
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
    { "id": "f_beef", "category": "diet", "icon": "🐄",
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
    { "id": "f_alcohol", "category": "diet", "icon": "🍶",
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
    { "id": "f_vegetarian", "category": "diet", "icon": "🥦",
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
    { "id": "f_vegan", "category": "diet", "icon": "🌱",
      "ja": "肉・魚・卵・乳製品を食べません（ヴィーガン）",
      "text": {
        "en":   { "t": "I do not eat meat, fish, eggs or dairy (vegan)", "checked": false },
        "zh":   { "t": "我不吃肉、鱼、蛋和奶制品（纯素食）", "checked": false },
        "ko":   { "t": "고기, 생선, 달걀, 유제품을 안 먹어요 (비건)", "checked": false },
        "vi":   { "t": "Tôi không ăn thịt, cá, trứng và sữa (thuần chay)", "checked": false },
        "pt":   { "t": "Não como carne, peixe, ovo nem laticínios (vegano/a)", "checked": false },
        "easy": { "t": "にく・さかな・たまご・ぎゅうにゅうを たべません（ヴィーガン）", "checked": false }
      }
    },
    { "id": "f_halal", "category": "diet", "icon": "🍽️",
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
    { "id": "f_fasting", "category": "diet", "icon": "🌙",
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
    { "id": "f_seafood", "category": "diet", "icon": "🦐",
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
    { "id": "f_egg", "category": "diet", "icon": "🥚",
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
    { "id": "f_milk", "category": "diet", "icon": "🥛",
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
    { "id": "f_wheat", "category": "diet", "icon": "🌾",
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
    { "id": "f_nuts", "category": "diet", "icon": "🥜",
      "ja": "ナッツ・ピーナッツが食べられません",
      "text": {
        "en":   { "t": "I cannot eat nuts or peanuts", "checked": false },
        "zh":   { "t": "我不能吃坚果和花生", "checked": false },
        "ko":   { "t": "견과류와 땅콩을 못 먹어요", "checked": false },
        "vi":   { "t": "Tôi không ăn được các loại hạt và đậu phộng", "checked": false },
        "pt":   { "t": "Não posso comer nozes nem amendoim", "checked": false },
        "easy": { "t": "ナッツや ピーナッツが たべられません", "checked": false }
      }
    },
    { "id": "f_hungry", "category": "food", "icon": "😋",
      "replies": ["rp_mealsoon", "n_nofood", "rp_askdoc"],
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
      "replies": ["rp_eatsome", "rp_kitchen", "rp_askdoc"],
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
      "replies": ["rp_cleartray", "rp_ok"],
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
      "replies": ["rp_softfood", "rp_askdoc"],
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
      "replies": ["rp_bring"],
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

    { "id": "x_blood", "category": "proc", "icon": "💉",
      "steps": ["s_blood_arm", "s_fist", "s_pinch", "s_press"],
      "ja": "採血（血液の検査）をします",
      "text": {
        "en":   { "t": "We will take a blood sample", "checked": false },
        "zh":   { "t": "我们要给您抽血化验", "checked": false },
        "ko":   { "t": "피검사를 위해 피를 뽑겠습니다", "checked": false },
        "vi":   { "t": "Chúng tôi sẽ lấy máu để xét nghiệm", "checked": false },
        "pt":   { "t": "Vamos colher uma amostra de sangue", "checked": false },
        "easy": { "t": "ちを とって しらべます", "checked": false }
      }
    },
    { "id": "x_iv", "category": "proc", "icon": "💧",
      "steps": ["s_iv_needle", "s_pinch", "s_iv_arm", "s_iv_tell"],
      "ja": "点滴をします",
      "text": {
        "en":   { "t": "We will start an IV drip", "checked": false },
        "zh":   { "t": "我们要给您输液（打点滴）", "checked": false },
        "ko":   { "t": "수액(링거)을 놓겠습니다", "checked": false },
        "vi":   { "t": "Chúng tôi sẽ truyền dịch cho bạn", "checked": false },
        "pt":   { "t": "Vamos colocar soro na veia", "checked": false },
        "easy": { "t": "てんてきを します", "checked": false }
      }
    },
    { "id": "x_xray", "category": "proc", "icon": "🩻",
      "steps": ["s_xray_photo", "s_metal", "s_breath", "s_done"],
      "ja": "レントゲン（X線）写真を撮ります",
      "text": {
        "en":   { "t": "We will take an X-ray", "checked": false },
        "zh":   { "t": "我们要给您拍X光片", "checked": false },
        "ko":   { "t": "엑스레이를 찍겠습니다", "checked": false },
        "vi":   { "t": "Chúng tôi sẽ chụp X-quang", "checked": false },
        "pt":   { "t": "Vamos fazer um raio-X", "checked": false },
        "easy": { "t": "レントゲンの しゃしんを とります", "checked": false }
      }
    },
    { "id": "x_ct", "category": "proc", "icon": "🌀",
      "steps": ["s_ct_bed", "s_nopain", "s_nomove", "s_breath", "s_done"],
      "ja": "CT検査をします",
      "text": {
        "en":   { "t": "We will do a CT scan", "checked": false },
        "zh":   { "t": "我们要给您做CT检查", "checked": false },
        "ko":   { "t": "CT 검사를 하겠습니다", "checked": false },
        "vi":   { "t": "Chúng tôi sẽ chụp CT", "checked": false },
        "pt":   { "t": "Vamos fazer uma tomografia", "checked": false },
        "easy": { "t": "CTの けんさを します", "checked": false }
      }
    },
    { "id": "x_mri", "category": "proc", "icon": "🧲",
      "steps": ["s_mri_noise", "s_mri_metal", "s_mri_time", "s_nomove", "s_mri_ball", "s_done"],
      "ja": "MRI検査をします",
      "text": {
        "en":   { "t": "We will do an MRI scan", "checked": false },
        "zh":   { "t": "我们要给您做磁共振（MRI）检查", "checked": false },
        "ko":   { "t": "MRI 검사를 하겠습니다", "checked": false },
        "vi":   { "t": "Chúng tôi sẽ chụp MRI", "checked": false },
        "pt":   { "t": "Vamos fazer uma ressonância magnética", "checked": false },
        "easy": { "t": "MRIの けんさを します", "checked": false }
      }
    },
    { "id": "x_ecg", "category": "proc", "icon": "💓",
      "steps": ["s_ecg_sticker", "s_nopain", "s_ecg_relax", "s_done"],
      "ja": "心電図をとります",
      "text": {
        "en":   { "t": "We will do an ECG (heart test)", "checked": false },
        "zh":   { "t": "我们要给您做心电图", "checked": false },
        "ko":   { "t": "심전도 검사를 하겠습니다", "checked": false },
        "vi":   { "t": "Chúng tôi sẽ đo điện tim", "checked": false },
        "pt":   { "t": "Vamos fazer um eletrocardiograma", "checked": false },
        "easy": { "t": "しんでんず（しんぞうの けんさ）を します", "checked": false }
      }
    },
    { "id": "x_fast", "category": "proc", "icon": "⛔",
      "steps": ["s_fast_nofood", "s_fast_drink", "s_fast_medicine", "s_fast_ask"],
      "ja": "検査・手術の前は絶食です",
      "text": {
        "en":   { "t": "No eating before your test or surgery", "checked": false },
        "zh":   { "t": "检查或手术前需要禁食", "checked": false },
        "ko":   { "t": "검사나 수술 전에는 금식입니다", "checked": false },
        "vi":   { "t": "Phải nhịn ăn trước khi xét nghiệm hoặc phẫu thuật", "checked": false },
        "pt":   { "t": "Jejum antes do exame ou da cirurgia", "checked": false },
        "easy": { "t": "けんさや しゅじゅつの まえは たべられません", "checked": false }
      }
    },
    { "id": "x_urine", "category": "proc", "icon": "🧪",
      "steps": ["s_urine_cup", "s_urine_mid", "s_urine_hand"],
      "ja": "尿の検査をします",
      "text": {
        "en":   { "t": "We will test your urine", "checked": false },
        "zh":   { "t": "我们要给您验尿", "checked": false },
        "ko":   { "t": "소변 검사를 하겠습니다", "checked": false },
        "vi":   { "t": "Chúng tôi sẽ xét nghiệm nước tiểu", "checked": false },
        "pt":   { "t": "Vamos fazer um exame de urina", "checked": false },
        "easy": { "t": "おしっこを しらべます", "checked": false }
      }
    },
    { "id": "x_surgery", "category": "proc", "icon": "🏥",
      "steps": ["s_fast_nofood", "s_surg_gown", "s_surg_remove", "s_surg_makeup", "s_surg_go", "s_surg_family"],
      "ja": "手術の前の準備",
      "text": {
        "en":   { "t": "Getting ready for surgery", "checked": false },
        "zh":   { "t": "手术前的准备", "checked": false },
        "ko":   { "t": "수술 전 준비", "checked": false },
        "vi":   { "t": "Chuẩn bị trước phẫu thuật", "checked": false },
        "pt":   { "t": "Preparação para a cirurgia", "checked": false },
        "easy": { "t": "しゅじゅつの まえの じゅんび", "checked": false }
      }
    },
    { "id": "s_blood_arm", "category": "procstep", "icon": "💪",
      "ja": "腕から血をとります",
      "text": {
        "en":   { "t": "We will take blood from your arm", "checked": false },
        "zh":   { "t": "从手臂抽血", "checked": false },
        "ko":   { "t": "팔에서 피를 뽑겠습니다", "checked": false },
        "vi":   { "t": "Chúng tôi sẽ lấy máu ở cánh tay", "checked": false },
        "pt":   { "t": "Vamos tirar sangue do seu braço", "checked": false },
        "easy": { "t": "うでから ちを とります", "checked": false }
      }
    },
    { "id": "s_fist", "category": "procstep", "icon": "✊",
      "ja": "親指を中に入れて、手をにぎってください",
      "text": {
        "en":   { "t": "Please make a fist with your thumb inside", "checked": false },
        "zh":   { "t": "请把大拇指握在里面，握紧拳头", "checked": false },
        "ko":   { "t": "엄지를 안에 넣고 주먹을 쥐어 주세요", "checked": false },
        "vi":   { "t": "Hãy nắm tay lại, ngón cái ở bên trong", "checked": false },
        "pt":   { "t": "Feche a mão com o polegar para dentro", "checked": false },
        "easy": { "t": "おやゆびを なかに いれて、てを にぎって ください", "checked": false }
      }
    },
    { "id": "s_pinch", "category": "procstep", "icon": "📍",
      "ja": "針を刺すとき、少しチクッとします",
      "text": {
        "en":   { "t": "You will feel a small prick from the needle", "checked": false },
        "zh":   { "t": "扎针的时候会有一点疼", "checked": false },
        "ko":   { "t": "바늘을 찌를 때 조금 따끔해요", "checked": false },
        "vi":   { "t": "Khi kim đâm vào sẽ hơi nhói một chút", "checked": false },
        "pt":   { "t": "Vai sentir uma picadinha da agulha", "checked": false },
        "easy": { "t": "はりを さす とき、すこし いたいです", "checked": false }
      }
    },
    { "id": "s_press", "category": "procstep", "icon": "🩹",
      "ja": "終わったら、5分くらい押さえてください",
      "text": {
        "en":   { "t": "Afterwards, please press on the spot for about 5 minutes", "checked": false },
        "zh":   { "t": "结束后，请按压约5分钟", "checked": false },
        "ko":   { "t": "끝나면 5분쯤 눌러 주세요", "checked": false },
        "vi":   { "t": "Xong rồi, hãy ấn giữ khoảng 5 phút", "checked": false },
        "pt":   { "t": "Depois, aperte o local por uns 5 minutos", "checked": false },
        "easy": { "t": "おわったら、5ふんぐらい おさえて ください", "checked": false }
      }
    },
    { "id": "s_iv_needle", "category": "procstep", "icon": "💧",
      "ja": "腕に細い管を入れて、薬（点滴）を入れます",
      "text": {
        "en":   { "t": "We will put a thin tube in your arm to give you fluid or medicine", "checked": false },
        "zh":   { "t": "在手臂上放一根细管，输入药液", "checked": false },
        "ko":   { "t": "팔에 가는 관을 넣어서 약(수액)을 넣겠습니다", "checked": false },
        "vi":   { "t": "Chúng tôi sẽ đặt một ống nhỏ vào tay để truyền thuốc (dịch)", "checked": false },
        "pt":   { "t": "Vamos colocar um tubinho no seu braço para dar soro ou remédio", "checked": false },
        "easy": { "t": "うでに ほそい くだを いれて、くすりを いれます", "checked": false }
      }
    },
    { "id": "s_iv_arm", "category": "procstep", "icon": "🙅",
      "ja": "点滴をしている腕は、あまり曲げないでください",
      "text": {
        "en":   { "t": "Please try not to bend the arm with the IV", "checked": false },
        "zh":   { "t": "输液的手臂请尽量不要弯曲", "checked": false },
        "ko":   { "t": "수액을 맞는 팔은 되도록 굽히지 마세요", "checked": false },
        "vi":   { "t": "Hạn chế gập cánh tay đang truyền dịch", "checked": false },
        "pt":   { "t": "Evite dobrar o braço com o soro", "checked": false },
        "easy": { "t": "てんてきを している うでは、あまり まげないで ください", "checked": false }
      }
    },
    { "id": "s_iv_tell", "category": "procstep", "icon": "🔔",
      "ja": "痛い・はれる・ぬれているときは、すぐ教えてください",
      "text": {
        "en":   { "t": "Tell us right away if it hurts, swells, or gets wet", "checked": false },
        "zh":   { "t": "如果疼、肿或者渗湿，请马上告诉我们", "checked": false },
        "ko":   { "t": "아프거나 붓거나 젖으면 바로 알려 주세요", "checked": false },
        "vi":   { "t": "Nếu đau, sưng hoặc bị ướt, hãy báo ngay", "checked": false },
        "pt":   { "t": "Avise logo se doer, inchar ou ficar molhado", "checked": false },
        "easy": { "t": "いたい・はれる・ぬれる ときは、すぐ おしえて ください", "checked": false }
      }
    },
    { "id": "s_xray_photo", "category": "procstep", "icon": "📷",
      "ja": "体の中の写真を撮ります。痛くありません",
      "text": {
        "en":   { "t": "We will take a picture of the inside of your body. It does not hurt", "checked": false },
        "zh":   { "t": "拍摄身体内部的照片，不会疼", "checked": false },
        "ko":   { "t": "몸속 사진을 찍어요. 아프지 않아요", "checked": false },
        "vi":   { "t": "Chụp hình bên trong cơ thể. Không đau", "checked": false },
        "pt":   { "t": "Vamos tirar uma foto do interior do corpo. Não dói", "checked": false },
        "easy": { "t": "からだの なかの しゃしんを とります。いたく ありません", "checked": false }
      }
    },
    { "id": "s_metal", "category": "procstep", "icon": "📿",
      "ja": "金属（ネックレス・ヘアピン・時計など）を外してください",
      "text": {
        "en":   { "t": "Please take off metal items (necklace, hairpins, watch, etc.)", "checked": false },
        "zh":   { "t": "请取下金属物品（项链、发夹、手表等）", "checked": false },
        "ko":   { "t": "금속(목걸이, 머리핀, 시계 등)을 빼 주세요", "checked": false },
        "vi":   { "t": "Vui lòng tháo đồ kim loại (dây chuyền, kẹp tóc, đồng hồ…)", "checked": false },
        "pt":   { "t": "Tire objetos de metal (colar, grampos, relógio etc.)", "checked": false },
        "easy": { "t": "きんぞく（ネックレス・ヘアピン・とけい など）を はずして ください", "checked": false }
      }
    },
    { "id": "s_breath", "category": "procstep", "icon": "😮",
      "ja": "合図をしたら、息を吸って止めてください",
      "text": {
        "en":   { "t": "When we give a signal, breathe in and hold your breath", "checked": false },
        "zh":   { "t": "我们给信号时，请吸气并屏住呼吸", "checked": false },
        "ko":   { "t": "신호를 주면 숨을 들이쉬고 참아 주세요", "checked": false },
        "vi":   { "t": "Khi có tín hiệu, hãy hít vào và nín thở", "checked": false },
        "pt":   { "t": "Quando dermos o sinal, puxe o ar e prenda a respiração", "checked": false },
        "easy": { "t": "あいずを したら、いきを すって、とめて ください", "checked": false }
      }
    },
    { "id": "s_done", "category": "procstep", "icon": "👍",
      "ja": "終わりました。楽にしてください",
      "text": {
        "en":   { "t": "All done. Please relax", "checked": false },
        "zh":   { "t": "结束了，请放松", "checked": false },
        "ko":   { "t": "끝났어요. 편하게 계세요", "checked": false },
        "vi":   { "t": "Xong rồi. Bạn cứ thoải mái", "checked": false },
        "pt":   { "t": "Terminou. Pode relaxar", "checked": false },
        "easy": { "t": "おわりました。らくに して ください", "checked": false }
      }
    },
    { "id": "s_ct_bed", "category": "procstep", "icon": "🛏️",
      "ja": "台の上にあおむけに寝ます。台が機械の中に動きます",
      "text": {
        "en":   { "t": "You will lie on your back on a table. The table moves into the machine", "checked": false },
        "zh":   { "t": "请平躺在检查台上，检查台会移动到机器里", "checked": false },
        "ko":   { "t": "검사대 위에 똑바로 누워요. 검사대가 기계 안으로 움직여요", "checked": false },
        "vi":   { "t": "Bạn nằm ngửa trên bàn. Bàn sẽ di chuyển vào trong máy", "checked": false },
        "pt":   { "t": "Você vai deitar de barriga para cima. A mesa entra na máquina", "checked": false },
        "easy": { "t": "だいの うえに あおむけに ねます。だいが きかいの なかに うごきます", "checked": false }
      }
    },
    { "id": "s_nopain", "category": "procstep", "icon": "😌",
      "ja": "痛くありません",
      "text": {
        "en":   { "t": "It does not hurt", "checked": false },
        "zh":   { "t": "不会疼", "checked": false },
        "ko":   { "t": "아프지 않아요", "checked": false },
        "vi":   { "t": "Không đau", "checked": false },
        "pt":   { "t": "Não dói", "checked": false },
        "easy": { "t": "いたく ありません", "checked": false }
      }
    },
    { "id": "s_nomove", "category": "procstep", "icon": "🧍",
      "ja": "検査の間は、体を動かさないでください",
      "text": {
        "en":   { "t": "Please keep still during the test", "checked": false },
        "zh":   { "t": "检查时请不要动", "checked": false },
        "ko":   { "t": "검사하는 동안 움직이지 마세요", "checked": false },
        "vi":   { "t": "Vui lòng nằm yên trong lúc kiểm tra", "checked": false },
        "pt":   { "t": "Fique parado(a) durante o exame", "checked": false },
        "easy": { "t": "けんさの あいだは、うごかないで ください", "checked": false }
      }
    },
    { "id": "s_mri_noise", "category": "procstep", "icon": "🔊",
      "ja": "強い磁石の機械です。検査中は大きな音がします",
      "text": {
        "en":   { "t": "It is a machine with a strong magnet. It makes loud noises during the test", "checked": false },
        "zh":   { "t": "这是强磁场的机器，检查时会有很大的声音", "checked": false },
        "ko":   { "t": "강한 자석 기계예요. 검사 중에 큰 소리가 나요", "checked": false },
        "vi":   { "t": "Đây là máy có nam châm mạnh. Khi chụp máy sẽ kêu to", "checked": false },
        "pt":   { "t": "É uma máquina com um ímã forte. Faz muito barulho durante o exame", "checked": false },
        "easy": { "t": "つよい じしゃくの きかいです。けんさの とき、おおきな おとが します", "checked": false }
      }
    },
    { "id": "s_mri_metal", "category": "procstep", "icon": "🧲",
      "ja": "金属はすべて外してください。体の中に金属（ペースメーカーなど）があれば教えてください",
      "text": {
        "en":   { "t": "Remove all metal. Tell us if you have metal inside your body (for example, a pacemaker)", "checked": false },
        "zh":   { "t": "请取下所有金属物品。如果体内有金属（如心脏起搏器），请告诉我们", "checked": false },
        "ko":   { "t": "금속은 모두 빼 주세요. 몸속에 금속(심장박동기 등)이 있으면 알려 주세요", "checked": false },
        "vi":   { "t": "Tháo hết đồ kim loại. Nếu trong người có kim loại (như máy tạo nhịp tim), hãy báo cho chúng tôi", "checked": false },
        "pt":   { "t": "Tire todo o metal. Avise se tiver metal dentro do corpo (por exemplo, marca-passo)", "checked": false },
        "easy": { "t": "きんぞくは ぜんぶ はずして ください。からだの なかに きんぞく（ペースメーカー など）が あったら、おしえて ください", "checked": false }
      }
    },
    { "id": "s_mri_time", "category": "procstep", "icon": "⏱️",
      "ja": "30分くらいかかります",
      "text": {
        "en":   { "t": "It takes about 30 minutes", "checked": false },
        "zh":   { "t": "大约需要30分钟", "checked": false },
        "ko":   { "t": "30분쯤 걸려요", "checked": false },
        "vi":   { "t": "Mất khoảng 30 phút", "checked": false },
        "pt":   { "t": "Leva uns 30 minutos", "checked": false },
        "easy": { "t": "30ぷんぐらい かかります", "checked": false }
      }
    },
    { "id": "s_mri_ball", "category": "procstep", "icon": "🔴",
      "ja": "気分が悪くなったら、このボールをにぎって知らせてください",
      "text": {
        "en":   { "t": "If you feel unwell, squeeze this ball to let us know", "checked": false },
        "zh":   { "t": "如果不舒服，请握这个球通知我们", "checked": false },
        "ko":   { "t": "몸이 안 좋으면 이 공을 쥐어서 알려 주세요", "checked": false },
        "vi":   { "t": "Nếu thấy khó chịu, hãy bóp quả bóng này để báo", "checked": false },
        "pt":   { "t": "Se passar mal, aperte esta bola para nos avisar", "checked": false },
        "easy": { "t": "きもちが わるく なったら、この ボールを にぎって おしえて ください", "checked": false }
      }
    },
    { "id": "s_ecg_sticker", "category": "procstep", "icon": "🩺",
      "ja": "胸と手首・足首にシールをつけます",
      "text": {
        "en":   { "t": "We will put stickers on your chest, wrists and ankles", "checked": false },
        "zh":   { "t": "在胸口、手腕和脚踝贴上电极片", "checked": false },
        "ko":   { "t": "가슴과 손목, 발목에 스티커를 붙여요", "checked": false },
        "vi":   { "t": "Chúng tôi sẽ dán miếng dán lên ngực, cổ tay và cổ chân", "checked": false },
        "pt":   { "t": "Vamos colocar adesivos no peito, nos pulsos e nos tornozelos", "checked": false },
        "easy": { "t": "むねと てくび・あしくびに シールを つけます", "checked": false }
      }
    },
    { "id": "s_ecg_relax", "category": "procstep", "icon": "😴",
      "ja": "力を抜いて、じっとしていてください",
      "text": {
        "en":   { "t": "Please relax and stay still", "checked": false },
        "zh":   { "t": "请放松，保持不动", "checked": false },
        "ko":   { "t": "힘을 빼고 가만히 계세요", "checked": false },
        "vi":   { "t": "Hãy thả lỏng và nằm yên", "checked": false },
        "pt":   { "t": "Relaxe e fique parado(a)", "checked": false },
        "easy": { "t": "ちからを ぬいて、じっと して いて ください", "checked": false }
      }
    },
    { "id": "s_fast_nofood", "category": "procstep", "icon": "🚫",
      "ja": "検査（手術）の前は、食べてはいけません",
      "text": {
        "en":   { "t": "You must not eat before the test (surgery)", "checked": false },
        "zh":   { "t": "检查（手术）前不能吃东西", "checked": false },
        "ko":   { "t": "검사(수술) 전에는 먹으면 안 돼요", "checked": false },
        "vi":   { "t": "Trước khi xét nghiệm (phẫu thuật), bạn không được ăn", "checked": false },
        "pt":   { "t": "Não pode comer antes do exame (cirurgia)", "checked": false },
        "easy": { "t": "けんさ（しゅじゅつ）の まえは、たべては いけません", "checked": false }
      }
    },
    { "id": "s_fast_drink", "category": "procstep", "icon": "🥤",
      "ja": "飲んでいいもの・時間は、看護師が伝えます",
      "text": {
        "en":   { "t": "The nurse will tell you what you may drink, and until when", "checked": false },
        "zh":   { "t": "可以喝什么、喝到几点，护士会告诉您", "checked": false },
        "ko":   { "t": "무엇을 언제까지 마셔도 되는지 간호사가 알려 드려요", "checked": false },
        "vi":   { "t": "Y tá sẽ cho bạn biết được uống gì và đến mấy giờ", "checked": false },
        "pt":   { "t": "A enfermagem vai dizer o que pode beber e até que horas", "checked": false },
        "easy": { "t": "のんで いい もの・じかんは、かんごしが いいます", "checked": false }
      }
    },
    { "id": "s_fast_medicine", "category": "procstep", "icon": "💊",
      "ja": "いつもの薬を飲むかどうかは、看護師に聞いてください",
      "text": {
        "en":   { "t": "Ask the nurse whether to take your usual medicine", "checked": false },
        "zh":   { "t": "平时吃的药要不要吃，请问护士", "checked": false },
        "ko":   { "t": "평소 먹는 약을 먹어도 되는지 간호사에게 물어보세요", "checked": false },
        "vi":   { "t": "Hãy hỏi y tá xem có uống thuốc thường ngày không", "checked": false },
        "pt":   { "t": "Pergunte à enfermagem se pode tomar seus remédios de costume", "checked": false },
        "easy": { "t": "いつもの くすりを のむか、かんごしに きいて ください", "checked": false }
      }
    },
    { "id": "s_fast_ask", "category": "procstep", "icon": "🔔",
      "ja": "わからないときは、ナースコールで呼んでください",
      "text": {
        "en":   { "t": "If you are not sure, please use the nurse call button", "checked": false },
        "zh":   { "t": "不明白的时候，请按呼叫铃叫我们", "checked": false },
        "ko":   { "t": "모르는 것이 있으면 호출 버튼을 눌러 주세요", "checked": false },
        "vi":   { "t": "Nếu không rõ, hãy bấm chuông gọi y tá", "checked": false },
        "pt":   { "t": "Se tiver dúvida, aperte a campainha para chamar a enfermagem", "checked": false },
        "easy": { "t": "わからない ときは、ナースコールで よんで ください", "checked": false }
      }
    },
    { "id": "s_urine_cup", "category": "procstep", "icon": "🧪",
      "ja": "このコップに、おしっこをとってください",
      "text": {
        "en":   { "t": "Please collect your urine in this cup", "checked": false },
        "zh":   { "t": "请把尿液接到这个杯子里", "checked": false },
        "ko":   { "t": "이 컵에 소변을 받아 주세요", "checked": false },
        "vi":   { "t": "Hãy lấy nước tiểu vào cốc này", "checked": false },
        "pt":   { "t": "Coloque a sua urina neste copo", "checked": false },
        "easy": { "t": "この コップに おしっこを とって ください", "checked": false }
      }
    },
    { "id": "s_urine_mid", "category": "procstep", "icon": "🚽",
      "ja": "出始めは便器に流し、途中のおしっこをとってください",
      "text": {
        "en":   { "t": "Let the first part go into the toilet, then collect the middle part", "checked": false },
        "zh":   { "t": "先把开始的尿排进便池，再接中间的尿", "checked": false },
        "ko":   { "t": "처음 나오는 소변은 변기에 보내고, 중간 소변을 받아 주세요", "checked": false },
        "vi":   { "t": "Bỏ phần nước tiểu đầu tiên vào bồn cầu, rồi lấy phần giữa", "checked": false },
        "pt":   { "t": "Deixe o primeiro jato no vaso e colete o jato do meio", "checked": false },
        "easy": { "t": "さいしょの おしっこは トイレに ながして、とちゅうの おしっこを とって ください", "checked": false }
      }
    },
    { "id": "s_urine_hand", "category": "procstep", "icon": "🤲",
      "ja": "とったら、看護師に渡してください",
      "text": {
        "en":   { "t": "When you are done, please give it to the nurse", "checked": false },
        "zh":   { "t": "接好后，请交给护士", "checked": false },
        "ko":   { "t": "다 받으면 간호사에게 주세요", "checked": false },
        "vi":   { "t": "Lấy xong, hãy đưa cho y tá", "checked": false },
        "pt":   { "t": "Depois, entregue à enfermagem", "checked": false },
        "easy": { "t": "とったら、かんごしに わたして ください", "checked": false }
      }
    },
    { "id": "s_surg_gown", "category": "procstep", "icon": "👘",
      "ja": "手術用の服に着替えます",
      "text": {
        "en":   { "t": "You will change into a surgical gown", "checked": false },
        "zh":   { "t": "请换上手术服", "checked": false },
        "ko":   { "t": "수술복으로 갈아입어요", "checked": false },
        "vi":   { "t": "Bạn sẽ thay áo phẫu thuật", "checked": false },
        "pt":   { "t": "Você vai vestir a roupa da cirurgia", "checked": false },
        "easy": { "t": "しゅじゅつの ふくに きがえます", "checked": false }
      }
    },
    { "id": "s_surg_remove", "category": "procstep", "icon": "💍",
      "ja": "入れ歯・メガネ・コンタクト・アクセサリーを外してください",
      "text": {
        "en":   { "t": "Please remove dentures, glasses, contact lenses and jewelry", "checked": false },
        "zh":   { "t": "请取下假牙、眼镜、隐形眼镜和首饰", "checked": false },
        "ko":   { "t": "틀니, 안경, 콘택트렌즈, 액세서리를 빼 주세요", "checked": false },
        "vi":   { "t": "Vui lòng tháo răng giả, kính, kính áp tròng và trang sức", "checked": false },
        "pt":   { "t": "Tire dentadura, óculos, lentes de contato e joias", "checked": false },
        "easy": { "t": "いれば・めがね・コンタクト・アクセサリーを はずして ください", "checked": false }
      }
    },
    { "id": "s_surg_makeup", "category": "procstep", "icon": "💅",
      "ja": "化粧とマニキュアを落としてください",
      "text": {
        "en":   { "t": "Please take off makeup and nail polish", "checked": false },
        "zh":   { "t": "请卸妆，并去掉指甲油", "checked": false },
        "ko":   { "t": "화장과 매니큐어를 지워 주세요", "checked": false },
        "vi":   { "t": "Vui lòng tẩy trang và tẩy sơn móng", "checked": false },
        "pt":   { "t": "Remova a maquiagem e o esmalte", "checked": false },
        "easy": { "t": "けしょうと マニキュアを おとして ください", "checked": false }
      }
    },
    { "id": "s_surg_go", "category": "procstep", "icon": "➡️",
      "ja": "ベッドで手術室に行きます",
      "text": {
        "en":   { "t": "We will take you to the operating room on a bed", "checked": false },
        "zh":   { "t": "我们会用床把您送到手术室", "checked": false },
        "ko":   { "t": "침대로 수술실에 갈 거예요", "checked": false },
        "vi":   { "t": "Chúng tôi sẽ đưa bạn đến phòng mổ bằng giường", "checked": false },
        "pt":   { "t": "Vamos levar você até a sala de cirurgia na cama", "checked": false },
        "easy": { "t": "ベッドで しゅじゅつしつに いきます", "checked": false }
      }
    },
    { "id": "s_surg_family", "category": "procstep", "icon": "👨‍👩‍👧",
      "ja": "ご家族は、待合室で待っていてください",
      "text": {
        "en":   { "t": "Your family can wait in the waiting room", "checked": false },
        "zh":   { "t": "请您的家人在等候室等候", "checked": false },
        "ko":   { "t": "가족분은 대기실에서 기다려 주세요", "checked": false },
        "vi":   { "t": "Gia đình bạn vui lòng đợi ở phòng chờ", "checked": false },
        "pt":   { "t": "Sua família pode esperar na sala de espera", "checked": false },
        "easy": { "t": "かぞくは、まちあいしつで まって いて ください", "checked": false }
      }
    },

    { "id": "rp_ok", "category": "reply", "icon": "✅",
      "ja": "わかりました",
      "text": {
        "en":   { "t": "I understand", "checked": false },
        "zh":   { "t": "我明白了", "checked": false },
        "ko":   { "t": "알겠습니다", "checked": false },
        "vi":   { "t": "Tôi hiểu rồi", "checked": false },
        "pt":   { "t": "Entendi", "checked": false },
        "easy": { "t": "わかりました", "checked": false }
      }
    },
    { "id": "rp_now", "category": "reply", "icon": "🏃",
      "ja": "すぐにします",
      "text": {
        "en":   { "t": "I will do it right away", "checked": false },
        "zh":   { "t": "我马上去办", "checked": false },
        "ko":   { "t": "바로 해 드릴게요", "checked": false },
        "vi":   { "t": "Tôi sẽ làm ngay", "checked": false },
        "pt":   { "t": "Vou fazer agora mesmo", "checked": false },
        "easy": { "t": "すぐに します", "checked": false }
      }
    },
    { "id": "rp_check", "category": "reply", "icon": "🩺",
      "ja": "すぐに様子を見ます",
      "text": {
        "en":   { "t": "I will check on you now", "checked": false },
        "zh":   { "t": "我马上来看看", "checked": false },
        "ko":   { "t": "바로 상태를 볼게요", "checked": false },
        "vi":   { "t": "Tôi sẽ kiểm tra cho bạn ngay", "checked": false },
        "pt":   { "t": "Vou ver como você está agora", "checked": false },
        "easy": { "t": "すぐに ようすを みます", "checked": false }
      }
    },
    { "id": "rp_askdoc", "category": "reply", "icon": "👨‍⚕️",
      "ja": "医師に確認します",
      "text": {
        "en":   { "t": "I will check with the doctor", "checked": false },
        "zh":   { "t": "我去问一下医生", "checked": false },
        "ko":   { "t": "의사에게 확인해 볼게요", "checked": false },
        "vi":   { "t": "Tôi sẽ hỏi lại bác sĩ", "checked": false },
        "pt":   { "t": "Vou confirmar com o médico", "checked": false },
        "easy": { "t": "いしゃに きいて みます", "checked": false }
      }
    },
    { "id": "rp_calldoc", "category": "reply", "icon": "📞",
      "ja": "医師を呼びます",
      "text": {
        "en":   { "t": "I will call the doctor", "checked": false },
        "zh":   { "t": "我去叫医生", "checked": false },
        "ko":   { "t": "의사를 불러 올게요", "checked": false },
        "vi":   { "t": "Tôi sẽ gọi bác sĩ", "checked": false },
        "pt":   { "t": "Vou chamar o médico", "checked": false },
        "easy": { "t": "いしゃを よびます", "checked": false }
      }
    },
    { "id": "rp_bring", "category": "reply", "icon": "📦",
      "ja": "持ってきます",
      "text": {
        "en":   { "t": "I will bring it", "checked": false },
        "zh":   { "t": "我去拿来", "checked": false },
        "ko":   { "t": "가져올게요", "checked": false },
        "vi":   { "t": "Tôi sẽ mang đến", "checked": false },
        "pt":   { "t": "Vou trazer", "checked": false },
        "easy": { "t": "もって きます", "checked": false }
      }
    },
    { "id": "rp_help", "category": "reply", "icon": "🤝",
      "ja": "手伝います",
      "text": {
        "en":   { "t": "I will help you", "checked": false },
        "zh":   { "t": "我来帮您", "checked": false },
        "ko":   { "t": "도와 드릴게요", "checked": false },
        "vi":   { "t": "Tôi sẽ giúp bạn", "checked": false },
        "pt":   { "t": "Vou ajudar você", "checked": false },
        "easy": { "t": "てつだいます", "checked": false }
      }
    },
    { "id": "rp_together", "category": "reply", "icon": "🚶",
      "ja": "一緒に行きます",
      "text": {
        "en":   { "t": "I will go with you", "checked": false },
        "zh":   { "t": "我陪您去", "checked": false },
        "ko":   { "t": "같이 갈게요", "checked": false },
        "vi":   { "t": "Tôi sẽ đi cùng bạn", "checked": false },
        "pt":   { "t": "Vou com você", "checked": false },
        "easy": { "t": "いっしょに いきます", "checked": false }
      }
    },
    { "id": "rp_stay", "category": "reply", "icon": "🫂",
      "ja": "そばにいます",
      "text": {
        "en":   { "t": "I am here with you", "checked": false },
        "zh":   { "t": "我在您身边", "checked": false },
        "ko":   { "t": "옆에 있을게요", "checked": false },
        "vi":   { "t": "Tôi ở đây với bạn", "checked": false },
        "pt":   { "t": "Estou aqui com você", "checked": false },
        "easy": { "t": "そばに います", "checked": false }
      }
    },
    { "id": "rp_kitchen", "category": "reply", "icon": "🍽️",
      "ja": "食事の係に伝えます",
      "text": {
        "en":   { "t": "I will tell the meal staff", "checked": false },
        "zh":   { "t": "我会告诉负责餐食的人员", "checked": false },
        "ko":   { "t": "식사 담당자에게 전할게요", "checked": false },
        "vi":   { "t": "Tôi sẽ báo cho bộ phận phụ trách bữa ăn", "checked": false },
        "pt":   { "t": "Vou avisar a equipe de refeições", "checked": false },
        "easy": { "t": "しょくじの かかりに つたえます", "checked": false }
      }
    },
    { "id": "rp_later", "category": "reply", "icon": "🕐",
      "ja": "あとで、また来ます",
      "text": {
        "en":   { "t": "I will come back later", "checked": false },
        "zh":   { "t": "我等一下再来", "checked": false },
        "ko":   { "t": "이따가 다시 올게요", "checked": false },
        "vi":   { "t": "Lát nữa tôi sẽ quay lại", "checked": false },
        "pt":   { "t": "Volto daqui a pouco", "checked": false },
        "easy": { "t": "あとで また きます", "checked": false }
      }
    },
    { "id": "rp_cannot", "category": "reply", "icon": "🙏",
      "ja": "ごめんなさい、今はできません",
      "text": {
        "en":   { "t": "Sorry, we cannot do that now", "checked": false },
        "zh":   { "t": "对不起，现在不行", "checked": false },
        "ko":   { "t": "죄송해요, 지금은 안 돼요", "checked": false },
        "vi":   { "t": "Xin lỗi, bây giờ chưa được", "checked": false },
        "pt":   { "t": "Desculpe, agora não é possível", "checked": false },
        "easy": { "t": "ごめんなさい、いまは できません", "checked": false }
      }
    },
    { "id": "rp_thanks", "category": "reply", "icon": "😊",
      "ja": "教えてくれてありがとう",
      "text": {
        "en":   { "t": "Thank you for telling me", "checked": false },
        "zh":   { "t": "谢谢您告诉我", "checked": false },
        "ko":   { "t": "말해 줘서 고마워요", "checked": false },
        "vi":   { "t": "Cảm ơn bạn đã cho tôi biết", "checked": false },
        "pt":   { "t": "Obrigado(a) por me avisar", "checked": false },
        "easy": { "t": "おしえて くれて ありがとう", "checked": false }
      }
    },
    { "id": "rp_bag", "category": "reply", "icon": "🛍️",
      "ja": "吐いてもいい袋を持ってきます",
      "text": {
        "en":   { "t": "I will bring a bag in case you vomit", "checked": false },
        "zh":   { "t": "我拿个呕吐袋来", "checked": false },
        "ko":   { "t": "토할 때 쓸 봉투를 가져올게요", "checked": false },
        "vi":   { "t": "Tôi sẽ mang túi nôn đến", "checked": false },
        "pt":   { "t": "Vou trazer um saquinho caso precise vomitar", "checked": false },
        "easy": { "t": "はいても いい ふくろを もって きます", "checked": false }
      }
    },
    { "id": "rp_clean", "category": "reply", "icon": "🧻",
      "ja": "きれいにします。着替えも手伝います",
      "text": {
        "en":   { "t": "I will clean up. I will also help you change clothes", "checked": false },
        "zh":   { "t": "我来清理，也帮您换衣服", "checked": false },
        "ko":   { "t": "깨끗하게 치울게요. 옷 갈아입는 것도 도와 드릴게요", "checked": false },
        "vi":   { "t": "Tôi sẽ dọn sạch. Tôi cũng sẽ giúp bạn thay đồ", "checked": false },
        "pt":   { "t": "Vou limpar. Também ajudo você a trocar de roupa", "checked": false },
        "easy": { "t": "きれいに します。きがえも てつだいます", "checked": false }
      }
    },
    { "id": "rp_raisebed", "category": "reply", "icon": "🛏️",
      "ja": "ベッドを起こします",
      "text": {
        "en":   { "t": "I will raise the head of your bed", "checked": false },
        "zh":   { "t": "我把床头摇高一点", "checked": false },
        "ko":   { "t": "침대 등받이를 올려 드릴게요", "checked": false },
        "vi":   { "t": "Tôi sẽ nâng đầu giường lên", "checked": false },
        "pt":   { "t": "Vou levantar a cabeceira da cama", "checked": false },
        "easy": { "t": "ベッドを おこします", "checked": false }
      }
    },
    { "id": "rp_blanket", "category": "reply", "icon": "🛌",
      "ja": "毛布を持ってきます",
      "text": {
        "en":   { "t": "I will bring a blanket", "checked": false },
        "zh":   { "t": "我去拿毛毯", "checked": false },
        "ko":   { "t": "담요를 가져올게요", "checked": false },
        "vi":   { "t": "Tôi sẽ mang chăn đến", "checked": false },
        "pt":   { "t": "Vou trazer um cobertor", "checked": false },
        "easy": { "t": "もうふを もって きます", "checked": false }
      }
    },
    { "id": "rp_warmroom", "category": "reply", "icon": "♨️",
      "ja": "部屋を暖かくします",
      "text": {
        "en":   { "t": "I will make the room warmer", "checked": false },
        "zh":   { "t": "我把房间调暖一些", "checked": false },
        "ko":   { "t": "방을 따뜻하게 할게요", "checked": false },
        "vi":   { "t": "Tôi sẽ làm phòng ấm hơn", "checked": false },
        "pt":   { "t": "Vou deixar o quarto mais quente", "checked": false },
        "easy": { "t": "へやを あたたかく します", "checked": false }
      }
    },
    { "id": "rp_coolroom", "category": "reply", "icon": "❄️",
      "ja": "部屋を涼しくします",
      "text": {
        "en":   { "t": "I will make the room cooler", "checked": false },
        "zh":   { "t": "我把房间调凉一些", "checked": false },
        "ko":   { "t": "방을 시원하게 할게요", "checked": false },
        "vi":   { "t": "Tôi sẽ làm phòng mát hơn", "checked": false },
        "pt":   { "t": "Vou deixar o quarto mais fresco", "checked": false },
        "easy": { "t": "へやを すずしく します", "checked": false }
      }
    },
    { "id": "rp_icepack", "category": "reply", "icon": "🧊",
      "ja": "冷やすもの（氷まくら）を持ってきます",
      "text": {
        "en":   { "t": "I will bring an ice pack", "checked": false },
        "zh":   { "t": "我去拿冰袋（冰枕）", "checked": false },
        "ko":   { "t": "얼음베개를 가져올게요", "checked": false },
        "vi":   { "t": "Tôi sẽ mang túi chườm lạnh đến", "checked": false },
        "pt":   { "t": "Vou trazer uma bolsa de gelo", "checked": false },
        "easy": { "t": "ひやす もの（こおりまくら）を もって きます", "checked": false }
      }
    },
    { "id": "rp_showme", "category": "reply", "icon": "👀",
      "ja": "その場所を見せてください",
      "text": {
        "en":   { "t": "Please show me the area", "checked": false },
        "zh":   { "t": "请让我看看那个地方", "checked": false },
        "ko":   { "t": "그 부분을 보여 주세요", "checked": false },
        "vi":   { "t": "Cho tôi xem chỗ đó", "checked": false },
        "pt":   { "t": "Mostre-me o local, por favor", "checked": false },
        "easy": { "t": "そこを みせて ください", "checked": false }
      }
    },
    { "id": "rp_dark", "category": "reply", "icon": "🌙",
      "ja": "部屋を暗く、静かにします",
      "text": {
        "en":   { "t": "I will make the room dark and quiet", "checked": false },
        "zh":   { "t": "我把房间调暗，保持安静", "checked": false },
        "ko":   { "t": "방을 어둡고 조용하게 할게요", "checked": false },
        "vi":   { "t": "Tôi sẽ làm phòng tối và yên tĩnh", "checked": false },
        "pt":   { "t": "Vou deixar o quarto escuro e silencioso", "checked": false },
        "easy": { "t": "へやを くらく、しずかに します", "checked": false }
      }
    },
    { "id": "rp_sleepmed", "category": "reply", "icon": "💊",
      "ja": "眠剤を飲みますか？",
      "text": {
        "en":   { "t": "Would you like to take a sleeping pill?", "checked": false },
        "zh":   { "t": "您要吃安眠药吗？", "checked": false },
        "ko":   { "t": "수면제를 드시겠어요?", "checked": false },
        "vi":   { "t": "Bạn có muốn uống thuốc ngủ không?", "checked": false },
        "pt":   { "t": "Quer tomar um remédio para dormir?", "checked": false },
        "easy": { "t": "ねむく なる くすりを のみますか？", "checked": false }
      }
    },
    { "id": "rp_rest", "category": "reply", "icon": "😴",
      "ja": "ゆっくり休んでください",
      "text": {
        "en":   { "t": "Please get some rest", "checked": false },
        "zh":   { "t": "请好好休息", "checked": false },
        "ko":   { "t": "푹 쉬세요", "checked": false },
        "vi":   { "t": "Bạn hãy nghỉ ngơi", "checked": false },
        "pt":   { "t": "Descanse bem", "checked": false },
        "easy": { "t": "ゆっくり やすんで ください", "checked": false }
      }
    },
    { "id": "rp_water", "category": "reply", "icon": "🥤",
      "ja": "飲み物を持ってきます",
      "text": {
        "en":   { "t": "I will bring you something to drink", "checked": false },
        "zh":   { "t": "我去拿点喝的", "checked": false },
        "ko":   { "t": "마실 것을 가져올게요", "checked": false },
        "vi":   { "t": "Tôi sẽ mang đồ uống đến", "checked": false },
        "pt":   { "t": "Vou trazer algo para beber", "checked": false },
        "easy": { "t": "のみものを もって きます", "checked": false }
      }
    },
    { "id": "rp_good", "category": "reply", "icon": "🌼",
      "ja": "よかったです",
      "text": {
        "en":   { "t": "I am glad to hear that", "checked": false },
        "zh":   { "t": "太好了", "checked": false },
        "ko":   { "t": "다행이에요", "checked": false },
        "vi":   { "t": "Thật tốt quá", "checked": false },
        "pt":   { "t": "Que bom", "checked": false },
        "easy": { "t": "よかったです", "checked": false }
      }
    },
    { "id": "rp_docexplain", "category": "reply", "icon": "🗣️",
      "ja": "医師から説明してもらいます",
      "text": {
        "en":   { "t": "I will ask the doctor to explain to you", "checked": false },
        "zh":   { "t": "我请医生来给您说明", "checked": false },
        "ko":   { "t": "의사에게 설명해 달라고 할게요", "checked": false },
        "vi":   { "t": "Tôi sẽ nhờ bác sĩ giải thích cho bạn", "checked": false },
        "pt":   { "t": "Vou pedir ao médico para explicar a você", "checked": false },
        "easy": { "t": "いしゃから せつめいして もらいます", "checked": false }
      }
    },
    { "id": "rp_callnurse", "category": "reply", "icon": "🔔",
      "ja": "担当の看護師を呼んできます",
      "text": {
        "en":   { "t": "I will get your nurse", "checked": false },
        "zh":   { "t": "我去叫您的责任护士", "checked": false },
        "ko":   { "t": "담당 간호사를 불러 올게요", "checked": false },
        "vi":   { "t": "Tôi sẽ gọi y tá phụ trách của bạn", "checked": false },
        "pt":   { "t": "Vou chamar a enfermeira responsável por você", "checked": false },
        "easy": { "t": "たんとうの かんごしを よんで きます", "checked": false }
      }
    },
    { "id": "rp_callfamily", "category": "reply", "icon": "📱",
      "ja": "ご家族に連絡します",
      "text": {
        "en":   { "t": "I will contact your family", "checked": false },
        "zh":   { "t": "我会联系您的家人", "checked": false },
        "ko":   { "t": "가족에게 연락할게요", "checked": false },
        "vi":   { "t": "Tôi sẽ liên lạc với gia đình bạn", "checked": false },
        "pt":   { "t": "Vou entrar em contato com a sua família", "checked": false },
        "easy": { "t": "かぞくに れんらく します", "checked": false }
      }
    },
    { "id": "rp_slow", "category": "reply", "icon": "🐢",
      "ja": "ごめんなさい。ゆっくり話します",
      "text": {
        "en":   { "t": "Sorry. I will speak slowly", "checked": false },
        "zh":   { "t": "对不起，我会说慢一点", "checked": false },
        "ko":   { "t": "죄송해요. 천천히 말할게요", "checked": false },
        "vi":   { "t": "Xin lỗi. Tôi sẽ nói chậm lại", "checked": false },
        "pt":   { "t": "Desculpe. Vou falar devagar", "checked": false },
        "easy": { "t": "ごめんなさい。ゆっくり はなします", "checked": false }
      }
    },
    { "id": "rp_curtain", "category": "reply", "icon": "🪟",
      "ja": "カーテンを閉めます",
      "text": {
        "en":   { "t": "I will close the curtain", "checked": false },
        "zh":   { "t": "我把帘子拉上", "checked": false },
        "ko":   { "t": "커튼을 칠게요", "checked": false },
        "vi":   { "t": "Tôi sẽ kéo rèm lại", "checked": false },
        "pt":   { "t": "Vou fechar a cortina", "checked": false },
        "easy": { "t": "カーテンを しめます", "checked": false }
      }
    },
    { "id": "rp_charge", "category": "reply", "icon": "🔌",
      "ja": "充電できるようにします",
      "text": {
        "en":   { "t": "I will help you charge it", "checked": false },
        "zh":   { "t": "我来帮您充电", "checked": false },
        "ko":   { "t": "충전할 수 있게 해 드릴게요", "checked": false },
        "vi":   { "t": "Tôi sẽ giúp bạn sạc", "checked": false },
        "pt":   { "t": "Vou ajudar você a carregar", "checked": false },
        "easy": { "t": "じゅうでん できるように します", "checked": false }
      }
    },
    { "id": "rp_whatfood", "category": "reply", "icon": "👆",
      "answers": ["f_pork", "f_beef", "f_alcohol", "f_vegetarian", "f_vegan", "f_halal", "f_fasting", "f_seafood", "f_egg", "f_milk", "f_wheat", "f_nuts", "a_write"],
      "ja": "食べられないものを、下から選んでください",
      "text": {
        "en":   { "t": "Please choose the foods you cannot eat from below", "checked": false },
        "zh":   { "t": "请从下面选择您不能吃的东西", "checked": false },
        "ko":   { "t": "못 먹는 음식을 아래에서 골라 주세요", "checked": false },
        "vi":   { "t": "Hãy chọn những món bạn không ăn được ở bên dưới", "checked": false },
        "pt":   { "t": "Escolha abaixo os alimentos que não pode comer", "checked": false },
        "easy": { "t": "たべられない ものを、したから えらんで ください", "checked": false }
      }
    },
    { "id": "rp_mealsoon", "category": "reply", "icon": "🍱",
      "ja": "もうすぐ食事の時間です",
      "text": {
        "en":   { "t": "It will be mealtime soon", "checked": false },
        "zh":   { "t": "马上就到吃饭时间了", "checked": false },
        "ko":   { "t": "곧 식사 시간이에요", "checked": false },
        "vi":   { "t": "Sắp đến giờ ăn rồi", "checked": false },
        "pt":   { "t": "Logo será a hora da refeição", "checked": false },
        "easy": { "t": "もうすぐ しょくじの じかんです", "checked": false }
      }
    },
    { "id": "rp_eatsome", "category": "reply", "icon": "🥄",
      "ja": "食べられる分だけで大丈夫です",
      "text": {
        "en":   { "t": "Just eat as much as you can", "checked": false },
        "zh":   { "t": "能吃多少就吃多少，没关系", "checked": false },
        "ko":   { "t": "드실 수 있는 만큼만 드셔도 괜찮아요", "checked": false },
        "vi":   { "t": "Ăn được bao nhiêu thì ăn bấy nhiêu, không sao đâu", "checked": false },
        "pt":   { "t": "Coma só o quanto conseguir, tudo bem", "checked": false },
        "easy": { "t": "たべられる ぶんだけで だいじょうぶです", "checked": false }
      }
    },
    { "id": "rp_cleartray", "category": "reply", "icon": "🧺",
      "ja": "お皿を片付けます",
      "text": {
        "en":   { "t": "I will clear your tray", "checked": false },
        "zh":   { "t": "我来收拾餐具", "checked": false },
        "ko":   { "t": "식판을 치울게요", "checked": false },
        "vi":   { "t": "Tôi sẽ dọn khay ăn", "checked": false },
        "pt":   { "t": "Vou retirar a bandeja", "checked": false },
        "easy": { "t": "おさらを かたづけます", "checked": false }
      }
    },
    { "id": "rp_softfood", "category": "reply", "icon": "🍮",
      "ja": "やわらかい食事に変えられるか確認します",
      "text": {
        "en":   { "t": "I will check if we can change to softer food", "checked": false },
        "zh":   { "t": "我去确认能不能换成软一点的饭菜", "checked": false },
        "ko":   { "t": "부드러운 식사로 바꿀 수 있는지 확인할게요", "checked": false },
        "vi":   { "t": "Tôi sẽ hỏi xem có thể đổi sang đồ ăn mềm không", "checked": false },
        "pt":   { "t": "Vou verificar se podemos trocar por comida mais macia", "checked": false },
        "easy": { "t": "やわらかい しょくじに かえられるか、きいて みます", "checked": false }
      }
    },
    { "id": "rp_samesex", "category": "reply", "icon": "👥",
      "ja": "できるだけ同性の看護師が担当します",
      "text": {
        "en":   { "t": "We will try to have a nurse of the same sex care for you", "checked": false },
        "zh":   { "t": "我们会尽量安排同性别的护士", "checked": false },
        "ko":   { "t": "되도록 같은 성별의 간호사가 담당할게요", "checked": false },
        "vi":   { "t": "Chúng tôi sẽ cố gắng để y tá cùng giới tính chăm sóc bạn", "checked": false },
        "pt":   { "t": "Vamos tentar que alguém do mesmo sexo cuide de você", "checked": false },
        "easy": { "t": "できるだけ おなじ せいべつの かんごしが たんとう します", "checked": false }
      }
    },
    { "id": "a_good", "category": "answer", "icon": "😊",
      "replies": ["rp_good"],
      "ja": "いいです",
      "text": {
        "en":   { "t": "I feel good", "checked": false },
        "zh":   { "t": "很好", "checked": false },
        "ko":   { "t": "좋아요", "checked": false },
        "vi":   { "t": "Tôi thấy khỏe", "checked": false },
        "pt":   { "t": "Estou bem", "checked": false },
        "easy": { "t": "いいです", "checked": false }
      }
    },
    { "id": "a_soso", "category": "answer", "icon": "😐",
      "replies": ["rp_ok", "rp_rest"],
      "ja": "ふつうです",
      "text": {
        "en":   { "t": "So-so", "checked": false },
        "zh":   { "t": "一般", "checked": false },
        "ko":   { "t": "그저 그래요", "checked": false },
        "vi":   { "t": "Bình thường", "checked": false },
        "pt":   { "t": "Mais ou menos", "checked": false },
        "easy": { "t": "ふつうです", "checked": false }
      }
    },
    { "id": "a_bad", "category": "answer", "icon": "😣",
      "replies": ["rp_check", "rp_askdoc"],
      "ja": "よくないです",
      "text": {
        "en":   { "t": "Not good", "checked": false },
        "zh":   { "t": "不太好", "checked": false },
        "ko":   { "t": "안 좋아요", "checked": false },
        "vi":   { "t": "Không khỏe", "checked": false },
        "pt":   { "t": "Não estou bem", "checked": false },
        "easy": { "t": "よくないです", "checked": false }
      }
    },
    { "id": "a_ateall", "category": "answer", "icon": "🍽️",
      "replies": ["rp_good", "rp_cleartray"],
      "ja": "全部食べました",
      "text": {
        "en":   { "t": "I ate all of it", "checked": false },
        "zh":   { "t": "全吃完了", "checked": false },
        "ko":   { "t": "다 먹었어요", "checked": false },
        "vi":   { "t": "Tôi đã ăn hết", "checked": false },
        "pt":   { "t": "Comi tudo", "checked": false },
        "easy": { "t": "ぜんぶ たべました", "checked": false }
      }
    },
    { "id": "a_atehalf", "category": "answer", "icon": "🌓",
      "replies": ["rp_ok", "rp_cleartray"],
      "ja": "半分くらい食べました",
      "text": {
        "en":   { "t": "I ate about half", "checked": false },
        "zh":   { "t": "吃了一半左右", "checked": false },
        "ko":   { "t": "반 정도 먹었어요", "checked": false },
        "vi":   { "t": "Tôi ăn được khoảng một nửa", "checked": false },
        "pt":   { "t": "Comi mais ou menos a metade", "checked": false },
        "easy": { "t": "はんぶんくらい たべました", "checked": false }
      }
    },
    { "id": "a_atelittle", "category": "answer", "icon": "🥄",
      "replies": ["rp_eatsome", "rp_softfood"],
      "ja": "少しだけ食べました",
      "text": {
        "en":   { "t": "I ate only a little", "checked": false },
        "zh":   { "t": "只吃了一点", "checked": false },
        "ko":   { "t": "조금만 먹었어요", "checked": false },
        "vi":   { "t": "Tôi chỉ ăn được một ít", "checked": false },
        "pt":   { "t": "Comi só um pouco", "checked": false },
        "easy": { "t": "すこしだけ たべました", "checked": false }
      }
    },
    { "id": "a_atenone", "category": "answer", "icon": "🙅",
      "replies": ["rp_check", "rp_softfood", "rp_askdoc"],
      "ja": "食べられませんでした",
      "text": {
        "en":   { "t": "I could not eat", "checked": false },
        "zh":   { "t": "没能吃", "checked": false },
        "ko":   { "t": "못 먹었어요", "checked": false },
        "vi":   { "t": "Tôi không ăn được", "checked": false },
        "pt":   { "t": "Não consegui comer", "checked": false },
        "easy": { "t": "たべられませんでした", "checked": false }
      }
    },
    { "id": "a_same", "category": "answer", "icon": "➡️",
      "replies": ["rp_ok", "rp_askdoc"],
      "ja": "変わりません",
      "text": {
        "en":   { "t": "About the same", "checked": false },
        "zh":   { "t": "没有变化", "checked": false },
        "ko":   { "t": "비슷해요", "checked": false },
        "vi":   { "t": "Vẫn như cũ", "checked": false },
        "pt":   { "t": "Está igual", "checked": false },
        "easy": { "t": "かわりません", "checked": false }
      }
    },
    { "id": "a_nothing", "category": "answer", "icon": "👌",
      "replies": ["rp_ok"],
      "ja": "特にありません",
      "text": {
        "en":   { "t": "Nothing in particular", "checked": false },
        "zh":   { "t": "没有特别的", "checked": false },
        "ko":   { "t": "특별히 없어요", "checked": false },
        "vi":   { "t": "Không có gì đặc biệt", "checked": false },
        "pt":   { "t": "Nada em especial", "checked": false },
        "easy": { "t": "とくに ありません", "checked": false }
      }
    },
    { "id": "a_write", "category": "answer", "icon": "✏️",
      "replies": ["rp_bring", "rp_thanks"],
      "ja": "紙に書いて見せます",
      "text": {
        "en":   { "t": "I will write it down and show you", "checked": false },
        "zh":   { "t": "我写在纸上给您看", "checked": false },
        "ko":   { "t": "종이에 써서 보여 드릴게요", "checked": false },
        "vi":   { "t": "Tôi sẽ viết ra giấy cho bạn xem", "checked": false },
        "pt":   { "t": "Vou escrever num papel e mostrar", "checked": false },
        "easy": { "t": "かみに かいて みせます", "checked": false }
      }
    },
    { "id": "a_showmed", "category": "answer", "icon": "💊",
      "replies": ["rp_ok", "rp_thanks"],
      "ja": "薬を持っています。見せます",
      "text": {
        "en":   { "t": "I have my medicine with me. I will show you", "checked": false },
        "zh":   { "t": "我带着药，给您看", "checked": false },
        "ko":   { "t": "약을 가지고 있어요. 보여 드릴게요", "checked": false },
        "vi":   { "t": "Tôi có mang thuốc theo. Tôi sẽ cho bạn xem", "checked": false },
        "pt":   { "t": "Estou com o remédio. Vou mostrar", "checked": false },
        "easy": { "t": "くすりを もって います。みせます", "checked": false }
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
    },
    { "id": "ui_pickAnswer", "category": "ui", "icon": "",
      "ja": "答えを選んでください",
      "text": {
        "en":   { "t": "Please choose your answer", "checked": false },
        "zh":   { "t": "请选择您的回答", "checked": false },
        "ko":   { "t": "대답을 골라 주세요", "checked": false },
        "vi":   { "t": "Vui lòng chọn câu trả lời", "checked": false },
        "pt":   { "t": "Escolha a sua resposta", "checked": false },
        "easy": { "t": "こたえを えらんで ください", "checked": false }
      }
    },
    { "id": "ui_qg_cond", "category": "ui", "icon": "",
      "ja": "体調について",
      "text": {
        "en":   { "t": "About how you feel", "checked": false },
        "zh":   { "t": "关于身体状况", "checked": false },
        "ko":   { "t": "몸 상태에 대해", "checked": false },
        "vi":   { "t": "Về tình trạng sức khỏe", "checked": false },
        "pt":   { "t": "Sobre como você está", "checked": false },
        "easy": { "t": "からだの ちょうしに ついて", "checked": false }
      }
    },
    { "id": "ui_qg_hist", "category": "ui", "icon": "",
      "ja": "入院のときに聞くこと",
      "text": {
        "en":   { "t": "Questions at admission", "checked": false },
        "zh":   { "t": "住院时的询问", "checked": false },
        "ko":   { "t": "입원할 때 묻는 것", "checked": false },
        "vi":   { "t": "Câu hỏi khi nhập viện", "checked": false },
        "pt":   { "t": "Perguntas na internação", "checked": false },
        "easy": { "t": "にゅういんの ときに きく こと", "checked": false }
      }
    },
    { "id": "ui_qg_daily", "category": "ui", "icon": "",
      "ja": "確認・お願い",
      "text": {
        "en":   { "t": "Checking with you", "checked": false },
        "zh":   { "t": "确认事项", "checked": false },
        "ko":   { "t": "확인할게요", "checked": false },
        "vi":   { "t": "Xác nhận với bạn", "checked": false },
        "pt":   { "t": "Confirmações", "checked": false },
        "easy": { "t": "かくにん", "checked": false }
      }
    },
    { "id": "ui_isThisYourLang", "category": "ui", "icon": "",
      "ja": "この言葉でいいですか？",
      "text": {
        "en":   { "t": "Is this your language?", "checked": false },
        "zh":   { "t": "是这个语言吗？", "checked": false },
        "ko":   { "t": "이 언어가 맞아요?", "checked": false },
        "vi":   { "t": "Đây có phải ngôn ngữ của bạn không?", "checked": false },
        "pt":   { "t": "Este é o seu idioma?", "checked": false },
        "easy": { "t": "この ことばで いいですか？", "checked": false }
      }
    },
    { "id": "ui_dietTitle", "category": "ui", "icon": "",
      "ja": "食べられないもの・食事の決まり（あてはまるものを全部選んでください）",
      "text": {
        "en":   { "t": "Foods you cannot eat / food rules (choose all that apply)", "checked": false },
        "zh":   { "t": "不能吃的东西・饮食禁忌（请选择所有符合的选项）", "checked": false },
        "ko":   { "t": "못 먹는 음식・식사 규칙 (해당하는 것을 모두 골라 주세요)", "checked": false },
        "vi":   { "t": "Món không ăn được / quy định ăn uống (chọn tất cả mục đúng với bạn)", "checked": false },
        "pt":   { "t": "Alimentos que não pode comer / regras alimentares (escolha todos que se aplicam)", "checked": false },
        "easy": { "t": "たべられない もの・たべものの きまり（あう ものを ぜんぶ えらんで ください）", "checked": false }
      }
    },
    { "id": "ui_otherFood", "category": "ui", "icon": "",
      "ja": "そのほか",
      "text": {
        "en":   { "t": "Other", "checked": false },
        "zh":   { "t": "其他", "checked": false },
        "ko":   { "t": "그 밖에", "checked": false },
        "vi":   { "t": "Khác", "checked": false },
        "pt":   { "t": "Outros", "checked": false },
        "easy": { "t": "そのほか", "checked": false }
      }
    },
    { "id": "ui_next", "category": "ui", "icon": "",
      "ja": "次へ",
      "text": {
        "en":   { "t": "Next", "checked": false },
        "zh":   { "t": "下一步", "checked": false },
        "ko":   { "t": "다음", "checked": false },
        "vi":   { "t": "Tiếp", "checked": false },
        "pt":   { "t": "Próximo", "checked": false },
        "easy": { "t": "つぎへ", "checked": false }
      }
    },
    { "id": "ui_prev", "category": "ui", "icon": "",
      "ja": "前へ",
      "text": {
        "en":   { "t": "Back", "checked": false },
        "zh":   { "t": "上一步", "checked": false },
        "ko":   { "t": "이전", "checked": false },
        "vi":   { "t": "Quay lại", "checked": false },
        "pt":   { "t": "Anterior", "checked": false },
        "easy": { "t": "まえへ", "checked": false }
      }
    },
    { "id": "ui_toList", "category": "ui", "icon": "",
      "ja": "一覧にもどる",
      "text": {
        "en":   { "t": "Back to the list", "checked": false },
        "zh":   { "t": "返回列表", "checked": false },
        "ko":   { "t": "목록으로", "checked": false },
        "vi":   { "t": "Về danh sách", "checked": false },
        "pt":   { "t": "Voltar à lista", "checked": false },
        "easy": { "t": "いちらんに もどる", "checked": false }
      }
    },
    { "id": "ui_understand", "category": "ui", "icon": "",
      "ja": "わかりましたか？",
      "text": {
        "en":   { "t": "Do you understand?", "checked": false },
        "zh":   { "t": "您明白了吗？", "checked": false },
        "ko":   { "t": "이해하셨어요?", "checked": false },
        "vi":   { "t": "Bạn hiểu chưa?", "checked": false },
        "pt":   { "t": "Você entendeu?", "checked": false },
        "easy": { "t": "わかりましたか？", "checked": false }
      }
    },
    { "id": "ui_histEmpty", "category": "ui", "icon": "",
      "ja": "まだありません。フレーズを見せると、ここに順番に残ります。",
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
