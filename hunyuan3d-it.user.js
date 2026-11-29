// ==UserScript==
// @name         Hunyuan 3D Translator (EN/IT)
// @namespace    https://github.com/amp-ita/hunyuan3d-it
// @version      1.3.20
// @description  Translates the 3d.hunyuan.tencent.com interface into English or Italian (built-in dictionary, Chrome's on-device translator as fallback). Alt+Shift+L switches language.
// @author       Ares9323
// @match        https://3d.hunyuan.tencent.com/*
// @run-at       document-idle
// @grant        none
// @homepageURL  https://github.com/amp-ita/hunyuan3d-it
// @updateURL    https://raw.githubusercontent.com/amp-ita/hunyuan3d-it/master/hunyuan3d-it.user.js
// @downloadURL  https://raw.githubusercontent.com/amp-ita/hunyuan3d-it/master/hunyuan3d-it.user.js
// ==/UserScript==

/* File generato da build_userscript.py: modifica dict.js / dict.en.js / content.js / style.css, non questo. */

(() => {
  const s = document.createElement("style");
  s.id = "hy-it-style";
  s.textContent = `/* Notifica delle scorciatoie (Alt+Shift+O / Alt+Shift+M) */
.hy-it-toast {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2147483647;
  padding: 8px 14px;
  border-radius: 8px;
  background: #222;
  color: #fff;
  font: 13px/1.4 system-ui, sans-serif;
  box-shadow: 0 4px 16px rgba(0, 0, 0, .3);
  pointer-events: none;
}

/* Il sito usa word-break: break-all (pensato per il cinese), che spezza le
   parole italiane a caso ("skinnin-g"). Si va a capo solo tra parole;
   una parola troppo lunga viene sillabata in italiano. */
:is(html[lang="it"], html[lang="en"]) * {
  word-break: normal !important;
  overflow-wrap: break-word !important;
}
:is(html[lang="it"], html[lang="en"]) .t-popup__content {
  hyphens: auto;
}

/* Etichette del menu laterale centrate */
:is(html[lang="it"], html[lang="en"]) a[href^="/studio/creation/"],
:is(html[lang="it"], html[lang="en"]) a[href^="/studio/creation/"] * {
  text-align: center !important;
  hyphens: manual !important;
}

/* Schede del selettore (es. "Text to texture"): vanno a capo invece di sovrapporsi */
:is(html[lang="it"], html[lang="en"]) .tab-selector .t-radio-button,
:is(html[lang="it"], html[lang="en"]) .tab-selector .t-radio-button__label {
  white-space: normal !important;
  text-align: center;
  line-height: 1.2;
  justify-content: center;
}

/* Etichette delle schede nella finestra multi-vista centrate */
:is(html[lang="it"], html[lang="en"]) [class*="gradient-dashed-box"] span[class*="text-[12px]"] {
  text-align: center;
}
`;
  (document.head || document.documentElement).appendChild(s);
})();

// Dizionario cinese -> italiano. Aggiungi pure voci qui.
// Le voci di 1 solo carattere vengono usate SOLO per corrispondenza esatta.
window.HY_DICT = {
  // --- Pipeline / menu laterale ---
  "概念设计": "Concept design",
  "几何生成": "Generazione geometria",
  "组件拆分": "Separazione componenti",
  "低模生成": "Low-poly",
  "UV展开": "UV unwrap",
  "纹理绘制": "Texturing",
  "绑骨蒙皮": "Rigging e skinning",
  "动画生成": "Animazione",
  "今日剩余生成次数：": "Generazioni rimaste oggi: ",
  "今日剩余生成次数": "Generazioni rimaste oggi",

  // --- Tooltip del menu laterale ---
  "通过文本/图片生成3D设计图，支持标准化Pose和风格化生成":
    "Genera concept 3D da testo o immagine, con posa standard o stile stilizzato",
  "快速生成丰富细节的高质量几何模型":
    "Genera rapidamente geometrie di alta qualità e ricche di dettagli",
  "对生成的3D模型自动拆分组件，支持组件合并和边界调整":
    "Separa automaticamente il modello in componenti; puoi unirli e regolarne i confini",
  "一键生成布线规整、符合专业美术标准的低模，面数随物体复杂度灵活可调，同时兼容高模或图像输入，输出形式覆盖三角面与四边面":
    "Low-poly con un clic, topologia pulita da standard professionale. Numero di facce regolabile in base alla complessità; accetta in ingresso high-poly o immagini; output a triangoli o quad",
  "低模拓扑：输入高模（AI高模、扫描资产等）进行智能拓扑，获得专业管线可用的低模":
    "Retopologia: carica un high-poly (da AI, scansioni…) e ottieni un low-poly pronto per pipeline professionali",
  "自动化生成高质量UV切线模型": "Genera automaticamente UV di alta qualità con seam",
  "通过文本/图片生成PBR质感纹理，支持文本和图片控制的纹理编辑/材质球编辑":
    "Genera texture PBR da testo o immagine; modifica texture e materiali guidata da testo o immagini",
  "对模型进行自动化骨骼蒙皮预测，并生成带骨骼蒙皮的3D模型。":
    "Crea automaticamente scheletro e skinning e genera il modello 3D riggato.",
  "道具类等非人形角色模型，不支持绑骨蒙皮。": "Oggetti e modelli non umanoidi non supportano il rigging.",
  "基于绑骨蒙皮模型，通过文本/视频或选择动作模版生成动画，只支持标准A/Tpose姿态人形角色驱动。":
    "Anima un modello riggato partendo da testo, video o un template di movimento. Solo personaggi umanoidi in A-pose/T-pose standard.",
  "道具类等非角色模型，不支持动画生成。": "Oggetti e modelli che non sono personaggi non possono essere animati.",

  // --- Pannelli ---
  "资产": "Asset",
  "图层": "Livelli",
  "属性": "Proprietà",
  "历史记录": "Cronologia",
  "批量操作": "Operazioni multiple",
  "下载": "Scarica",
  "本地模型": "Modello locale",
  "模型面数": "N. facce",
  "顶点数": "N. vertici",
  "地面网格": "Griglia pavimento",
  "已运行节点": "Nodi eseguiti",
  "无选择": "Nessuna selezione",
  "立即生成": "Genera ora",
  "选择模型": "Scegli modello",
  "指南": "Guida",

  // --- Concept / geometria ---
  "文生图": "Da testo",
  "图生多视图": "Da immagine",
  "标准化A-pose": "A-pose standard",
  "风格化": "Stilizzato",
  "如需对角色进行动作驱动，建议打开此开关": "Attivalo se vuoi poi animare il personaggio",
  "请输入想要生成的内容。建议以单主体为主。例如：一个战士英雄，手持战锤，蒸汽朋克风格":
    "Descrivi cosa generare (meglio un solo soggetto). Es.: un eroe guerriero con martello da guerra, stile steampunk",
  "或选择本地上传": "o carica dal PC",
  "上传单图": "Singola",
  "上传多视图": "Multi-vista",
  "3D生成": "Generazione 3D",

  // --- Low poly ---
  "低模拓扑": "Retopologia low-poly",
  "拓扑选择": "Tipo di topologia",
  "拓扑": "Topologia",
  "三角面": "Triangoli",
  "四边面": "Quad",
  "低": "Bassa",
  "中": "Media",
  "高": "Alta",

  // --- Texture ---
  "文生纹理": "Da testo",
  "图生纹理": "Da immagine",
  "神奇笔刷": "Pennello",
  "图片上传建议": "Consigli per le immagini",
  "重绘纹理": "Ridipingi texture",
  "生成材质Mask": "Genera mask materiali",

  // --- Rigging / requisiti modello ---
  "上传模型要求": "Requisiti del modello",
  "人形角色": "Personaggio umanoide",
  "姿态：标准 APose 或 TPose": "Posa: A-pose o T-pose standard",
  "模型：模型中不应包含骨骼，以及人体以外的组件(如武器、坐骑、翅膀等)，避免松散衣物、配饰及复杂发型":
    "Modello: niente scheletro né parti non umane (armi, cavalcature, ali…); evita vestiti larghi, accessori e capigliature complesse",
  "朝向：模型Y轴向上，Z轴向前（如图示意）": "Orientamento: asse Y in alto, Z in avanti (vedi figura)",
  "其他：模型不能包含动画数据（无动画K帧）": "Altro: nessun dato di animazione (niente keyframe)",
  "💡请确保上传的资产仅包含单个个体，且模型轴向对齐，几何结构无粘连或错误连接":
    "💡 L'asset deve contenere un solo soggetto, con assi allineati e geometria senza compenetrazioni o connessioni errate",
  "上传模型": "Carica modello",
  "选择角色": "Scegli personaggio",
  "动画模板": "Template animazioni",

  // --- Animazioni ---
  "回旋踢": "Calcio rotante",
  "左勾拳": "Gancio sinistro",
  "蓄力攻击": "Attacco caricato",
  "蓄力出拳": "Pugno caricato",
  "二连击打": "Doppio colpo",
  "后撤": "Indietreggia",
  "受击倒地": "Colpito e a terra",
  "受击": "Colpito",
  "落地": "Atterraggio",
  "沮丧": "Abbattuto",
  "刺拳": "Jab",
  "连续击打": "Raffica di colpi",
  "踢腿": "Calcio",
  "侧踢": "Calcio laterale",
  "打太极": "Tai chi",
  "后空翻": "Salto mortale indietro",
  "蹲姿转体": "Rotazione accovacciato",
  "走路": "Camminata",
  "待机": "Idle",
  "街舞": "Hip hop",
  "扭扭舞": "Twist",
  "左转弯": "Curva a sinistra",
  "右转弯": "Curva a destra",
  "慢跑": "Corsa leggera",
  "奔跑": "Corsa",
  "冲刺跑": "Scatto",
  "原地跳": "Salto sul posto",
  "滑铲": "Scivolata",
  "向前大跳": "Grande salto in avanti",
  "跨越": "Scavalcare",
  "恐吓": "Intimidire",
  "向前跌倒": "Caduta in avanti",
  "右转": "Gira a destra",
  "转身": "Voltarsi",
  "发送冲击波": "Onda d'urto",

  // --- Termini generici frequenti ---
  "生成中": "In generazione…",
  "排队中": "In coda…",
  "生成失败": "Generazione fallita",
  "生成成功": "Generazione completata",
  "重新生成": "Rigenera",
  "生成": "Genera",
  "取消": "Annulla",
  "确定": "OK",
  "确认": "Conferma",
  "删除": "Elimina",
  "重命名": "Rinomina",
  "导出": "Esporta",
  "导入": "Importa",
  "上传": "Carica",
  "上传图片": "Carica immagine",
  "设置": "Impostazioni",
  "登录": "Accedi",
  "退出登录": "Esci",
  "帮助": "Aiuto",
  "复制": "Copia",
  "分享": "Condividi",
  "收藏": "Preferiti",
  "全选": "Seleziona tutto",
  "重试": "Riprova",
  "预览": "Anteprima",
  "保存": "Salva",
  "关闭": "Chiudi",
  "返回": "Indietro",
  "完成": "Fatto",
  "白模": "Modello senza texture",
  "贴图": "Texture",
  "材质": "Materiale",
  "纹理": "Texture",
  "网格": "Mesh",
  "格式": "Formato",
  "提示词": "Prompt",
  "负向提示词": "Prompt negativo",
  "正面": "Fronte",
  "背面": "Retro",
  "左侧": "Sinistra",
  "右侧": "Destra",
  "左视图": "Vista sinistra",
  "右视图": "Vista destra",
  "前视图": "Vista frontale",
  "后视图": "Vista posteriore",
  "积分": "Crediti",
  "次": " volte",

  // --- Stati, upload e multi-vista ---
  "加载中...": "Caricamento...",
  "您未选择模型哦~": "Nessun modello selezionato",
  "请在右侧资产库中选择或上传模型": "Scegli o carica un modello dalla libreria a destra",
  "支持FBX, GLB, OBJ格式，布线规整，面数小于3万，组件数量小于100个":
    "Formati supportati: FBX, GLB, OBJ. Topologia pulita, meno di 30.000 facce, meno di 100 componenti",
  "图片检测中...": "Verifica dell'immagine...",
  "上传中...": "Caricamento...",
  "法线": "Normali",
  "智能展开UV": "Unwrap UV intelligente",
  "支持png/jpg/jpeg/webp格式，文件大小最大不超过10M，分辨率最低要求128*128，最高限制4096*4096":
    "Formati supportati: png/jpg/jpeg/webp. Dimensione massima 10 MB, risoluzione da 128*128 a 4096*4096",
  "敬请期待": "In arrivo",
  "添加多视图（Min2，Max8）": "Aggiungi viste (min 2, max 8)",
  "添加多视图": "Aggiungi viste",
  "3D角色模型预览": "Anteprima del personaggio 3D",
  "上传正图": "Vista frontale",
  "上传背图": "Vista posteriore",
  "上传左图": "Vista sinistra",
  "上传右图": "Vista destra",
  "上传顶图": "Vista dall'alto",
  "上传底图": "Vista dal basso",
  "上传左45°图": "Sinistra 45°",
  "上传右45°图": "Destra 45°",

  // --- Home, footer e creazione 3D ---
  "腾讯混元3D": "Tencent Hunyuan 3D",
  "所有内容均由AI生成仅供参考 请阅读并知悉": "Tutti i contenuti sono generati dall'IA e hanno valore puramente indicativo. Leggi e prendi atto",
  "《腾讯混元3D服务协议》": "《Condizioni di servizio di Tencent Hunyuan 3D》",
  "《腾讯混元3D隐私协议》": "《Informativa sulla privacy di Tencent Hunyuan 3D》",
  "3D创作": "Creazione 3D",
  "3D场景 · 全景图": "Scena 3D · Panorama",
  "生成完成，点击可查看结果": "Generazione completata, clicca per vedere il risultato",
  "3D场景 · 世界生成": "Scena 3D · Generazione del mondo",
  "3D场景 · 世界重建": "Scena 3D · Ricostruzione del mondo",
  "文生3D": "Testo in 3D",
  "图生3D": "Immagine in 3D",
  "请输入想要生成的内容。建议以单主体为主。例如：一只棕色的猫雕塑，尾巴卷曲，卡通风格":
    "Descrivi cosa vuoi generare. Meglio con un solo soggetto. Esempio: scultura di un gatto marrone con la coda arricciata, stile cartoon",
  "单张图片": "Immagine singola",
  "多张图片": "Più immagini",
  "支持png/jpg/jpeg/webp格式，图片大小最大不超过10M、分辨率最低要求128x128":
    "Formati supportati: png/jpg/jpeg/webp. Dimensione massima 10 MB, risoluzione minima 128x128",
  "图/文生3D": "Testo/immagine in 3D",
  "颈挂式耳机，漫步者，白色": "Cuffie con archetto da collo, Edifier, bianche",
  "使用帮助": "Guida all'uso",
  "意见反馈": "Feedback",

  // --- Texture: placeholder ed esempi ---
  "请描述纹理材质细节，如一个拥有金色长发、头戴红色蝴蝶结，身穿蓝金配色的连衣裙与银色护甲，搭配棕色腰带与长靴的动漫女性手办":
    "Descrivi i dettagli di texture e materiale. Esempio: una figure anime femminile con lunghi capelli biondi, fiocco rosso, abito blu e oro con armatura argentata, cintura marrone e stivali lunghi",
  "试试一下结构描述：": "Prova una descrizione strutturata:",
  "单主体": "Soggetto singolo",
  "动漫女性手办": "figure anime femminile",
  "纹理材质细节": "Dettagli di texture e materiale",
  "金色长发、头戴红色蝴蝶结，身穿蓝金配色的连衣裙与银色护甲，搭配棕色腰带与长靴":
    "lunghi capelli biondi, fiocco rosso, abito blu e oro con armatura argentata, cintura marrone e stivali lunghi",
  "效果示例：": "Esempio di risultato:",
  "材质球": "Materiale",
  "请先选择或上传模型": "Seleziona o carica prima un modello",
  "描述平面材质的文本，不包括几何或光照，描述图案设计，材质颜色，材质种类（如金属）。如：充满活力的柑橘元素启发的织物设计：以白色为基底，点缀着欢快的橙色水果图案，再搭配上质朴的绿色和灰色树叶，营造出清新、夏日般的视觉效果。":
    "Descrivi il materiale piatto senza geometria né illuminazione: disegno del motivo, colore e tipo di materiale (ad esempio metallo). Esempio: un tessuto ispirato agli agrumi, con base bianca, vivaci frutti arancioni e foglie verdi e grigie dal carattere rustico, per un effetto fresco e estivo.",
  "请描述材质特征": "Descrivi le caratteristiche del materiale",
  "模型UV岛数量不可大于150": "Il modello non può avere più di 150 isole UV",

  // --- Home: benvenuto, funzioni, galleria, note di versione ---
  "欢迎来到": "Benvenuto in",
  "登录后开启3D创作之旅": "Accedi per iniziare il tuo viaggio nella creazione 3D",
  "腾讯混元": "Tencent Hunyuan",
  "一键实现3D创意，开启专业设计新纪元": "Realizza le tue idee 3D con un clic e apri una nuova era del design professionale",
  "端到端几何+纹理生成，": "Generazione end-to-end di geometria e texture: ",
  "几何表面更整洁，纹理贴图更细腻": "superfici più pulite e texture più raffinate",
  "立即开始": "Inizia ora",
  "开始": "Inizia",
  "3D世界模型": "Modello di mondo 3D",
  "用文字或图片创建你的3D世界": "Crea il tuo mondo 3D da testo o immagini",
  "高模生成": "Generazione high-poly",
  "生成高精度模型": "Genera modelli ad alta precisione",
  "智能化分割模型组件": "Separazione intelligente dei componenti del modello",
  "美术级低模智能生成，兼容图片或高模输入": "Low-poly di qualità artistica generato in automatico; accetta immagini o high-poly in ingresso",
  "语义UV": "UV semantiche",
  "一键实现语义UV展开": "Unwrap UV semantico con un clic",
  "高质量PBR纹理生成": "Generazione di texture PBR di alta qualità",
  "基于指令或视频输入自动生成3D动画序列": "Genera automaticamente sequenze di animazione 3D da istruzioni o video",
  "灵感广场": "Galleria di ispirazioni",
  "全部节点": "Tutti i nodi",
  "全部": "Tutti",
  "角色": "Personaggi",
  "道具": "Oggetti di scena",
  "武器": "Armi",
  "生物": "Creature",
  "植物": "Piante",
  "载具": "Veicoli",
  "家居": "Arredamento",
  "建筑": "Architettura",
  "暂无相关案例": "Nessun esempio disponibile",
  "组件分割": "Segmentazione componenti",
  "一辆摩托车": "Una moto",
  "版本说明": "Note di versione",
  "v3.1版本": "Versione v3.1",
  "几何更精细，纹理颜色更还原，支持更多参考视图可控生成": "Geometria più dettagliata, colori delle texture più fedeli e generazione controllata con più viste di riferimento",
  "v3.0版本": "Versione v3.0",
  "36亿建模体素，复杂物体高精建模，大幅提升人物生成效果": "3,6 miliardi di voxel di modellazione: alta precisione sugli oggetti complessi e personaggi molto più riusciti",

  // --- Suggerimenti immagine e stato di generazione ---
  "背景简单（尽量纯色）": "Sfondo semplice (meglio a tinta unita)",
  "不包含文字": "Senza testo",
  "主体不要过小": "Il soggetto non deve essere troppo piccolo",
  "几何": "Geometria",
  "生成中，预计还需": "Generazione in corso, tempo stimato: ",
  "%d 秒": "%d secondi",
  "当前排队中，前方%d个任务": "In coda, attività davanti a te: %d",
  "将在大概%d 秒后开始": "Partenza tra circa %d secondi",
  "粉色蝴蝶结": "Fiocco rosa",
  "请至少上传两张标准视角图片，其中正视图为必须": "Carica almeno due immagini da viste standard; la vista frontale è obbligatoria",
  "请至少上传两张标准视角图片": "Carica almeno due immagini da viste standard",
  "重新上传": "Carica di nuovo",
  "模型生成中": "Generazione del modello in corso",

  // --- Viewer 3D: feedback, vista e luci ---
  "点赞": "Mi piace",
  "点踩": "Non mi piace",
  "自动旋转": "Rotazione automatica",
  "线框+白模": "Wireframe + modello senza texture",
  "反照率": "Albedo",
  "场景设置": "Impostazioni scena",
  "角度": "Angolo",
  "射灯色值": "Colore del faretto",
  "射灯强度": "Intensità del faretto",
  "弱": "Bassa",
  "强": "Alta",
  "平面光强度": "Intensità della luce piana",

  // --- Asset, riferimenti, note di versione v3.6 e segmentazione ---
  "资产删除后将无法恢复，确认删除吗？": "Una volta eliminato, l'asset non potrà essere recuperato. Confermi l'eliminazione?",
  "参考图": "Immagine di riferimento",
  "v3.6版本：": "Versione v3.6:",
  "几何表面更整洁，结构更清晰，材质贴图更高质": "Superfici geometriche più pulite, struttura più chiara e texture di qualità superiore",
  "几何表面更整洁，结构更清晰，材质贴图更高质量": "Superfici geometriche più pulite, struttura più chiara e texture di qualità superiore",
  "单主体人物、正面、全身": "Personaggio singolo, di fronte, a figura intera",
  "释放鼠标": "Rilascia il mouse",
  "模型分割": "Segmentazione modello",
  "预分割": "Pre-segmentazione",
  "模型面数不可大于3万": "Il modello non può avere più di 30.000 facce",
  "支持FBX, GLB, OBJ格式": "Formati supportati: FBX, GLB, OBJ",
  "支持.FBX, .GLB, .OBJ格式": "Formati supportati: .FBX, .GLB, .OBJ",

  // --- Topologia, A-pose e creazione da prompt ---
  "模型已拓扑": "Modello già retopologizzato",
  "低面数：": "Poche facce:",
  "中面数：": "Facce medie:",
  "高面数：": "Molte facce:",
  "v1.5版本-首个原生四边面拓扑模型，布线规整度进一步提升": "Versione v1.5: primo modello con topologia nativa a quad, con una pulizia dei bordi ancora migliore",
  "支持FBX, GLB, OBJ格式，面数小于10万": "Formati supportati: FBX, GLB, OBJ. Meno di 100.000 facce",
  "标准化A-pose（只针对角色）": "A-pose standard (solo per personaggi)",
  "对输入的prompt生成的全身人像转换为标准A-pose姿态（建议输入真人正面站立图像，四肢未遮挡，无附加物品（如手提包、武器装备、篮球、足球），头发不过肩，衣服合身，无宽松长袖、长裙、古装等）": "Converte in A-pose standard la figura intera generata dal prompt (consigliata una foto frontale di una persona in piedi, con gli arti liberi e senza oggetti aggiuntivi come borse, armi, palloni da basket o da calcio, capelli non oltre le spalle, vestiti aderenti, senza maniche lunghe larghe, gonne lunghe o abiti d'epoca)",
  "请输入提示词": "Inserisci il prompt",
  "骑士": "Cavaliere",
  "特征（可选）": "Caratteristiche (facoltativo)",
  "穿戴中世纪铠甲": "Indossa un'armatura medievale",
  "风格（可选）": "Stile (facoltativo)",
  "卡通": "Cartoon",
  "仅限人物角色，支持png/jpg/jpeg/webp格式，文件大小最大不超过10M，分辨率最低要求128*128，最高限制4096*4096": "Solo personaggi. Formati supportati: png/jpg/jpeg/webp. Dimensione massima 10 MB, risoluzione da 128*128 a 4096*4096",
  "上传图片需要包含正视图": "Le immagini caricate devono includere la vista frontale",
  "暂无图层信息": "Nessuna informazione sui livelli",
  "显示Mesh": "Mostra mesh",

  // --- Nuove voci (grafo livelli, immagine in low-poly v3.0, viewer) ---
  "加载失败": "Caricamento non riuscito",
  "图生低模": "Immagine in low-poly",
  "自适应面数": "Numero di facce adattivo",
  "支持.png, .jpg, .jpeg, .webp格式，文件大小最大不超过10M，分辨率最低要求128*128": "Formati supportati: .png, .jpg, .jpeg, .webp. Dimensione massima 10 MB, risoluzione minima 128*128",
  "请输入": "Inserisci un valore",
  "请上传图片": "Carica un'immagine",
  "图生低模 - V3.0": "Immagine in low-poly - V3.0",
  "勾选后将自动指定最优面数": "Se selezionato, il numero di facce ottimale viene scelto automaticamente",
  "指定面数": "Numero di facce personalizzato",
  "可输入100至60000的整数值，实际生成面数在目标值±20%范围内自适应调整。": "Puoi inserire un numero intero da 100 a 60000. Il numero di facce generato si adatta entro ±20% del valore indicato.",
  "v3.0版本-新一代低模模型，布线质量与细节保持进一步提升，支持精确面数控制": "Versione 3.0: modello low-poly di nuova generazione, con topologia e conservazione dei dettagli ancora migliori e controllo preciso del numero di facce",
  "v2.5版本-提升布线质量，细节保持能力更强，稳定性提升，支持精确面数控制": "Versione 2.5: topologia migliorata, maggiore conservazione dei dettagli, più stabilità e controllo preciso del numero di facce",
  "高质全能": "Alta qualità a tutto tondo",
  "精度更高": "Precisione maggiore",
  "可输入100至20000的整数值，实际生成面数在目标值±20%范围内自适应调整。": "Puoi inserire un numero intero da 100 a 20000. Il numero di facce generato si adatta entro ±20% del valore indicato.",
  "通过文本生成3D设计图": "Genera concept 3D da testo",
  "输入文本生成图片。建议以单主体为主。例如：一个战士英雄，手持战锤，蒸汽朋克风格": "Inserisci un testo per generare l'immagine. Meglio un solo soggetto. Esempio: un eroe guerriero con un martello da guerra, stile steampunk",
  "已选%d": "Selezionati %d",
  "无封面图": "Nessuna immagine di copertina",
  "缩放": "Scala",
  "X轴": "Asse X",
  "Y轴": "Asse Y",
  "Z轴": "Asse Z",

  // --- Nuove voci (segmentatore: pennelli, punti, divisione/unione, smussatura, componenti) ---
  "更高面数具有更多细节，如模型面数超过50万，不支持进行自动绑骨": "Più facce danno più dettagli. Oltre 500.000 facce il rigging automatico non è supportato",
  "涂抹": "Pittura",
  "通过选中/新增组件来决定笔刷的ID信息，然后按住Ctrl对其他组件进行涂抹，点击保存涂抹结果。": "Seleziona o aggiungi un componente per scegliere l'ID del pennello, poi tieni premuto Ctrl e dipingi sugli altri componenti. Fai clic su Salva per salvare il risultato.",
  "圆盘笔刷：": "Pennello a disco:",
  "在可见表面进行涂抹": "Dipinge sulla superficie visibile",
  "球形笔刷：": "Pennello sferico:",
  "具有体积的笔刷，可涂抹包含遮挡部分的Mesh": "Pennello volumetrico: dipinge la mesh anche nelle parti nascoste",
  "油漆桶：": "Secchiello:",
  "对已涂抹为封闭曲线的内部进行快速颜色填充": "Riempie rapidamente di colore l'interno di una curva chiusa già dipinta",
  "点击放大查看": "Fai clic per ingrandire",
  "下一步": "Avanti",
  "重分割": "Risegmenta",
  "编辑模式": "Modalità modifica",
  "选点": "Selezione punti",
  "拆分合并": "Dividi e unisci",
  "边缘平滑": "Smussatura bordi",
  "生成组件": "Genera componenti",
  "按住Ctrl激活笔刷，在模型上涂抹": "Tieni premuto Ctrl per attivare il pennello e dipingi sul modello",
  "涂抹设置": "Impostazioni pennello",
  "分离模式": "Modalità separazione",
  "Pre-Segments（结构预览）": "Pre-Segments (anteprima struttura)",
  "新增": "Aggiungi",
  "（快捷键A）": "(scorciatoia A)",
  "交互分割选点标注": "Punti per la segmentazione interattiva",
  "先通过选中/新增组件来确定选点ID，按住Ctrl可在模型上点击放置选点，进一步拆分或分割边界调整。": "Seleziona o aggiungi un componente per scegliere l'ID dei punti, poi tieni premuto Ctrl e fai clic sul modello per posizionarli: servono a dividere ulteriormente o a regolare i bordi della segmentazione.",
  "在模型表面点击，放置属于已有Part的点，可用于边界调整": "Fai clic sulla superficie del modello per posizionare punti di una parte esistente, utili a regolarne i bordi",
  "按A新增Part，在想要拆分的区域选点，可进行进一步拆分": "Premi A per aggiungere una parte e posiziona i punti nell'area che vuoi separare",
  "Ctrl+Z撤销，或点击已有选点删除": "Ctrl+Z per annullare, oppure fai clic su un punto esistente per eliminarlo",
  "上一步": "Indietro",
  "交互分割": "Segmentazione interattiva",
  "完成选点标注后，点击底部工具栏的「交互分割」按钮提交分割任务。": "Dopo aver posizionato i punti, fai clic su “Segmentazione interattiva” nella barra in basso per avviare la segmentazione.",
  "控制点同步后端，进度加载完成后，分割结果自动载入画布": "I punti di controllo vengono inviati al server e, a elaborazione completata, il risultato della segmentazione si carica da solo nell'area di lavoro",
  "可反复迭代：调整选点 → 重新分割": "Puoi ripetere quante volte vuoi: regola i punti → segmenta di nuovo",
  "可对分割结果进行快速合并，或将连通域从分割的Part中拆分出来。同一个Part内部可能由多块几何上未相连的面片组成，每一块就是一个连通域。": "Puoi unire rapidamente i risultati della segmentazione o separare una regione connessa dalla sua parte. Una parte può essere formata da più gruppi di facce non collegati tra loro: ognuno di questi gruppi è una regione connessa.",
  "连通域模式：": "Modalità regione connessa:",
  "点击只选中点击处的一块连通域": "Il clic seleziona solo la regione connessa sotto il cursore",
  "Part模式：": "Modalità parte:",
  "点击任意面，选中该Part的全部连通域": "Fai clic su una faccia qualsiasi per selezionare tutte le regioni connesse di quella parte",
  "合并": "Unisci",
  "拆分": "Dividi",
  "仅显示选中的 Parts": "Mostra solo le parti selezionate",
  "连通域": "Regione connessa",
  "拆分：": "Dividi:",
  "选中若干连通域后，可将它单独从对应的Part中拆出来": "Dopo aver selezionato alcune regioni connesse, puoi separarle dalla parte a cui appartengono",
  "合并：": "Unisci:",
  "将选中的多个Part/连通域合并": "Unisce le parti o le regioni connesse selezionate",
  "依据原有的分割边缘，拟合出平滑的分割曲线，并将Face沿曲线切割，获得光滑的分割边缘（注：平滑后会改变原有Mesh的拓扑）。": "Partendo dai bordi di segmentazione esistenti, calcola una curva di taglio smussata e taglia le facce lungo di essa per ottenere bordi lisci (nota: la smussatura modifica la topologia della mesh originale).",
  "边缘平滑前": "Prima della smussatura",
  "边缘平滑后": "Dopo la smussatura",
  "点击「生成组件」按钮，可以将分割的部件全部进行补全，得到水密完整的单个组件。": "Fai clic su “Genera componenti” per completare tutte le parti segmentate e ottenere componenti singoli, chiusi (watertight) e completi.",
  "分割结果": "Risultato della segmentazione",
  "组件生成结果": "Componenti generati",
  "历史记录回退": "Ripristino dalla cronologia",
  "若操作效果不符合预期，可随时回退至指定的历史节点。": "Se il risultato non è quello atteso, puoi tornare in qualsiasi momento a un punto della cronologia.",
  "开始使用": "Inizia",
  "回退": "Ripristina",
  "在展示模式下点击「预览」或「回退」将自动进入编辑模式": "In modalità visualizzazione, fare clic su “Anteprima” o “Ripristina” attiva automaticamente la modalità modifica",
  "分步指引": "Guida passo passo",
  "使用文档": "Documentazione",
  "快捷键": "Scorciatoie da tastiera",
  "Ctrl（按住）进入选点/笔刷模式": "Ctrl (tenuto premuto): modalità punti/pennello",
  "Ctrl+Z 撤销上一步操作": "Ctrl+Z: annulla l'ultima operazione",
  "A键 新增一个Part标签": "A: aggiungi una nuova parte",
  "双击模型聚焦到对应Part": "Doppio clic sul modello: centra la vista sulla parte",
  "双击空白回到全局视图": "Doppio clic su un'area vuota: torna alla vista generale",
  "请生成组件后切换": "Genera i componenti prima di cambiare vista",
  "自动识别模型的几何形状并进行预测，将其割成数个组件。支持多次点击「分割」，尝试不同的分割效果。": "Riconosce automaticamente la geometria del modello e la divide in più componenti. Puoi fare clic su “Segmenta” più volte per provare risultati diversi.",
  "模型初始输入": "Modello iniziale",
  "模型预分割后": "Modello dopo la pre-segmentazione",
  "圆盘笔刷": "Pennello a disco",
  "球形笔刷": "Pennello sferico",
  "油漆桶": "Secchiello",
  "清空": "Svuota",
  "重做": "Ripeti",
  "撤销": "Annulla",
  "按住Ctrl激活选点，在模型上选点": "Tieni premuto Ctrl per attivare la selezione e fai clic sul modello per posizionare i punti",
  "按住 Ctrl 可临时切换为 连通域 模式": "Tieni premuto Ctrl per passare temporaneamente alla modalità regione connessa",
  "按住 Ctrl 可临时切换为 Part 模式": "Tieni premuto Ctrl per passare temporaneamente alla modalità parte",
  "点击隐藏": "Fai clic per nascondere",
  "点击显示": "Fai clic per mostrare",
  "笔刷已激活": "Pennello attivo",

  // --- Modello di mondo (World 2.1): generazione di scene, panorami, guide ---
  "腾讯混元3D·世界模型": "Tencent Hunyuan 3D · Modello di mondo",
  "世界生成": "Generazione del mondo",
  "360°全景图": "Panorama a 360°",
  "请描述你想要的3D场景...": "Descrivi la scena 3D che vuoi...",
  "文生场景": "Testo in scena",
  "图生场景": "Immagine in scena",
  "Prompt指引": "Guida al prompt",
  "随机": "Casuale",
  "点击或拖拽图片至此处上传": "Fai clic o trascina qui un'immagine per caricarla",
  "上传指引": "Guida al caricamento",
  "全景图生": "Da panorama",
  "World2.1模型": "Modello World 2.1",
  "退出后可随时在「世界模型-创作」中查看哦": "Dopo l'uscita puoi ritrovarlo in qualsiasi momento in “Modello di mondo - Creazioni”",
  "试试以下结构描述": "Prova a descrivere con questa struttura",
  "场景类别": "Tipo di scena",
  "沙漠、海面、房间等": "Deserto, mare, stanza, ecc.",
  "场景特征": "Caratteristiche della scena",
  "物体、天空等视觉描述": "Descrizione visiva di oggetti, cielo, ecc.",
  "卡通/写实/油画风格等": "Stile cartoon, realistico, pittura a olio, ecc.",
  "例如": "Per esempio",
  "天门中断楚江开全景，碧绿江水在宏大峡谷间东流回旋，青山对峙呈现壮丽景观。真实风格，丰富光影，8K分辨率。": "Panorama della gola di Tianmen dove si apre il fiume Chu: acque verde smeraldo scorrono verso est e si avvolgono in un'immensa gola, tra montagne verdi che si fronteggiano in un paesaggio maestoso. Stile realistico, luci e ombre ricche, risoluzione 8K.",
  "高质示例": "Esempi di buona qualità",
  "分辨率不小于512*512": "Risoluzione di almeno 512×512",
  "不包含人物，动物特写，尽可能少包含人物": "Niente persone né primi piani di animali; il meno persone possibile",
  "避免输入画质差（模糊，过曝，带有水印）的图片": "Evita immagini di bassa qualità (sfocate, sovraesposte, con filigrana)",
  "非真实世界拍摄图像较佳": "Meglio immagini non fotografate nel mondo reale",
  "低质示例": "Esempi di bassa qualità",
  "物体为主体": "Soggetto principale è un oggetto",
  "存在水印或边框": "Con filigrana o bordi",
  "存在人物": "Con persone",
  "场景内容嘈杂": "Scena confusa",
  "开阔生态园林，画面中央是一条蜿蜒向远方延伸的清澈河流，形成强烈的视觉引导线，前景是长满鲜花和绿草的平坦河岸，中景是河流两侧排列整齐的盛开樱花树，远景是蓝天白云和柔和的阳光，光线明亮，树木在草地上有清晰的投影，高质量3D渲染，皮克斯卡通风格，干净的材质，色彩明快鲜艳。": "Ampio parco naturale: al centro un fiume limpido serpeggia verso l'orizzonte creando una forte linea guida visiva; in primo piano una riva piana coperta di fiori ed erba verde, a metà distanza file ordinate di ciliegi in fiore lungo le sponde, sullo sfondo cielo azzurro, nuvole bianche e una luce solare morbida. Illuminazione brillante, ombre nette degli alberi sull'erba, render 3D di alta qualità, stile cartoon alla Pixar, materiali puliti, colori vivaci e luminosi.",
  "点击或拖拽全景图至此处上传": "Fai clic o trascina qui un panorama per caricarlo",
  "世界生成功能升级，几何结构更准确，场景视觉质量更高，支持全景图生成场景。": "La generazione del mondo è stata aggiornata: geometria più precisa, qualità visiva della scena più alta e generazione di scene da panorama.",
  "图片格式支持 JPG/JPEG/PNG/WEBP，文件大小不超过50M": "Formati supportati: JPG/JPEG/PNG/WEBP, dimensione massima 50 MB",
  "图片宽高比为 2:1，分辨率最低要求1920*960，最高限制7680*3840": "Proporzioni 2:1, risoluzione minima 1920×960, massima 7680×3840",
  "不包含人物、动物特写，避免画面出现人物": "Niente persone né primi piani di animali; evita persone nell'immagine",
  "请勿使用纯纹理图、纯色图": "Non usare immagini di sola texture o a tinta unita",
  "避免使用天空、星空等画面占比较大图片": "Evita immagini in cui cielo o cielo stellato occupano gran parte dell'inquadratura",
  "避免输入画质差（模糊，过曝，带有水印等）的图片": "Evita immagini di bassa qualità (sfocate, sovraesposte, con filigrana, ecc.)",
  "纯纹理或纯色图": "Sola texture o tinta unita",
  "天空或星空占比大": "Troppo cielo o cielo stellato",
  "俯视或仰视视角": "Inquadratura dall'alto o dal basso",
  "图片格式支持 JPG、JPEG、PNG、WEBP，分辦率最低要求512*512，文件大小不超过10M": "Formati supportati: JPG, JPEG, PNG, WEBP. Risoluzione minima 512×512, dimensione massima 10 MB",
  "创作资产": "Crea asset",
  "预计还需": "Tempo stimato rimanente",
  "%d 分钟": "%d minuti",
  "方向控制": "Movimento",
  "冲刺 / 加速": "Scatto / Accelera",
  "抬升 / 跳跃": "Sali / Salta",
  "环顾四周": "Guardati intorno",
  "特殊动作": "Azione speciale",
  "视角翻转": "Inverti visuale",
  "水平": "Orizzontale",
  "垂直": "Verticale",
  "选择切换角色模式添加个性化角色": "Passa alla modalità personaggio per aggiungere un personaggio personalizzato",
  "知道了": "Ho capito",
  "显示与相机参数": "Visualizzazione e parametri della camera",
  "渲染画质": "Qualità di rendering",
  "高清": "Alta qualità",
  "流畅": "Fluida",
  "移动速度": "Velocità di movimento",
  "拖拽速度": "Velocità di trascinamento",
  "回到原点": "Torna all'origine",
  "导演模式": "Schermo intero",
  "场景模式选择": "Modalità scena",
  "自由": "Libera",
  "潮酷少女": "Ragazza alla moda",
  "未来战士": "Guerriero del futuro",
  "龙虾鹅宝": "Pinguino aragosta",
  "可爱熊猫": "Panda tenero",
  "灵动企鹅": "Pinguino vivace",
  "星际机器人": "Robot interstellare",
  "深海精灵": "Spirito degli abissi",
  "蓝羽飞鹦": "Pappagallo dalle piume blu",
  "暖棕萌猫": "Gattino marrone",
  "联系我们": "Contattaci",
  "欢迎联系我们，留下您的宝贵建议！": "Contattaci e lasciaci i tuoi preziosi suggerimenti!",
  "文字描述": "Descrizione testuale",
  "请写下更多反馈内容": "Scrivi qui il tuo feedback",
  "图片": "Immagine",
  "提交": "Invia",
  "角色设置参数": "Parametri del personaggio",
  "角色大小": "Dimensione del personaggio",
  "角色阴影": "Ombra del personaggio",
  "衰减距离": "Distanza di attenuazione",
  "最大深度": "Profondità massima",
  "暗度": "Intensità dell'ombra",
  "角色灯光调节": "Luci del personaggio",
  "IBL强度": "Intensità IBL",
  "环境光": "Luce ambientale",
  "返回画廊模式": "Torna alla galleria",
  "视场角FOV": "Campo visivo (FOV)",
  "展开": "Espandi",
  "收起": "Comprimi",
  "使用WASD键移动": "Usa i tasti WASD per muoverti",
  "单击并拖拽鼠标环顾四周": "Clicca e trascina col mouse per guardarti intorno",
  "生成中，请稍候": "Generazione in corso, attendi",
  "图片加载中": "Caricamento immagine",
  "模型生成": "Generazione modello",
  "暂无模型": "Nessun modello",
  "从右侧资产列表选择，或上传本地模型": "Scegli dall'elenco degli asset a destra o carica un modello locale",
  "输入高模（AI高模、扫描资产等）进行智能拓扑，一键生成布线规整、符合专业美术标准的低模，面数可灵活调节，支持三角面与四边面输出": "Fornisci un modello high-poly (high-poly generati con AI, asset scansionati, ecc.) per la retopologia intelligente: con un clic ottieni un low-poly con topologia pulita e conforme agli standard artistici professionali, numero di facce regolabile e output a triangoli o quad",
  "支持高模生成与图生低模，从文本或图片直接得到 3D 模型": "Generazione high-poly e immagine in low-poly: ottieni un modello 3D direttamente da testo o immagine",
  "高模生成：快速生成丰富细节的高模，支持端到端几何+纹理生成": "Generazione high-poly: crea rapidamente modelli high-poly ricchi di dettagli, con generazione end-to-end di geometria e texture",
  "图生低模：输入图片，直接生成符合美术规范的低模，方便快捷": "Immagine in low-poly: da un'immagine genera direttamente un low-poly conforme agli standard artistici, in modo semplice e veloce",
  "通过单图/多图生成PBR质感纹理模型": "Genera modelli con texture PBR da una o più immagini",
  "纹理贴图分辨率": "Risoluzione delle texture",
  "去光处理": "Rimozione dell'illuminazione",
  "无缝贴图": "Texture senza cuciture",
  "减少原生贴图的光照影响，保留表面肌理，更符合PBR美术标准": "Riduce l'illuminazione impressa nelle texture originali mantenendo la grana delle superfici, più aderente agli standard artistici PBR",
  "贴图更统一，纹理无接缝": "Texture più uniformi e senza cuciture",
  "图片数量": "Numero di immagini",
  "一键转3D": "Converti in 3D con un clic",
  "请输入想要生成的内容，建议聚焦单一主体。例如：一只尾巴卷曲的棕色猫咪雕塑，卡通风格": "Descrivi cosa vuoi generare. Meglio con un solo soggetto. Esempio: scultura di un gatto marrone con la coda arricciata, stile cartoon",
  "纹理风格": "Stile texture",
  "通用": "Generico",
  "石雕": "Scultura in pietra",
  "青花瓷": "Porcellana bianca e blu",
  "中国风": "Stile cinese",
  "赛博朋克": "Cyberpunk",
  "开启": "Attiva",
  "模型版本": "Versione modello",
  "该模型版本已下线，不支持重新生成": "Questa versione del modello non è più disponibile e non può essere rigenerata",
  "效果不理想": "Risultato insoddisfacente",
  "开启后在几何生成后自动绘制纹理，直接输出带纹理的高模；关闭则仅生成几何白模": "Se attivo, dopo la geometria vengono applicate automaticamente le texture e si ottiene subito il modello high-poly con texture; se disattivo si genera solo la geometria senza texture",
  "预计剩余%d秒": "Circa %d secondi rimanenti",
  "预计剩余%d分%d秒": "Circa %d min %d s rimanenti",
  "抱歉，您提交的任务过多，请稍后再试": "Spiacenti, hai inviato troppe attività. Riprova più tardi"
};

// Dictionary Chinese -> English. Keys must match dict.js; add entries to both.
// Single-character entries are used for exact matches ONLY.
window.HY_DICT_EN = {
  // --- Pipeline / side menu ---
  "概念设计": "Concept design",
  "几何生成": "Geometry generation",
  "组件拆分": "Component split",
  "低模生成": "Low-poly",
  "UV展开": "UV unwrap",
  "纹理绘制": "Texturing",
  "绑骨蒙皮": "Rigging & skinning",
  "动画生成": "Animation",
  "今日剩余生成次数：": "Generations left today: ",
  "今日剩余生成次数": "Generations left today",

  // --- Side menu tooltips ---
  "通过文本/图片生成3D设计图，支持标准化Pose和风格化生成":
    "Generate 3D concept art from text or an image, with a standard pose or a stylized look",
  "快速生成丰富细节的高质量几何模型":
    "Quickly generate high-quality, highly detailed geometry",
  "对生成的3D模型自动拆分组件，支持组件合并和边界调整":
    "Automatically split the model into components; you can merge them and adjust their boundaries",
  "一键生成布线规整、符合专业美术标准的低模，面数随物体复杂度灵活可调，同时兼容高模或图像输入，输出形式覆盖三角面与四边面":
    "One-click low-poly with clean topology to professional standards. Face count adjusts to object complexity; accepts high-poly or image input; outputs triangles or quads",
  "低模拓扑：输入高模（AI高模、扫描资产等）进行智能拓扑，获得专业管线可用的低模":
    "Retopology: feed in a high-poly (AI-generated, scans, etc.) and get a low-poly ready for professional pipelines",
  "自动化生成高质量UV切线模型": "Automatically generate high-quality UVs with seams",
  "通过文本/图片生成PBR质感纹理，支持文本和图片控制的纹理编辑/材质球编辑":
    "Generate PBR textures from text or an image; edit textures and materials guided by text or images",
  "对模型进行自动化骨骼蒙皮预测，并生成带骨骼蒙皮的3D模型。":
    "Automatically predict the skeleton and skinning and generate a rigged 3D model.",
  "道具类等非人形角色模型，不支持绑骨蒙皮。": "Props and other non-humanoid models do not support rigging.",
  "基于绑骨蒙皮模型，通过文本/视频或选择动作模版生成动画，只支持标准A/Tpose姿态人形角色驱动。":
    "Animate a rigged model from text, video or a motion template. Only humanoid characters in a standard A-pose/T-pose are supported.",
  "道具类等非角色模型，不支持动画生成。": "Props and other non-character models cannot be animated.",

  // --- Panels ---
  "资产": "Assets",
  "图层": "Layers",
  "属性": "Properties",
  "历史记录": "History",
  "批量操作": "Batch actions",
  "下载": "Download",
  "本地模型": "Local model",
  "模型面数": "Face count",
  "顶点数": "Vertex count",
  "地面网格": "Ground grid",
  "已运行节点": "Nodes run",
  "无选择": "No selection",
  "立即生成": "Generate now",
  "选择模型": "Select model",
  "指南": "Guide",

  // --- Concept / geometry ---
  "文生图": "Text to image",
  "图生多视图": "Image to multi-view",
  "标准化A-pose": "Standard A-pose",
  "风格化": "Stylized",
  "如需对角色进行动作驱动，建议打开此开关": "Turn this on if you plan to animate the character",
  "请输入想要生成的内容。建议以单主体为主。例如：一个战士英雄，手持战锤，蒸汽朋克风格":
    "Describe what to generate (a single subject works best). E.g.: a warrior hero holding a war hammer, steampunk style",
  "或选择本地上传": "or upload from your computer",
  "上传单图": "Single image",
  "上传多视图": "Multi-view",
  "3D生成": "3D generation",

  // --- Low poly ---
  "低模拓扑": "Low-poly retopology",
  "拓扑选择": "Topology type",
  "拓扑": "Topology",
  "三角面": "Triangles",
  "四边面": "Quads",
  "低": "Low",
  "中": "Medium",
  "高": "High",

  // --- Texture ---
  "文生纹理": "Text to texture",
  "图生纹理": "Image to texture",
  "神奇笔刷": "Magic brush",
  "图片上传建议": "Image upload tips",
  "重绘纹理": "Repaint texture",
  "生成材质Mask": "Generate material mask",

  // --- Rigging / model requirements ---
  "上传模型要求": "Model requirements",
  "人形角色": "Humanoid character",
  "姿态：标准 APose 或 TPose": "Pose: standard A-pose or T-pose",
  "模型：模型中不应包含骨骼，以及人体以外的组件(如武器、坐骑、翅膀等)，避免松散衣物、配饰及复杂发型":
    "Model: no skeleton and no non-human parts (weapons, mounts, wings, etc.); avoid loose clothing, accessories and complex hairstyles",
  "朝向：模型Y轴向上，Z轴向前（如图示意）": "Orientation: Y axis up, Z axis forward (see figure)",
  "其他：模型不能包含动画数据（无动画K帧）": "Other: no animation data (no animation keyframes)",
  "💡请确保上传的资产仅包含单个个体，且模型轴向对齐，几何结构无粘连或错误连接":
    "💡 Make sure the asset contains a single subject, with aligned axes and geometry free of merged or wrongly connected parts",
  "上传模型": "Upload model",
  "选择角色": "Select character",
  "动画模板": "Animation templates",

  // --- Animations ---
  "回旋踢": "Roundhouse kick",
  "左勾拳": "Left hook",
  "蓄力攻击": "Charged attack",
  "蓄力出拳": "Charged punch",
  "二连击打": "Double strike",
  "后撤": "Step back",
  "受击倒地": "Hit and knocked down",
  "受击": "Hit reaction",
  "落地": "Landing",
  "沮丧": "Dejected",
  "刺拳": "Jab",
  "连续击打": "Strike combo",
  "踢腿": "Kick",
  "侧踢": "Side kick",
  "打太极": "Tai chi",
  "后空翻": "Backflip",
  "蹲姿转体": "Crouch spin",
  "走路": "Walk",
  "待机": "Idle",
  "街舞": "Hip hop",
  "扭扭舞": "Twist dance",
  "左转弯": "Turn left",
  "右转弯": "Turn right",
  "慢跑": "Jog",
  "奔跑": "Run",
  "冲刺跑": "Sprint",
  "原地跳": "Jump in place",
  "滑铲": "Slide tackle",
  "向前大跳": "Long jump forward",
  "跨越": "Vault",
  "恐吓": "Intimidate",
  "向前跌倒": "Fall forward",
  "右转": "Turn right",
  "转身": "Turn around",
  "发送冲击波": "Shockwave",

  // --- Common terms ---
  "生成中": "Generating…",
  "排队中": "Queued…",
  "生成失败": "Generation failed",
  "生成成功": "Generation complete",
  "重新生成": "Regenerate",
  "生成": "Generate",
  "取消": "Cancel",
  "确定": "OK",
  "确认": "Confirm",
  "删除": "Delete",
  "重命名": "Rename",
  "导出": "Export",
  "导入": "Import",
  "上传": "Upload",
  "上传图片": "Upload image",
  "设置": "Settings",
  "登录": "Log in",
  "退出登录": "Log out",
  "帮助": "Help",
  "复制": "Copy",
  "分享": "Share",
  "收藏": "Favorites",
  "全选": "Select all",
  "重试": "Retry",
  "预览": "Preview",
  "保存": "Save",
  "关闭": "Close",
  "返回": "Back",
  "完成": "Done",
  "白模": "Untextured model",
  "贴图": "Texture",
  "材质": "Material",
  "纹理": "Texture",
  "网格": "Mesh",
  "格式": "Format",
  "提示词": "Prompt",
  "负向提示词": "Negative prompt",
  "正面": "Front",
  "背面": "Back",
  "左侧": "Left",
  "右侧": "Right",
  "左视图": "Left view",
  "右视图": "Right view",
  "前视图": "Front view",
  "后视图": "Back view",
  "积分": "Credits",
  "次": " times",

  // --- States, upload and multi-view ---
  "加载中...": "Loading...",
  "您未选择模型哦~": "No model selected",
  "请在右侧资产库中选择或上传模型": "Select or upload a model from the asset library on the right",
  "支持FBX, GLB, OBJ格式，布线规整，面数小于3万，组件数量小于100个":
    "Supported formats: FBX, GLB, OBJ. Clean topology, under 30,000 faces, under 100 components",
  "图片检测中...": "Checking image...",
  "上传中...": "Uploading...",
  "法线": "Normals",
  "智能展开UV": "Smart UV unwrap",
  "支持png/jpg/jpeg/webp格式，文件大小最大不超过10M，分辨率最低要求128*128，最高限制4096*4096":
    "Supported formats: png/jpg/jpeg/webp. Max file size 10 MB, resolution from 128*128 to 4096*4096",
  "敬请期待": "Coming soon",
  "添加多视图（Min2，Max8）": "Add views (min 2, max 8)",
  "添加多视图": "Add views",
  "3D角色模型预览": "3D character preview",
  "上传正图": "Front view",
  "上传背图": "Back view",
  "上传左图": "Left view",
  "上传右图": "Right view",
  "上传顶图": "Top view",
  "上传底图": "Bottom view",
  "上传左45°图": "Left 45°",
  "上传右45°图": "Right 45°",

  // --- Home, footer and 3D creation ---
  "腾讯混元3D": "Tencent Hunyuan 3D",
  "所有内容均由AI生成仅供参考 请阅读并知悉": "All content is AI-generated and for reference only. Please read and acknowledge",
  "《腾讯混元3D服务协议》": "《Tencent Hunyuan 3D Terms of Service》",
  "《腾讯混元3D隐私协议》": "《Tencent Hunyuan 3D Privacy Policy》",
  "3D创作": "3D creation",
  "3D场景 · 全景图": "3D scene · Panorama",
  "生成完成，点击可查看结果": "Generation complete, click to view the result",
  "3D场景 · 世界生成": "3D scene · World generation",
  "3D场景 · 世界重建": "3D scene · World reconstruction",
  "文生3D": "Text to 3D",
  "图生3D": "Image to 3D",
  "请输入想要生成的内容。建议以单主体为主。例如：一只棕色的猫雕塑，尾巴卷曲，卡通风格":
    "Describe what you want to generate. A single main subject works best. Example: a brown cat sculpture with a curled tail, cartoon style",
  "单张图片": "Single image",
  "多张图片": "Multiple images",
  "支持png/jpg/jpeg/webp格式，图片大小最大不超过10M、分辨率最低要求128x128":
    "Supported formats: png/jpg/jpeg/webp. Max size 10 MB, minimum resolution 128x128",
  "图/文生3D": "Text/image to 3D",
  "颈挂式耳机，漫步者，白色": "Neckband headphones, Edifier, white",
  "使用帮助": "Help",
  "意见反馈": "Feedback",

  // --- Texture: placeholder and examples ---
  "请描述纹理材质细节，如一个拥有金色长发、头戴红色蝴蝶结，身穿蓝金配色的连衣裙与银色护甲，搭配棕色腰带与长靴的动漫女性手办":
    "Describe the texture and material details. Example: an anime female figure with long blonde hair, a red bow, a blue and gold dress with silver armor, a brown belt and long boots",
  "试试一下结构描述：": "Try a structured description:",
  "单主体": "Single subject",
  "动漫女性手办": "anime female figure",
  "纹理材质细节": "Texture and material details",
  "金色长发、头戴红色蝴蝶结，身穿蓝金配色的连衣裙与银色护甲，搭配棕色腰带与长靴":
    "long blonde hair, a red bow, a blue and gold dress with silver armor, a brown belt and long boots",
  "效果示例：": "Example result:",
  "材质球": "Material",
  "请先选择或上传模型": "Select or upload a model first",
  "描述平面材质的文本，不包括几何或光照，描述图案设计，材质颜色，材质种类（如金属）。如：充满活力的柑橘元素启发的织物设计：以白色为基底，点缀着欢快的橙色水果图案，再搭配上质朴的绿色和灰色树叶，营造出清新、夏日般的视觉效果。":
    "Describe a flat material without geometry or lighting: pattern design, material color and material type (e.g. metal). Example: a fabric design inspired by citrus, with a white base, cheerful orange fruit motifs and rustic green and gray leaves, for a fresh, summery look.",
  "请描述材质特征": "Describe the material features",
  "模型UV岛数量不可大于150": "The model cannot have more than 150 UV islands",

  // --- Home: welcome, features, gallery, release notes ---
  "欢迎来到": "Welcome to",
  "登录后开启3D创作之旅": "Log in to start your 3D creation journey",
  "腾讯混元": "Tencent Hunyuan",
  "一键实现3D创意，开启专业设计新纪元": "Turn your 3D ideas into reality with one click and enter a new era of professional design",
  "端到端几何+纹理生成，": "End-to-end geometry and texture generation: ",
  "几何表面更整洁，纹理贴图更细腻": "cleaner surfaces and finer texture maps",
  "立即开始": "Get started",
  "开始": "Start",
  "3D世界模型": "3D world model",
  "用文字或图片创建你的3D世界": "Create your 3D world from text or images",
  "高模生成": "High-poly generation",
  "生成高精度模型": "Generate high-precision models",
  "智能化分割模型组件": "Intelligently split model components",
  "美术级低模智能生成，兼容图片或高模输入": "Art-grade low-poly generated automatically; accepts image or high-poly input",
  "语义UV": "Semantic UV",
  "一键实现语义UV展开": "One-click semantic UV unwrapping",
  "高质量PBR纹理生成": "High-quality PBR texture generation",
  "基于指令或视频输入自动生成3D动画序列": "Automatically generate 3D animation sequences from instructions or video",
  "灵感广场": "Inspiration gallery",
  "全部节点": "All nodes",
  "全部": "All",
  "角色": "Characters",
  "道具": "Props",
  "武器": "Weapons",
  "生物": "Creatures",
  "植物": "Plants",
  "载具": "Vehicles",
  "家居": "Furniture",
  "建筑": "Architecture",
  "暂无相关案例": "No examples yet",
  "组件分割": "Component segmentation",
  "一辆摩托车": "A motorcycle",
  "版本说明": "Release notes",
  "v3.1版本": "Version v3.1",
  "几何更精细，纹理颜色更还原，支持更多参考视图可控生成": "Finer geometry, more faithful texture colors, and controllable generation with more reference views",
  "v3.0版本": "Version v3.0",
  "36亿建模体素，复杂物体高精建模，大幅提升人物生成效果": "3.6 billion modeling voxels: high-precision modeling of complex objects and much better character results",

  // --- Image tips and generation status ---
  "背景简单（尽量纯色）": "Simple background (preferably solid color)",
  "不包含文字": "No text",
  "主体不要过小": "The subject should not be too small",
  "几何": "Geometry",
  "生成中，预计还需": "Generating, estimated time left: ",
  "%d 秒": "%d seconds",
  "当前排队中，前方%d个任务": "In queue, tasks ahead of you: %d",
  "将在大概%d 秒后开始": "Starting in about %d seconds",
  "粉色蝴蝶结": "Pink bow",
  "请至少上传两张标准视角图片，其中正视图为必须": "Upload at least two standard-view images; the front view is required",
  "请至少上传两张标准视角图片": "Upload at least two standard-view images",
  "重新上传": "Upload again",
  "模型生成中": "Generating model",

  // --- 3D viewer: feedback, view and lights ---
  "点赞": "Like",
  "点踩": "Dislike",
  "自动旋转": "Auto-rotate",
  "线框+白模": "Wireframe + untextured model",
  "反照率": "Albedo",
  "场景设置": "Scene settings",
  "角度": "Angle",
  "射灯色值": "Spotlight color",
  "射灯强度": "Spotlight intensity",
  "弱": "Low",
  "强": "High",
  "平面光强度": "Flat light intensity",

  // --- Assets, references, v3.6 release notes and segmentation ---
  "资产删除后将无法恢复，确认删除吗？": "Once deleted, the asset cannot be recovered. Confirm deletion?",
  "参考图": "Reference image",
  "v3.6版本：": "Version v3.6:",
  "几何表面更整洁，结构更清晰，材质贴图更高质": "Cleaner geometric surfaces, clearer structure, and higher-quality texture maps",
  "几何表面更整洁，结构更清晰，材质贴图更高质量": "Cleaner geometric surfaces, clearer structure, and higher-quality texture maps",
  "单主体人物、正面、全身": "Single character, front view, full body",
  "释放鼠标": "Release the mouse",
  "模型分割": "Model segmentation",
  "预分割": "Pre-segmentation",
  "模型面数不可大于3万": "The model cannot have more than 30,000 faces",
  "支持FBX, GLB, OBJ格式": "Supported formats: FBX, GLB, OBJ",
  "支持.FBX, .GLB, .OBJ格式": "Supported formats: .FBX, .GLB, .OBJ",

  // --- Topology, A-pose and prompt-based creation ---
  "模型已拓扑": "Model already retopologized",
  "低面数：": "Low face count: ",
  "中面数：": "Medium face count: ",
  "高面数：": "High face count: ",
  "v1.5版本-首个原生四边面拓扑模型，布线规整度进一步提升": "Version v1.5: first model with native quad topology and even cleaner edge flow",
  "支持FBX, GLB, OBJ格式，面数小于10万": "Supported formats: FBX, GLB, OBJ. Fewer than 100,000 faces",
  "标准化A-pose（只针对角色）": "Standard A-pose (characters only)",
  "对输入的prompt生成的全身人像转换为标准A-pose姿态（建议输入真人正面站立图像，四肢未遮挡，无附加物品（如手提包、武器装备、篮球、足球），头发不过肩，衣服合身，无宽松长袖、长裙、古装等）": "Converts the full-body figure generated from the prompt to a standard A-pose (a front-facing standing photo of a real person works best: limbs unobstructed, no extra items such as handbags, weapons, basketballs or footballs, hair not past the shoulders, close-fitting clothes, no loose long sleeves, long skirts or period costumes)",
  "请输入提示词": "Enter a prompt",
  "骑士": "Knight",
  "特征（可选）": "Features (optional)",
  "穿戴中世纪铠甲": "Wearing medieval armor",
  "风格（可选）": "Style (optional)",
  "卡通": "Cartoon",
  "仅限人物角色，支持png/jpg/jpeg/webp格式，文件大小最大不超过10M，分辨率最低要求128*128，最高限制4096*4096": "Characters only. Supported formats: png/jpg/jpeg/webp. Maximum size 10 MB, resolution from 128*128 to 4096*4096",
  "上传图片需要包含正视图": "The uploaded images must include the front view",
  "暂无图层信息": "No layer information",
  "显示Mesh": "Show mesh",

  // --- New entries (layers graph, image to low-poly v3.0, viewer) ---
  "加载失败": "Failed to load",
  "图生低模": "Image to low-poly",
  "自适应面数": "Adaptive face count",
  "支持.png, .jpg, .jpeg, .webp格式，文件大小最大不超过10M，分辨率最低要求128*128": "Supported formats: .png, .jpg, .jpeg, .webp. Maximum size 10 MB, minimum resolution 128*128",
  "请输入": "Please enter a value",
  "请上传图片": "Please upload an image",
  "图生低模 - V3.0": "Image to low-poly - V3.0",
  "勾选后将自动指定最优面数": "When checked, the optimal face count is chosen automatically",
  "指定面数": "Custom face count",
  "可输入100至60000的整数值，实际生成面数在目标值±20%范围内自适应调整。": "Enter an integer from 100 to 60000. The generated face count adapts to within ±20% of the target value.",
  "v3.0版本-新一代低模模型，布线质量与细节保持进一步提升，支持精确面数控制": "Version 3.0: next-generation low-poly model with further improved topology and detail retention, and precise face count control",
  "v2.5版本-提升布线质量，细节保持能力更强，稳定性提升，支持精确面数控制": "Version 2.5: improved topology, better detail retention, more stability, and precise face count control",
  "高质全能": "High quality, all-round",
  "精度更高": "Higher precision",
  "可输入100至20000的整数值，实际生成面数在目标值±20%范围内自适应调整。": "Enter an integer from 100 to 20000. The generated face count adapts to within ±20% of the target value.",
  "通过文本生成3D设计图": "Generate 3D concept art from text",
  "输入文本生成图片。建议以单主体为主。例如：一个战士英雄，手持战锤，蒸汽朋克风格": "Enter text to generate an image. A single subject works best. Example: a warrior hero holding a war hammer, steampunk style",
  "已选%d": "%d selected",
  "无封面图": "No cover image",
  "缩放": "Scale",
  "X轴": "X axis",
  "Y轴": "Y axis",
  "Z轴": "Z axis",

  // --- New entries (segmenter: brushes, points, split/merge, smoothing, components) ---
  "更高面数具有更多细节，如模型面数超过50万，不支持进行自动绑骨": "More faces give more detail. Auto-rigging is not supported for models over 500,000 faces",
  "涂抹": "Paint",
  "通过选中/新增组件来决定笔刷的ID信息，然后按住Ctrl对其他组件进行涂抹，点击保存涂抹结果。": "Select or add a component to set the brush ID, then hold Ctrl and paint over other components. Click Save to keep the result.",
  "圆盘笔刷：": "Disc brush:",
  "在可见表面进行涂抹": "Paints on the visible surface",
  "球形笔刷：": "Sphere brush:",
  "具有体积的笔刷，可涂抹包含遮挡部分的Mesh": "Volumetric brush: also paints hidden parts of the mesh",
  "油漆桶：": "Paint bucket:",
  "对已涂抹为封闭曲线的内部进行快速颜色填充": "Quickly fills the inside of a painted closed curve",
  "点击放大查看": "Click to enlarge",
  "下一步": "Next",
  "重分割": "Re-segment",
  "编辑模式": "Edit mode",
  "选点": "Point selection",
  "拆分合并": "Split and merge",
  "边缘平滑": "Edge smoothing",
  "生成组件": "Generate components",
  "按住Ctrl激活笔刷，在模型上涂抹": "Hold Ctrl to activate the brush and paint on the model",
  "涂抹设置": "Brush settings",
  "分离模式": "Separation mode",
  "Pre-Segments（结构预览）": "Pre-Segments (structure preview)",
  "新增": "Add",
  "（快捷键A）": "(shortcut A)",
  "交互分割选点标注": "Points for interactive segmentation",
  "先通过选中/新增组件来确定选点ID，按住Ctrl可在模型上点击放置选点，进一步拆分或分割边界调整。": "Select or add a component to set the point ID, then hold Ctrl and click on the model to place points, to split further or adjust segment boundaries.",
  "在模型表面点击，放置属于已有Part的点，可用于边界调整": "Click on the model surface to place points of an existing part, useful to adjust its boundaries",
  "按A新增Part，在想要拆分的区域选点，可进行进一步拆分": "Press A to add a part, then place points in the area you want to split off",
  "Ctrl+Z撤销，或点击已有选点删除": "Ctrl+Z to undo, or click an existing point to delete it",
  "上一步": "Back",
  "交互分割": "Interactive segmentation",
  "完成选点标注后，点击底部工具栏的「交互分割」按钮提交分割任务。": "After placing the points, click “Interactive segmentation” in the bottom toolbar to submit the segmentation task.",
  "控制点同步后端，进度加载完成后，分割结果自动载入画布": "Control points are sent to the server; once processing completes, the segmentation result loads into the canvas automatically",
  "可反复迭代：调整选点 → 重新分割": "You can iterate: adjust points → segment again",
  "可对分割结果进行快速合并，或将连通域从分割的Part中拆分出来。同一个Part内部可能由多块几何上未相连的面片组成，每一块就是一个连通域。": "You can quickly merge segmentation results or split a connected region out of its part. A single part can be made of several geometrically disconnected groups of faces: each group is a connected region.",
  "连通域模式：": "Connected region mode:",
  "点击只选中点击处的一块连通域": "Clicking selects only the connected region under the cursor",
  "Part模式：": "Part mode:",
  "点击任意面，选中该Part的全部连通域": "Click any face to select all connected regions of that part",
  "合并": "Merge",
  "拆分": "Split",
  "仅显示选中的 Parts": "Show selected parts only",
  "连通域": "Connected region",
  "拆分：": "Split:",
  "选中若干连通域后，可将它单独从对应的Part中拆出来": "After selecting some connected regions, you can split them out of their part",
  "合并：": "Merge:",
  "将选中的多个Part/连通域合并": "Merges the selected parts or connected regions",
  "依据原有的分割边缘，拟合出平滑的分割曲线，并将Face沿曲线切割，获得光滑的分割边缘（注：平滑后会改变原有Mesh的拓扑）。": "Fits a smooth cutting curve to the existing segment edges and cuts the faces along it, giving smooth segment edges (note: smoothing changes the topology of the original mesh).",
  "边缘平滑前": "Before edge smoothing",
  "边缘平滑后": "After edge smoothing",
  "点击「生成组件」按钮，可以将分割的部件全部进行补全，得到水密完整的单个组件。": "Click “Generate components” to complete all segmented parts into individual, watertight components.",
  "分割结果": "Segmentation result",
  "组件生成结果": "Generated components",
  "历史记录回退": "History rollback",
  "若操作效果不符合预期，可随时回退至指定的历史节点。": "If the result isn't what you expected, you can roll back to any point in the history at any time.",
  "开始使用": "Get started",
  "回退": "Roll back",
  "在展示模式下点击「预览」或「回退」将自动进入编辑模式": "In display mode, clicking “Preview” or “Roll back” switches to edit mode automatically",
  "分步指引": "Step-by-step guide",
  "使用文档": "Documentation",
  "快捷键": "Keyboard shortcuts",
  "Ctrl（按住）进入选点/笔刷模式": "Ctrl (hold): point/brush mode",
  "Ctrl+Z 撤销上一步操作": "Ctrl+Z: undo the last action",
  "A键 新增一个Part标签": "A: add a new part",
  "双击模型聚焦到对应Part": "Double-click the model: focus on that part",
  "双击空白回到全局视图": "Double-click empty space: back to the full view",
  "请生成组件后切换": "Generate the components before switching",
  "自动识别模型的几何形状并进行预测，将其割成数个组件。支持多次点击「分割」，尝试不同的分割效果。": "Automatically analyzes the model geometry and splits it into several components. You can click “Segment” multiple times to try different results.",
  "模型初始输入": "Input model",
  "模型预分割后": "Model after pre-segmentation",
  "圆盘笔刷": "Disc brush",
  "球形笔刷": "Sphere brush",
  "油漆桶": "Paint bucket",
  "清空": "Clear",
  "重做": "Redo",
  "撤销": "Undo",
  "按住Ctrl激活选点，在模型上选点": "Hold Ctrl to activate point selection and click on the model to place points",
  "按住 Ctrl 可临时切换为 连通域 模式": "Hold Ctrl to temporarily switch to connected region mode",
  "按住 Ctrl 可临时切换为 Part 模式": "Hold Ctrl to temporarily switch to part mode",
  "点击隐藏": "Click to hide",
  "点击显示": "Click to show",
  "笔刷已激活": "Brush active",

  // --- World model (World 2.1): scene generation, panoramas, guides ---
  "腾讯混元3D·世界模型": "Tencent Hunyuan 3D · World Model",
  "世界生成": "World generation",
  "360°全景图": "360° panorama",
  "请描述你想要的3D场景...": "Describe the 3D scene you want...",
  "文生场景": "Text to scene",
  "图生场景": "Image to scene",
  "Prompt指引": "Prompt guide",
  "随机": "Random",
  "点击或拖拽图片至此处上传": "Click or drag an image here to upload",
  "上传指引": "Upload guide",
  "全景图生": "From panorama",
  "World2.1模型": "World 2.1 model",
  "退出后可随时在「世界模型-创作」中查看哦": "After leaving, you can find it anytime in “World Model - Creations”",
  "试试以下结构描述": "Try describing it with this structure",
  "场景类别": "Scene type",
  "沙漠、海面、房间等": "Desert, sea, room, etc.",
  "场景特征": "Scene features",
  "物体、天空等视觉描述": "Visual description of objects, sky, etc.",
  "卡通/写实/油画风格等": "Cartoon, realistic, oil painting style, etc.",
  "例如": "For example",
  "天门中断楚江开全景，碧绿江水在宏大峡谷间东流回旋，青山对峙呈现壮丽景观。真实风格，丰富光影，8K分辨率。": "Panorama of the Tianmen gorge where the Chu river breaks through: emerald water flows east and swirls through a vast canyon, green mountains facing each other in a majestic landscape. Realistic style, rich light and shadow, 8K resolution.",
  "高质示例": "Good examples",
  "分辨率不小于512*512": "Resolution of at least 512×512",
  "不包含人物，动物特写，尽可能少包含人物": "No people or animal close-ups; as few people as possible",
  "避免输入画质差（模糊，过曝，带有水印）的图片": "Avoid low-quality images (blurry, overexposed, watermarked)",
  "非真实世界拍摄图像较佳": "Images not photographed in the real world work best",
  "低质示例": "Poor examples",
  "物体为主体": "Object as the main subject",
  "存在水印或边框": "Watermark or border",
  "存在人物": "People present",
  "场景内容嘈杂": "Cluttered scene",
  "开阔生态园林，画面中央是一条蜿蜒向远方延伸的清澈河流，形成强烈的视觉引导线，前景是长满鲜花和绿草的平坦河岸，中景是河流两侧排列整齐的盛开樱花树，远景是蓝天白云和柔和的阳光，光线明亮，树木在草地上有清晰的投影，高质量3D渲染，皮克斯卡通风格，干净的材质，色彩明快鲜艳。": "Wide open natural park: in the center a clear river winds into the distance, forming a strong leading line; in the foreground a flat bank covered with flowers and green grass, in the midground neat rows of blooming cherry trees on both banks, in the background blue sky, white clouds and soft sunlight. Bright lighting, crisp tree shadows on the grass, high-quality 3D render, Pixar cartoon style, clean materials, bright vivid colors.",
  "点击或拖拽全景图至此处上传": "Click or drag a panorama here to upload",
  "世界生成功能升级，几何结构更准确，场景视觉质量更高，支持全景图生成场景。": "World generation upgraded: more accurate geometry, higher scene visual quality, and scene generation from panoramas.",
  "图片格式支持 JPG/JPEG/PNG/WEBP，文件大小不超过50M": "Supported formats: JPG/JPEG/PNG/WEBP, max file size 50 MB",
  "图片宽高比为 2:1，分辨率最低要求1920*960，最高限制7680*3840": "Aspect ratio 2:1, minimum resolution 1920×960, maximum 7680×3840",
  "不包含人物、动物特写，避免画面出现人物": "No people or animal close-ups; avoid people in the image",
  "请勿使用纯纹理图、纯色图": "Do not use pure texture or solid color images",
  "避免使用天空、星空等画面占比较大图片": "Avoid images where sky or starry sky fills most of the frame",
  "避免输入画质差（模糊，过曝，带有水印等）的图片": "Avoid low-quality images (blurry, overexposed, watermarked, etc.)",
  "纯纹理或纯色图": "Pure texture or solid color",
  "天空或星空占比大": "Too much sky or starry sky",
  "俯视或仰视视角": "Top-down or low-angle view",
  "图片格式支持 JPG、JPEG、PNG、WEBP，分辦率最低要求512*512，文件大小不超过10M": "Supported formats: JPG, JPEG, PNG, WEBP. Minimum resolution 512×512, max file size 10 MB",
  "创作资产": "Create assets",
  "预计还需": "Estimated time left",
  "%d 分钟": "%d minutes",
  "方向控制": "Movement",
  "冲刺 / 加速": "Sprint / Speed up",
  "抬升 / 跳跃": "Rise / Jump",
  "环顾四周": "Look around",
  "特殊动作": "Special action",
  "视角翻转": "Invert view",
  "水平": "Horizontal",
  "垂直": "Vertical",
  "选择切换角色模式添加个性化角色": "Switch to character mode to add a custom character",
  "知道了": "Got it",
  "显示与相机参数": "Display and camera settings",
  "渲染画质": "Render quality",
  "高清": "HD",
  "流畅": "Smooth",
  "移动速度": "Movement speed",
  "拖拽速度": "Drag speed",
  "回到原点": "Back to origin",
  "导演模式": "Full screen",
  "场景模式选择": "Scene mode",
  "自由": "Free",
  "潮酷少女": "Trendy girl",
  "未来战士": "Future warrior",
  "龙虾鹅宝": "Lobster penguin",
  "可爱熊猫": "Cute panda",
  "灵动企鹅": "Lively penguin",
  "星际机器人": "Space robot",
  "深海精灵": "Deep sea sprite",
  "蓝羽飞鹦": "Blue-feathered parrot",
  "暖棕萌猫": "Brown kitten",
  "联系我们": "Contact us",
  "欢迎联系我们，留下您的宝贵建议！": "Get in touch and share your valuable suggestions!",
  "文字描述": "Text description",
  "请写下更多反馈内容": "Write your feedback here",
  "图片": "Image",
  "提交": "Submit",
  "角色设置参数": "Character settings",
  "角色大小": "Character size",
  "角色阴影": "Character shadow",
  "衰减距离": "Falloff distance",
  "最大深度": "Max depth",
  "暗度": "Darkness",
  "角色灯光调节": "Character lighting",
  "IBL强度": "IBL intensity",
  "环境光": "Ambient light",
  "返回画廊模式": "Back to gallery",
  "视场角FOV": "Field of view (FOV)",
  "展开": "Expand",
  "收起": "Collapse",
  "使用WASD键移动": "Use WASD to move",
  "单击并拖拽鼠标环顾四周": "Click and drag to look around",
  "生成中，请稍候": "Generating, please wait",
  "图片加载中": "Loading image",
  "模型生成": "Model generation",
  "暂无模型": "No models yet",
  "从右侧资产列表选择，或上传本地模型": "Pick one from the asset list on the right, or upload a local model",
  "输入高模（AI高模、扫描资产等）进行智能拓扑，一键生成布线规整、符合专业美术标准的低模，面数可灵活调节，支持三角面与四边面输出": "Input a high-poly model (AI high-poly, scanned assets, etc.) for smart retopology: get a low-poly with clean topology that meets professional art standards in one click, with adjustable face count and triangle or quad output",
  "支持高模生成与图生低模，从文本或图片直接得到 3D 模型": "High-poly generation and image to low-poly: get a 3D model straight from text or an image",
  "高模生成：快速生成丰富细节的高模，支持端到端几何+纹理生成": "High-poly generation: quickly create highly detailed high-poly models, with end-to-end geometry and texture generation",
  "图生低模：输入图片，直接生成符合美术规范的低模，方便快捷": "Image to low-poly: generate a low-poly that meets art standards straight from an image, quick and easy",
  "通过单图/多图生成PBR质感纹理模型": "Generate PBR-textured models from one or more images",
  "纹理贴图分辨率": "Texture resolution",
  "去光处理": "Delighting",
  "无缝贴图": "Seamless textures",
  "减少原生贴图的光照影响，保留表面肌理，更符合PBR美术标准": "Reduces baked-in lighting in the original textures while keeping surface detail, closer to PBR art standards",
  "贴图更统一，纹理无接缝": "More uniform textures with no seams",
  "图片数量": "Number of images",
  "一键转3D": "Convert to 3D in one click",
  "请输入想要生成的内容，建议聚焦单一主体。例如：一只尾巴卷曲的棕色猫咪雕塑，卡通风格": "Describe what you want to generate. A single main subject works best. Example: a brown cat sculpture with a curled tail, cartoon style",
  "纹理风格": "Texture style",
  "通用": "General",
  "石雕": "Stone carving",
  "青花瓷": "Blue and white porcelain",
  "中国风": "Chinese style",
  "赛博朋克": "Cyberpunk",
  "开启": "On",
  "模型版本": "Model version",
  "该模型版本已下线，不支持重新生成": "This model version has been retired and can't be regenerated",
  "效果不理想": "Unsatisfactory result",
  "开启后在几何生成后自动绘制纹理，直接输出带纹理的高模；关闭则仅生成几何白模": "When on, textures are painted automatically after the geometry is generated, giving a textured high-poly model right away; when off, only the untextured geometry is generated",
  "预计剩余%d秒": "About %d seconds left",
  "预计剩余%d分%d秒": "About %d min %d s left",
  "抱歉，您提交的任务过多，请稍后再试": "Sorry, you've submitted too many tasks. Please try again later"
};

(() => {
  if (window.__hyIT) return;
  window.__hyIT = true;

  const DICTS = { it: window.HY_DICT || {}, en: window.HY_DICT_EN || {} };
  const LANGS = ["en", "it", "zh"];   // ordine di Alt+Shift+L; zh = testo originale
  const LANG_NAMES = { en: "English", it: "Italiano", zh: "Original (Chinese)" };
  const LS_KEY = "hy-lang";
  const HAS_HAN = /[㐀-鿿]/;
  const ATTRS = ["placeholder", "title", "aria-label", "alt"];

  let lang = "en";
  let prevLang = "en";               // lingua a cui torna Alt+Shift+O
  try {
    const saved = localStorage.getItem(LS_KEY);
    if (LANGS.includes(saved)) lang = saved;
  } catch {}
  if (lang === "zh") prevLang = "en";

  const LS_TIPS = "hy-orig-tooltips";
  let showOrig = false;              // tooltip col cinese originale (Alt+Shift+T)
  try { showOrig = localStorage.getItem(LS_TIPS) === "1"; } catch {}

  let DICT, PARTIAL, NUMERIC;
  function useDict() {
    DICT = DICTS[lang] || {};
    // Chiavi con "%d": il numero cambia (countdown, coda), quindi si confrontano come pattern
    const keys = Object.keys(DICT);
    NUMERIC = keys.filter(k => k.includes("%d")).map(k => ({
      re: new RegExp("^" + k.split("%d").map(s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("(\\d+)") + "$"),
      tpl: DICT[k],
    }));
    // Chiavi per sostituzione parziale: più lunghe prima, niente chiavi di 1 carattere
    PARTIAL = keys.filter(k => [...k].length > 1 && !k.includes("%d")).sort((a, b) => b.length - a.length);
  }
  useDict();

  const originals = new WeakMap();   // textNode -> testo originale
  const written = new WeakMap();     // textNode -> ultimo testo scritto da noi
  const missing = new Set();
  const mtCache = new Map();         // "lingua|testo" -> traduzione automatica

  // --- Traduttore integrato di Chrome (on-device, Chrome 138+) come fallback ---
  // Se il modello di traduzione va ancora scaricato, Chrome richiede un gesto
  // dell'utente: lo creiamo al primo clic/tasto sulla pagina e intanto le
  // traduzioni in attesa restano in coda. Un traduttore per lingua di destinazione.
  const translators = new Map();
  function getTranslator(l) {
    if (l === "zh") return Promise.resolve(null);
    if (translators.has(l)) return translators.get(l);
    const opts = { sourceLanguage: "zh", targetLanguage: l };
    const p = new Promise(resolve => {
      (async () => {
        try {
          if (!("Translator" in self)) return resolve(null);
          const av = await Translator.availability(opts);
          if (av === "unavailable") return resolve(null);
          if (av === "available") return resolve(await Translator.create(opts));
          const onGesture = () => {
            ["pointerdown", "keydown"].forEach(t => removeEventListener(t, onGesture, true));
            toast("Downloading translation model…");
            Translator.create(opts).then(t => { resolve(t); toast("Translation model ready"); },
                                         () => resolve(null));
          };
          ["pointerdown", "keydown"].forEach(t => addEventListener(t, onGesture, true));
        } catch { resolve(null); }
      })();
    });
    translators.set(l, p);
    return p;
  }

  function translateSync(text) {
    const t = text.trim();
    if (!t || !HAS_HAN.test(t)) return null;
    if (DICT[t] != null) return text.replace(t, DICT[t]);
    for (const { re, tpl } of NUMERIC) {
      const m = t.match(re);
      if (m) { let i = 0; return text.replace(t, tpl.replace(/%d/g, () => m[++i])); }
    }
    let out = t;
    for (const k of PARTIAL) if (out.includes(k)) out = out.split(k).join(DICT[k]);
    if (!HAS_HAN.test(out)) return text.replace(t, out);
    return null; // non coperto dal dizionario
  }

  async function translateMT(t, l) {
    const key = l + "|" + t;
    if (mtCache.has(key)) return mtCache.get(key);
    const tr = await getTranslator(l);
    if (!tr) return null;
    try {
      const r = await tr.translate(t);
      mtCache.set(key, r);
      return r;
    } catch { return null; }
  }

  function setNode(node, value) {
    written.set(node, value);
    node.nodeValue = value;
  }

  function handleText(node) {
    const cur = node.nodeValue;
    if (written.get(node) === cur) return;          // già nostro
    if (!cur || !HAS_HAN.test(cur)) return;
    const p = node.parentElement;
    if (!p || /^(SCRIPT|STYLE|TEXTAREA|CODE)$/.test(p.tagName) || p.isContentEditable) return;

    originals.set(node, cur);
    if (lang === "zh") return;
    // Tooltip nativo con il cinese originale (utile per cercare termini).
    // Spento di default perché sembra una traduzione mancante: Alt+Shift+T lo accende.
    if (p.__hyOwnTitle == null && !p.hasAttribute("title") && cur.trim().length < 80) {
      p.__hyOwnTitle = cur.trim();
      if (showOrig) p.setAttribute("title", p.__hyOwnTitle);
    }

    const tr = translateSync(cur);
    if (tr != null) { setNode(node, tr); return; }

    const t = cur.trim();
    const l = lang;
    missing.add(t);
    translateMT(t, l).then(r => {
      if (r && node.nodeValue === cur && lang === l) setNode(node, cur.replace(t, r));
    });
  }

  function handleAttrs(el) {
    for (const a of ATTRS) {
      const v = el.getAttribute(a);
      if (!v || !HAS_HAN.test(v)) continue;
      if (a === "title" && el.__hyOwnTitle === v) continue;
      if (el.__hyAttr && el.__hyAttr[a] === v) continue;
      el.__hyOrigAttr = el.__hyOrigAttr || {};
      el.__hyOrigAttr[a] = v;
      if (lang === "zh") continue;
      const apply = s => { el.__hyAttr = el.__hyAttr || {}; el.__hyAttr[a] = s; el.setAttribute(a, s); };
      const tr = translateSync(v);
      if (tr != null) { apply(tr); continue; }
      const l = lang;
      missing.add(v);
      translateMT(v.trim(), l).then(r => { if (r && el.getAttribute(a) === v && lang === l) apply(r); });
    }
  }

  // Titolo della scheda: <title> sta nell'head, fuori da document.body
  let titleOrig = null, titleWritten = null;
  function handleTitle() {
    const cur = document.title;
    if (cur === titleWritten || !HAS_HAN.test(cur)) return;
    titleOrig = cur;
    if (lang === "zh") return;
    const apply = s => { titleWritten = s; document.title = s; };
    const tr = translateSync(cur);
    if (tr != null) { apply(tr); return; }
    const l = lang;
    missing.add(cur.trim());
    translateMT(cur.trim(), l).then(r => { if (r && document.title === cur && lang === l) apply(r); });
  }

  function walk(root) {
    if (root.nodeType === 3) return handleText(root);
    if (root.nodeType !== 1 && root.nodeType !== 11) return;
    if (root.nodeType === 1) handleAttrs(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) handleText(n);
      else {
        handleAttrs(n);
        if (n.shadowRoot) { walk(n.shadowRoot); observe(n.shadowRoot); }
      }
    }
  }

  const mo = new MutationObserver(muts => {
    for (const m of muts) {
      if (m.type === "characterData") handleText(m.target);
      else if (m.type === "attributes") handleAttrs(m.target);
      else m.addedNodes.forEach(walk);
    }
  });
  function observe(root) {
    mo.observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }

  new MutationObserver(handleTitle).observe(document.head || document.documentElement, { childList: true, subtree: true, characterData: true });

  // Ripristina il cinese originale e dimentica le nostre scritture, così un
  // successivo walk() riparte da zero (anche con un'altra lingua).
  function restoreAll() {
    if (titleOrig != null) { titleWritten = null; document.title = titleOrig; }
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) {
        const o = originals.get(n);
        if (o != null) { written.delete(n); n.nodeValue = o; }
      } else if (n.__hyOrigAttr) {
        for (const [a, v] of Object.entries(n.__hyOrigAttr)) {
          if (n.__hyAttr) delete n.__hyAttr[a];
          n.setAttribute(a, v);
        }
      }
    }
  }

  function setLang(l) {
    if (l === lang) return;
    if (lang !== "zh") prevLang = lang;
    lang = l;
    try { localStorage.setItem(LS_KEY, lang); } catch {}
    useDict();
    missing.clear();
    restoreAll();
    if (lang !== "zh") { walk(document.body); handleTitle(); }
    document.documentElement.lang = lang;
    toast("Language: " + LANG_NAMES[lang]);
  }

  // Scorciatoie:
  //  Alt+Shift+L  -> cambia lingua (English -> Italiano -> originale cinese)
  //  Alt+Shift+O  -> alterna testo originale cinese / ultima lingua usata
  //  Alt+Shift+M  -> copia negli appunti le stringhe non presenti nel dizionario
  //  Alt+Shift+T  -> mostra/nasconde i tooltip col testo cinese originale
  document.addEventListener("keydown", e => {
    if (!e.altKey || !e.shiftKey) return;
    if (e.code === "KeyT") {
      showOrig = !showOrig;
      try { localStorage.setItem(LS_TIPS, showOrig ? "1" : "0"); } catch {}
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
      let n;
      while ((n = w.nextNode())) {
        if (n.__hyOwnTitle == null) continue;
        if (showOrig && lang !== "zh") { if (!n.hasAttribute("title")) n.setAttribute("title", n.__hyOwnTitle); }
        else if (n.getAttribute("title") === n.__hyOwnTitle) n.removeAttribute("title");
      }
      toast(showOrig ? "Original text tooltips: on" : "Original text tooltips: off");
    } else if (e.code === "KeyL") {
      setLang(LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length]);
    } else if (e.code === "KeyO") {
      setLang(lang === "zh" ? prevLang : "zh");
    } else if (e.code === "KeyM") {
      const obj = {};
      missing.forEach(s => { obj[s] = mtCache.get(lang + "|" + s.trim()) || ""; });
      navigator.clipboard.writeText(JSON.stringify(obj, null, 2)).then(
        () => toast(`${missing.size} missing strings copied`),
        () => { console.log("[Hunyuan 3D Translator] missing:", obj); toast("See console"); }
      );
    }
  }, true);

  function toast(msg) {
    const d = document.createElement("div");
    d.className = "hy-it-toast";
    d.textContent = msg;
    written.set(d.firstChild, msg);
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 1800);
  }

  if (lang !== "zh") walk(document.body);
  handleTitle();
  observe(document.body);
  document.documentElement.lang = lang;
})();
