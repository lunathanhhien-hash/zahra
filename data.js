/* Chinese Learning Hub — dữ liệu học.
   NGUỒN: 新HSK教程 1/2/3 (外语教学与研究出版社) — bản scan do người dùng tải lên.
   - Chữ Hán, pinyin, từ loại, nghĩa tiếng Anh, số trang, track: chép từ giáo trình (src:'book').
   - Nghĩa tiếng Việt, bản dịch, phân tích câu, câu hỏi đọc hiểu: AI bổ sung (src:'ai').
   Bài khóa của sách đã được bỏ; mỗi 课文 dùng một ngoại truyện quán Mèo Cam (data7.js). Hiện đã trích xuất: HSK 1, Bài 1–3. Các bài khác chỉ có tên bài + ngữ pháp theo mục lục. */

const LEVELS = [
 {id:'1', name:'HSK 1', book:'新HSK教程 1', file:'新HSK1教程3_0.pdf', lessons:[
  [1,'AI小语，你好！','Hello, AI Xiaoyu!','Chào AI Tiểu Ngữ!','001',''],
  [2,'我叫李文','My name is Li Wen','Tôi tên là Lý Văn','005','汉语的基本语序=Basic Word Order in Chinese'],
  [3,'我是中国人','I’m Chinese','Tôi là người Trung Quốc','010','“是”字句=“是” Sentence;结构助词“的”=Structural Particle “的”;用“吗”的是非问句=Yes-No Question with “吗”'],
  [4,'我有两个孩子','I have two children','Tôi có hai đứa con','018','“有”字句（1）=“有” Sentence (1);数字的表达=Expression of Numbers;语气助词“呢”（1）=Modal Particle “呢” (1);名量词和数量结构=Nominal Measure Words and [Num+M+(N)] Structure'],
  [5,'今天我休息','I’m off today','Hôm nay tôi nghỉ','027','时间的表达（1）=Expression of Time (1);名词谓语句=Nominal-Predicate Sentences;能愿动词“会”=Modal Verb “会”'],
  [6,'你的手机号是多少？','What’s your cell phone number?','Số điện thoại của bạn là bao nhiêu?','035','能愿动词“想”=Modal Verb “想”;连动句（1）=Serial Verb Sentences (1);疑问代词“怎么”=Interrogative Pronoun “怎么”'],
  [7,'我晚上六点半下班','I’ll finish work at 6:30 in the evening','Tôi tan làm lúc 6 rưỡi tối','045','时间的表达（2）=Expression of Time (2);语气助词“吧”（1）=Modal Particle “吧” (1);副词、时间词语作状语的位置=Position of Adverbs and Time Expressions as Adverbials;语气助词“呢”（2）=Modal Particle “呢” (2)'],
  [8,'我爸爸也在医院工作','My father also works at a hospital','Bố tôi cũng làm việc ở bệnh viện','054','方位词=Positional Words;介词“在”=Preposition “在”;能愿动词“能”=Modal Verb “能”'],
  [9,'我明天上午在学校学习','I’ll be studying at school tomorrow morning','Sáng mai tôi học ở trường','061','存现句（1）=Existential Sentences (1);时间词语和处所词语同时作状语的顺序=Sequence of Time and Location Expressions When Used as Adverbials Simultaneously;表示序数的“第”=“第” Indicating Ordinal Numbers'],
  [10,'这儿的苹果真便宜！','The apples here are really affordable!','Táo ở đây rẻ thật!','070','钱数的表达=Expression of Amount of Money;形容词谓语句=Adjectival-Predicate Sentences;疑问代词“怎么样”=Interrogative Pronoun “怎么样”'],
  [11,'我读大学呢','I’m studying at university','Tôi đang học đại học','078','正反问=Affirmative-Negative Questions;时间副词“在/正在”=Temporal Adverbs “在/正在”;能愿动词“要”=Modal Verb “要”'],
  [12,'昨天下雪了','It snowed yesterday','Hôm qua tuyết rơi','086','非主谓句=Non-Subject-Predicate Sentences;语气助词“了”（1）=Modal Particle “了” (1);“太……了”格式=“太……了” Pattern'],
  [13,'请给我一杯茶','I’ll have a cup of tea, please','Cho tôi một tách trà','095','能愿动词“可以”=Modal Verb “可以”;“动词+一下”结构=“Verb+一下” Structure;双宾语句（1）=Double-Object Sentences (1)'],
  [14,'我看了一个电影','I watched a movie','Tôi đã xem một bộ phim','103','动态助词“了”（2）=Aspect Particle “了” (2);离合词（1）=Separable Words (1);范围副词“都”=Scope Adverb “都”'],
  [15,'大兴机场见！','See you at Daxing Airport!','Hẹn gặp ở sân bay Đại Hưng!','112','并列复句“……，还/也……”=Coordinate Compound Sentence “……，还/也……”']
 ]},
 {id:'2', name:'HSK 2', book:'新HSK教程 2', file:'新HSK2教程3_0__1__2.pdf', lessons:[
  [1,'她请我们吃了北京烤鸭','She treated us to Peking Duck','Cô ấy mời chúng tôi ăn vịt quay Bắc Kinh','001','语气助词“吧”（2）;“是……的”句;兼语句'],
  [2,'还是打车去北大吧','Let’s take a taxi to Peking University instead','Hay là bắt taxi đến Bắc Đại đi','010','固定格式“还是……吧”;用“多”表达概数;动词或动词性短语、主谓短语作定语'],
  [3,'我想去西安旅游','I want to visit Xi’an','Tôi muốn đi du lịch Tây An','019','结果补语;动词重叠（1）;动词重叠（2）'],
  [4,'你穿红色的很好看','You look pretty good in red','Bạn mặc màu đỏ rất đẹp','029','动态助词“过”;因果复句“因为……，所以……”;“的”字短语'],
  [5,'第一次去中国朋友家','Visiting a Chinese friend’s home for the first time','Lần đầu đến nhà bạn Trung Quốc','037','简单趋向补语（1）;简单趋向补语（2）;固定格式“都……了”'],
  [6,'小雪，生日快乐！','Happy birthday, Xiaoxue!','Tiểu Tuyết, sinh nhật vui vẻ!','046','形容词重叠;固定短语“什么的”;结构助词“地”'],
  [7,'他篮球打得很好','He plays basketball very well','Anh ấy chơi bóng rổ rất giỏi','056','紧缩复句“一……就……”;状态补语（1）;状态补语（2）'],
  [8,'虽然你忘了，但是我记得','Even though you forgot, I remembered','Tuy bạn quên nhưng tôi vẫn nhớ','064','比较句（1）;比较句（2）;转折复句“虽然……，但是……”'],
  [9,'我去买杯奶茶','I’m going to buy a cup of bubble tea','Tôi đi mua cốc trà sữa','073','比较句（3）;动词“离”;时量补语（1）'],
  [10,'就要考试了','The exam is coming','Sắp thi rồi','084','主谓谓语句;选择问句;固定格式“要/快/快要/就要……了”'],
  [11,'我最喜欢吃中国菜','I like Chinese food the most','Tôi thích ăn món Trung Quốc nhất','093','动态助词“着”（1）;动态助词“着”（2）;程度副词“最”'],
  [12,'这里比北京冷多了','It’s much colder here than in Beijing','Ở đây lạnh hơn Bắc Kinh nhiều','102','比较句（4）;比较句（5）;比较句（6）'],
  [13,'我们爱上中文课','We love attending Chinese class','Chúng tôi thích giờ học tiếng Trung','112','双宾语句（2）;比较句（7）;比较句（8）'],
  [14,'一个人过年多没意思啊','It’s boring to celebrate the Spring Festival alone','Ăn Tết một mình buồn lắm','121','存现句（2）;程度副词“多”;复合趋向补语'],
  [15,'我想再去一次中国','I want to go to China again','Tôi muốn đi Trung Quốc lần nữa','130','动量补语（1）;动量补语（2）;“有”字句（2）']
 ]},
 {id:'3', name:'HSK 3', book:'新HSK教程 3', file:'新HSK3教程3_0.pdf', lessons:[
  [1,'我们去机场接你们','We will pick you up at the airport','Chúng tôi ra sân bay đón các bạn','001','固定短语“看上去/看起来”;疑问代词的非疑问用法（1）;多项定语'],
  [2,'你们想吃什么就点什么','You can order whatever you feel like','Các bạn muốn ăn gì thì gọi nấy','010','并列复句“又……又……”;疑问代词的非疑问用法（2）;疑问代词的非疑问用法（3）'],
  [3,'这个小区挺好的','This neighborhood is pretty nice','Khu dân cư này khá tốt','019','程度副词“挺”;程度补语（1）;“就”和“才”'],
  [4,'这家宾馆跟别的都不一样','This hotel is unlike any other','Khách sạn này không giống những nơi khác','029','固定格式“一……也/都+不/没……”;比较句（9）;固定格式“除了……（以外），……都/还/也……”'],
  [5,'这样的照片才好看','Photos like these are the best','Ảnh như thế này mới đẹp','038','程度补语（2）;量词重叠;存现句（3）;紧缩复句“……了……就……”'],
  [6,'高铁上还可以点外卖','You can even order takeout on a high-speed train','Trên tàu cao tốc còn gọi được đồ ăn','047','固定格式“该……了”;假设复句“如果……，就……”;固定短语“越来越”'],
  [7,'那条裙子比短裤更好看','That skirt looks better than the shorts','Chiếc váy kia đẹp hơn quần đùi','057','连动句（2）;比较句（10）;程度补语（3）;递进复句“不但……，而且……”'],
  [8,'今天我出院了','Today I was discharged from the hospital','Hôm nay tôi xuất viện','067','趋向补语的引申用法（1）;离合词（2）;时量补语（2）;固定格式“……以前/以后/前/后”'],
  [9,'打不好没关系','It doesn’t matter if you don’t play well','Chơi không giỏi cũng không sao','076','目的复句“为了……，……”;可能补语;固定格式“越A越B”'],
  [10,'你明天再把书还给我','You can return the book to me tomorrow','Ngày mai bạn trả sách cho tôi nhé','086','“把”字句（1）;固定格式“在……上/中/下”;“把”字句（2）'],
  [11,'看来我没办法解决这个问题','It seems I can’t solve this problem','Xem ra tôi không giải quyết được vấn đề này','095','“还是”和“或者”;固定短语“看来”;“把”字句（3）;固定格式“对……来说”'],
  [12,'这个季节天气变化很快','The weather changes rapidly in this season','Mùa này thời tiết thay đổi rất nhanh','104','选择复句“或者……，或者……”;趋向补语的引申用法（2）;范围副词“就”;趋向补语的引申用法（3）'],
  [13,'我的新邻居来自英国','My new neighbors come from the UK','Hàng xóm mới của tôi đến từ Anh','115','假设复句“……的话，就……”;“把”字句（4）;并列复句“一边……，一边……”'],
  [14,'这本书被别人借走了','This book is checked out','Cuốn sách này bị người khác mượn mất rồi','124','被动句（1）;承接复句“先……，再/然后……”;固定格式“×什么（啊）”'],
  [15,'我是半个南京人','I am basically half a Nanjing local','Tôi là nửa người Nam Kinh','133','介词“根据”;数量重叠;固定短语“在……看来”;固定短语“不一会儿”'],
  [16,'我听说有的熊猫出国了','I heard that some pandas have gone abroad','Tôi nghe nói có gấu trúc đã ra nước ngoài','144','并列复句“一会儿……，一会儿……”;介词“关于”;固定短语“一般来说”;比较句（11）'],
  [17,'我要多向认真的人学习','I will learn from people who are careful','Tôi phải học hỏi nhiều ở người nghiêm túc','154','介词“向”;反问句“不是……吗？”;递进复句“……，更……”;条件复句“只有……，才……”'],
  [18,'我学会了包饺子','I’ve learned how to make jiaozi','Tôi đã học được cách gói sủi cảo','163','概数表达法;“刚才”和“刚刚”;条件复句“只要……，就……”;固定格式“从……起”']
 ]}
];

/* Mục tiêu bài học (dịch từ phần 目标 của sách) */
const OBJECTIVES = {
 '1.1':['Nghe hiểu và dùng được lời chào hỏi, cảm ơn, tạm biệt lịch sự.','Hiểu phép lịch sự trong giao tiếp tiếng Trung; nghe hiểu và dùng được đại từ kính trọng 您.'],
 '1.2':['Nghe hiểu lời tự giới thiệu và tự giới thiệu bằng tên tiếng Trung.','Nghe hiểu và dùng lời xin lỗi: nói 对不起, đáp 没关系.','Nắm trật tự từ cơ bản của tiếng Trung.','Hiểu cấu trúc họ tên của người Trung Quốc.'],
 '1.3':['Nghe hiểu và dùng câu chữ 是 để nói «là ai / thuộc loại gì».','Nắm cách dùng trợ từ kết cấu 的.','Nắm cách đặt câu hỏi có/không với 吗.']
};

/* Bài khóa. line = [người nói, chữ Hán, pinyin, bản dịch Việt (AI), tách từ, phân tích cấu trúc (AI), [ngữ pháp]] */
const TEXTS = {
 '1.1.1':{p:'001',au:'1-1',wau:'1-2',scene:'',lines:[]},
 '1.1.2':{p:'002',au:'1-3',wau:'1-4',scene:'',lines:[]},
 '1.1.3':{p:'003',au:'1-5',wau:'1-6',scene:'',lines:[]},
 '1.2.1':{p:'005–006',au:'2-1',wau:'2-2',scene:'',lines:[]},
 '1.2.2':{p:'007',au:'2-3',wau:'2-4',scene:'',lines:[]},
 '1.2.3':{p:'008–009',au:'2-5',wau:'2-6',scene:'',lines:[]},
 '1.3.1':{p:'010–011',au:'3-1',wau:'3-2',scene:'',lines:[]},
 '1.3.2':{p:'012–013',au:'3-3',wau:'3-4',scene:'',lines:[]},
 '1.3.3':{p:'013–014',au:'3-5',wau:'3-6',scene:'',lines:[]}
};

/* Từ mới theo TỪNG bài khóa. [chữ, pinyin, từ loại (pn = danh từ riêng), nghĩa Anh (sách), nghĩa Việt (AI), ghi chú cách dùng (AI/sách)] */
const VOCAB_RAW = {
 '1.1.1':[['你好','nǐ hǎo','','hello','xin chào','Lời chào dùng được mọi lúc trong ngày.'],['王老师','Wáng lǎoshī','pn','Ms. Wang','cô giáo Vương','Họ đứng trước chức danh: 王 + 老师.']],
 '1.1.2':[['大家','dàjiā','pron.','everybody','mọi người'],['好','hǎo','adj.','good; fine','tốt, khỏe'],['学生','xuéshēng','n.','student','học sinh'],['们','men','suf.','used after a personal pronoun or a noun to show plural number','(hậu tố chỉ số nhiều)','Gắn sau đại từ hoặc danh từ chỉ người: 你们, 学生们, 同学们.'],['老师','lǎoshī','n.','teacher','thầy giáo, cô giáo'],['您','nín','pron.','you','ngài, ông, bà (kính trọng)','Kính ngữ của 你 (chú thích 小语助力, tr.002).'],['你们','nǐmen','pron.','(plural) you','các bạn, các anh chị']],
 '1.1.3':[['谢谢','xièxie','v.','thank you','cảm ơn'],['不客气','bú kèqi','','you’re welcome','không có gì, đừng khách sáo','Dùng để đáp lời cảm ơn.'],['同学','tóngxué','n.','classmate','bạn học'],['再见','zàijiàn','v.','goodbye','tạm biệt']],
 '1.2.1':[['请问','qǐngwèn','v.','excuse me','xin hỏi','Lời lịch sự mở đầu câu hỏi (chú thích 小语助力, tr.006).'],['你','nǐ','pron.','(singular) you','bạn, anh, chị'],['叫','jiào','v.','be called as','tên là, gọi là'],['什么','shénme','pron.','what','gì, cái gì'],['名字','míngzi','n.','name','tên'],['我','wǒ','pron.','I; me','tôi']],
 '1.2.2':[['不','bù','adv.','not; no','không','Đọc thành bú khi đứng trước âm tiết thanh 4: 不是 bú shì.'],['是','shì','v.','be','là'],['对不起','duìbuqǐ','v.','sorry','xin lỗi'],['没关系','méi guānxi','','that’s all right; never mind','không sao','Dùng để đáp lời xin lỗi.'],['没事','méishì','v.','it doesn’t matter','không sao, không có gì','Cách nói khẩu ngữ thay cho 没关系 (chú thích 小语助力, tr.007).']],
 '1.2.3':[['很','hěn','adv.','very','rất'],['高兴','gāoxìng','adj.','glad; happy','vui, vui mừng'],['认识','rènshi','v.','know; become acquainted with','quen, làm quen'],['也','yě','adv.','also; too','cũng','Luôn đứng sau chủ ngữ và trước động từ/tính từ.']],
 '1.3.1':[['人','rén','n.','human; person','người'],['的','de','part.','used after an attributive','(trợ từ kết cấu, đứng sau định ngữ)'],['中国','Zhōngguó','pn','China','Trung Quốc'],['法国','Fǎguó','pn','France','Pháp'],['中文','Zhōngwén','pn','Chinese language','tiếng Trung']],
 '1.3.2':[['这','zhè','pron.','this','đây, này'],['谁','shéi','pron.','who','ai','Sách ghi hai cách đọc: shéi / shuí.'],['女朋友','nǚpéngyou','n.','girlfriend','bạn gái'],['哪','nǎ','pron.','which','nào'],['国','guó','n.','country','nước, quốc gia'],['她','tā','pron.','she; her','cô ấy, chị ấy'],['泰国','Tàiguó','pn','Thailand','Thái Lan']],
 '1.3.3':[['喂','wèi','int.','hello; hey','a lô'],['姐姐','jiějie','n.','elder sister','chị gái'],['工作','gōngzuò','n.','job','công việc'],['还','hái','adv.','still','vẫn, còn'],['忙','máng','adj.','busy','bận'],['吗','ma','part.','used at the end of a question','(trợ từ nghi vấn, đứng cuối câu hỏi)'],['对','duì','adj.','right','đúng'],['太','tài','adv.','too; excessively','quá, lắm'],['我们','wǒmen','pron.','we; us','chúng tôi, chúng ta'],['想','xiǎng','v.','miss','nhớ']]
};

/* Tên riêng và cụm xuất hiện trong bài khóa nhưng không nằm trong bảng 生词 (chú giải AI) */
const EXTRA = {
 'AI小语':['AI Xiǎoyǔ','pn','AI Tiểu Ngữ (trợ giảng AI)'],'小语':['Xiǎoyǔ','pn','Tiểu Ngữ'],'王一飞':['Wáng Yīfēi','pn','Vương Nhất Phi'],'一飞':['Yīfēi','pn','Nhất Phi'],
 '王一雪':['Wáng Yīxuě','pn','Vương Nhất Tuyết'],'陈天中':['Chén Tiānzhōng','pn','Trần Thiên Trung'],'白家月':['Bái Jiāyuè','pn','Bạch Gia Nguyệt'],'安妮':['Ānnī','pn','An Ni (Annie)'],
 '李文':['Lǐ Wén','pn','Lý Văn'],'学生们':['xuéshēngmen','n.','các học sinh']
};

const POS = {'pron.':'đại từ','adj.':'tính từ','n.':'danh từ','suf.':'hậu tố','v.':'động từ','adv.':'phó từ','part.':'trợ từ','int.':'thán từ','pn':'danh từ riêng','':'cụm từ'};

/* Ngữ pháp có nội dung chi tiết. book = giải thích dịch từ 小语讲堂; ai = phần AI bổ sung. ex = [chữ, pinyin, dịch, nguồn] */
const GRAMMAR = {
 'g1.2-1':{lesson:'1.2',p:'008',zh:'汉语的基本语序',vi:'Trật tự từ cơ bản của tiếng Trung',formula:'Chủ ngữ + Vị ngữ + Tân ngữ',
  book:'Trật tự từ cơ bản của tiếng Trung là: chủ ngữ + vị ngữ + tân ngữ. Ví dụ: 我 (chủ ngữ) 叫 (vị ngữ) 陈天中 (tân ngữ).',
  pos:'Chủ ngữ đứng đầu, động từ ở giữa, tân ngữ ở cuối, giống trật tự câu tiếng Việt.',
  use:'Câu hỏi có từ để hỏi (什么, 谁, 哪) giữ nguyên trật tự câu trần thuật: từ để hỏi nằm đúng chỗ của phần cần hỏi. Phó từ (不, 也, 很) đứng trước động từ hoặc tính từ.',
  ex:[['你叫什么名字？','Nǐ jiào shénme míngzi?','Bạn tên là gì?','book'],['我叫白家月。','Wǒ jiào Bái Jiāyuè.','Tôi tên là Bạch Gia Nguyệt.','book'],['我是学生。','Wǒ shì xuéshēng.','Tôi là học sinh.','book'],['我认识王老师。','Wǒ rènshi Wáng lǎoshī.','Tôi quen cô Vương.','ai']],
  err:['✗ 什么名字你叫？ → ✓ 你叫什么名字？ Không đảo từ để hỏi lên đầu câu.','✗ 我是也学生。 → ✓ 我也是学生。 Phó từ 也 đứng trước động từ.'],
  cmp:'So với tiếng Việt: trật tự chủ–vị–tân giống nhau, nhưng định ngữ tiếng Trung đứng TRƯỚC danh từ (我的老师 = giáo viên của tôi).'},
 'g1.3-1':{lesson:'1.3',p:'011',zh:'“是”字句',vi:'Câu chữ 是',formula:'A + 是 + B　·　Phủ định: A + 不是 + B',
  book:'Biểu thị người hoặc sự vật bằng cái gì, hoặc thuộc loại gì. Dạng phủ định là 不是.',
  pos:'是 đứng giữa hai thành phần danh từ. Phó từ 不, 也 đứng ngay trước 是.',
  use:'Dùng để nói danh tính, nghề nghiệp, quốc tịch. Không dùng 是 trước tính từ làm vị ngữ: nói 我很忙, không nói 我是忙. 不 đọc thành bú trước 是.',
  ex:[['我是法国人。','Wǒ shì Fǎguó rén.','Tôi là người Pháp.','book'],['她是中文老师。','Tā shì Zhōngwén lǎoshī.','Cô ấy là giáo viên tiếng Trung.','book'],['我老师不是法国人。','Wǒ lǎoshī bú shì Fǎguó rén.','Giáo viên của tôi không phải người Pháp.','book'],['这是我同学。','Zhè shì wǒ tóngxué.','Đây là bạn học của tôi.','ai']],
  err:['✗ 我是很忙。 → ✓ 我很忙。 Vị ngữ tính từ không cần 是.','✗ 她是不泰国人。 → ✓ 她不是泰国人。 不 đứng ngay trước 是.'],
  cmp:'是 và 叫: 叫 dùng để nói tên (我叫李文); 是 dùng để nói danh tính, nghề nghiệp, quốc tịch (我是学生).'},
 'g1.3-2':{lesson:'1.3',p:'011–012',zh:'结构助词“的”',vi:'Trợ từ kết cấu 的',formula:'Định ngữ + 的 + Trung tâm ngữ',
  book:'Trợ từ kết cấu 的 đặt giữa định ngữ và trung tâm ngữ, biểu thị quan hệ sở hữu. Nếu trước 的 là đại từ nhân xưng, sau 的 là từ chỉ quan hệ thân tộc hoặc danh từ chỉ người thì có thể lược 的.',
  pos:'Người sở hữu đứng trước, người/vật được sở hữu đứng sau: ngược với tiếng Việt («của tôi» đứng sau, còn 我的 đứng trước).',
  use:'Giữ 的 với đồ vật và khái niệm (你的名字). Có thể lược 的 khi nói về người thân, thầy cô, bạn bè (我妈妈, 我老师, 你同学).',
  ex:[['白家月的中文老师','Bái Jiāyuè de Zhōngwén lǎoshī','giáo viên tiếng Trung của Bạch Gia Nguyệt','book'],['你的名字','nǐ de míngzi','tên của bạn','book'],['我老师','wǒ lǎoshī','giáo viên của tôi','book'],['你同学','nǐ tóngxué','bạn học của bạn','book'],['她的工作','tā de gōngzuò','công việc của cô ấy','ai']],
  err:['✗ 老师的我 → ✓ 我的老师. Người sở hữu phải đứng trước 的.','✗ 我老师的 (thiếu danh từ phía sau) → ✓ 我的老师.'],
  cmp:'的 trong 我的老师 là trợ từ sở hữu. Đừng nhầm với cách đặt «của» sau danh từ trong tiếng Việt.'},
 'g1.3-3':{lesson:'1.3',p:'014–015',zh:'用“吗”的是非问句',vi:'Câu hỏi có/không với 吗',formula:'Câu trần thuật + 吗？',
  book:'吗 là trợ từ ngữ khí, thường đứng ở cuối câu để biểu thị nghi vấn. Cấu trúc cơ bản: ……吗？',
  pos:'吗 luôn nằm ở cuối câu, ngay trước dấu hỏi.',
  use:'Giữ nguyên trật tự câu trần thuật, chỉ thêm 吗. Trả lời bằng cách lặp lại động từ hoặc tính từ: 是 / 不是, 忙 / 不忙, hoặc dùng 对.',
  ex:[['你也很忙吗？','Nǐ yě hěn máng ma?','Bạn cũng rất bận à?','book'],['你是他的中文老师吗？','Nǐ shì tā de Zhōngwén lǎoshī ma?','Bạn là giáo viên tiếng Trung của anh ấy phải không?','book'],['你有姐姐吗？','Nǐ yǒu jiějie ma?','Bạn có chị gái không?','book'],['她是泰国人吗？','Tā shì Tàiguó rén ma?','Cô ấy là người Thái Lan phải không?','ai']],
  err:['✗ 这是谁吗？ → ✓ 这是谁？ Câu đã có từ để hỏi (谁, 什么, 哪) thì không thêm 吗.','✗ 吗你忙？ → ✓ 你忙吗？ 吗 luôn ở cuối câu.'],
  cmp:'Câu hỏi với từ để hỏi (什么 / 谁 / 哪) hỏi một thông tin cụ thể; câu hỏi 吗 chỉ hỏi đúng hay sai.'}
};

/* Câu hỏi viết tay. o = [nội dung, đúng?, vì sao]. src: 'book' = bài tập trong sách (đáp án do AI xác định), 'ai' = AI soạn */
const GQ = [
 {g:'g1.2-1',ui:'single',k:'mcq1',p:'Câu nào đúng trật tự từ?',o:[['我叫李文。',1,'Chủ ngữ 我 + vị ngữ 叫 + tân ngữ 李文.'],['叫我李文。',0,'Động từ 叫 không đứng trước chủ ngữ.'],['李文叫我。',0,'Đổi chỗ chủ ngữ và tân ngữ làm nghĩa thành «Lý Văn gọi tôi».'],['我李文叫。',0,'Tân ngữ phải đứng sau động từ.']],e:'Trật tự cơ bản: chủ ngữ + vị ngữ + tân ngữ.'},
 {g:'g1.2-1',ui:'multi',k:'mcqN',p:'Chọn TẤT CẢ các câu đúng trật tự từ.',o:[['我是学生。',1,'Chủ ngữ + 是 + tân ngữ.'],['你叫什么名字？',1,'Từ để hỏi 什么 ở đúng vị trí tân ngữ.'],['什么名字你叫？',0,'Từ để hỏi không đảo lên đầu câu.'],['我学生是。',0,'Động từ 是 phải đứng trước tân ngữ.']],e:'Câu hỏi có từ để hỏi vẫn giữ trật tự chủ ngữ + vị ngữ + tân ngữ.'},
 {g:'g1.2-1',ui:'order',k:'order',p:'Sắp xếp thành câu: «Bạn tên là gì?»',tokens:['你','叫','什么','名字'],e:'你 (chủ ngữ) + 叫 (vị ngữ) + 什么名字 (tân ngữ).'},
 {g:'g1.3-1',ui:'single',k:'mcq1',p:'Dạng phủ định của câu 我是法国人 là gì?',o:[['我不是法国人。',1,'不 đứng ngay trước 是.'],['我是不法国人。',0,'不 phải đứng trước 是, không đứng sau.'],['不我是法国人。',0,'不 không đứng trước chủ ngữ.'],['我没是法国人。',0,'是 được phủ định bằng 不, không dùng 没.']],e:'Phủ định của 是 là 不是 (đọc bú shì).'},
 {g:'g1.3-1',ui:'single',k:'mcq1',p:'Câu nào dùng 是 KHÔNG đúng?',o:[['我是很忙。',1,'Vị ngữ là tính từ 忙 thì không dùng 是: 我很忙.'],['我是学生。',0,'Đúng: 是 nối hai danh từ.'],['她是中文老师。',0,'Đúng: nói nghề nghiệp bằng 是.'],['这是我女朋友。',0,'Đúng: 这 + 是 + danh từ.']],e:'是 nối hai thành phần danh từ; tính từ làm vị ngữ đi với 很.'},
 {g:'g1.3-1',ui:'single',k:'blank',p:'Điền vào chỗ trống: «Cô ấy là người Thái Lan.»',zh:'她____泰国人。',o:[['是',1,'A + 是 + B.'],['叫',0,'叫 dùng để nói tên, không dùng cho quốc tịch.'],['很',0,'很 đứng trước tính từ, không nối hai danh từ.'],['吗',0,'吗 chỉ đứng cuối câu hỏi.']],e:'Nói quốc tịch: chủ ngữ + 是 + tên nước + 人.'},
 {g:'g1.3-2',ui:'single',k:'mcq1',p:'«Giáo viên của tôi» nói thế nào?',o:[['我的老师',1,'Người sở hữu 我 + 的 + 老师.'],['老师的我',0,'Nghĩa thành «tôi của giáo viên».'],['我老师的',0,'Sau 的 thiếu danh từ trung tâm.'],['的我老师',0,'的 không đứng đầu cụm.']],e:'Định ngữ + 的 + trung tâm ngữ.'},
 {g:'g1.3-2',ui:'multi',k:'mcqN',p:'Theo quy tắc trong sách, cụm nào có thể lược 的? Chọn TẤT CẢ.',o:[['我（的）妈妈',1,'Đại từ nhân xưng + từ chỉ người thân.'],['你（的）同学',1,'Đại từ nhân xưng + danh từ chỉ người.'],['你（的）名字',0,'名字 không phải danh từ chỉ người.'],['白家月（的）中文老师',0,'Trước 的 là tên riêng, không phải đại từ nhân xưng.']],e:'Lược 的 khi trước nó là đại từ nhân xưng và sau nó là từ thân tộc hoặc danh từ chỉ người.'},
 {g:'g1.3-2',ui:'order',k:'order',p:'Sắp xếp thành câu: «Giáo viên tiếng Trung của tôi là người Trung Quốc.»',tokens:['我','的','中文','老师','是','中国','人'],e:'[我的中文老师] + 是 + [中国人].'},
 {g:'g1.3-3',ui:'single',k:'mcq1',p:'Đổi 你很忙 thành câu hỏi có/không.',o:[['你很忙吗？',1,'Thêm 吗 vào cuối câu trần thuật.'],['吗你很忙？',0,'吗 không đứng đầu câu.'],['你吗很忙？',0,'吗 không đứng sau chủ ngữ.'],['你很吗忙？',0,'吗 không chen vào giữa vị ngữ.']],e:'Câu trần thuật + 吗？'},
 {g:'g1.3-3',ui:'single',k:'mcq1',p:'Câu nào SAI?',o:[['这是谁吗？',1,'Câu đã có từ để hỏi 谁 thì không thêm 吗.'],['你是老师吗？',0,'Đúng.'],['你也很忙吗？',0,'Đúng (câu trong bài khóa 3).'],['她是泰国人吗？',0,'Đúng.']],e:'吗 không đi cùng từ để hỏi như 谁, 什么, 哪.'},
 {g:'g1.3-3',ui:'single',k:'blank',src:'book',ref:'选词填空 (1), tr.015',p:'Chọn từ điền vào chỗ trống.',zh:'你工作忙____？',o:[['吗',1,'Câu hỏi có/không kết thúc bằng 吗.'],['哪',0,'哪 đứng trước danh từ (哪国人), không đứng cuối câu.'],['谁',0,'谁 hỏi về người, không hợp nghĩa ở đây.'],['想',0,'想 là động từ, không đứng cuối câu này.']],e:'你工作忙吗？ = Công việc của bạn có bận không?'},
 {l:'1.3',ui:'single',k:'blank',src:'book',ref:'选词填空 (2), tr.015',p:'Chọn từ điền vào chỗ trống.',zh:'我很____你们。',o:[['想',1,'很 + 想 + tân ngữ: rất nhớ.'],['吗',0,'吗 chỉ đứng cuối câu hỏi.'],['谁',0,'谁 là từ để hỏi, không làm vị ngữ.'],['哪',0,'哪 phải đi với danh từ phía sau.']],e:'我很想你们。 = Tôi rất nhớ các bạn.',v:['想']},
 {l:'1.3',ui:'single',k:'blank',src:'book',ref:'选词填空 (3), tr.015',p:'Chọn từ điền vào chỗ trống.',zh:'白家月：你是____国人？',o:[['哪',1,'哪 + 国 + 人: người nước nào.'],['谁',0,'谁 hỏi «ai», không đứng trước 国人.'],['吗',0,'吗 đứng cuối câu.'],['中国人',0,'Thành «中国人国人», thừa từ.']],e:'你是哪国人？ = Bạn là người nước nào?',v:['哪']},
 {l:'1.3',ui:'single',k:'blank',src:'book',ref:'选词填空 (3), tr.015',p:'Chọn từ điền vào câu trả lời của Lý Văn.',zh:'李文：我是____。',o:[['中国人',1,'Lý Văn nói 我是中国人 trong bài khóa 1.'],['哪',0,'哪 dùng trong câu hỏi.'],['谁',0,'谁 dùng trong câu hỏi.'],['想',0,'Không hợp nghĩa sau 是.']],e:'我是中国人。',g:'g1.3-1'},
 {l:'1.3',ui:'single',k:'blank',src:'book',ref:'选词填空 (4), tr.015',p:'Chọn từ điền vào câu hỏi. An Ni trả lời: 她是陈天中的女朋友。',zh:'白家月：她是____？',o:[['谁',1,'Hỏi «cô ấy là ai».'],['哪',0,'哪 cần danh từ phía sau.'],['吗',0,'她是吗？ không thành câu hỏi về danh tính.'],['想',0,'Không hợp nghĩa.']],e:'她是谁？ = Cô ấy là ai?',v:['谁']}
];

/* Câu hỏi đọc hiểu theo từng bài khóa (AI soạn) */
const RC = {};
