// 玩家進度與狀態記憶（包含多線索搜證紀錄）
let gameState = {
    currentNode: "start",
    stepIndex: 0,
    firstChoice: null,
    poemChoice: null,
    clues: {
        window: false, // 是否調查過窗台
        tea: false,    // 是否調查過茶盤
        people: false  // 是否觀察過兩人神情與位置
    },
    isMuted: false
};

// 劇情腳本資料庫（第一幕醒來 ～ 第四幕瀟湘館失竊案破案為止）
const storyNodes = {
    // ================= 第一幕：大觀園與房內醒來 =================
    start: [
        {
            name: "旁白",
            text: "大觀園中，春意正濃。微風吹過，花瓣隨風飄落，整座庭院顯得格外幽靜。",
            bg: "images/grand_garden.png",
            bgm: "audio/Autumn Leaf  by 紐卡 (紐卡のChen).mp3",
            chars: {}
        },
        {
            name: "旁白",
            text: "就在這時，一名身穿淡粉色漢服的女子，緩緩地走進庭院。",
            chars: { center: { img: "images/xiren_normal.png", active: true } }
        },
        {
            name: "襲人",
            text: "「這園中的花開得真好，不知二爺此刻又在做些什麼？」",
            chars: { center: { img: "images/xiren_normal.png", active: true } }
        },
        {
            name: "旁白",
            text: "她輕輕整理衣袖，朝著怡紅院的方向走去，停在了緊閉的房門外。",
            chars: { center: { img: "images/xiren_normal.png", active: true } }
        },
        {
            name: "旁白",
            text: "與此同時，房內的錦被之中，你正沉睡在一場太虛幻境的大夢裡，耳邊隱約傳來敲門聲……",
            chars: {}
        },
        {
            name: "門外的聲音",
            text: "「二爺醒了嗎？外頭日頭都高了，該起身梳洗了。」",
            chars: {},
            choices: [
                { key: "A", text: "A. 「進來吧。」", nextNode: "branchA" },
                { key: "B", text: "B. 「你是誰？」", nextNode: "branchB" },
                { key: "C", text: "C. （保持沉默，不回答）", nextNode: "branchC" }
            ]
        }
    ],

    branchA: [
        {
            name: "旁白",
            text: "聽見你的應答，門扉輕啟，襲人端著銅盆走了進來。",
            chars: { center: { img: "images/xiren_normal.png", active: true } }
        },
        {
            name: "襲人",
            text: "「二爺可算醒了。方才聽見您在夢裡囈語，快些起來梳洗吧。」",
            chars: { center: { img: "images/xiren_normal.png", active: true } },
            nextNode: "chapter2_walk"
        }
    ],

    branchB: [
        {
            name: "門外的聲音",
            text: "「咦？二爺這是睡糊塗了？」門外的人明顯愣了一下，隨即輕聲推門進來。",
            chars: { center: { img: "images/xiren_normal.png", active: true } }
        },
        {
            name: "襲人",
            text: "「二爺瞧仔細了，我是襲人啊！莫不是方才夢魘著了，連我也認不得了？」",
            chars: { center: { img: "images/xiren_normal.png", active: true } },
            nextNode: "chapter2_walk"
        }
    ],

    branchC: [
        {
            name: "旁白",
            text: "屋內一片寂靜。門外的襲人遲疑了片刻，似乎有些放心不下，輕輕推開了房門。",
            chars: { center: { img: "images/xiren_normal.png", active: true } }
        },
        {
            name: "襲人",
            text: "「二爺？……原是醒著的，怎麼不作聲，可嚇了我一跳。快些起身吧。」",
            chars: { center: { img: "images/xiren_normal.png", active: true } },
            nextNode: "chapter2_walk"
        }
    ],

    // ================= 第二幕：沁芳橋竹林小徑偶遇薛寶釵 =================
    chapter2_walk: [
        {
            name: "旁白",
            text: "梳洗完畢後，你心裡惦記著林妹妹，便獨自沿著沁芳橋畔的竹林小徑，朝瀟湘館走去。",
            bg: "images/bamboo_path.jpg",
            chars: {}
        },
        {
            name: "旁白",
            text: "轉過一處花障，迎面走來一位身著蜜合色漢服、端莊大方的女子，胸前金鎖在日光下微閃。",
            chars: { center: { img: "images/baochai_normal.png", active: true } }
        },
        {
            name: "薛寶釵",
            text: "「二兄弟，這麼早便出來逛園子了？看你腳步匆匆，這是要往哪兒去？」",
            chars: { center: { img: "images/baochai_normal.png", active: true } }
        },
        {
            name: "你",
            text: "「原來是寶姐姐。我正想去瀟湘館瞧瞧林妹妹，不知她今日身子可好些了。」",
            chars: { center: { img: "images/baochai_normal.png", active: true } }
        },
        {
            name: "薛寶釵",
            text: "「真巧，我剛得了些上好的燕窩，正想給林妹妹送過去，順道勸她少看些費神的閒書呢。」",
            chars: { center: { img: "images/baochai_normal.png", active: true } },
            choices: [
                { key: "TOGETHER_1", text: "A. 「太好了！正巧順路，我們一塊兒過去吧。」", nextNode: "baochai_reply1" },
                { key: "TOGETHER_2", text: "B. 「還是寶姐姐最周到體貼，請與我同行。」", nextNode: "baochai_reply2" }
            ]
        }
    ],

    baochai_reply1: [
        {
            name: "薛寶釵",
            text: "「好啊，有你陪著說說話，林妹妹心裡必定更歡喜些。我們走吧。」",
            chars: { center: { img: "images/baochai_normal.png", active: true } },
            nextNode: "xiaoxiang_arrive"
        }
    ],

    baochai_reply2: [
        {
            name: "薛寶釵",
            text: "「你這張嘴就是會說話，快別打趣我了，免得一會兒林妹妹又要笑話咱們。」",
            chars: { center: { img: "images/baochai_normal.png", active: true } },
            nextNode: "xiaoxiang_arrive"
        }
    ],

    // ================= 第三幕：抵達瀟湘館與三人作詩 =================
    xiaoxiang_arrive: [
        {
            name: "旁白",
            text: "兩人並肩穿過翠竹掩映的石子路，來到瀟湘館內。窗外竹影搖曳，桌上筆墨紙硯整齊擺放。",
            bg: "images/xiaoxiang.jpg",
            chars: {}
        },
        {
            name: "旁白",
            text: "掀開湘妃竹簾，林黛玉正倚在窗邊，見你們一同進來，微蹙的眉梢輕輕一動。",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: false },
                right: { img: "images/daiyu_normal.left.png",   active: true }
            }
        },
        {
            name: "林黛玉",
            text: "「我道是誰呢，原來是寶姐姐和二哥哥一塊兒來了。今兒是什麼風，把兩位貴客一齊吹到我這冷清地方？」",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: false },
                right: { img: "images/daiyu_normal.left.png",   active: true }
            }
        },
        {
            name: "薛寶釵",
            text: "「林妹妹又打趣人了。我瞧今日園裡春光正好，窗外翠竹又這般清雅，不如咱們三人以『春竹』為題，各吟兩句詩助興如何？」",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: true },
                right: { img: "images/daiyu_normal.left.png",   active: false }
            }
        },
        {
            name: "林黛玉",
            text: "「好啊，既然寶姐姐有此雅興，那就讓你先開個頭吧，看你今日有沒有長進。」",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: false },
                right: { img: "images/daiyu_normal.left.png",   active: true }
            },
            choices: [
                { key: "POEM_A", text: "A. 「綠玉春猶捲，清風入畫簾。」", nextNode: "poem_resultA" },
                { key: "POEM_B", text: "B. 「翠竹千竿立，芳菲滿大觀。」", nextNode: "poem_resultB" }
            ]
        }
    ],

    poem_resultA: [
        {
            name: "林黛玉",
            text: "「『綠玉春猶捲』……嗯，這句倒還算清秀脫俗，總算沒辜負我這窗前的幾竿好竹子。」",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: false },
                right: { img: "images/daiyu_normal.left.png",   active: true }
            }
        },
        {
            name: "薛寶釵",
            text: "「確實靈動自然，很合瀟湘館的意境。二兄弟今日文思敏捷了不少。」",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: true },
                right: { img: "images/daiyu_normal.left.png",   active: false }
            },
            nextNode: "mystery_start"
        }
    ],

    poem_resultB: [
        {
            name: "薛寶釵",
            text: "「氣象開闊、溫潤大氣！『芳菲滿大觀』這句頗有富貴圓融之態，極好。」",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: true },
                right: { img: "images/daiyu_normal.left.png",   active: false }
            }
        },
        {
            name: "林黛玉",
            text: "「哼，這般熱鬧富貴的詞句，也就寶姐姐愛聽罷了，我聽著倒嫌太喧鬧了些。」",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: false },
                right: { img: "images/daiyu_normal.left.png",   active: true }
            },
            nextNode: "mystery_start"
        }
    ],

    // ================= 第四幕：瀟湘館失竊案（深度對手戲 + 多線索偵探搜證） =================
    mystery_start: [
        {
            name: "旁白",
            text: "正當三人準備落座品茶時，林黛玉突然臉色一變，伸手摸向腰間，驚呼出聲！",
            bgm: "audio/懸疑.mp3",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: false },
                right: { img: "images/daiyu_normal.left.png",   active: true }
            }
        },
        {
            name: "林黛玉",
            text: "「怪了……我那枚貼身佩帶的白玉珮怎的不見了？方才你們進來前，它還好好地繫在香囊旁！」",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: false },
                right: { img: "images/daiyu_normal.left.png",   active: true }
            }
        },
        {
            name: "林黛玉",
            text: "「這屋裡方才只進來過你們二人……我那玉珮雖比不得某些人的金鎖貴重，卻也是我的心頭之物，怎的轉眼就沒了？」",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: false },
                right: { img: "images/daiyu_normal.left.png",   active: true }
            }
        },
        {
            name: "薛寶釵",
            text: "「林妹妹這話可就重了。」寶釵收起笑意，神色冷靜卻不失端莊，「我薛家雖不是什麼皇親國戚，卻也不至於貪圖妹妹一枚玉珮。既如此，不如請二兄弟仔細查驗這屋子，還彼此一個清白！」",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: true },
                right: { img: "images/daiyu_normal.left.png",   active: false }
            }
        },
        {
            name: "你",
            text: "（兩人針鋒相對，氣氛一觸即發！必須把屋內的線索逐一查清楚，才能找出真相！）",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: false },
                right: { img: "images/daiyu_normal.left.png",   active: false }
            },
            isInvestigationHub: true // 偵探搜證中心
        }
    ],

    // 線索 1：調查湘妃竹窗台
    clue_window_node: [
        {
            name: "旁白",
            text: "【線索一：窗台】你走到半開的湘妃竹窗前俯身細看，發現窗欞內側有幾道新鮮的金屬刮痕，窗外竹葉上還掛著一角深藍色粗布！",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: false },
                right: { img: "images/daiyu_normal.left.png",   active: false }
            }
        },
        {
            name: "你",
            text: "（這粗布像是外院小廝的衣料，刮痕則是長竹竿勾東西留下的痕跡……看來有人從窗外動了手腳！）",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: false },
                right: { img: "images/daiyu_normal.left.png",   active: false }
            },
            returnToHub: true
        }
    ],

    // 線索 2：調查書桌茶盤與燕窩食盒
    clue_tea_node: [
        {
            name: "旁白",
            text: "【線索二：書案】你檢查了書桌上的茶盞與寶釵帶來的燕窩食盒，裡頭封條完好，並無藏匿任何物件；但你注意到茶水表面正被一陣冷風吹得微微起皺。",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: false },
                right: { img: "images/daiyu_normal.left.png",   active: false }
            }
        },
        {
            name: "林黛玉",
            text: "「奇怪，我向來畏寒，方才明明吩咐紫鵑把窗戶關嚴實了，這陣風是從哪兒吹進來的？」",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: false },
                right: { img: "images/daiyu_normal.left.png",   active: true }
            },
            returnToHub: true
        }
    ],

    // 線索 3：觀察寶釵與黛玉的舉止
    clue_people_node: [
        {
            name: "旁白",
            text: "【線索三：神情】你仔細觀察兩人——寶釵自進門後始終站在門邊數步之內，並未靠近黛玉的軟榻；反倒是黛玉方才起身迎客時，腰間裙擺曾掃過窗邊。",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: true },
                right: { img: "images/daiyu_normal.left.png",   active: true }
            }
        },
        {
            name: "薛寶釵",
            text: "「二兄弟可看出什麼端倪了？若是再不水落石出，只怕這大觀園裡要平白生出許多閒話。」",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: true },
                right: { img: "images/daiyu_normal.left.png",   active: false }
            },
            returnToHub: true
        }
    ],

    // 搜證完畢後的「偵探指認環節」
    deduction_time: [
        {
            name: "你",
            text: "（三條線索都已掌握！窗台的刮痕與藍布、無故開啟的窗戶、以及兩人站立的位置……真相只有一個！）",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: true },
                right: { img: "images/daiyu_normal.left.png",   active: true }
            },
            choices: [
                { key: "DEDUCE_TRUE",  text: "A.：「是府外眼線從窗外用竹竿勾走了玉珮！」", nextNode: "deduction_success" },
                { key: "DEDUCE_WRONG", text: "B.：「興許是林妹妹自己記錯地方，大家別追究了。」", nextNode: "deduction_fail" }
            ]
        }
    ],

        // 指認成功：追回玉珮並開啟第五幕危機抉擇
    deduction_success: [
        {
            name: "旁白",
            text: "你一語道破玄機，隨即推窗追出竹林，果然在假山後頭攔住了正要翻牆的藍衣小廝，當場奪回了白玉珮！",
            bgm: "audio/落月隨山隱.mp3",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: false },
                right: { img: "images/daiyu_normal.left.png",   active: false }
            }
        },
        {
            name: "薛寶釵",
            text: "「好險！這人竟是府外對頭派來的眼線！他們想偷拿主子信物，拿去當作構陷賈府『私通外官』的偽證！」",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: true },
                right: { img: "images/daiyu_normal.left.png",   active: false }
            }
        },
        {
            name: "林黛玉",
            text: "「竟有這等險惡之事……」黛玉接過失而復得的玉珮，臉上一陣紅一陣白，隨即朝寶釵斂衽一禮，「寶姐姐，方才是我心急多疑、出言無狀，還望姐姐海涵。」",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: false },
                right: { img: "images/daiyu_normal.left.png",   active: true }
            }
        },
        {
            name: "薛寶釵",
            text: "「妹妹快別這麼說，咱們自家姊妹，說開了便好。眼下真正要緊的，是這眼線背後隱藏的抄家大禍——」",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: true },
                right: { img: "images/daiyu_normal.left.png",   active: false }
            },
            nextNode: "climax_choice"
        }
    ],

    // ================= 第五幕：風雨欲來前的心聲與最終抉擇 =================
    climax_choice: [
        {
            name: "旁白",
            text: "夜色漸沉，瀟湘館內燭火搖曳。眼線既已潛入，意味著朝廷與對頭隨時可能發難，賈府正處於風雨欲來的邊緣——",
            bg: "images/夜晚.png",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: true },
                right: { img: "images/daiyu_normal.left.png",   active: true }
            }
        },
        {
            name: "薛寶釵",
            text: "「二兄弟，我薛家商號在京城還有些人脈與銀兩。若你肯與我聯手整頓家務、暗中打點周旋，或許能替賈府撐過這一劫！只是這條路步步驚心，你可願與我一同扛下？」",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: true },
                right: { img: "images/daiyu_normal.left.png",   active: false }
            }
        },
        {
            name: "林黛玉",
            text: "「這富貴牢籠早晚是個是非之地……二哥哥，這枚玉珮失而復得，許是老天給咱們的警示。若你厭倦了這滿園算計，不如趁今夜隨我離開，去江南水鄉過咱們自己的日子……」",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: false },
                right: { img: "images/daiyu_normal.left.png",   active: true }
            }
        },
        {
            name: "你",
            text: "（一邊是與摯愛遠走高飛的自由，一邊是與知己力挽狂瀾的擔當——你決定如何選擇？）",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: true },
                right: { img: "images/daiyu_normal.left.png",   active: true }
            },
            choices: [
                { key: "END_DAIYU",   text: "A. 握緊黛玉的手，趁夜帶著玉珮與她一同私奔遠走", nextNode: "ending_daiyu" },
                { key: "END_BAOCHAI", text: "B. 與寶釵並肩而立，擔起家族重任力挽狂瀾", nextNode: "ending_baochai" },
                { key: "END_TRAGEDY", text: "C. 猶豫不決，既捨不得繁華又無力抗爭，聽天由命", nextNode: "ending_hesitate" }
            ]
        }
    ],

    // 結局一：林黛玉私奔線（木石前盟）
    ending_daiyu: [
        {
            name: "林黛玉",
            text: "「你……你真肯為了我放下這錦衣玉食？好，那咱們這就走，天涯海角我都陪著你！」",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: false },
                right: { img: "images/daiyu_normal.left.png",   active: true }
            }
        },
        {
            name: "旁白",
            text: "是夜，月色如水。你將白玉珮親手繫回黛玉腰間，兩人趁著夜色悄然離開了大觀園，一路南下。",
            bg: "images/bamboo_path.jpg",
            chars: {
                center: { img: "images/daiyu_normal.png", active: true }
            }
        },
        {
            name: "林黛玉",
            text: "「往後沒有了大觀園的規矩束縛，只有這滿園翠竹與你我相伴……二哥哥，這便是我夢寐以求的日子了。」",
            bg: "images/竹林園.jpg",
            chars: {
                center: { img: "images/daiyu_normal.png", active: true }
            }
        },
        {
            name: "旁白",
            text: "從此江南煙雨裡多了一對吟詩作畫的神仙眷侶，紅塵紛擾再與你們無關。",
            chars: {
                center: { img: "images/daiyu_normal.png", active: true }
            }
        }
    ],

    // 結局二：薛寶釵共患難好結局（金玉良緣）
    ending_baochai: [
        {
            name: "薛寶釵",
            text: "「好！有你這句話，我便放心了。你我同心協力，定能護住這滿園上下周全！」",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: true },
                right: { img: "images/daiyu_normal.left.png",   active: false }
            }
        },
        {
            name: "旁白",
            text: "接下來的日子裡，你不再沉迷脂粉堆，而是與寶釵日夜籌謀、整頓家業，並憑藉奪回的證物洗清冤屈，成功化解了抄家大禍！",
            bg: "images/繁榮.jpg",
            chars: {
                center: { img: "images/baochai_normal.png", active: true }
            }
        },
        {
            name: "薛寶釵",
            text: "「多虧二兄弟勇於擔當，如今榮寧二府轉危為安，林妹妹與眾姊妹也都能安穩度日了。」",
            chars: {
                center: { img: "images/baochai_normal.png", active: true }
            }
        },
        {
            name: "旁白",
            text: "風雨過後，大觀園依舊海棠花開、歲月靜好。你憑藉自己的擔當改寫了家族命運！",
            chars: {
                center: { img: "images/baochai_normal.png", active: true }
            }
        }
    ],

    // 結局三（猶豫分支）：錯失良機導致原著悲劇
    ending_hesitate: [
        {
            name: "旁白",
            text: "面對兩難抉擇，你終究遲疑不決——既捨不得榮華富貴，又缺乏力挽狂瀾的魄力，白白錯失了最後的應變時機。",
            chars: {}
        },
        {
            name: "旁白",
            text: "數日後深夜，官兵終究奉旨查抄了大觀園。昔日雕梁畫棟瞬間傾頹，眾人各自飄零。",
            bg: "images/官兵進園.png",
            chars: {}
        },
        {
            name: "旁白",
            text: "好一似食盡鳥投林，落了片白茫茫大地真乾淨——原來這一切，終究是一場大夢。",
            bg: "images/白茫茫大地.png",
            chars: {}
        },
        {
            name: "旁白",
            text: "你向父親拜別並出家遠去，披著大紅猩猩氈斗篷、在漫天大雪的曠野漸漸遠去。",
            chars: {}
        }
    ],

            // 指認失敗（悲劇線：雙女主自白 ＋ 深夜抄家結局）
    deduction_fail: [
        {
            name: "林黛玉",
            text: "「連你也覺得是我自己糊塗記錯了？罷了，這玉珮丟了便丟了吧，你們都請回吧，我想一個人靜靜。」",
            bgm: "audio/落月隨山隱.mp3",
            chars: {
                left:  { img: "images/baochai_normal.right.png", active: false },
                right: { img: "images/daiyu_normal.left.png",   active: true }
            }
        },
        {
            name: "薛寶釵",
            text: "「既如此，我也不便多留，先告辭了。」寶釵神色複雜地嘆了口氣，轉身離開了瀟湘館。",
            chars: {
                left:  { img: "images/baochai_normal.sad.png", active: true },
                right: { img: "images/daiyu_normal.left.png",   active: false }
            }
        },
        // 分鏡一：寶釵離去後的無奈自白
        {
            name: "薛寶釵（獨白）",
            text: "「（沿著竹林小徑緩步而行，眉頭微蹙，無奈輕嘆）清者自清，濁者自濁……我原以為二兄弟是個明辨是非的，卻不想他也選擇了和稀泥。罷了，這園子裡的風向怕是要變了，但願那枚玉珮只是尋常遺失，莫要牽連出什麼大禍才好……」",
            bg: "images/bamboo_path.jpg",
            chars: {
                center: { img: "images/baochai_normal.sad.png", active: true }
            }
        },
        // 分鏡二：黛玉閉門不出時的心冷自白
        {
            name: "林黛玉（獨白）",
            text: "「（獨自倚在瀟湘館窗前，垂眸看著空蕩蕩的腰間，唇邊泛起一絲苦笑）原來在他心裡，我的委屈竟這般不值一提，連查個水落石出都不肯……玉珮丟了事小，人心散了才是真。這大觀園再繁華，終究不是我該留戀的地方了。」",
            bg: "images/xiaoxiang.jpg",
            chars: {
                center: { img: "images/daiyu_normal.png", active: true }
            }
        },
        // 分鏡三：數日後深夜抄家大禍降臨
        {
            name: "旁白",
            text: "然而誰也沒想到，那名翻牆逃走的藍衣眼線，竟將白玉珮交給了朝廷對頭，偽造出賈府「私通外官」的鐵證。",
            bg: "images/官兵進園.png",
            chars: {}
        },
        {
            name: "旁白",
            text: "數日後深夜，急促的馬蹄聲踏碎了大觀園的寧靜，官兵奉旨查抄榮寧二府！你衝出怡紅院想去找她們，卻只見昔日雕梁畫棟火光沖天，眾人早已在混亂中各自飄零——",
            chars: {}
        },
        // 分鏡四：最終悔恨與原著悲劇收尾
        {
            name: "你",
            text: "「（望著滿園殘垣與飄落的枯葉，這才悔恨交加）若當初在瀟湘館，我能再細心一點找出真相……是不是一切都會不一樣？」",
            chars: {}
        },
        {
            name: "旁白",
            text: "好一似食盡鳥投林，落了片白茫茫大地真乾淨——太虛幻境的預言終究應驗，一切繁華，不過是一場大夢。",
            bg: "images/白茫茫大地.png",
            chars: {}
        },
        {
            name: "旁白",
            text: "你向父親拜別並出家遠去，披著大紅猩猩氈斗篷、在漫天大雪的曠野漸漸遠去。",
            chars: {}
        }
    ]
};

// 開始遊戲
function startGame() {
    document.getElementById("home-screen").style.display = "none";
    document.getElementById("story-screen").style.display = "block";

    gameState.currentNode = "start";
    gameState.stepIndex = 0;
    gameState.firstChoice = null;
    gameState.poemChoice = null;
    gameState.clues = { window: false, tea: false, people: false };

    const nextBtn = document.getElementById("next-btn");
    nextBtn.textContent = "繼續 ▶";
    nextBtn.onclick = nextDialogue;

    renderScene();
}

// 切換背景音樂專用函式
function changeBGM(bgmPath) {
    const bgm = document.getElementById("bgm-player");
    if (!bgm || !bgmPath) return;

    if (bgm.getAttribute("src") === bgmPath) {
        if (!gameState.isMuted && bgm.paused) {
            bgm.play().catch(err => console.log("音樂播放等待互動：", err));
        }
        return;
    }

    bgm.src = bgmPath;
    bgm.volume = 0.2;
    if (!gameState.isMuted) {
        bgm.play().catch(err => console.log("音樂播放等待互動：", err));
    }
}

// 切換背景音樂開關按鈕
function toggleBGM() {
    const bgm = document.getElementById("bgm-player");
    const bgmBtn = document.getElementById("bgm-btn");
    if (!bgm) return;

    if (gameState.isMuted) {
        gameState.isMuted = false;
        bgm.play().catch(err => console.log("播放失敗：", err));
        bgmBtn.textContent = "🔊 音樂：開";
    } else {
        gameState.isMuted = true;
        bgm.pause();
        bgmBtn.textContent = "🔇 音樂：關";
    }
}

// 控制單一立繪槽位（左、中、右）的顯示與漸顯動畫
function updateSlot(elementId, charData) {
    const el = document.getElementById(elementId);
    if (charData && charData.img) {
        if (!el.src.endsWith(charData.img)) {
            el.classList.remove("show");
            el.src = charData.img;
        }
        
        if (charData.active === false) {
            el.classList.add("dim");
        } else {
            el.classList.remove("dim");
        }

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                el.classList.add("show");
            });
        });
    } else {
        el.classList.remove("show");
        el.classList.remove("dim");
    }
}

// 動態產生「尚未調查的線索選項」
function getAvailableClueChoices() {
    const list = [];
    if (!gameState.clues.window) {
        list.push({ key: "CLUE_WIN", text: "🔍 調查：半開的湘妃竹窗台與外頭泥地", nextNode: "clue_window_node" });
    }
    if (!gameState.clues.tea) {
        list.push({ key: "CLUE_TEA", text: "🔍 調查：書桌上的茶盤與剛送來的燕窩食盒", nextNode: "clue_tea_node" });
    }
    if (!gameState.clues.people) {
        list.push({ key: "CLUE_PPL", text: "🔍 觀察：寶釵與黛玉方才站立的位置與神情", nextNode: "clue_people_node" });
    }
    return list;
}

// 渲染目前畫面與對話
function renderScene() {
    const nodeList = storyNodes[gameState.currentNode];
    const scene = nodeList[gameState.stepIndex];

    const storyScreen = document.getElementById("story-screen");
    const nameBox = document.querySelector(".character-name");
    const textBox = document.getElementById("dialogue-text");
    const choicesBox = document.getElementById("choices-box");
    const nextBtn = document.getElementById("next-btn");

    if (scene.bg) {
        storyScreen.style.backgroundImage =
            'linear-gradient(rgba(30, 20, 15, 0.08), rgba(30, 20, 15, 0.18)), url("' + scene.bg + '")';
    }

    if (scene.bgm) {
        changeBGM(scene.bgm);
    }

    nameBox.textContent = scene.name;
    textBox.textContent = scene.text;

    const chars = scene.chars || {};
    updateSlot("char-left", chars.left);
    updateSlot("char-center", chars.center);
    updateSlot("char-right", chars.right);

    // 判斷是否進入「偵探搜證中心」
    if (scene.isInvestigationHub) {
        const remainingClues = getAvailableClueChoices();
        if (remainingClues.length > 0) {
            nextBtn.style.display = "none";
            choicesBox.style.display = "flex";
            choicesBox.innerHTML = "";
            remainingClues.forEach(choice => {
                const btn = document.createElement("button");
                btn.className = "choice-btn";
                btn.textContent = choice.text;
                btn.onclick = () => selectChoice(choice.key, choice.nextNode);
                choicesBox.appendChild(btn);
            });
            return;
        } else {
            // 三條線索全數搜集完畢！自動推進到「指認真相」環節
            gameState.currentNode = "deduction_time";
            gameState.stepIndex = 0;
            renderScene();
            return;
        }
    }

    // 一般選項分支渲染
    if (scene.choices) {
        nextBtn.style.display = "none";
        choicesBox.style.display = "flex";
        choicesBox.innerHTML = "";

        scene.choices.forEach(choice => {
            const btn = document.createElement("button");
            btn.className = "choice-btn";
            btn.textContent = choice.text;
            btn.onclick = () => selectChoice(choice.key, choice.nextNode);
            choicesBox.appendChild(btn);
        });
    } else {
        choicesBox.style.display = "none";
        nextBtn.style.display = "inline-block";
    }
}

// 玩家點擊選項後的處理
function selectChoice(choiceKey, nextNodeName) {
    if (choiceKey === "A" || choiceKey === "B" || choiceKey === "C") {
        gameState.firstChoice = choiceKey;
    } else if (choiceKey.startsWith("POEM_")) {
        gameState.poemChoice = choiceKey;
    } else if (choiceKey === "CLUE_WIN") {
        gameState.clues.window = true;
    } else if (choiceKey === "CLUE_TEA") {
        gameState.clues.tea = true;
    } else if (choiceKey === "CLUE_PPL") {
        gameState.clues.people = true;
    }

    gameState.currentNode = nextNodeName;
    gameState.stepIndex = 0;
    renderScene();
}

// 點擊「繼續 ▶」推進劇情
function nextDialogue() {
    const nodeList = storyNodes[gameState.currentNode];
    const currentScene = nodeList[gameState.stepIndex];

    // 如果查完一條線索，自動返回「搜證中心」繼續查下一條
    if (currentScene.returnToHub) {
        gameState.currentNode = "mystery_start";
        gameState.stepIndex = 4; // 回到搜證選項那一步
        renderScene();
        return;
    }

    if (currentScene.nextNode) {
        gameState.currentNode = currentScene.nextNode;
        gameState.stepIndex = 0;
        renderScene();
        return;
    }

    gameState.stepIndex++;

        if (gameState.stepIndex < nodeList.length) {
        renderScene();
    } else {
        const nextBtn = document.getElementById("next-btn");
        nextBtn.textContent = "全劇終・重新遊玩";
        nextBtn.onclick = function() {
            alert("恭喜完成《紅樓夢》互動視覺小說！\n\n點擊「確定」可重新開始，體驗其他分支與結局！");
            
            // 儲存已預載的圖片物件，防止手機瀏覽器偷清記憶體
const preloadedCache = [];

function preloadAllImages() {
    const imageUrls = new Set();

    Object.values(storyNodes).forEach(nodeList => {
        nodeList.forEach(scene => {
            if (scene.bg) imageUrls.add(scene.bg);
            if (scene.chars) {
                Object.values(scene.chars).forEach(charObj => {
                    if (charObj && charObj.img) imageUrls.add(charObj.img);
                });
            }
        });
    });

    let loadedCount = 0;
    const totalCount = imageUrls.size;
    const startBtn = document.querySelector("#home-screen button");

    if (startBtn && totalCount > 0) {
        startBtn.textContent = "畫卷載入中 (0/" + totalCount + ")...";
    }

    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
        preloadedCache.push(img); // 鎖定在記憶體裡

        // 載入並強制解碼完成後更新進度
        const onDone = () => {
            loadedCount++;
            if (startBtn) {
                if (loadedCount < totalCount) {
                    startBtn.textContent = "畫卷載入中 (" + loadedCount + "/" + totalCount + ")...";
                } else {
                    startBtn.textContent = "開始遊戲";
                }
            }
        };

        if (img.decode) {
            img.decode().then(onDone).catch(onDone);
        } else {
            img.onload = onDone;
            img.onerror = onDone;
        }
    });
}

// 確保無論何時執行都能立刻觸發預載
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", preloadAllImages);
} else {
    preloadAllImages();
}


            startGame();
        };
    }
}
