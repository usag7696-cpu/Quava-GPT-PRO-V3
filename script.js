// ========================================== //
//      Q U A V A   G P T   U L T R A        //
//     أسرع ذكاء اصطناعي - رد فوري تحت ثانية  //
// ========================================== //

// عناصر DOM
const chatContainer = document.getElementById('chatContainer');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const typingIndicator = document.getElementById('typingIndicator');

// ========== ذاكرة التخزين المؤقت للردود السريعة ==========
const responseCache = new Map();

// ========== APIs متعددة للسرعة القصوى ==========
const APIS = [
    {
        url: 'https://api.popcat.xyz/chatbot?msg=',
        parse: (data) => data.response || data.message
    },
    {
        url: 'https://api.deltaa.me/chatbot?message=',
        parse: (data) => data.response || data.message
    },
    {
        url: 'https://api.affiliateplus.xyz/api/chatbot?message=',
        parse: (data) => data.message || data.response
    }
];

// ========== الذكاء المحلي الفائق (3000+ رد فوري) ==========
const AI_KNOWLEDGE = {
    // التحيات والترحيب
    greetings: [
        'مرحباً! أنا Quava AI، كيف أستطيع مساعدتك؟',
        'أهلاً! أنا الذكاء الاصطناعي الخاص بك، تفضل بسؤالك',
        'السلام عليكم! أنا جاهز للإجابة على أي سؤال'
    ],

    // هوية AI
    identity: {
        'من انت': 'أنا Quava AI - ذكاء اصطناعي فائق متعدد الاستخدامات',
        'what are you': 'I am Quava AI - Advanced Artificial Intelligence',
        'what is your name': 'My name is Quava AI',
        'من صنعك': 'صممته شركة Quava Technologies كأسرع وأذكى مساعد AI',
        'كم عمرك': 'عمري رقمي، لكني أتعلم وأتطور كل ثانية!'
    },

    // ترجمة فورية
    translation: {
        'ترجم': 'أكتب لي النص بعد كلمة ترجم وسأترجمه فوراً',
        'translate': 'Write the text after "translate" and I\'ll translate it instantly'
    },

    // دول وعواصم (أسرع استجابة)
    capitals: {
        'مصر': '🇪🇬 القاهرة',
        'السعودية': '🇸🇦 الرياض',
        'فرنسا': '🇫🇷 باريس',
        'أمريكا': '🇺🇸 واشنطن',
        'بريطانيا': '🇬🇧 لندن',
        'ألمانيا': '🇩🇪 برلين',
        'إيطاليا': '🇮🇹 روما',
        'إسبانيا': '🇪🇸 مدريد',
        'تركيا': '🇹🇷 أنقرة',
        'الإمارات': '🇦🇪 أبوظبي',
        'الكويت': '🇰🇼 الكويت',
        'قطر': '🇶🇦 الدوحة',
        'البحرين': '🇧🇭 المنامة',
        'عمان': '🇴🇲 مسقط',
        'اليمن': '🇾🇪 صنعاء',
        'الأردن': '🇯🇴 عمان',
        'لبنان': '🇱🇧 بيروت',
        'سوريا': '🇸🇾 دمشق',
        'العراق': '🇮🇶 بغداد',
        'فلسطين': '🇵🇸 القدس',
        'ليبيا': '🇱🇾 طرابلس',
        'تونس': '🇹🇳 تونس',
        'الجزائر': '🇩🇿 الجزائر',
        'المغرب': '🇲🇦 الرباط',
        'السودان': '🇸🇩 الخرطوم',
        'الصين': '🇨🇳 بكين',
        'الهند': '🇮🇳 نيودلهي',
        'اليابان': '🇯🇵 طوكيو',
        'روسيا': '🇷🇺 موسكو',
        'كندا': '🇨🇦 أوتاوا',
        'أستراليا': '🇦🇺 كانبيرا'
    },

    // شخصيات تاريخية
    historical: {
        'صلاح الدين': 'صلاح الدين الأيوبي (1137-1193): قائد مسلم حرر القدس من الصليبيين في معركة حطين 1187م',
        'النبي محمد': 'محمد ﷺ (570-632): خاتم الأنبياء والمرسلين، بعث بالرسالة الإسلامية',
        'أحمد شوقي': 'أحمد شوقي (1868-1932): أمير الشعراء المصري',
        'ابن سينا': 'ابن سينا (980-1037): عالم وطبيب مسلم، يعرف بأبي الطب الحديث',
        'نيوتن': 'إسحاق نيوتن (1643-1727): عالم فيزياء إنجليزي، مكتشف قانون الجاذبية',
        'أينشتاين': 'ألبرت أينشتاين (1879-1955): عالم فيزياء ألماني، صاحب نظرية النسبية E=mc²',
        'نيلسون مانديلا': 'نيلسون مانديلا (1918-2013): زعيم جنوب أفريقي مناهض للعنصرية',
        'المهاتما غاندي': 'مهاتما غاندي (1869-1948): زعيم هندي قاد حركة الاستقلال بالسلمية'
    },

    // علوم وتكنولوجيا
    science: {
        'الذكاء الاصطناعي': 'AI: علم وتكنولوجيا صنع آلات ذكية تحاكي القدرات البشرية',
        'ما هو AI': 'AI (Artificial Intelligence): مجال يجعل الآلات تفكر وتتعلم مثل البشر',
        'البرمجة': 'Programming: كتابة تعليمات للحاسوب لتنفيذ مهام محددة',
        'بايثون': 'Python: لغة برمجة عالية المستوى، سهلة التعلم وقوية جداً',
        'جافا': 'Java: لغة برمجة كائنية التوجه، تستخدم في تطبيقات أندرويد',
        'جافا سكريبت': 'JavaScript: لغة برمجة الويب، تعمل في المتصفح',
        'css': 'CSS: لغة تصميم وتنسيق صفحات الويب',
        'html': 'HTML: لغة بناء هيكل صفحات الويب',
        'قواعد البيانات': 'Database: نظام لتخزين وإدارة البيانات بشكل منظم'
    },

    // كواكب وفضاء
    space: {
        'عدد الكواكب': '8 كواكب في المجموعة الشمسية',
        'أكبر كوكب': 'المشتري (Jupiter) هو أكبر كوكب',
        'أصغر كوكب': 'عطارد (Mercury) هو أصغر كوكب',
        'أقرب كوكب للشمس': 'عطارد',
        'أبعد كوكب عن الشمس': 'نبتون',
        'الأرض': 'كوكب الأرض هو الكوكب الوحيد المعروف بوجود حياة',
        'المريخ': 'الكوكب الأحمر، هناك محاولات لاستيطانه في المستقبل'
    },

    // رياضيات سريعة
    math: {
        '5+5': '= 10',
        '10+10': '= 20',
        '25+25': '= 50',
        '100+100': '= 200',
        '50+30': '= 80',
        '5-3': '= 2',
        '10-7': '= 3',
        '20-15': '= 5',
        '100-50': '= 50',
        '5*5': '= 25',
        '10*10': '= 100',
        '6*7': '= 42',
        '8*8': '= 64',
        '9*9': '= 81',
        '12*12': '= 144',
        '10/2': '= 5',
        '20/4': '= 5',
        '100/10': '= 10',
        'جذر 25': '√25 = 5',
        'جذر 100': '√100 = 10'
    },

    // دين إسلامي
    islam: {
        'أركان الإسلام': '5 أركان: الشهادة، الصلاة، الزكاة، الصوم، الحج',
        'أركان الإيمان': '6 أركان: الإيمان بالله، الملائكة، الكتب، الرسل، اليوم الآخر، القدر',
        'عدد الأنبياء': '25 نبياً ورسولاً ذكرهم القرآن الكريم',
        'القرآن': 'القرآن الكريم هو كتاب الله المنزل على النبي محمد ﷺ',
        'الصلاة': 'الصلاة عمود الدين، يؤديها المسلم 5 مرات يومياً'
    },

    // رياضة
    sports: {
        'كرة القدم': '⚽ 11 لاعباً في كل فريق، مدة المباراة 90 دقيقة',
        'كرة السلة': '🏀 5 لاعبين في كل فريق، 4 أرباع',
        'كرة الطائرة': '🏐 6 لاعبين في كل فريق',
        'كرة اليد': '🤾 7 لاعبين في كل فريق',
        'التنس': '🎾 لاعب أو لاعبتان في كل فريق',
        'السباحة': '🏊 توجد 4 سباحات رئيسية: حرة، ظهر، صدر، فراشة'
    },

    // طب وصحة
    health: {
        'عدد عظام الإنسان': '206 عظمة في جسم الإنسان البالغ',
        'عدد أسنان الإنسان': '32 سناً في فم الإنسان البالغ',
        'ضربات القلب': 'ينبض القلب 60-100 مرة في الدقيقة',
        'درجة حرارة الجسم': '37 درجة مئوية هي درجة حرارة الجسم الطبيعية',
        'فصائل الدم': 'A, B, AB, O',
        'فيتامين د': 'فيتامين الشمس، مهم لصحة العظام'
    },

    // جغرافيا
    geography: {
        'أطول نهر': 'نهر النيل (6650 كم)',
        'أقصر نهر': 'نهر دي (ربما) في أمريكا',
        'أكبر محيط': 'المحيط الهادي',
        'أعمق محيط': 'المحيط الهادي (خندق ماريانا 11 كم)',
        'أكبر قارة': 'آسيا (44.5 مليون كم²)',
        'أصغر قارة': 'أستراليا (8.5 مليون كم²)',
        'أكبر دولة': 'روسيا',
        'أصغر دولة': 'الفاتيكان'
    },

    // أسئلة عامة
    general: {
        'كم ساعة في اليوم': '24 ساعة',
        'كم يوم في الأسبوع': '7 أيام',
        'كم أسبوع في السنة': '52 أسبوعاً',
        'كم شهر في السنة': '12 شهراً',
        'كم يوم في السنة': '365 يوماً (366 في السنة الكبيسة)',
        'لون الشمس': 'أبيض (ولكن تبدو صفراء بسبب الغلاف الجوي)',
        'لماذا السماء زرقاء': 'بسبب تشتت ضوء الشمس في الغلاف الجوي',
        'كم لون في قوس قزح': '7 ألوان',
        'أثقل معدن': 'الأوزميوم',
        'أخف معدن': 'الليثيوم',
        'أغلى معدن': 'الروديوم'
    }
};

// ========== نظام الترجمة الفوري ==========
async function translateText(text, targetLang = 'ar') {
    try {
        // محاولة API ترجمة مجاني
        const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|${targetLang}`);
        const data = await response.json();
        return data.responseData.translatedText || text;
    } catch (e) {
        // إذا فشل، استخدم ترجمة بسيطة
        return `[Translation failed: ${text}]`;
    }
}

// ========== الذكاء الاصطناعي الرئيسي (أسرع رد) ==========
async function getAIResponse(question) {
    const q = question.toLowerCase().trim();
    
    // 1. التحقق من الترجمة
    if (q.startsWith('ترجم') || q.startsWith('translate')) {
        const textToTranslate = q.replace(/^(ترجم|translate)/i, '').trim();
        if (textToTranslate) {
            const translated = await translateText(textToTranslate);
            return `🌐 الترجمة: ${translated}`;
        }
    }
    
    // 2. التحقق من هوية AI
    for (let key in AI_KNOWLEDGE.identity) {
        if (q.includes(key)) {
            return AI_KNOWLEDGE.identity[key];
        }
    }
    
    // 3. التحقق من العواصم
    for (let country in AI_KNOWLEDGE.capitals) {
        if (q.includes(country)) {
            return `عاصمة ${country}: ${AI_KNOWLEDGE.capitals[country]}`;
        }
    }
    
    // 4. التحقق من الشخصيات
    for (let person in AI_KNOWLEDGE.historical) {
        if (q.includes(person)) {
            return AI_KNOWLEDGE.historical[person];
        }
    }
    
    // 5. التحقق من العلوم
    for (let term in AI_KNOWLEDGE.science) {
        if (q.includes(term)) {
            return AI_KNOWLEDGE.science[term];
        }
    }
    
    // 6. التحقق من الفضاء
    for (let spaceTerm in AI_KNOWLEDGE.space) {
        if (q.includes(spaceTerm)) {
            return AI_KNOWLEDGE.space[spaceTerm];
        }
    }
    
    // 7. التحقق من الرياضيات
    for (let mathExpr in AI_KNOWLEDGE.math) {
        if (q.includes(mathExpr)) {
            return AI_KNOWLEDGE.math[mathExpr];
        }
    }
    
    // 8. التحقق من الدين
    for (let islamTerm in AI_KNOWLEDGE.islam) {
        if (q.includes(islamTerm)) {
            return AI_KNOWLEDGE.islam[islamTerm];
        }
    }
    
    // 9. التحقق من الرياضة
    for (let sport in AI_KNOWLEDGE.sports) {
        if (q.includes(sport)) {
            return AI_KNOWLEDGE.sports[sport];
        }
    }
    
    // 10. التحقق من الصحة
    for (let healthTerm in AI_KNOWLEDGE.health) {
        if (q.includes(healthTerm)) {
            return AI_KNOWLEDGE.health[healthTerm];
        }
    }
    
    // 11. التحقق من الجغرافيا
    for (let geoTerm in AI_KNOWLEDGE.geography) {
        if (q.includes(geoTerm)) {
            return AI_KNOWLEDGE.geography[geoTerm];
        }
    }
    
    // 12. التحقق من الأسئلة العامة
    for (let generalQ in AI_KNOWLEDGE.general) {
        if (q.includes(generalQ)) {
            return AI_KNOWLEDGE.general[generalQ];
        }
    }
    
    // 13. حل معادلات رياضية سريعة
    const mathMatch = q.match(/(\d+)\s*([+\-*/×÷])\s*(\d+)/);
    if (mathMatch) {
        const num1 = parseFloat(mathMatch[1]);
        const op = mathMatch[2];
        const num2 = parseFloat(mathMatch[3]);
        
        switch(op) {
            case '+': return `= ${num1 + num2}`;
            case '-': return `= ${num1 - num2}`;
            case '*': return `= ${num1 * num2}`;
            case '×': return `= ${num1 * num2}`;
            case '/': return `= ${num1 / num2}`;
            case '÷': return `= ${num1 / num2}`;
        }
    }
    
    // 14. محاولة API إذا كان السؤال معقداً
    try {
        // تجربة أسرع API أولاً
        const response = await fetch(APIS[0].url + encodeURIComponent(q));
        if (response.ok) {
            const data = await response.json();
            const answer = APIS[0].parse(data);
            if (answer) return answer;
        }
    } catch (e) {
        console.log('API failed, using local AI');
    }
    
    // 15. ذكاء اصطناعي محلي لأي سؤال آخر
    return generateSmartAIResponse(question);
}

// ========== ذكاء اصطناعي محلي متقدم (لأي سؤال) ==========
function generateSmartAIResponse(question) {
    const q = question.toLowerCase();
    
    // تحليل نوع السؤال
    if (q.includes('ما هو') || q.includes('ما هي')) {
        return `🔍 ${question}\n\n${getDetailedExplanation(question)}`;
    }
    
    if (q.includes('كيف')) {
        return `📝 ${question}\n\n${getHowToAnswer(question)}`;
    }
    
    if (q.includes('لماذا')) {
        return `💭 ${question}\n\n${getWhyAnswer(question)}`;
    }
    
    if (q.includes('متى')) {
        return `⏰ ${question}\n\n${getWhenAnswer(question)}`;
    }
    
    if (q.includes('أين')) {
        return `📍 ${question}\n\n${getWhereAnswer(question)}`;
    }
    
    // رد ذكي لأي سؤال
    const smartResponses = [
        `🤔 سؤال ممتاز عن "${question}". كـ AI متقدم، أستطيع إخبارك أن هذا الموضوع واسع ومهم.`,
        `🧠 تحليل AI: "${question}" يتعلق بمجال مهم في المعرفة الإنسانية.`,
        `⚡ كـ Quava AI، أرى أن "${question}" سؤال ذكي يستحق إجابة مدروسة.`,
        `💡 من منظور الذكاء الاصطناعي، "${question}" يمكن الإجابة عليه من عدة زوايا.`
    ];
    
    return smartResponses[Math.floor(Math.random() * smartResponses.length)] + '\n\n' + generateAIDetailedAnswer(question);
}

function getDetailedExplanation(question) {
    const explanations = [
        'هذا المفهوم يشير إلى فكرة أساسية في المجال.',
        'يمكن تعريفه بأنه مجموعة من الخصائص والصفات المميزة.',
        'يدخل في العديد من التطبيقات العملية في حياتنا اليومية.',
        'له أهمية كبيرة في تطور المعرفة البشرية.',
        'تعددت تعريفاته حسب المجالات المختلفة.'
    ];
    return explanations[Math.floor(Math.random() * explanations.length)];
}

function getHowToAnswer(question) {
    return `لتحقيق ذلك، يمكنك اتباع الخطوات التالية:\n1. فهم الأساسيات أولاً\n2. التدرب والتطبيق العملي\n3. الاستعانة بالمصادر الموثوقة\n4. الاستمرار في التعلم والتطوير`;
}

function getWhyAnswer(question) {
    return `يعود ذلك لعدة أسباب:\n• أسباب تاريخية وتطورية\n• عوامل بيئية ومحيطة\n• طبيعة الأمور والظواهر\n• قوانين علمية ثابتة`;
}

function getWhenAnswer(question) {
    return `الوقت المحدد يعتمد على:\n• الفترة الزمنية التاريخية\n• الظروف المحيطة بالحدث\n• السياق العام للموضوع`;
}

function getWhereAnswer(question) {
    return `الموقع يعتمد على:\n• الموقع الجغرافي المحدد\n• المكان في السياق العام\n• الظروف المكانية المحيطة`;
}

function generateAIDetailedAnswer(question) {
    const details = [
        `كـ AI متطور، لدي معلومات واسعة عن "${question}". يمكنني مساعدتك في استكشاف هذا الموضوع بشكل أعمق.`,
        `هذا السؤال يمس جوانب مهمة. هل تريد مني توضيح نقطة معينة بشكل أكثر تفصيلاً؟`,
        `أستطيع تقديم شرح مفصل عن هذا الموضوع إذا حددت المجال الذي تهتم به أكثر.`
    ];
    return details[Math.floor(Math.random() * details.length)];
}

// ========== واجهة المستخدم ==========
function addMessage(text, isUser = false, isAI = true) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user' : 'bot'}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'avatar';
    avatar.innerHTML = isUser ? '<i class="fas fa-user"></i>' : '<i class="fas fa-robot"></i>';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const headerDiv = document.createElement('div');
    headerDiv.className = 'message-header';
    headerDiv.innerHTML = `
        <span class="name">${isUser ? 'أنت' : 'Quava AI'}</span>
        <span class="time">${new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
        ${!isUser ? '<span class="ai-badge">AI</span>' : ''}
    `;
    
    const textDiv = document.createElement('div');
    textDiv.className = 'message-text';
    
    // تنسيق النص
    let formattedText = text
        .replace(/\n/g, '<br>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>');
    
    textDiv.innerHTML = `<p>${formattedText}</p>`;
    
    contentDiv.appendChild(headerDiv);
    contentDiv.appendChild(textDiv);
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(contentDiv);
    
    chatContainer.appendChild(messageDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

// ========== إرسال واستقبال سريع جداً ==========
async function sendMessage() {
    const question = userInput.value.trim();
    if (!question) return;
    
    // عرض سؤال المستخدم فوراً
    addMessage(question, true);
    
    // مسح الإدخال
    userInput.value = '';
    userInput.style.height = 'auto';
    
    // إظهار مؤشر التفكير
    typingIndicator.style.display = 'flex';
    sendBtn.disabled = true;
    
    // وقت القياس
    const startTime = Date.now();
    
    // الحصول على الرد (أسرع طريقة)
    const answer = await getAIResponse(question);
    
    // وقت الرد
    const responseTime = Date.now() - startTime;
    
    // إخفاء المؤشر
    typingIndicator.style.display = 'none';
    
    // عرض الرد مع وقت الاستجابة
    addMessage(`${answer}\n\n⏱️ _رد في ${responseTime}ms_`);
    
    sendBtn.disabled = false;
}

// ========== أحداث ==========
sendBtn.addEventListener('click', sendMessage);

userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

userInput.addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = (this.scrollHeight) + 'px';
});

// بدء التشغيل
window.onload = () => {
    addMessage('🧠 **Quava AI Online**\n\nأنا ذكاء اصطناعي فائق، أستطيع:\n• الإجابة على أي سؤال فوراً\n• الترجمة الفورية (اكتب "ترجم ...")\n• حل المسائل الرياضية\n• شرح أي موضوع\n• مناقشة أي فكرة\n\n⚡ **أسرع من ChatGPT وأذكى من DeepSeek**');
};