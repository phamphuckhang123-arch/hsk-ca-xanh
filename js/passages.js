// Đoạn văn luyện dịch Việt ↔ Trung (tự biên soạn).
// Mỗi đoạn: [sách*100+bài, tên Trung, tên Việt, [[câu Trung tách sẵn thành từ, câu Việt, [các thứ tự khác cũng đúng]], …]]
// {2} sau một từ = nghĩa thứ 2 của chữ đồng hình trong vocab.js (还{1} hái, 还{2} huán…); dấu _ nối các tiếng của một từ tiếng Việt
const SENT_NAMES={"越南":["Yuènán","yuè nán","Việt Nam"],"河内":["Hénèi","hé nèi","Hà Nội"],"上海":["Shànghǎi","shàng hǎi","Thượng Hải"],"北京":["Běijīng","běi jīng","Bắc Kinh"],"西安":["Xī'ān","xī ān","Tây An"],"南京":["Nánjīng","nán jīng","Nam Kinh"],"法国":["Fǎguó","fǎ guó","nước Pháp"],"泰国":["Tàiguó","tài guó","Thái Lan"],"英国":["Yīngguó","yīng guó","nước Anh"],"李文":["Lǐ Wén","lǐ wén","Lý Văn"],"王丽":["Wáng Lì","wáng lì","Vương Lệ"],"王明":["Wáng Míng","wáng míng","Vương Minh"],"小雪":["Xiǎoxuě","xiǎo xuě","Tiểu Tuyết"],"王老师":["Wáng lǎoshī","wáng lǎo shī","thầy/cô Vương"],"李老师":["Lǐ lǎoshī","lǐ lǎo shī","thầy/cô Lý"],"胡医生":["Hú yīshēng","hú yī shēng","bác sĩ Hồ"],"春节":["Chūnjié","chūn jié","Tết Nguyên đán"],"北京烤鸭":["Běijīng kǎoyā","běi jīng kǎo yā","vịt quay Bắc Kinh"],"北京大学":["Běijīng Dàxué","běi jīng dà xué","Đại học Bắc Kinh"]};
const PASSAGES=[
[102,'李文 同学','Bạn học Lý Văn',[
 ['大家 好！ 我 叫 李文。','Chào mọi_người! Tôi tên là Lý_Văn.'],
 ['你们 不 认识 我， 我 也 不 认识 你们。','Các_bạn không quen tôi, tôi cũng không quen các_bạn.'],
 ['没关系！ 请问， 你们 叫 什么 名字？','Không_sao! Xin_hỏi, các_bạn tên là gì?'],
 ['王明、 王丽、 小雪， 你们 好！','Vương_Minh, Vương_Lệ, Tiểu_Tuyết, chào các_bạn!',['你们 好， 王明、 王丽、 小雪！']],
 ['认识 大家， 我 很 高兴。 谢谢 你们！','Được quen mọi_người, tôi rất vui. Cảm_ơn các_bạn!',['我 很 高兴 认识 大家。 谢谢 你们！']]
]],
[102,'我 不 是 王丽','Em không phải Vương Lệ',[
 ['李老师， 您 好！','Em chào cô Lý ạ!',['您 好， 李老师！']],
 ['王丽， 你好！','Chào em, Vương_Lệ!',['你好， 王丽！']],
 ['老师， 对不起， 我 不 是 王丽， 我 叫 小雪。','Thưa cô, em xin_lỗi, em không_phải Vương_Lệ, em tên là Tiểu_Tuyết.',['对不起， 老师， 我 不 是 王丽， 我 叫 小雪。']],
 ['没事， 我 也 不 是 李老师， 我 是 王老师！','Không_sao, cô cũng không_phải cô Lý, cô là cô Vương!'],
 ['对不起， 王老师！ 很 高兴 认识 您！','Em xin_lỗi cô Vương! Em rất vui được quen cô!',['王老师， 对不起！ 很 高兴 认识 您！']]
]],
[103,'王老师 是 我 的 女朋友','Cô Vương là bạn gái của tôi',[
 ['我 的 女朋友 叫 王丽， 她 是 中国 人。','Bạn_gái của tôi tên là Vương_Lệ, cô_ấy là người Trung_Quốc.'],
 ['她 是 中文 老师， 学生 们 叫 她 王老师。','Cô_ấy là giáo_viên tiếng_Trung, các học_sinh gọi cô_ấy là cô Vương.'],
 ['我 也 叫 她 王老师， 她 不 太 高兴。','Tôi cũng gọi cô_ấy là cô Vương, cô_ấy không vui lắm.'],
 ['对， 她 不 是 我 的 老师， 她 是 我 的 女朋友！','Đúng thế, cô_ấy không_phải cô_giáo của tôi, cô_ấy là bạn_gái của tôi!'],
 ['对不起， 王丽！','Xin_lỗi nhé, Vương_Lệ!',['王丽， 对不起！']]
]],
[103,'喂， 姐姐','Alô, chị ơi',[
 ['喂， 姐姐， 我 是 谁？ 你 还{1} 认识 我 吗？','Alô, chị ơi, em là ai? Chị còn nhận_ra em không?'],
 ['对， 对， 我 是 小雪！ 你 还{1} 很 忙 吗？','Đúng, đúng, em là Tiểu_Tuyết! Chị vẫn rất bận à?'],
 ['你 的 工作 太 忙， 大家 很 想 你。','Công_việc của chị bận quá, mọi_người rất nhớ chị.'],
 ['你 也 想 我们 吗？ 我 很 高兴！','Chị cũng nhớ chúng_em à? Em rất vui!'],
 ['没关系， 没关系！ 姐姐， 再见！','Không_sao, không_sao ạ! Tạm_biệt chị!',['没关系， 没关系！ 再见， 姐姐！']]
]],
[104,'我 想 有 一 个 姐姐','Em muốn có một người chị gái',[
 ['王丽， 你好！ 我 叫 小雪， 今年 十五 岁。','Chào chị Vương_Lệ! Em tên là Tiểu_Tuyết, năm_nay mười_lăm tuổi.',['你好， 王丽！ 我 叫 小雪， 今年 十五 岁。']],
 ['我 家 有 五 口 人： 爸爸、 妈妈、 两 个 哥哥 和 我。','Nhà em có năm người: bố, mẹ, hai anh_trai và em.'],
 ['哥哥 们 很 好， 也 很 忙。','Các anh rất tốt, cũng rất bận.'],
 ['我 没有 姐姐， 我 很 想 有 一 个。','Em không có chị_gái, em rất muốn có một người.'],
 ['你 呢？ 你 想 有 一 个 妹妹 吗？','Còn chị? Chị có muốn có một người em_gái không?']
]],
[104,'李老师 的 十 个 孩子','Mười đứa con của cô Lý',[
 ['李老师 有 两 个 孩子， 儿子 九 岁， 女儿 六 岁。','Cô Lý có hai đứa con, con_trai chín tuổi, con_gái sáu tuổi.'],
 ['她 还{1} 有 八 个 越南 学生。','Cô còn có tám học_sinh Việt_Nam.'],
 ['学生 们 很 想 家， 也 很 想 爸爸 妈妈。','Các học_sinh rất nhớ nhà, cũng rất nhớ bố mẹ.'],
 ['李老师 的 家 也 是 学生 们 的 家。','Nhà của cô Lý cũng là nhà của các học_sinh.'],
 ['李老师 有 几 个 孩子？ 十 个！','Cô Lý có mấy đứa con? Mười đứa!']
]],
[105,'爸爸 做 的 饺子','Sủi cảo bố làm',[
 ['今天 是 三 月 八 日， 星期天。','Hôm_nay là ngày tám tháng_ba, chủ_nhật.'],
 ['妈妈 休息， 爸爸 做饭。','Mẹ được nghỉ, bố nấu_cơm.'],
 ['爸爸 会{1} 做 面条儿， 不 会{1} 做 饺子。','Bố biết nấu mì, không biết làm sủi_cảo.'],
 ['妈妈 很 喜欢 饺子， 爸爸 今天 想 做 一些。','Mẹ rất thích sủi_cảo, hôm_nay bố muốn làm một_ít.',['妈妈 很 喜欢 饺子， 今天 爸爸 想 做 一些。']],
 ['他 做 的 饺子 真 大， 不 太 好看。','Sủi_cảo bố làm to thật, không đẹp lắm.'],
 ['没关系， 妈妈 很 高兴， 我们 也 很 高兴！','Không_sao, mẹ rất vui, chúng_tôi cũng rất vui!']
]],
[105,'谁 的 新 电脑','Máy tính mới của ai',[
 ['爸爸 的 新 电脑 真 好看， 大家 很 喜欢 它。','Máy_tính mới của bố đẹp thật, mọi_người rất thích nó.'],
 ['星期 六 妈妈 休息， 电脑 是 妈妈 的。','Thứ_bảy mẹ được nghỉ, máy_tính là của mẹ.',['妈妈 星期 六 休息， 电脑 是 妈妈 的。']],
 ['星期日 哥哥 休息， 电脑 是 哥哥 的。','Chủ_nhật anh_trai được nghỉ, máy_tính là của anh_trai.',['哥哥 星期日 休息， 电脑 是 哥哥 的。']],
 ['今天 星期 一， 爸爸 工作， 我 休息。','Hôm_nay thứ_hai, bố làm_việc, tôi được nghỉ.'],
 ['爸爸 的 新 电脑 是 谁 的？ 今天 是 我 的！','Máy_tính mới của bố là của ai? Hôm_nay là của tôi!']
]],
[106,'爸爸 买 的 东西','Thứ bố mua',[
 ['妈妈 还{1} 没 下班， 爸爸 和 我 去 超市 买 晚饭。','Mẹ vẫn chưa tan_làm, bố và tôi đi siêu_thị mua bữa_tối.'],
 ['我 买 米饭 和 牛奶， 爸爸 去 那边 买 菜。','Tôi mua cơm và sữa, bố sang đằng_kia mua thức_ăn.'],
 ['那边 还{1} 有 新 手机， 非常 好看。','Đằng_kia còn có điện_thoại mới, vô_cùng đẹp.'],
 ['爸爸 没 买 菜， 买 的 是 手机！','Bố không mua thức_ăn, thứ bố mua là điện_thoại!'],
 ['妈妈 不 高兴： 没有 菜， 晚饭 怎么 吃？','Mẹ không vui: không có thức_ăn, bữa_tối ăn thế_nào?'],
 ['没关系， 我 和 妈妈 吃 米饭， 爸爸 吃 手机！','Không_sao, tôi và mẹ ăn_cơm, bố ăn điện_thoại!']
]],
[106,'哥哥 的 包子','Bánh bao của anh trai',[
 ['哥哥 很 喜欢 吃 包子。','Anh_trai tôi rất thích ăn bánh_bao.'],
 ['今天 他 工作 很 忙， 我 坐 出租车 去 买。','Hôm_nay anh_ấy làm_việc rất bận, tôi ngồi taxi đi mua.',['他 今天 工作 很 忙， 我 坐 出租车 去 买。']],
 ['六 个 包子， 两 个 是 我 的， 四 个 是 哥哥 的。','Sáu cái bánh_bao, hai cái là của tôi, bốn cái là của anh_trai.'],
 ['我 的 包子 非常 好吃！','Bánh_bao của tôi vô_cùng ngon!'],
 ['哥哥， 你 的 包子 也 非常 好吃！','Anh ơi, bánh_bao của anh cũng vô_cùng ngon!'],
 ['对不起， 哥哥， 明天 还{1} 去 买！','Xin_lỗi anh, ngày_mai lại đi mua!',['哥哥， 对不起， 明天 还{1} 去 买！']]
]],
[107,'我们 的 十 分钟','Mười phút của chúng tôi',[
 ['姐姐 在 医院 工作， 她 晚上 上班， 早上 下班。','Chị_gái tôi làm_việc ở bệnh_viện, chị_ấy tối đi_làm, sáng tan_làm.'],
 ['我 上午 有 课， 下午 也 有 课， 晚上 在 家。','Buổi_sáng tôi có tiết_học, buổi_chiều cũng có tiết_học, buổi_tối ở nhà.',['上午 我 有 课， 下午 也 有 课， 晚上 在 家。']],
 ['早上 七 点{1} 半， 我们 在 包子 店 见。','Bảy giờ rưỡi sáng, chúng_tôi gặp nhau ở tiệm bánh_bao.',['我们 早上 七 点{1} 半 在 包子 店 见。']],
 ['十 分钟 后， 她 去 休息， 我 去 上课。','Mười phút sau, chị_ấy đi nghỉ, tôi đi học.'],
 ['我 非常 喜欢 这 十 分钟。','Tôi vô_cùng thích mười phút này.']
]],
[107,'我们 八 点{1} 见','Hẹn gặp lúc tám giờ',[
 ['今天 我 和 小雪 去 看 电影， 我们 八 点{1} 见。','Hôm_nay tôi và Tiểu_Tuyết đi xem phim, chúng_tôi gặp nhau lúc tám giờ.'],
 ['早上 七 点{1} 五十 分， 我 在 电影院， 她 不 在。','Bảy giờ năm_mươi phút sáng, tôi ở rạp_chiếu_phim, cô_ấy không có ở đó.'],
 ['十 分钟 后， 电影院 里 还{1} 没有 人。','Mười phút sau, trong rạp_chiếu_phim vẫn không có ai.'],
 ['喂， 小雪， 现在 八 点{1}， 你 在 哪儿？','Alô, Tiểu_Tuyết, bây_giờ là tám giờ, bạn ở đâu?'],
 ['什么？ 我 还{1} 在 家 休息， 我们 晚上 八 点{1} 见！','Cái_gì? Tôi vẫn đang nghỉ ở nhà, chúng_ta gặp nhau lúc tám giờ tối mà!'],
 ['没事， 我 现在 去 上课， 晚上 见 吧！','Không_sao, bây_giờ tôi đi học, tối gặp nhé!',['没事， 现在 我 去 上课， 晚上 见 吧！']]
]],
[108,'书店 外 的 小 猫','Con mèo nhỏ ngoài hiệu sách',[
 ['学校 前 有 一 家 书店， 书店 外 有 一 只{1} 小 猫。','Trước trường_học có một hiệu_sách, ngoài hiệu_sách có một con mèo nhỏ.'],
 ['它 真 漂亮， 下课 后 我 去 看 它。','Nó xinh thật, sau_khi tan_học tôi đến thăm nó.',['它 真 漂亮， 我 下课 后 去 看 它。']],
 ['今天 书店 外 没有 猫， 它 在 哪儿 呢？','Hôm_nay ngoài hiệu_sách không có mèo, nó ở đâu nhỉ?'],
 ['我 到 书店 里， 看见 它 在 桌子 下 休息。','Tôi vào trong hiệu_sách, nhìn_thấy nó đang nghỉ dưới bàn.'],
 ['书店 的 人 很 喜欢 它， 现在 书店 是 它 的 家。','Người ở hiệu_sách rất thích nó, bây_giờ hiệu_sách là nhà của nó.']
]],
[108,'胡医生 的 午饭','Bữa trưa của bác sĩ Hồ',[
 ['胡医生 在 医院 工作， 他 的 病人 很 多。','Bác_sĩ Hồ làm_việc ở bệnh_viện, bệnh_nhân của ông_ấy rất đông.'],
 ['现在 下午 两 点{1}， 他 还{1} 没 吃 午饭。','Bây_giờ là hai giờ chiều, ông_ấy vẫn chưa ăn_trưa.'],
 ['房间 外 还{1} 有 十 个 病人， 他 不 能 去 吃 饭。','Ngoài phòng vẫn còn mười bệnh_nhân, ông_ấy không_thể đi ăn_cơm.'],
 ['房间 里 有 一 个 小 病人， 她 今年 五 岁。','Trong phòng có một bệnh_nhân nhỏ, cô_bé năm_nay năm tuổi.'],
 ['医生， 这 是 妈妈 做 的 饺子， 你 吃 一些 吧！','Bác_sĩ ơi, đây là sủi_cảo mẹ cháu làm, bác ăn một_ít đi ạ!'],
 ['这 是 胡医生 的 午饭， 他 非常 高兴。','Đây là bữa_trưa của bác_sĩ Hồ, ông_ấy vô_cùng vui.']
]],
[109,'小 狗 也 唱 歌','Chú chó nhỏ cũng hát',[
 ['今天 是 星期 六， 我 去 朋友 王明 家 玩。','Hôm_nay là thứ_bảy, tôi đến nhà bạn Vương_Minh chơi.'],
 ['白天 我们 学习 中文， 晚上 看 电视。','Ban_ngày chúng_tôi học tiếng_Trung, buổi_tối xem tivi.',['我们 白天 学习 中文， 晚上 看 电视。']],
 ['电视 上 有 人 唱 中文 歌， 我们 也 唱。','Trên tivi có người hát bài_hát tiếng_Trung, chúng_tôi cũng hát.'],
 ['王明 唱 歌 很 好听， 我 唱 歌 不 好听。','Vương_Minh hát rất hay, tôi hát không hay.'],
 ['我 唱， 外边 的 小 狗 也 唱！','Tôi hát, chú chó nhỏ bên_ngoài cũng hát!'],
 ['小 狗， 你 也 喜欢 中文 歌 吗？','Chó nhỏ ơi, em cũng thích bài_hát tiếng_Trung à?']
]],
[109,'我 的 书 在 哪儿','Sách của tôi ở đâu',[
 ['我 有 一 本 新 书， 是 我 的 第 一 本 中文 书。','Tôi có một quyển sách mới, là quyển sách tiếng_Trung đầu_tiên của tôi.'],
 ['晚上 我 想 读书， 我 的 书 呢？','Buổi_tối tôi muốn đọc_sách, sách của tôi đâu rồi?',['我 晚上 想 读书， 我 的 书 呢？']],
 ['它 不 在 桌子 上， 也 不 在 椅子 上。','Nó không ở trên bàn, cũng không ở trên ghế.'],
 ['爸爸 在 外边 读书， 那 本 书 是 我 的！','Bố ở bên_ngoài đọc_sách, quyển sách đó là của tôi!'],
 ['他 也 想 学习 中文， 我 非常 高兴。','Bố cũng muốn học tiếng_Trung, tôi vô_cùng vui.'],
 ['那， 这 本 书 白天 是 我 的， 晚上 是 他 的。','Thế thì quyển sách này ban_ngày là của tôi, buổi_tối là của bố.',['那， 白天 这 本 书 是 我 的， 晚上 是 他 的。']]
]],
[110,'爸爸 的 新 衣服','Áo mới của bố',[
 ['星期天 我 和 姐姐 去 商店 买 衣服。','Chủ_nhật tôi và chị_gái đến cửa_hàng mua quần_áo.',['我 和 姐姐 星期天 去 商店 买 衣服。']],
 ['这边 的 衣服 真 贵， 一 件 几 千 块！','Quần_áo bên_này đắt thật, một chiếc mấy nghìn tệ!'],
 ['那边 的 很 便宜， 有 一 件 我们 非常 喜欢。','Bên_kia thì rất rẻ, có một chiếc chúng_tôi vô_cùng thích.'],
 ['那 是 男 人 穿 的， 不 是 女 人 穿 的！','Đó là đồ đàn_ông mặc, không_phải đồ phụ_nữ mặc!'],
 ['没关系， 爸爸 能 穿， 我们 买 吧！','Không_sao, bố mặc được, chúng_mình mua đi!'],
 ['现在 爸爸 有 新 衣服， 我 和 姐姐 还{1} 没有。','Bây_giờ bố có áo mới, tôi và chị_gái vẫn chưa có.',['爸爸 现在 有 新 衣服， 我 和 姐姐 还{1} 没有。']]
]],
[110,'十 斤 苹果','Mười cân táo',[
 ['李文， 你好！ 学校 外边 有 一 家 水果 店。','Chào Lý_Văn! Bên_ngoài trường có một cửa_hàng hoa_quả.',['你好， 李文！ 学校 外边 有 一 家 水果 店。']],
 ['那儿 的 苹果 真 便宜， 一 斤 三 块 钱。','Táo ở đó rẻ thật, một cân ba tệ.'],
 ['超市 的 很 贵， 一 斤 九 块 钱。','Ở siêu_thị thì rất đắt, một cân chín tệ.'],
 ['现在 我 家 有 十 斤 苹果！','Bây_giờ nhà tôi có mười cân táo!',['我 家 现在 有 十 斤 苹果！']],
 ['爸爸、 妈妈 和 我 能 吃 多少 呢？','Bố, mẹ và tôi ăn được bao_nhiêu chứ?'],
 ['明天 下课 后 去 我 家 吃 苹果， 怎么样？','Ngày_mai tan_học xong đến nhà tôi ăn táo, được không?']
]],
[111,'弟弟 找 工作','Em trai tìm việc',[
 ['我 弟弟 是 大学生， 正在 找 工作。','Em_trai tôi là sinh_viên, đang tìm việc_làm.'],
 ['昨天 他 去 一 家 饭店， 问 那里 要 不 要 人。','Hôm_qua em_ấy đến một nhà_hàng, hỏi ở đó có cần người không.',['他 昨天 去 一 家 饭店， 问 那里 要 不 要 人。']],
 ['饭店 的 人 问 他， 你 会{1} 做饭 吗？ 会{1} 开车 吗？','Người ở nhà_hàng hỏi em_ấy, em có biết nấu_ăn không? Có biết lái_xe không?'],
 ['弟弟 说， 做饭 不 会{1}， 开车 也 不 会{1}。','Em_trai nói, nấu_ăn không biết, lái_xe cũng không biết.'],
 ['那 你 会{1} 什么 呢？ 弟弟 说， 我 会{1} 吃！','Thế em biết làm gì? Em_trai nói, em biết ăn!'],
 ['今天 他 没 去 找 工作， 在 家 学 做饭。','Hôm_nay em_ấy không đi tìm việc_làm, ở nhà học nấu_ăn.',['他 今天 没 去 找 工作， 在 家 学 做饭。']]
]],
[111,'昨天 晚上 我 没 睡','Tối qua tôi không ngủ',[
 ['今天 我 要 去 北京 读 大学。','Hôm_nay tôi sẽ đi Bắc_Kinh học đại_học.',['我 今天 要 去 北京 读 大学。']],
 ['昨天 晚上 我 没 睡觉， 在 想 新 学校 的 事。','Tối_hôm_qua tôi không ngủ, nghĩ_đến chuyện ở trường mới.',['我 昨天 晚上 没 睡觉， 在 想 新 学校 的 事。']],
 ['新 老师 怎么样？ 新 同学 会{1} 喜欢 我 吗？','Thầy_cô mới thế_nào? Bạn_học mới sẽ thích tôi chứ?'],
 ['早上 四 点{1} 我 起床， 看见 妈妈 也 没 睡。','Bốn giờ sáng tôi dậy, thấy mẹ cũng không ngủ.',['我 早上 四 点{1} 起床， 看见 妈妈 也 没 睡。']],
 ['她 正在 做 包子， 要 我 在 车 上 吃。','Mẹ đang làm bánh_bao, muốn tôi ăn ở trên xe.'],
 ['我 想 的 是 新 学校， 妈妈 想 的 是 我。','Điều tôi nghĩ_đến là trường mới, điều mẹ nghĩ_đến là tôi.']
]],
[112,'妈妈 生病 了','Mẹ bị ốm',[
 ['昨天 下 雪 了， 天气 很 冷。','Hôm_qua tuyết rơi, trời rất lạnh.'],
 ['妈妈 生病 了， 没 去 公司。','Mẹ bị_ốm nên không đến công_ty.'],
 ['爸爸 开车， 我们 和 她 去 医院 看病。','Bố lái_xe, chúng_tôi cùng mẹ đến bệnh_viện khám_bệnh.'],
 ['医生 说， 她 要 吃 药， 多 喝 热 水。','Bác_sĩ nói mẹ phải uống thuốc, uống nhiều nước nóng.'],
 ['晚上 爸爸 做饭， 我 做 了 一些 面条儿。','Buổi_tối bố nấu_cơm, tôi nấu một_ít mì.',['爸爸 晚上 做饭， 我 做 了 一些 面条儿。']],
 ['今天 妈妈 的 病 好 了， 她 很 高兴。','Hôm_nay mẹ khỏi bệnh rồi, mẹ rất vui.']
]],
[112,'杯子 里 的 雪','Tuyết trong cốc',[
 ['妈妈， 今天 北京 下 雪 了， 真 漂亮！','Mẹ ơi, hôm_nay Bắc_Kinh tuyết rơi rồi, đẹp thật!',['妈妈， 北京 今天 下 雪 了， 真 漂亮！']],
 ['天气 有点儿 冷， 我 在 外边 玩 了 一 个 上午。','Trời hơi lạnh, con chơi ở bên_ngoài cả một buổi_sáng.'],
 ['河内 没有 雪， 你 也 想 看 吧？','Hà_Nội không có tuyết, mẹ cũng muốn ngắm chứ?'],
 ['我 的 杯子 里 有 一点儿 雪， 那 是 你 的。','Trong cốc của con có một_chút tuyết, đó là của mẹ.'],
 ['回 房间 后 我 再 看， 雪 没有 了， 杯子 里 是 水！','Sau_khi về phòng con nhìn lại, tuyết không còn nữa, trong cốc là nước!',['我 回 房间 后 再 看， 雪 没有 了， 杯子 里 是 水！']],
 ['房间 里 太 热 了。 妈妈， 你 来 北京 看 雪 吧！','Trong phòng nóng quá. Mẹ ơi, mẹ đến Bắc_Kinh ngắm tuyết đi!']
]],
[112,'天 生病 了','Trời bị ốm rồi',[
 ['今天 天气 太 热 了， 我 和 儿子 没 去 外边 玩。','Hôm_nay trời nóng quá, tôi và con_trai không ra_ngoài chơi.'],
 ['儿子 问 我， 天 也 会{1} 生病 吗？','Con_trai hỏi tôi, trời cũng có_thể bị_ốm ạ?'],
 ['我 说， 会{1}， 它 现在 病 了， 很 热。','Tôi nói, có_thể chứ, bây_giờ nó ốm rồi, rất nóng.',['我 说， 会{1}， 现在 它 病 了， 很 热。']],
 ['儿子 问， 那 它 要 吃 什么 药？ 我 说 不 知道。','Con_trai hỏi, thế nó phải uống thuốc gì ạ? Tôi nói không biết.'],
 ['下午 五 点{1} 下雨 了， 外边 不 热 了。','Năm giờ chiều trời mưa, bên_ngoài không nóng nữa.'],
 ['儿子 说， 我 知道 了， 雨 是 天 的 药！','Con_trai nói, con biết rồi, mưa là thuốc của trời!']
]],
[113,'一 人 一半','Mỗi người một nửa',[
 ['昨天 早上 我 去 一 家 小 店 吃 早饭。','Sáng hôm_qua tôi đến một tiệm nhỏ ăn_sáng.',['我 昨天 早上 去 一 家 小 店 吃 早饭。']],
 ['那里 卖 面包 和 鸡蛋， 面包 还{1} 有 一 个。','Ở đó bán bánh_mì và trứng_gà, bánh_mì còn một cái.'],
 ['我 想 买， 有 一 个 女士 也 想 买。','Tôi muốn mua, có một chị cũng muốn mua.'],
 ['我 说， 没关系， 这个 给 您 吧。','Tôi nói, không_sao, cái này nhường cho chị ạ.'],
 ['她 说， 面包 很 大， 我们 一 人 一半， 可以 吗？','Chị_ấy nói, bánh_mì rất to, chúng_ta mỗi người một_nửa, được không?'],
 ['我 请 她 喝 茶， 她 给 了 我 一 个 鸡蛋。','Tôi mời chị_ấy uống trà, chị_ấy cho tôi một quả trứng_gà.']
]],
[113,'电话 里 的 先生','Người đàn ông trong điện thoại',[
 ['昨天 小雪 生病 了， 没 来 上课。','Hôm_qua Tiểu_Tuyết bị_ốm, không đến lớp.',['小雪 昨天 生病 了， 没 来 上课。']],
 ['晚上 我 打电话 问 她， 你 好 一点儿 了 吗？','Buổi_tối tôi gọi_điện_thoại hỏi bạn_ấy, bạn khỏe hơn một_chút chưa?',['我 晚上 打电话 问 她， 你 好 一点儿 了 吗？']],
 ['电话 里 一 个 先生 说， 我 没 病， 你 找 谁？','Trong điện_thoại một người đàn_ông nói, tôi không ốm, cháu tìm ai?'],
 ['我 说， 对不起， 我 找 小雪， 她 病 了。','Tôi nói, xin_lỗi, cháu tìm Tiểu_Tuyết, bạn_ấy ốm rồi ạ.'],
 ['他 说， 没关系， 请 她 多 喝 热 茶， 多 休息。','Ông_ấy nói, không_sao, bảo bạn_ấy uống nhiều trà nóng, nghỉ_ngơi nhiều nhé.'],
 ['今天 小雪 来 了， 她 说 要 谢谢 那个 先生。','Hôm_nay Tiểu_Tuyết đến rồi, bạn_ấy nói muốn cảm_ơn người đàn_ông đó.',['小雪 今天 来 了， 她 说 要 谢谢 那个 先生。']]
]],
[114,'火车 上 的 小学生','Học sinh tiểu học trên tàu hỏa',[
 ['昨天 中午， 我 坐 火车 去 南京。','Trưa hôm_qua, tôi đi tàu_hỏa đến Nam_Kinh.',['我 昨天 中午 坐 火车 去 南京。']],
 ['车 上 有 很 多 小学生， 有的 唱 歌， 有的 说话。','Trên tàu có rất nhiều học_sinh tiểu_học, em thì hát, em thì nói_chuyện.'],
 ['老师 说， 不要 说话 了！ 他们 没 听见。','Cô_giáo nói, đừng nói_chuyện nữa! Các em không nghe_thấy.'],
 ['我 有 一 本 好看 的 书， 我 读 给 他们 听。','Tôi có một quyển sách hay, tôi đọc cho các em nghe.'],
 ['没有 人 说话 了， 小朋友 都 在 听。','Không ai nói_chuyện nữa, các_bạn nhỏ đều đang nghe.'],
 ['到 南京 的 时候， 他们 都 不 想 下 车。','Lúc đến Nam_Kinh, các em đều không muốn xuống tàu.',['他们 到 南京 的 时候 都 不 想 下 车。']]
]],
[114,'女儿 写 的 汉字','Những chữ Hán con gái viết',[
 ['我 女儿 明年 去 北京 上 中学， 正在 学 汉语。','Con_gái tôi sang_năm đi Bắc_Kinh học trung_học, đang học tiếng_Trung.'],
 ['昨天 晚上 十一 点{1} 了， 她 还{1} 在 写 汉字。','Tối_hôm_qua, mười_một giờ rồi con_bé vẫn đang viết chữ_Hán.'],
 ['我 说， 太 晚 了， 不要 写 了， 睡觉 吧。','Tôi nói, muộn quá rồi, đừng viết nữa, đi_ngủ đi.'],
 ['她 说， 有些 字 我 还{1} 不 会{1} 写 呢。','Con_bé nói, có một_số chữ con vẫn chưa biết viết.',['她 说， 我 还{1} 有些 字 不 会{1} 写 呢。']],
 ['我 看 了 一下 她 写 的 字： 妈妈， 谢谢 你！','Tôi xem thử những chữ con_bé viết: mẹ ơi, cảm_ơn mẹ!'],
 ['我 说， 那 你 再 写 一点儿 吧！','Tôi nói, thế thì con viết thêm một_chút nữa đi!']
]],
[115,'去 机场 接 男朋友','Ra sân bay đón bạn trai',[
 ['今天 我 男朋友 坐 飞机 来 河内。','Hôm_nay bạn_trai tôi đi máy_bay đến Hà_Nội.',['我 男朋友 今天 坐 飞机 来 河内。']],
 ['我 要 去 机场 接 他， 妈妈 说 她 也 去。','Tôi định ra sân_bay đón anh_ấy, mẹ nói mẹ cũng đi.'],
 ['爸爸 和 弟弟 听见 了， 也 都 要 去。','Bố và em_trai nghe_thấy, cũng đều muốn đi.'],
 ['我们 到 早 了， 在 机场 坐 了 两 个 小时。','Chúng_tôi đến sớm, ngồi ở sân_bay hai tiếng.'],
 ['男朋友 看见 我们， 问 我， 他们 是 谁？','Bạn_trai nhìn_thấy chúng_tôi, hỏi tôi, họ là ai thế?'],
 ['我 说， 是 我 的 家人， 他们 都 想 认识 你！','Tôi nói, là người_nhà của em, họ đều muốn làm_quen với anh!']
]],
[115,'我们 住 哪个 饭店','Chúng ta ở khách sạn nào',[
 ['去年 我 和 爸爸 妈妈 去 上海 玩。','Năm_ngoái tôi và bố mẹ đi Thượng_Hải chơi.',['我 去年 和 爸爸 妈妈 去 上海 玩。','我 和 爸爸 妈妈 去年 去 上海 玩。']],
 ['第 一 天 早上， 爸爸 去 外边 买 早饭。','Sáng ngày đầu_tiên, bố ra_ngoài mua bữa_sáng.',['爸爸 第 一 天 早上 去 外边 买 早饭。']],
 ['两 个 小时 后， 他 还{1} 没 回 饭店。','Hai tiếng sau, bố vẫn chưa về khách_sạn.'],
 ['他 打电话 问 妈妈， 我们 住 哪个 饭店？','Bố gọi_điện_thoại hỏi mẹ, chúng_ta ở khách_sạn nào?'],
 ['我们 去 接 他 的 时候， 他 说， 外边 真 好玩儿！','Lúc chúng_tôi đi đón bố, bố nói, bên_ngoài vui thật!'],
 ['一 年 了， 妈妈 还{1} 爱 问 他， 你 住 哪个 饭店？','Một năm rồi, mẹ vẫn thích hỏi bố, anh ở khách_sạn nào?']
]],
[201,'不好意思 是 什么 意思','Ngại quá nghĩa là gì',[
 ['昨天 李文 给 我 介绍 了 一 个 新 同学， 他 是 法国 人。','Hôm_qua Lý_Văn giới_thiệu cho tôi một bạn_học mới, cậu_ấy là người Pháp.',['李文 昨天 给 我 介绍 了 一 个 新 同学， 他 是 法国 人。']],
 ['晚上 我们 请 他 吃 北京烤鸭。','Buổi_tối chúng_tôi mời cậu_ấy ăn vịt_quay Bắc_Kinh.',['我们 晚上 请 他 吃 北京烤鸭。']],
 ['李文 来 晚 了， 对 我们 说， 不好意思！','Lý_Văn đến muộn, nói với chúng_tôi, ngại quá!'],
 ['新 同学 没 听 懂， 问 我， 不好意思 是 什么 意思？','Bạn_học mới nghe không hiểu, hỏi tôi, ngại quá nghĩa là gì?'],
 ['我 说， 就 是 对不起 的 意思。','Tôi nói, nghĩa chính là xin_lỗi.'],
 ['吃 了 饭， 他 想 给 钱， 李文 说 已经 给 了。','Ăn_cơm xong, cậu_ấy muốn trả tiền, Lý_Văn nói đã trả rồi.'],
 ['新 同学 说， 不好意思， 下 次 让 我 请 你们 吧！','Bạn_học mới nói, ngại quá, lần sau để tôi mời các_bạn nhé!']
]],
[201,'妈妈 第 一 次 坐 飞机','Lần đầu mẹ đi máy bay',[
 ['去年 五 月， 我 和 妈妈 去 上海 旅游。','Tháng_năm năm_ngoái, tôi và mẹ đi du_lịch Thượng_Hải.',['我 和 妈妈 去年 五 月 去 上海 旅游。']],
 ['妈妈 第 一 次 坐 飞机， 早上 四 点{1} 就 起床 了。','Lần đầu_tiên đi máy_bay, mẹ mới bốn giờ sáng đã dậy rồi.'],
 ['飞机 上 妈妈 想 看 电影， 她 不 会{1} 开， 我 也 不 会{1}。','Trên máy_bay mẹ muốn xem phim, mẹ không biết bật, tôi cũng không biết.'],
 ['一 个 小朋友 说， 我 会{1}， 我 来 帮忙！','Một bạn nhỏ nói, cháu biết, để cháu giúp!'],
 ['他 今年 五 岁， 已经 是 第 十 次 坐 飞机 了。','Em_ấy năm_nay năm tuổi, đã là lần thứ_mười đi máy_bay rồi.',['今年 他 五 岁， 已经 是 第 十 次 坐 飞机 了。']],
 ['妈妈 看 了 两 个 电影， 她 说， 坐 飞机 真 好玩儿！','Mẹ xem hai bộ phim, mẹ nói, đi máy_bay vui thật!'],
 ['现在 她 有时 问 我， 我们 什么 时候 再 去 坐 飞机？','Bây_giờ mẹ đôi_khi hỏi tôi, khi_nào chúng_ta lại đi máy_bay nữa?',['她 现在 有时 问 我， 我们 什么 时候 再 去 坐 飞机？']]
]],
[202,'你 还是 打车 来 吧','Bạn bắt taxi đến thì hơn',[
 ['小雪， 明天 下午 两 点{1} 王老师 有 课， 你 也 过来 听 吧。','Tiểu_Tuyết, hai giờ chiều_mai thầy_Vương có tiết, bạn cũng qua nghe nhé.',['小雪， 王老师 明天 下午 两 点{1} 有 课， 你 也 过来 听 吧。']],
 ['很 多 外国 学生 也 爱 听 他 的 课， 教室 里 人 非常 多。','Rất nhiều sinh_viên nước_ngoài cũng thích nghe thầy giảng, trong phòng_học vô_cùng đông người.'],
 ['你 别 来 晚 了， 来 晚 了 就 没有 椅子 坐 了。','Bạn đừng đến muộn nhé, đến muộn là không còn ghế ngồi nữa đâu.'],
 ['你 家 到 北京大学 有点儿 远， 可以 坐 公交车， 也 可以 打车。','Nhà bạn đến Đại_học Bắc_Kinh hơi xa, có_thể đi xe_buýt, cũng có_thể bắt taxi.'],
 ['公交车 很 便宜， 但 上 次 我 坐 了 一 个 多 小时！','Xe_buýt rất rẻ, nhưng lần trước tôi đi mất hơn một tiếng!',['公交车 很 便宜， 但 我 上 次 坐 了 一 个 多 小时！']],
 ['你 还是 打车 来 吧， 二十 分钟 就 到 了。','Bạn bắt taxi đến thì hơn, hai_mươi phút là đến rồi.'],
 ['到 了 给 我 打电话， 我 去 外边 接 你。','Đến nơi thì gọi_điện cho tôi, tôi ra bên_ngoài đón bạn.']
]],
[202,'网上 买 的 电影 票','Vé xem phim mua trên mạng',[
 ['昨天 我 和 王明 去 看 一 个 外国 电影。','Hôm_qua tôi và Vương_Minh đi xem một bộ phim nước_ngoài.',['我 和 王明 昨天 去 看 一 个 外国 电影。']],
 ['票 是 我 在 网上 买 的， 非常 便宜， 我 很 高兴。','Vé là tôi mua trên mạng, vô_cùng rẻ, tôi rất vui.'],
 ['电影院 在 车站 那边， 有点儿 远， 我们 是 坐 公交车 去 的。','Rạp_chiếu_phim ở phía bến_xe, hơi xa, chúng_tôi đi bằng xe_buýt.'],
 ['到 了 电影院， 那里 的 人 说， 这 是 明天 的 票 啊！','Đến rạp_chiếu_phim, người ở đó nói, đây là vé của ngày_mai mà!'],
 ['我 非常 不好意思， 但 王明 说， 没事， 我们 明天 再 来 吧。','Tôi vô_cùng ngại, nhưng Vương_Minh nói, không_sao, ngày_mai chúng_ta lại đến nhé.'],
 ['回 家 的 时候， 他 对 我 说， 下 次 还是 我 买 票 吧！','Lúc về nhà, cậu_ấy nói với tôi, lần sau để tôi mua vé thì hơn!']
]],
[203,'哥哥 为什么 这么 累','Vì sao anh trai mệt thế',[
 ['我 哥哥 六 点{1} 下班， 但 这个 月 他 每 天 都 很 晚 回来。','Anh_trai tôi sáu giờ tan_làm, nhưng tháng này ngày nào anh cũng về rất muộn.',['我 哥哥 六 点{1} 下班， 但 他 这个 月 每 天 都 很 晚 回来。']],
 ['他 非常 累， 洗 完 手 就 吃 饭， 吃 完 饭 就 睡觉。','Anh vô_cùng mệt, rửa tay xong là ăn_cơm, ăn_cơm xong là đi_ngủ.'],
 ['我 问 他， 你 为什么 这么 忙？ 他 说， 没事。','Tôi hỏi anh, vì_sao anh bận thế? Anh nói, không có chuyện gì.'],
 ['昨天 晚上， 他 拿 回来 一 个 新 电脑。','Tối_hôm_qua, anh mang về một chiếc máy_tính mới.',['他 昨天 晚上 拿 回来 一 个 新 电脑。']],
 ['他 说， 你 明年 要 读 大学 了， 这 是 送 给 你 的。','Anh nói, năm_sau em học đại_học rồi, cái này là tặng cho em.',['他 说， 明年 你 要 读 大学 了， 这 是 送 给 你 的。']],
 ['妈妈 说， 他 下班 后 还{1} 去 饭店 工作， 就 是 想 给 你 买 电脑。','Mẹ nói, tan_làm xong anh còn đến nhà_hàng làm_việc, chính là vì muốn mua máy_tính cho con.',['妈妈 说， 下班 后 他 还{1} 去 饭店 工作， 就 是 想 给 你 买 电脑。']],
 ['我 对 哥哥 说， 谢谢 你， 你 自己 也 要 多 休息 啊！','Tôi nói với anh, cảm_ơn anh, bản_thân anh cũng phải nghỉ_ngơi nhiều nhé!']
]],
[203,'送 王丽 去 机场','Tiễn Vương Lệ ra sân bay',[
 ['王丽 来 北京 玩 了 五 天， 今天 要 回去 了。','Vương_Lệ đến Bắc_Kinh chơi năm ngày, hôm_nay phải về rồi.'],
 ['早上 我 开车 送 她 去 机场， 还{1} 送 了 她 一 本 书。','Buổi_sáng tôi lái_xe đưa cô_ấy ra sân_bay, còn tặng cô_ấy một quyển sách.',['我 早上 开车 送 她 去 机场， 还{1} 送 了 她 一 本 书。']],
 ['我们 说 了 再见， 我 就 开车 回去 了。','Chúng_tôi chào tạm_biệt, rồi tôi lái_xe về.'],
 ['我 到 家 的 时候， 外边 下 大 雪 了。','Lúc tôi về đến nhà, bên_ngoài tuyết rơi rất to.'],
 ['晚上 她 打电话 说， 今天 没有 飞机 了， 书 我 已经 看 完 了！','Buổi_tối cô_ấy gọi_điện nói, hôm_nay hết máy_bay rồi, sách tôi đã đọc xong rồi!',['她 晚上 打电话 说， 今天 没有 飞机 了， 书 我 已经 看 完 了！']],
 ['我 说， 你 别 出去， 我 现在 就 去 接 你 回来。','Tôi nói, bạn đừng ra_ngoài, tôi đi đón bạn về ngay bây_giờ.',['我 说， 你 别 出去， 现在 我 就 去 接 你 回来。']],
 ['我们 一起 做 了 饺子， 她 说， 能 再 玩 一 天， 真 不错！','Chúng_tôi cùng làm sủi_cảo, cô_ấy nói, được chơi thêm một ngày nữa, thật không tồi!']
]],
[204,'爸爸 的 新 裤子','Chiếc quần mới của bố',[
 ['我 爸爸 的 裤子 都 是 黑色 的， 他 没 穿 过{2} 白色 的。','Quần của bố tôi đều là màu_đen, bố chưa từng mặc màu_trắng.'],
 ['妈妈 觉得 不 好看， 星期天 我们 一起 去 商场 买 新 裤子。','Mẹ thấy không đẹp, chủ_nhật chúng_tôi cùng đi trung_tâm_thương_mại mua quần mới.',['妈妈 觉得 不 好看， 我们 星期天 一起 去 商场 买 新 裤子。']],
 ['妈妈 让 他 试 一 条 白色 的， 他 说， 白色 的 每 天 都 要 洗。','Mẹ bảo bố thử một chiếc màu_trắng, bố nói, màu_trắng thì ngày nào cũng phải giặt.'],
 ['我 过去{1} 拿 了 一 条 绿色 的， 他 说， 这个 颜色 更 不 好看。','Tôi qua lấy một chiếc màu_xanh_lá, bố nói, màu này lại càng không đẹp.'],
 ['因为 他 都 不 喜欢， 所以 我们 看 了 一 个 下午。','Vì cái nào bố cũng không thích, nên chúng_tôi xem mất cả một buổi_chiều.'],
 ['回 家 前， 爸爸 买 了 一 条， 你 知道 是 什么 颜色 的 吗？','Trước_khi về nhà, bố mua một chiếc, bạn có biết là màu gì không?'],
 ['对， 还是 黑色 的！','Đúng rồi, vẫn là màu_đen!']
]],
[204,'红色 的 书包 是 谁 的','Chiếc cặp màu đỏ là của ai',[
 ['昨天 下课 后， 教室 的 椅子 上 还{1} 有 一 个 红色 的 书包。','Hôm_qua tan_học xong, trên ghế trong phòng_học vẫn còn một chiếc cặp_sách màu_đỏ.'],
 ['因为 是 红色 的， 所以 大家 都 觉得 是 女 同学 的。','Vì là màu_đỏ, nên mọi_người đều nghĩ là của bạn nữ.'],
 ['但 女 同学 们 看 了 看， 都 说 不 是 她们 的。','Nhưng các_bạn nữ xem qua, đều nói không_phải của mình.'],
 ['这 时候 王明 回来 了， 他 说， 这 是 我 的 书包！','Lúc này Vương_Minh quay lại, cậu_ấy nói, đây là cặp_sách của tôi!'],
 ['大家 问 他， 你 为什么 买 红色 的？','Mọi_người hỏi cậu_ấy, sao bạn lại mua màu_đỏ?'],
 ['他 说， 黑色 的 书包 太 多 了， 红色 的 更 好 找！','Cậu_ấy nói, cặp_sách màu_đen nhiều quá, màu_đỏ dễ tìm hơn!'],
 ['现在 我 也 有 一 个 红色 的 书包 了。','Bây_giờ tôi cũng có một chiếc cặp_sách màu_đỏ rồi.',['我 现在 也 有 一 个 红色 的 书包 了。']]
]],
[205,'第 一 次 去 王丽 家','Lần đầu đến nhà Vương Lệ',[
 ['妈妈， 昨天 我 第 一 次 去 中国 朋友 家 了！','Mẹ ơi, hôm_qua lần đầu_tiên con đến nhà bạn Trung_Quốc!',['妈妈， 我 昨天 第 一 次 去 中国 朋友 家 了！']],
 ['王丽 跟 爷爷 奶奶 一起 住， 所以 我 准备 了 越南 茶 做 礼物。','Vương_Lệ sống cùng ông_bà, nên con chuẩn_bị trà Việt_Nam làm quà.'],
 ['我 到 的 时候， 奶奶 说， 快 进来， 面 做 好 了！','Lúc con đến, bà nói, mau vào đây, mì nấu xong rồi!'],
 ['爷爷 说 谢谢， 但 没 看 礼物， 我 觉得 他 不 喜欢。','Ông nói cảm_ơn, nhưng không xem quà, con nghĩ là ông không thích.'],
 ['吃 面 的 时候， 王丽 说， 中国 人 要 等 朋友 走 了 再 看 礼物。','Lúc ăn mì, Vương_Lệ nói, người Trung_Quốc phải đợi bạn_bè về rồi mới xem quà.'],
 ['晚上 她 给 我 打电话 说， 爷爷 正在 喝 你 送 的 茶 呢！','Buổi_tối bạn_ấy gọi_điện cho con nói, ông đang uống trà bạn tặng đấy!',['她 晚上 给 我 打电话 说， 爷爷 正在 喝 你 送 的 茶 呢！']],
 ['妈妈， 你 再 给 我 买 一些 茶 吧， 下 次 我 还{1} 想 送 给 他们。','Mẹ ơi, mẹ mua thêm cho con một_ít trà nhé, lần sau con còn muốn tặng ông_bà.',['妈妈， 你 再 给 我 买 一些 茶 吧， 我 下 次 还{1} 想 送 给 他们。']]
]],
[205,'上去 还是 下去','Lên hay xuống',[
 ['去年 我 跟 小雪 去 西安 旅游， 住 在 一 家 大 酒店。','Năm_ngoái tôi cùng Tiểu_Tuyết đi du_lịch Tây_An, ở một khách_sạn lớn.',['我 去年 跟 小雪 去 西安 旅游， 住 在 一 家 大 酒店。']],
 ['第 一 天 早上， 她 打电话 说， 我 在 下面 等 你， 快 下来 吧。','Sáng ngày đầu_tiên, cô_ấy gọi_điện nói, tôi đợi bạn ở dưới, mau xuống đây đi.'],
 ['我 说， 等 我 一会儿， 我 准备 一下 就 下去。','Tôi nói, đợi tôi một_lát, tôi chuẩn_bị một_chút rồi xuống ngay.'],
 ['二十 分钟 后 我 下去 了， 但 没 看见 她。','Hai_mươi phút sau tôi xuống, nhưng không thấy cô_ấy đâu.',['我 二十 分钟 后 下去 了， 但 没 看见 她。']],
 ['她 打电话 说， 你 没 下来， 我 就 上来 找 你 了。','Cô_ấy gọi_điện nói, bạn không xuống, nên tôi lên đây tìm bạn rồi.'],
 ['我 上去 的 时候， 她 已经 下去 了！','Lúc tôi lên, cô_ấy đã xuống mất rồi!'],
 ['那 天 的 早饭， 我们 是 中午 吃 的。','Bữa_sáng hôm đó, chúng_tôi ăn vào buổi_trưa.']
]],
[206,'妹妹 画 的 蛋糕','Chiếc bánh kem em gái vẽ',[
 ['上 个 星期天 是 奶奶 的 生日， 但 她 自己 忘 了。','Chủ_nhật tuần_trước là sinh_nhật bà_nội, nhưng chính bà lại quên mất.'],
 ['五 岁 的 妹妹 说， 我 没有 钱 买 蛋糕， 我 给 奶奶 画 一 个 吧！','Em_gái năm tuổi nói, em không có tiền mua bánh_kem, em vẽ cho bà một cái vậy!'],
 ['因为 奶奶 爱 吃 鱼， 所以 蛋糕 上 还{1} 有 一 条 长{1} 长{1} 的 鱼。','Vì bà thích ăn cá, nên trên bánh_kem còn có một con cá dài thật dài.'],
 ['吃 晚饭 的 时候， 妹妹 拿 出 礼物 说， 奶奶， 生日 快乐！','Lúc ăn_tối, em_gái lấy quà ra nói, bà ơi, sinh_nhật vui_vẻ!'],
 ['奶奶 打开 一 看， 高兴 地{1} 说， 这么 大 的 蛋糕 啊， 谢谢 你！','Bà mở ra xem, vui_vẻ nói, bánh_kem to thế này cơ à, cảm_ơn cháu!'],
 ['这个 蛋糕 不 能 吃， 但 奶奶 非常 喜欢。','Cái bánh_kem này không ăn được, nhưng bà vô_cùng thích.'],
 ['现在 它 就 在 奶奶 的 床 边， 她 每 天 睡觉 前 都 看 一 看。','Bây_giờ nó ở ngay bên giường bà, ngày nào trước_khi đi_ngủ bà cũng ngắm một_chút.',['它 现在 就 在 奶奶 的 床 边， 她 每 天 睡觉 前 都 看 一 看。']]
]],
[206,'鱼 是 谁 吃 的','Ai đã ăn cá',[
 ['星期天 中午， 妈妈 做 了 一 条 大 鱼， 还{1} 做 了 肉。','Trưa chủ_nhật, mẹ nấu một con cá to, còn nấu cả thịt.',['妈妈 星期天 中午 做 了 一 条 大 鱼， 还{1} 做 了 肉。']],
 ['我们 洗 完 手 回来， 桌子 上 的 鱼 少 了 一半！','Chúng_tôi rửa tay xong quay lại, cá trên bàn đã mất một_nửa!'],
 ['妈妈 说， 是 小 猫 吃 的 吧？ 我们 就 去 找 它。','Mẹ nói, chắc là con mèo nhỏ ăn nhỉ? Chúng_tôi liền đi tìm nó.'],
 ['但 小 猫 正在 我 的 床 上 舒服 地{1} 睡觉。','Nhưng con mèo nhỏ đang thoải_mái ngủ trên giường của tôi.'],
 ['过{1} 了 一会儿， 爸爸 不好意思 地{1} 说， 鱼 是 我 吃 的。','Một_lát sau, bố ngại_ngùng nói, cá là bố ăn đấy.'],
 ['他 说， 鱼 太 好吃 了， 我 没 等 你们。','Bố nói, cá ngon quá, bố không đợi cả nhà.'],
 ['晚上， 小 猫 有 鱼 吃， 爸爸 没有。','Buổi_tối, con mèo nhỏ có cá ăn, còn bố thì không.']
]],
[207,'爷爷 开始 跑步 了','Ông nội bắt đầu chạy bộ',[
 ['爷爷 今年 七十 岁， 每 天 在 家 看 电视， 不 爱 运动。','Ông_nội năm_nay bảy_mươi tuổi, ngày nào cũng ở nhà xem tivi, không thích vận_động.',['今年 爷爷 七十 岁， 每 天 在 家 看 电视， 不 爱 运动。']],
 ['有 一 天， 医生 对 他 说， 别 看 电视 了， 多 运动 吧！','Một hôm, bác_sĩ nói với ông, đừng xem tivi nữa, vận_động nhiều vào!'],
 ['从 那 天 开始， 爷爷 每 天 早上 都 去 跑步。','Bắt_đầu từ hôm đó, sáng nào ông cũng đi chạy_bộ.'],
 ['开始 的 时候 他 跑 五 分钟 就 累 了， 现在 能 跑 一 个 小时。','Lúc mới bắt_đầu ông chạy năm phút là mệt rồi, bây_giờ chạy được một tiếng.',['他 开始 的 时候 跑 五 分钟 就 累 了， 现在 能 跑 一 个 小时。']],
 ['昨天 我 跟 他 一起 去 跑步， 他 跑 得{1} 真 快！','Hôm_qua tôi cùng ông đi chạy_bộ, ông chạy nhanh thật!',['我 昨天 跟 他 一起 去 跑步， 他 跑 得{1} 真 快！']],
 ['我 跑 了 十 分钟 就 累 了， 坐 在 椅子 上 看 手机。','Tôi chạy mười phút là mệt rồi, ngồi trên ghế xem điện_thoại.'],
 ['爷爷 往 回 跑， 过来 对 我 说， 别 看 手机 了， 多 运动 吧！','Ông chạy ngược lại, đến nói với tôi, đừng xem điện_thoại nữa, vận_động nhiều vào!']
]],
[207,'我 来 学 游泳','Tôi đến học bơi',[
 ['大家 好， 我 叫 李文， 我 的 爱好 是 打 篮球 和 踢 足球。','Chào mọi_người, tôi tên là Lý_Văn, sở_thích của tôi là chơi bóng_rổ và đá bóng.'],
 ['我 打 球 打 得{1} 不错， 但 四十 岁 了 还{1} 不 会{1} 游泳。','Tôi chơi bóng khá tốt, nhưng bốn_mươi tuổi rồi vẫn chưa biết bơi.'],
 ['上 个 星期 我 送 女儿 去 游泳， 她 游 得{1} 真 快！','Tuần_trước tôi đưa con_gái đi bơi, con_bé bơi nhanh thật!',['我 上 个 星期 送 女儿 去 游泳， 她 游 得{1} 真 快！']],
 ['她 在 水 里 问 我， 爸爸， 你 为什么 不 下来？','Con_bé ở dưới nước hỏi tôi, bố ơi, sao bố không xuống đây?'],
 ['我 不好意思 说 不 会{1}， 就 说， 水 太 冷 了。','Tôi ngại nói là mình không biết, liền nói, nước lạnh quá.'],
 ['所以 从 今天 开始， 我 每 个 星期 来 学 两 次。','Vì_vậy bắt_đầu từ hôm_nay, mỗi tuần tôi đến học hai lần.',['所以 我 从 今天 开始 每 个 星期 来 学 两 次。']],
 ['下 个 月 她 再 问 我， 我 就 能 说， 好， 我 下来 了！','Tháng_sau con_bé lại hỏi, tôi sẽ có_thể nói, được, bố xuống đây!',['她 下 个 月 再 问 我， 我 就 能 说， 好， 我 下来 了！']]
]],
[208,'我 忘 了 她 的 生日','Tôi quên sinh nhật cô ấy',[
 ['昨天 我 下班 回 家， 看见 桌子 上 有 一 个 蛋糕。','Hôm_qua tan_làm về nhà, tôi thấy trên bàn có một cái bánh_kem.',['我 昨天 下班 回 家， 看见 桌子 上 有 一 个 蛋糕。']],
 ['我 问 妻子， 今天 是 谁 的 生日？','Tôi hỏi vợ, hôm_nay là sinh_nhật ai?'],
 ['她 不 高兴 了， 没 跟 我 说话。','Cô_ấy không vui, không nói_chuyện với tôi.'],
 ['那 天 是 她 的 生日， 但是 我 忘 了。','Hôm đó là sinh_nhật cô_ấy, nhưng tôi quên mất.'],
 ['今天 我 花{1} 了 两千 块 钱， 给 她 买 了 一 块 手表。','Hôm_nay tôi bỏ ra hai_nghìn tệ mua cho cô_ấy một chiếc đồng_hồ.',['我 今天 花{1} 了 两千 块 钱， 给 她 买 了 一 块 手表。']],
 ['我 说， 虽然 我 忘 了 生日， 但是 我 记得 你 喜欢 这 块 手表。','Tôi nói, tuy tôi quên sinh_nhật, nhưng tôi nhớ em thích chiếc đồng_hồ này.'],
 ['她 很 高兴， 请 我 吃 了 一 块 蛋糕。','Cô_ấy rất vui, mời tôi ăn một miếng bánh_kem.']
]],
[208,'往 左 还是 往 右','Đi bên trái hay bên phải',[
 ['两 年 前， 我 和 丈夫 在 一 家 小 饭馆 吃 过{2} 鱼， 非常 好吃。','Hai năm trước, tôi và chồng từng ăn cá ở một quán_ăn nhỏ, vô_cùng ngon.',['我 和 丈夫 两 年 前 在 一 家 小 饭馆 吃 过{2} 鱼， 非常 好吃。']],
 ['昨天 我们 想 再 去 一 次， 但是 不 记得 怎么 走 了。','Hôm_qua chúng_tôi muốn đến đó lần nữa, nhưng không nhớ phải đi thế_nào nữa.',['我们 昨天 想 再 去 一 次， 但是 不 记得 怎么 走 了。']],
 ['丈夫 说 往 左 走， 我 说 往 右 走。','Chồng tôi nói đi về bên_trái, tôi nói đi về bên_phải.'],
 ['我们 往 左 走， 花{1} 了 半 个 小时 也 没 找 到 那 家 饭馆。','Chúng_tôi đi về bên_trái, mất nửa tiếng cũng không tìm thấy quán_ăn đó.'],
 ['我 太 累 了， 看见 右边 有 一 家 新 饭馆， 我们 就 进去 了。','Tôi mệt quá, thấy bên_phải có một quán_ăn mới, thế là chúng_tôi đi vào.'],
 ['我们 点{2} 了 一 条 鱼， 比 那 家 的 鱼 更 好吃！','Chúng_tôi gọi một con cá, còn ngon hơn cá quán kia!'],
 ['丈夫 说， 往 左 走 是 对 的 吧？ 我 说， 但是 饭馆 在 右边！','Chồng tôi nói, đi về bên_trái là đúng chứ? Tôi nói, nhưng quán_ăn ở bên_phải mà!']
]],
[208,'左边 的 床 和 右边 的 床','Giường bên trái và giường bên phải',[
 ['我 和 王明 是 大学 同学， 住 在 一 个 房间 里。','Tôi và Vương_Minh là bạn đại_học, ở cùng một phòng.'],
 ['左边 是 我 的 床， 床 上 都 是 书。','Bên_trái là giường của tôi, trên giường toàn là sách.'],
 ['右边 是 他 的 床， 床 下 有 篮球， 也 有 足球。','Bên_phải là giường của cậu_ấy, dưới gầm giường có bóng_rổ, cũng có bóng_đá.'],
 ['他 觉得 看 书 没有 打 球 有意思， 我 觉得 打 球 太 累。','Cậu_ấy thấy đọc sách không thú_vị bằng chơi bóng, tôi thấy chơi bóng mệt quá.'],
 ['上 个 月 他 生病 了， 不 能 运动， 就 看 了 我 的 一 本 书。','Tháng_trước cậu_ấy bị_ốm, không vận_động được, liền đọc một quyển sách của tôi.',['他 上 个 月 生病 了， 不 能 运动， 就 看 了 我 的 一 本 书。']],
 ['他 说， 没 想 到 看 书 这么 有意思， 你 也 来 试 试 打 球 吧！','Cậu_ấy nói, không ngờ đọc sách thú_vị thế này, bạn cũng thử chơi bóng xem!'],
 ['虽然 我 打 得{1} 不 好， 但是 现在 我 也 觉得 打 球 很 有意思。','Tuy tôi chơi không giỏi, nhưng bây_giờ tôi cũng thấy chơi bóng rất thú_vị.',['虽然 我 打 得{1} 不 好， 但是 我 现在 也 觉得 打 球 很 有意思。']]
]],
[209,'和 王明 一起 上学','Đi học cùng Vương Minh',[
 ['我 家 离 学校 很 近， 我 每 天 走路 去 上学。','Nhà tôi rất gần trường, ngày nào tôi cũng đi_bộ đi_học.',['我 家 离 学校 很 近， 每 天 我 走路 去 上学。']],
 ['旁边 那 家 的 男孩儿 叫 王明， 早上 我们 一起 走。','Cậu_bé nhà bên_cạnh tên là Vương_Minh, buổi_sáng chúng_tôi đi cùng nhau.',['旁边 那 家 的 男孩儿 叫 王明， 我们 早上 一起 走。']],
 ['他 个子 比 我 高， 走 得{1} 也 比 我 快。','Cậu_ấy cao hơn tôi, đi cũng nhanh hơn tôi.'],
 ['昨天 我 起床 晚 了， 他 在 门口 等 了 我 二十 分钟。','Hôm_qua tôi dậy muộn, cậu_ấy đợi tôi ở trước cửa hai_mươi phút.',['我 昨天 起床 晚 了， 他 在 门口 等 了 我 二十 分钟。']],
 ['我们 到 学校 的 时候， 已经 上课 了。','Lúc chúng_tôi đến trường thì đã vào học rồi.'],
 ['我 问 他， 你 走 得{1} 那么 快， 为什么 不 自己 走？','Tôi hỏi cậu_ấy, cậu đi nhanh như_thế, sao không tự đi?'],
 ['他 说， 一 个 人 走 没有 两 个 人 一起 走 那么 有意思。','Cậu_ấy nói, đi một_mình không vui bằng hai người cùng đi.']
]],
[209,'手机 坏 了','Điện thoại hỏng rồi',[
 ['王丽， 我 是 小雪， 这 是 我 妈妈 的 手机， 我 的 坏 了。','Vương_Lệ ơi, tớ là Tiểu_Tuyết, đây là điện_thoại của mẹ tớ, điện_thoại của tớ hỏng rồi.'],
 ['昨天 下午 我 在 咖啡 店 喝 绿茶， 手机 就 在 杯子 旁边。','Chiều_qua tớ uống trà_xanh ở quán cà_phê, điện_thoại để ngay bên_cạnh cốc.',['我 昨天 下午 在 咖啡 店 喝 绿茶， 手机 就 在 杯子 旁边。']],
 ['一 个 小 男孩儿 跑 过来， 没 看见 我 的 杯子。','Một cậu_bé chạy tới, không nhìn thấy cốc của tớ.'],
 ['就 这样， 我 的 手机 也 喝 了 很 多 绿茶。','Thế_là điện_thoại của tớ cũng được uống bao_nhiêu là trà_xanh.'],
 ['手机 店 的 人 让 我 一 周 后 去 拿。','Người ở cửa_hàng điện_thoại bảo tớ một tuần_sau đến lấy.'],
 ['这 周 你 别 给 我 打电话 了， 来 我 家 找 我 吧。','Tuần này cậu đừng gọi_điện cho tớ nữa, đến nhà tìm tớ nhé.',['你 这 周 别 给 我 打电话 了， 来 我 家 找 我 吧。']],
 ['我 请 你 喝 红茶， 但是 你 的 手机 就 别 来 了！','Tớ mời cậu uống hồng_trà, nhưng điện_thoại của cậu thì đừng đến nhé!']
]],
[210,'帮 王丽 学习','Giúp Vương Lệ học bài',[
 ['快要 考试 了， 但是 王丽 生病 了， 一 周 没 来 上课。','Sắp thi rồi, nhưng Vương_Lệ bị_ốm, đã một tuần không đến lớp.'],
 ['每 天 下课 后， 我 都 去 她 家 帮 她 学 新 词。','Ngày nào tan_học xong, tôi cũng đến nhà giúp bạn_ấy học từ mới.',['我 每 天 下课 后 都 去 她 家 帮 她 学 新 词。']],
 ['她 问 的 题， 有些 我 也 不 懂， 我 就 去 问 老师。','Những câu bạn_ấy hỏi, có câu tôi cũng không hiểu, thế_là tôi đi hỏi thầy_giáo.'],
 ['老师 说 的， 我 都 写 在 本子 上， 再 拿 给 她 看。','Thầy_giáo nói gì tôi đều viết vào vở, rồi mang cho bạn_ấy xem.'],
 ['昨天 考试， 我们 两 个 人 都 考 得{1} 很 好。','Hôm_qua thi, cả hai chúng_tôi đều làm bài rất tốt.'],
 ['她 想 谢谢 我， 请 我 去 喝 奶茶。','Bạn_ấy muốn cảm_ơn tôi, mời tôi đi uống trà_sữa.'],
 ['我 说， 我 也 要 谢谢 你， 帮 你 的 时候 我 自己 也 懂 了。','Tôi nói, tớ cũng phải cảm_ơn cậu, lúc giúp cậu chính tớ cũng hiểu bài.']
]],
[210,'开学 第 一 天','Ngày đầu khai giảng',[
 ['今天 开学， 我 第 一 次 给 小学生 上课。','Hôm_nay khai_giảng, lần đầu_tiên tôi dạy học_sinh tiểu_học.'],
 ['我 打开 教室 的 门， 孩子 们 一 看见 我 就 都 不 说话 了。','Tôi mở cửa lớp, bọn_trẻ vừa nhìn thấy tôi là đều không nói_chuyện nữa.'],
 ['我 拿 笔 写， 今天 是 八 月 一 号。','Tôi cầm bút viết, hôm_nay là ngày mồng_một tháng_tám.'],
 ['后面 的 一 个 男孩儿 说， 老师， 您 写 错 了， 现在 是 九 月！','Một cậu_bé ngồi phía_sau nói, cô ơi, cô viết sai rồi, bây_giờ là tháng_chín mà!'],
 ['大家 都 笑 了， 我 也 笑 了。','Mọi_người đều cười, tôi cũng cười.'],
 ['我 说， 老师 也 会{1} 写 错， 你们 做 错 题 也 没关系。','Tôi nói, cô cũng có lúc viết sai, các em làm sai bài cũng không_sao.'],
 ['下课 后， 孩子 们 都 过来 跟 我 说话。','Tan_học, bọn_trẻ đều đến nói_chuyện với tôi.']
]],
[211,'去 药店 买 药','Ra hiệu thuốc mua thuốc',[
 ['这 几 天 工作 太 多， 我 经常 头 疼。','Mấy hôm_nay nhiều việc quá, tôi thường_xuyên đau đầu.'],
 ['今天 下班 后， 我 去 药店 买 药。','Hôm_nay tan_làm, tôi ra hiệu_thuốc mua thuốc.',['我 今天 下班 后 去 药店 买 药。']],
 ['药店 的 女士 问 我， 你 每 天 坐 着 工作 几 个 小时？','Chị ở hiệu_thuốc hỏi tôi, mỗi ngày anh ngồi làm_việc mấy tiếng?'],
 ['我 说 十 个 小时， 中午 也 不 休息。','Tôi nói mười tiếng, buổi_trưa cũng không nghỉ.'],
 ['她 说， 你 的 身体 没有 问题， 就 是 动 得{1} 太 少 了。','Chị_ấy nói, sức_khỏe của anh không có vấn_đề gì, chỉ là vận_động ít quá.'],
 ['她 没 卖 药 给 我， 让 我 走路 回 家。','Chị_ấy không bán thuốc cho tôi, mà bảo tôi đi_bộ về nhà.'],
 ['我 在 路上 走 了 一 个 小时， 到 家 时， 头 真 的 不 疼 了。','Tôi đi trên đường mất một tiếng, lúc về đến nhà thì đầu hết đau thật.',['在 路上 我 走 了 一 个 小时， 到 家 时， 头 真 的 不 疼 了。']]
]],
[211,'爸爸 开车 很 慢','Bố lái xe rất chậm',[
 ['我 爸爸 开车 很 慢， 路上 的 车 都 比 他 快。','Bố tôi lái_xe rất chậm, xe nào trên đường cũng nhanh hơn bố.'],
 ['我 和 妹妹 坐 在 后面， 经常 说， 爸爸， 开 快 一点儿！','Tôi và em_gái ngồi phía_sau, hay giục, bố ơi, lái nhanh lên một_chút!'],
 ['他 每 次 都 笑 着 说， 没事， 我们 有 时间。','Lần nào bố cũng cười nói, không_sao, nhà mình có thời_gian mà.'],
 ['昨天 我 在 学校 门口 看见 他 一 个 人 开车， 一点儿 也 不 慢。','Hôm_qua ở cổng trường, tôi thấy bố lái_xe một_mình, chẳng chậm chút nào.',['我 昨天 在 学校 门口 看见 他 一 个 人 开车， 一点儿 也 不 慢。']],
 ['晚上 他 一 进 门， 我 就 问， 你 跟 我们 在 一起 为什么 那么 慢？','Buổi_tối bố vừa bước vào nhà, tôi liền hỏi, sao đi cùng chúng_con bố lại chậm thế?'],
 ['他 说， 你们 在 的 时候， 车 里 坐 着 我 最 爱 的 人。','Bố nói, khi có các con, ngồi trong xe là những người bố yêu nhất.']
]],
[212,'等 天 晴','Đợi trời nắng',[
 ['小时候 爸爸 妈妈 工作 很 忙， 我 住 在 奶奶 家。','Hồi nhỏ bố_mẹ tôi làm_việc rất bận, tôi ở nhà bà_nội.'],
 ['有 一 天， 天 很 阴， 下 着 大 雨， 我 不 能 去 外面 玩。','Có một hôm, trời âm_u, mưa to, tôi không ra_ngoài chơi được.'],
 ['奶奶 看见 我 不 高兴， 说， 没事， 天 会{1} 晴 的。','Bà thấy tôi không vui, nói, không_sao, trời sẽ nắng thôi.'],
 ['她 给 我 做 了 面条儿， 我 还{1} 没 吃 完， 天 就 晴 了。','Bà nấu mì cho tôi, tôi còn chưa ăn xong thì trời đã nắng.'],
 ['我 高兴 地{1} 跑 下 楼， 奶奶 在 后面 说， 慢 一点儿！','Tôi vui_vẻ chạy xuống lầu, bà ở phía_sau nói, chậm thôi!'],
 ['现在 我 在 北京 工作， 有 不 高兴 的 事情 就 给 她 打电话。','Bây_giờ tôi làm_việc ở Bắc_Kinh, có chuyện gì không vui là tôi gọi_điện cho bà.',['我 现在 在 北京 工作， 有 不 高兴 的 事情 就 给 她 打电话。']],
 ['她 还是 说， 没事， 天 会{1} 晴 的。','Bà vẫn nói, không_sao, trời sẽ nắng thôi.']
]],
[212,'你 别 动','Cậu đứng yên đấy',[
 ['昨天 我 跟 小雪 去 商场， 她 让 我 在 地铁 站{1} 外面 等 她。','Hôm_qua tôi đi trung_tâm thương_mại với Tiểu_Tuyết, cô_ấy bảo tôi đợi ở bên_ngoài ga tàu_điện_ngầm.',['我 昨天 跟 小雪 去 商场， 她 让 我 在 地铁 站{1} 外面 等 她。']],
 ['我 等 了 半 个 小时， 她 还{1} 没 来， 我 就 给 她 打电话。','Tôi đợi nửa tiếng mà cô_ấy vẫn chưa đến, thế_là tôi gọi_điện cho cô_ấy.'],
 ['她 说， 你 在 哪儿？ 我 正 等 着 你 呢！','Cô_ấy nói, cậu ở đâu thế? Tớ đang đợi cậu đây!'],
 ['我 说， 对不起， 我 下 错 站{1} 了， 我 在 北京大学 站{1}。','Tôi nói, xin_lỗi, tớ xuống nhầm ga rồi, tớ đang ở ga Đại_học Bắc_Kinh.'],
 ['我 坐 地铁 去 找 她， 但是 到 了 那儿， 她 不 在。','Tôi đi tàu_điện_ngầm đến tìm cô_ấy, nhưng đến nơi thì không thấy cô_ấy đâu.'],
 ['这 时 她 打电话 来 说， 我 到 北京大学 站{1} 了， 你 在 哪儿？','Lúc đó cô_ấy gọi_điện đến nói, tớ đến ga Đại_học Bắc_Kinh rồi, cậu ở đâu?'],
 ['我 说， 你 别 动， 我 去 找 你！','Tôi nói, cậu đứng yên đấy, tớ đến tìm cậu!']
]],
[213,'给 王老师 的 礼物','Món quà cho cô Vương',[
 ['王老师 教 我们 班 汉语 已经 一 年 了。','Cô Vương dạy tiếng_Trung cho lớp chúng_tôi đã một năm rồi.',['王老师 已经 教 我们 班 汉语 一 年 了。']],
 ['新年 快 到 了， 我们 买 了 花{2}， 还{1} 准备 了 一 个 本子。','Sắp đến năm_mới rồi, chúng_tôi mua hoa, còn chuẩn_bị một quyển sổ.'],
 ['每 个 人 都 在 上面 写 了 新年 快乐 和 自己 的 名字。','Ai cũng viết lên đó câu chúc_mừng năm_mới và tên của mình.'],
 ['今天 下课 后， 我们 送 给 她 花{2} 和 本子。','Hôm_nay tan_học, chúng_tôi tặng cô hoa và quyển sổ.',['我们 今天 下课 后 送 给 她 花{2} 和 本子。']],
 ['她 说 花{2} 很 漂亮， 但是 看 本子 看 了 很 长{1} 时间。','Cô nói hoa rất đẹp, nhưng lại đọc quyển sổ rất lâu.'],
 ['她 告诉 我们， 去年 你们 还{1} 不 会{1} 写 自己 的 名字 呢！','Cô bảo chúng_tôi, năm_ngoái các em còn chưa biết viết tên mình đấy!'],
 ['她 最 喜欢 的 礼物 不 是 花{2}， 是 我们 写 的 汉字。','Món_quà cô thích nhất không_phải là hoa, mà là những chữ_Hán chúng_tôi viết.']
]],
[213,'不 能 上网 的 酒店','Khách sạn không có mạng',[
 ['上 个 月， 我 跟 儿子 去 旅游， 住 在 一 家 小 酒店。','Tháng trước, tôi đi du_lịch với con_trai, ở một khách_sạn nhỏ.',['我 上 个 月 跟 儿子 去 旅游， 住 在 一 家 小 酒店。']],
 ['酒店 的 人 告诉 我们， 这里 不 能 上网， 儿子 很 不 高兴。','Người ở khách_sạn bảo chúng_tôi, ở đây không vào mạng được, con_trai tôi chẳng vui chút nào.'],
 ['吃 完 晚饭， 他 不 在 房间 里面， 也 不 在 洗手间， 可能 出去 了。','Ăn_tối xong, nó không có trong phòng, cũng không ở nhà_vệ_sinh, có_thể đã ra_ngoài.'],
 ['我 下 楼 一 看， 他 正 跟 几 个 孩子 踢 足球 呢！','Tôi xuống lầu xem thì thấy nó đang đá bóng với mấy đứa_trẻ!'],
 ['我 很 长{1} 时间 没 看见 他 那样 笑 了。','Đã lâu lắm rồi tôi không thấy nó cười như_vậy.'],
 ['回 家 的 路上， 我 问 他， 明年 还{1} 去 那 家 酒店 吗？','Trên đường về nhà, tôi hỏi nó, sang năm còn đến khách_sạn đó không?'],
 ['他 说 去， 但是 希望 明年 那里 也 不 能 上网。','Nó nói có, nhưng mong sang năm ở đó cũng không vào mạng được.']
]],
[214,'在 外国 过年','Ăn Tết ở nước ngoài',[
 ['爸爸 妈妈， 新年 好！ 我 第 一 次 在 外国 过年。','Bố_mẹ ơi, chúc_mừng năm_mới! Đây là lần đầu_tiên con ăn_Tết ở nước_ngoài.'],
 ['昨天 晚上 我 一 个 人 在 家， 觉得 真 没意思。','Tối_qua con ở nhà một_mình, thấy chán thật.',['我 昨天 晚上 一 个 人 在 家， 觉得 真 没意思。']],
 ['这 时， 住 在 前面 房子 里 的 一 位 奶奶 请 我 去 包 饺子。','Lúc đó, một bà cụ sống ở căn nhà phía_trước mời con sang gói sủi_cảo.'],
 ['她 包 的 饺子 都 站{2} 着， 我 包 的 都 在 睡觉。','Sủi_cảo bà gói cái nào cũng đứng, còn sủi_cảo con gói thì đều đang ngủ.'],
 ['她 家 的 两 个 小孩儿 笑 得{1} 眼睛 都 没有 了。','Hai đứa_trẻ nhà bà cười tít cả mắt.'],
 ['奶奶 教 了 我 很 多 次， 我 包 的 也 站{2} 起来 了。','Bà dạy con rất nhiều lần, sủi_cảo con gói cũng đứng lên được rồi.'],
 ['明年 我 回 家 过年， 给 你们 包 会{1} 站{2} 的 饺子！','Sang năm con về nhà ăn_Tết, sẽ gói cho bố_mẹ sủi_cảo biết đứng!',['我 明年 回 家 过年， 给 你们 包 会{1} 站{2} 的 饺子！']]
]],
[214,'爱 跳舞 的 女孩儿','Cô bé thích nhảy múa',[
 ['我 家 楼 下 每 天 晚上 都 有 很 多 奶奶 出来 跳舞。','Dưới nhà tôi, tối nào cũng có rất nhiều bà ra nhảy_múa.',['每 天 晚上 我 家 楼 下 都 有 很 多 奶奶 出来 跳舞。']],
 ['上 个 月 来 了 一 个 四 岁 的 女孩儿， 眼睛 很 大， 不 爱 说话。','Tháng trước có một cô_bé bốn tuổi đến, mắt rất to, không thích nói_chuyện.'],
 ['她 站{2} 在 最 后面， 跟 着 奶奶 们 学。','Cô_bé đứng ở cuối cùng, học theo các bà.'],
 ['她 学 得{1} 很 快， 一 周 后 就 都 会{1} 了。','Cô_bé học rất nhanh, một tuần_sau đã biết hết.'],
 ['有 一 天， 一 位 奶奶 让 她 站{2} 到 前面 来。','Một hôm, có một bà bảo cô_bé lên đứng phía_trước.'],
 ['现在 她 在 前面 跳舞， 奶奶 们 在 后面 跟 着 她。','Bây_giờ cô_bé nhảy ở phía_trước, các bà ở phía_sau nhảy theo.',['她 现在 在 前面 跳舞， 奶奶 们 在 后面 跟 着 她。']],
 ['大家 不 知道 她 姓 什么， 都 叫 她 小 老师。','Mọi_người không biết cô_bé họ gì, đều gọi là cô_giáo nhỏ.']
]],
[215,'第 一 次 出国','Lần đầu ra nước ngoài',[
 ['高中 的 时候， 我 就 想 出国 旅游 了。','Từ hồi cấp_ba, tôi đã muốn ra nước_ngoài du_lịch.',['我 高中 的 时候 就 想 出国 旅游 了。']],
 ['今年 我 开始 工作 了， 昨天 买 了 去 法国 的 机票。','Năm_nay tôi bắt_đầu đi_làm, hôm_qua tôi đã mua vé_máy_bay đi Pháp.',['我 今年 开始 工作 了， 昨天 买 了 去 法国 的 机票。']],
 ['机票 上 写 着 我 的 姓名， 我 看 了 很 多 次。','Trên vé_máy_bay có ghi họ_tên tôi, tôi xem đi xem lại rất nhiều lần.'],
 ['五 岁 的 妹妹 问 我， 姐姐， 你 会{1} 飞 得{1} 比 鸟 还{1} 高 吗？','Em_gái năm tuổi hỏi tôi, chị ơi, chị sẽ bay cao hơn cả chim ạ?'],
 ['我 告诉 她， 飞机 飞 得{1} 比 鸟 高 多 了。','Tôi bảo nó, máy_bay bay cao hơn chim nhiều.'],
 ['她 拿 来 自己 的 三十 块 钱， 让 我 也 给 她 买 机票。','Nó mang ba_mươi tệ của mình đến, bảo tôi mua cho nó một vé_máy_bay nữa.'],
 ['我 说， 钱 你 拿 着， 明年 姐姐 跟 你 一起 飞！','Tôi nói, tiền em cứ cầm lấy, sang năm chị sẽ bay cùng em!']
]],
[215,'他 叫 什么 名字','Anh ấy tên là gì',[
 ['昨天 我 出门 买 菜， 在 路上 看见 一 个 男 人。','Hôm_qua tôi ra_ngoài mua thức_ăn, trên đường nhìn thấy một người đàn_ông.',['我 昨天 出门 买 菜， 在 路上 看见 一 个 男 人。']],
 ['他 好像 是 我 的 高中 同学， 但是 我 想 不 起来 他 叫 什么。','Anh_ấy hình_như là bạn_học cấp_ba của tôi, nhưng tôi không nhớ ra anh_ấy tên gì.'],
 ['他 也 看见 了 我， 跑 过来 说， 好 几 年 没 见 了！','Anh_ấy cũng nhìn thấy tôi, chạy lại nói, mấy năm rồi không gặp!'],
 ['我们 站{2} 着 说 了 半 个 小时， 我 不好意思 问 他 的 名字。','Chúng_tôi đứng nói_chuyện nửa tiếng, tôi ngại không dám hỏi tên anh_ấy.'],
 ['走 的 时候， 他 高兴 地{1} 说， 李文， 再见！','Lúc đi, anh_ấy vui_vẻ nói, Lý_Văn, tạm_biệt nhé!',['他 走 的 时候 高兴 地{1} 说， 李文， 再见！']],
 ['但是 我 不 叫 李文， 我 叫 王明。','Nhưng tôi đâu có tên là Lý_Văn, tôi tên là Vương_Minh.'],
 ['我 笑 了， 他 好像 也 忘 了 我 的 名字。','Tôi bật_cười, hình_như anh_ấy cũng quên tên tôi rồi.']
]],
[301,'照片 里 的 女人','Người phụ nữ trong bức ảnh',[
 ['昨天 我 到 奶奶 家 的 时候， 她 正在 看 照片。','Hôm_qua lúc tôi đến nhà bà_nội, bà đang xem ảnh.',['我 昨天 到 奶奶 家 的 时候， 她 正在 看 照片。']],
 ['她 给 我 看 她 最 喜欢 的 照片。','Bà cho tôi xem bức ảnh bà thích nhất.'],
 ['照片 上 的 女人 很 年轻， 头发 短 短 的， 长{2} 得{1} 很 像 我 姐姐。','Người phụ_nữ trong ảnh rất trẻ, tóc ngăn_ngắn, trông rất giống chị_gái tôi.'],
 ['我 以为 就 是 姐姐， 所以 问 奶奶， 姐姐 旁边 的 男人 是 谁？','Tôi tưởng chính là chị, nên hỏi bà, người đàn_ông bên_cạnh chị là ai ạ?'],
 ['奶奶 笑 了， 她 说， 那 不 是 你 姐姐， 是 我！','Bà cười, bà nói, đó không_phải chị cháu, mà là bà!'],
 ['那个 男人 就 是 爷爷， 身高 一 米 八， 那 时候 还{1} 很 瘦。','Người đàn_ông kia chính là ông_nội, cao một mét tám, hồi đó vẫn còn rất gầy.'],
 ['现在 我 知道 了， 姐姐 那么 漂亮， 是 因为 她 像 奶奶。','Bây_giờ tôi biết rồi, chị tôi xinh như_vậy là vì chị giống bà.',['我 现在 知道 了， 姐姐 那么 漂亮， 是 因为 她 像 奶奶。']]
]],
[301,'谁 的 箱子','Va li của ai',[
 ['昨天 我 和 爱人 从 上海 回来， 带 了 一 个 黑色 的 大 箱子。','Hôm_qua tôi và vợ từ Thượng_Hải về, mang theo một chiếc va_li to màu_đen.',['我 和 爱人 昨天 从 上海 回来， 带 了 一 个 黑色 的 大 箱子。']],
 ['机场 里 人 很 多， 我 拿 了 行李 就 走 了。','Ở sân_bay rất đông người, tôi lấy hành_lý xong là đi luôn.'],
 ['到 家 后， 我 打开 箱子， 发现 里面 的 衣服 不 是 我们 的！','Về đến nhà, tôi mở va_li ra, phát_hiện quần_áo bên_trong không_phải của chúng_tôi!',['我 到 家 后 打开 箱子， 发现 里面 的 衣服 不 是 我们 的！']],
 ['我们 的 箱子 里 有 很 重要 的 东西， 爱人 非常 着急。','Trong va_li của chúng_tôi có đồ rất quan_trọng, vợ tôi vô_cùng sốt_ruột.'],
 ['我 在 这个 箱子 上 找 到 一 个 电话 号码， 就 打 了 过去{1}。','Tôi tìm thấy một số điện_thoại trên chiếc va_li này, liền gọi đến.'],
 ['接 电话 的 女士 说， 我 也 正在 找 你们 呢， 你们 的 箱子 在 我 家！','Chị nghe máy nói, tôi cũng đang tìm anh_chị đây, va_li của anh_chị ở nhà tôi!'],
 ['两 个 箱子 太 像 了， 爱人 说， 下 次 应该 带 红色 的。','Hai chiếc va_li giống nhau quá, vợ tôi bảo, lần sau nên mang cái màu đỏ.'],
 ['现在 两 个 箱子 都 回 家 了， 我们 还{1} 认识 了 一 个 新 朋友。','Bây_giờ cả hai chiếc va_li đều về nhà rồi, chúng_tôi còn quen thêm một người bạn mới.',['两 个 箱子 现在 都 回 家 了， 我们 还{1} 认识 了 一 个 新 朋友。']]
]],
[302,'两 双 筷子','Hai đôi đũa',[
 ['昨天 晚上 我 九 点{1} 下班， 又 饿 又 渴。','Tối_qua tôi tan_làm lúc chín giờ, vừa đói vừa khát.',['我 昨天 晚上 九 点{1} 下班， 又 饿 又 渴。']],
 ['家 里 只{2} 有 方便面， 我 不 想 吃， 就 用 手机 点{2} 外卖。','Ở nhà chỉ có mì_ăn_liền, tôi không muốn ăn, liền dùng điện_thoại gọi đồ_ăn ngoài.'],
 ['菜单 上 的 菜 我 都 想 吃， 选 了 好久， 点{2} 了 四 个 菜。','Món nào trên thực_đơn tôi cũng muốn ăn, chọn rất lâu rồi gọi bốn món.'],
 ['外卖 到 了， 我 打开 一 看， 里面 有 两 双 筷子 和 两 个 碗。','Đồ_ăn đến, tôi mở ra xem, bên_trong có hai đôi đũa và hai cái bát.'],
 ['饭馆 的 人 以为 是 两 个 人 吃 呢！','Người ở quán tưởng là hai người ăn đấy!'],
 ['我 笑 了， 马上 给 楼 上 的 朋友 打电话， 请 他 下来 一起 吃。','Tôi bật_cười, lập_tức gọi_điện cho người bạn ở tầng trên, mời anh_ấy xuống ăn cùng.'],
 ['他 说， 太 好 了， 我 也 正 饿 着 呢！','Anh_ấy nói, tốt quá, tôi cũng đang đói đây!']
]],
[302,'饭馆 里 的 老师','Cô giáo trong quán ăn',[
 ['上 个 月， 我 第 一 次 去 学校 旁边 的 小 饭馆 吃 饭。','Tháng_trước, lần đầu_tiên tôi đến ăn ở quán_ăn nhỏ cạnh trường.',['我 上 个 月 第 一 次 去 学校 旁边 的 小 饭馆 吃 饭。']],
 ['菜单 上 没有 照片， 很 多 汉字 我 都 不 认识。','Trên thực_đơn không có ảnh, rất nhiều chữ_Hán tôi đều không biết.'],
 ['服务 员 很 热情， 她 说， 不用 着急， 我 给 你 介绍 一下。','Cô phục_vụ rất nhiệt_tình, cô_ấy nói, không cần vội, để tôi giới_thiệu cho bạn nhé.'],
 ['她 让 我 尝 了 一点儿 鸡 肉， 还{1} 教 我 怎么 说 菜 的 名字。','Cô_ấy cho tôi nếm một_chút thịt gà, còn dạy tôi cách nói tên các món.'],
 ['我 在 本子 上 记 了 五 个 菜 的 名字， 每 天 都 读。','Tôi ghi tên năm món vào vở, ngày nào cũng đọc.'],
 ['昨天 我 又 去 了， 没 看 菜单， 自己 用 中文 点{2} 了 两 个 菜。','Hôm_qua tôi lại đến, không xem thực_đơn, tự gọi hai món bằng tiếng_Trung.',['我 昨天 又 去 了， 没 看 菜单， 自己 用 中文 点{2} 了 两 个 菜。']],
 ['她 笑 了， 送 给 我 一 块 糖， 说 我 是 个 好 学生。','Cô_ấy cười, tặng tôi một viên kẹo, nói tôi là một học_sinh giỏi.']
]],
[303,'你 的 篮球 在 我 家','Quả bóng rổ của bạn ở nhà tôi',[
 ['王明， 好久 不 见！ 听说 你 从 北京 回来 了。','Vương_Minh, lâu rồi không gặp! Nghe_nói bạn từ Bắc_Kinh về rồi.'],
 ['上 个 星期 我们 搬家 了， 新 家 就 在 咱们 初中 的 东 边。','Tuần_trước chúng_tôi chuyển_nhà, nhà mới ở ngay phía đông trường cấp_hai của chúng_ta.',['我们 上 个 星期 搬家 了， 新 家 就 在 咱们 初中 的 东 边。']],
 ['搬家 前 我 打扫 房间， 在 床 下面 发现 了 一 个 篮球。','Trước_khi chuyển_nhà, tôi dọn_dẹp phòng thì phát_hiện một quả bóng_rổ ở dưới giường.',['我 搬家 前 打扫 房间， 在 床 下面 发现 了 一 个 篮球。']],
 ['那 是 你 的！ 初中 的 时候 咱们 找 了 好久， 都 以为 它 丢 了。','Đó là của bạn đấy! Hồi cấp_hai chúng_ta tìm rất lâu, ai cũng tưởng nó mất rồi.'],
 ['新 小区 环境 挺 好 的， 汽车 不 能 进来， 很 安全。','Môi_trường ở khu_dân_cư mới khá tốt, ô_tô không được vào, rất an_toàn.'],
 ['花园 旁边 就 可以 打 篮球， 晚上 还{1} 有 灯。','Ngay cạnh vườn_hoa là có_thể chơi bóng_rổ, buổi_tối còn có đèn.'],
 ['这个 星期 六 你 来 吧， 我 还{2} 你 篮球， 咱们 再 打 一 次！','Thứ_bảy này bạn đến nhé, tôi trả bạn quả bóng_rổ, chúng_ta lại chơi một lần nữa!',['你 这个 星期 六 来 吧， 我 还{2} 你 篮球， 咱们 再 打 一 次！']],
 ['我 家 在 三 号 楼 五 层， 等 你 来 啊！','Nhà tôi ở tòa số ba, tầng năm, chờ bạn đến đấy!']
]],
[303,'没有 洗衣机 的 一 个 月','Một tháng không có máy giặt',[
 ['上 个 月 我 家 的 洗衣机 坏 了， 需要 换 一 个 新 的。','Tháng_trước máy_giặt nhà tôi bị hỏng, cần thay một cái mới.',['我 家 的 洗衣机 上 个 月 坏 了， 需要 换 一 个 新 的。']],
 ['丈夫 说， 这个 月 咱们 已经 买 了 空调 和 冰箱， 下 个 月 再 换 吧。','Chồng tôi nói, tháng này chúng_mình đã mua điều_hòa và tủ_lạnh rồi, tháng_sau hẵng thay nhé.',['丈夫 说， 咱们 这个 月 已经 买 了 空调 和 冰箱， 下 个 月 再 换 吧。']],
 ['第 一 个 星期天， 我 一 个 人 用 手 洗 衣服， 真 累！','Chủ_nhật đầu_tiên, một_mình tôi giặt quần_áo bằng tay, mệt thật!'],
 ['第 二 个 星期天， 两 个 孩子 都 来 卫生间 帮忙， 丈夫 也 来 了。','Chủ_nhật tiếp_theo, hai đứa con đều vào nhà_vệ_sinh giúp, chồng tôi cũng vào.'],
 ['我们 洗 了 一 个 小时， 也 笑 了 一 个 小时。','Chúng_tôi giặt suốt một tiếng, cũng cười suốt một tiếng.'],
 ['一 个 月 后， 丈夫 才 搬 回来 一 个 新 洗衣机， 但是 儿子 不 高兴。','Một tháng sau, chồng tôi mới khiêng về một chiếc máy_giặt mới, nhưng con_trai tôi không vui.',['丈夫 一 个 月 后 才 搬 回来 一 个 新 洗衣机， 但是 儿子 不 高兴。']],
 ['他 问 我， 妈妈， 这个 洗衣机 什么 时候 会{1} 坏 啊？','Nó hỏi tôi, mẹ ơi, bao_giờ cái máy_giặt này sẽ hỏng ạ?']
]],
[304,'马 也 要 吃 早饭','Ngựa cũng phải ăn sáng',[
 ['假期 里， 我 去 小雪 家 玩 了 五 天。','Trong kỳ_nghỉ, tôi đến nhà Tiểu_Tuyết chơi năm ngày.',['我 假期 里 去 小雪 家 玩 了 五 天。']],
 ['她 家 除了 牛 和 羊 以外， 还{1} 有 马， 我 特别 高兴。','Nhà bạn_ấy ngoài bò và cừu ra còn có ngựa, tôi đặc_biệt vui.'],
 ['我 从小 就 想 骑 马， 她 爷爷 说， 那 你 明天 试 一下 吧！','Từ nhỏ tôi đã muốn cưỡi_ngựa, ông_nội bạn_ấy nói, vậy ngày_mai cháu thử xem!'],
 ['第 二 天 吃 完 早饭， 我 骑 上 了 马， 但是 它 一直 不 走。','Hôm_sau ăn_sáng xong, tôi trèo lên lưng ngựa, nhưng nó mãi không đi.'],
 ['爷爷 笑 着 说， 马 跟 人 一样， 也 要 先 吃 早饭 啊！','Ông cười nói, ngựa cũng giống người, cũng phải ăn_sáng trước chứ!'],
 ['我们 等 了 很 久， 它 才 吃 完， 慢 慢 地{1} 往 前 走 了。','Chúng_tôi đợi rất lâu, nó mới ăn xong, rồi chầm_chậm đi về phía_trước.'],
 ['晚上 看 月亮 的 时候， 我 说， 明年 我 一定 再 来， 先 请 马 吃 早饭！','Buổi_tối lúc ngắm trăng, tôi nói, sang_năm tôi nhất_định lại đến, mời ngựa ăn_sáng trước đã!']
]],
[304,'十二 点{1} 的 面条儿','Bát mì lúc mười hai giờ đêm',[
 ['妈妈 六十 岁 了， 还{1} 没 看 过{2} 海， 上 个 星期 我 带 她 去 了。','Mẹ tôi sáu_mươi tuổi rồi mà vẫn chưa từng thấy biển, tuần_trước tôi đưa mẹ đi.',['妈妈 六十 岁 了， 还{1} 没 看 过{2} 海， 我 上 个 星期 带 她 去 了。']],
 ['那 天 飞机 晚点 了， 我们 等 了 三 个 小时 才 起飞。','Hôm đó máy_bay trễ giờ, chúng_tôi đợi ba tiếng mới cất_cánh.'],
 ['到 宾馆 的 时候， 已经 是 晚上 十二 点{1} 一 刻， 我们 又 累 又 饿。','Lúc đến khách_sạn đã là mười_hai giờ mười_lăm đêm, chúng_tôi vừa mệt vừa đói.'],
 ['妈妈 洗澡 的 时候， 服务 员 送 来 了 两 碗 热 面条儿。','Lúc mẹ đang tắm, cô phục_vụ mang đến hai bát mì nóng.'],
 ['她 说， 外面 的 饭馆 都 关 门 了， 这 是 我 自己 做 的。','Cô_ấy nói, quán_ăn bên_ngoài đều đóng_cửa rồi, đây là tôi tự nấu.'],
 ['第 二 天 早上， 妈妈 第 一 次 看见 了 海， 高兴 得{1} 像 个 孩子。','Sáng hôm_sau, lần đầu_tiên mẹ nhìn thấy biển, vui như một đứa_trẻ.'],
 ['回 家 的 路上， 我 问 她， 这 次 旅游 你 最 喜欢 什么？','Trên đường về nhà, tôi hỏi mẹ, chuyến du_lịch này mẹ thích nhất điều gì?'],
 ['妈妈 想 了 想 说， 海 很 漂亮， 但是 我 更 喜欢 那 碗 面条儿。','Mẹ nghĩ một_lát rồi nói, biển rất đẹp, nhưng mẹ thích bát mì ấy hơn.']
]],
[305,'相机 没 电 了','Máy ảnh hết pin rồi',[
 ['哥哥 对 照相 特别 感兴趣， 去 哪儿 都 带 着 相机。','Anh_trai tôi đặc_biệt có hứng_thú với việc chụp_ảnh, đi đâu cũng mang theo máy_ảnh.'],
 ['昨天 早上 四 点{1}， 他 就 叫 我 起床 去 爬 山， 说 要 给 太阳 拍照。','Mới bốn giờ sáng hôm_qua, anh đã gọi tôi dậy đi leo_núi, nói là muốn chụp_ảnh mặt_trời.',['他 昨天 早上 四 点{1} 就 叫 我 起床 去 爬 山， 说 要 给 太阳 拍照。']],
 ['我 很 少 锻炼， 爬 得{1} 比较 慢， 他 一直 在 前面 等 我。','Tôi rất ít rèn_luyện, leo khá chậm, anh luôn phải đợi tôi ở phía_trước.'],
 ['两 个 小时 后， 我们 终于 爬 到 了 山 上， 太阳 也 快要 出来 了。','Hai tiếng sau, cuối_cùng chúng_tôi cũng leo lên đến đỉnh núi, mặt_trời cũng sắp mọc rồi.'],
 ['哥哥 马上 拿 出 相机， 但是 相机 没 电 了！','Anh tôi lập_tức lấy máy_ảnh ra, nhưng máy_ảnh hết pin rồi!'],
 ['他 难过 了 一会儿， 就 跟 我 一起 坐 在 树 下 看 太阳。','Anh buồn một lúc, rồi cùng tôi ngồi dưới gốc cây ngắm mặt_trời.'],
 ['他 说， 我 总是 忙 着 拍照， 今天 才 好 好 地{1} 看 了 一 次 太阳。','Anh nói, anh lúc_nào cũng mải chụp_ảnh, hôm_nay mới được ngắm mặt_trời thật kỹ một lần.']
]],
[305,'忘 了 词 的 歌','Bài hát quên lời',[
 ['小雪， 你 的 两 封 邮件 我 都 收到 了， 谢谢！','Tiểu_Tuyết, hai email của bạn tôi đều nhận được rồi, cảm_ơn nhé!'],
 ['昨天 晚上 学校 开 音乐 会{2}， 我 也 上去 唱 了 歌。','Tối_qua trường tổ_chức buổi hòa_nhạc, tôi cũng lên hát.',['学校 昨天 晚上 开 音乐 会{2}， 我 也 上去 唱 了 歌。']],
 ['你 知道， 我 唱 歌 的 水平 不 高， 总是 觉得 自己 唱 得{1} 很 难听。','Bạn biết đấy, trình_độ hát của tôi không cao, lúc_nào cũng thấy mình hát rất khó_nghe.'],
 ['我 穿 着 新 鞋 站{2} 在 大家 前面， 唱 到 一半 就 忘 了 词！','Tôi đi đôi giày mới đứng trước mọi_người, hát được một_nửa thì quên lời!'],
 ['这 时， 下面 的 同学 都 唱 了 起来， 我 就 跟 着 他们 唱 完 了。','Đúng lúc đó, các bạn_học ở dưới đều cất tiếng hát, thế là tôi hát theo họ đến hết bài.'],
 ['音乐 会{2} 结束 后， 王老师 说， 我们 的 歌 最 好听！','Sau_khi buổi hòa_nhạc kết_thúc, thầy_Vương nói bài hát của chúng_tôi hay nhất!'],
 ['现在 我 对 唱 歌 更 有 兴趣 了， 下 次 你 也 来 听 吧！','Bây_giờ tôi càng có hứng_thú với ca_hát hơn, lần sau bạn cũng đến nghe nhé!',['我 现在 对 唱 歌 更 有 兴趣 了， 下 次 你 也 来 听 吧！']]
]],
[306,'我 的 护照 呢','Hộ chiếu của tôi đâu rồi',[
 ['放假 了， 我 打算 坐 高铁 去 西安 玩。','Được nghỉ rồi, tôi định đi tàu_cao_tốc đến Tây_An chơi.'],
 ['路上 车 很 多， 每 个 路口 都 要 等 很 久。','Trên đường rất nhiều xe, ngã_tư nào cũng phải đợi rất lâu.'],
 ['快要 迟到 了， 我 非常 着急。','Sắp muộn rồi, tôi vô_cùng sốt_ruột.'],
 ['到 了 车站， 我 发现 护照 不见 了！','Đến nhà_ga, tôi phát_hiện hộ_chiếu đâu mất rồi!'],
 ['我 马上 打开 箱子 检查， 但是 没有 找 到。','Tôi lập_tức mở va_li kiểm_tra, nhưng không tìm thấy.'],
 ['后来 一 个 小朋友 问 我， 你 手 里 的 是 什么？','Về_sau một bạn nhỏ hỏi tôi, trong tay chú là cái gì thế?'],
 ['我 笑 了， 护照 一直 在 我 自己 手 里 呢！','Tôi bật_cười, hộ_chiếu vẫn luôn ở trong tay tôi mà!']
]],
[306,'最 舒服 的 沙发','Chiếc sofa thoải mái nhất',[
 ['放假 第 一 天， 我 和 丈夫 去 商场 买 沙发。','Ngày đầu_tiên được nghỉ, tôi và chồng đến trung_tâm_thương_mại mua ghế_sofa.'],
 ['我 打算 买 白色 的， 他 想 买 黑色 的。','Tôi định mua cái màu_trắng, anh_ấy muốn mua cái màu_đen.'],
 ['商场 里 的 沙发 太 多 了， 我 越 看 越 不 知道 该 选择 哪个。','Ghế_sofa trong trung_tâm_thương_mại nhiều quá, tôi càng xem càng không biết nên chọn cái nào.'],
 ['丈夫 累 了， 说 要 在 一 个 绿色 的 沙发 上 坐 一会儿。','Chồng tôi mệt, nói muốn ngồi một_lát trên một chiếc ghế_sofa màu xanh_lá.'],
 ['后来 我 去 找 他， 发现 他 在 那个 沙发 上 睡觉 呢！','Sau_đó tôi đi tìm anh_ấy, phát_hiện anh_ấy đang ngủ trên chiếc ghế_sofa đó!'],
 ['服务 员 过来 问 我， 你们 选 好 了 吗？','Nhân_viên phục_vụ đi tới hỏi tôi, anh_chị chọn xong chưa ạ?'],
 ['我 笑 着 说， 就 要 这个 绿色 的， 它 一定 是 最 舒服 的！','Tôi cười nói, lấy chiếc màu xanh này, nó nhất_định là cái thoải_mái nhất!'],
 ['刷 完 银行卡， 我 才 叫 他， 起来 吧， 该 回 家 了！','Quẹt thẻ_ngân_hàng xong, tôi mới gọi anh_ấy, dậy thôi, đến lúc về nhà rồi!',['我 刷 完 银行卡 才 叫 他， 起来 吧， 该 回 家 了！']]
]],
[306,'我 为什么 迟到 了','Vì sao tôi đến muộn',[
 ['昨天 妈妈 送 给 我 一 个 新 耳机， 比 我 以前 用 的 好 多 了。','Hôm_qua mẹ tặng tôi một chiếc tai_nghe mới, tốt hơn nhiều so_với cái tôi dùng trước_đây.',['妈妈 昨天 送 给 我 一 个 新 耳机， 比 我 以前 用 的 好 多 了。']],
 ['今天 早上， 我 听 着 音乐 去 上课， 觉得 路上 特别 安静。','Sáng_nay, tôi vừa nghe nhạc vừa đi học, cảm_thấy trên đường đặc_biệt yên_tĩnh.',['我 今天 早上 听 着 音乐 去 上课， 觉得 路上 特别 安静。']],
 ['到 了 路口， 我 站{2} 在 那儿 等 红绿灯， 越 听 越 高兴。','Đến ngã_tư, tôi đứng đó chờ đèn_giao_thông, càng nghe càng vui.'],
 ['后来 一 位 奶奶 问 我， 红绿灯 换 了 五 次 了， 你 怎么 还{1} 不 走？','Sau_đó một bà_cụ hỏi tôi, đèn_giao_thông đổi năm lần rồi, sao cháu vẫn chưa đi?'],
 ['我 一 看 手表， 急 坏 了， 马上 往 学校 跑， 但是 还是 迟到 了。','Tôi nhìn đồng_hồ, sốt_ruột quá_chừng, lập_tức chạy về phía trường, nhưng vẫn đến muộn.'],
 ['老师 说， 过{1} 路口 必须 小心， 听 着 音乐， 汽车 来 了 你 都 不 知道。','Thầy_giáo nói, qua ngã_tư nhất_định phải cẩn_thận, nghe nhạc thì ô_tô đến em cũng không biết.'],
 ['从 明天 开始， 如果 想 听 音乐， 我 就 在 家 里 听。','Từ ngày_mai, nếu muốn nghe nhạc, tôi sẽ nghe ở nhà.',['从 明天 开始， 我 如果 想 听 音乐， 就 在 家 里 听。']]
]],
[307,'黄色 的 旧 自行车','Chiếc xe đạp cũ màu vàng',[
 ['八 岁 生日 那 天， 爸爸 送 给 我 一 辆 黄色 的 自行车。','Hôm sinh_nhật tám tuổi, bố tặng tôi một chiếc xe_đạp màu_vàng.'],
 ['那 时候 我 每 天 骑 着 它 去 上学， 也 骑 着 它 去 买 冰激凌。','Hồi đó, hằng_ngày tôi đạp nó đi_học, cũng đạp nó đi mua kem.',['我 那 时候 每 天 骑 着 它 去 上学， 也 骑 着 它 去 买 冰激凌。']],
 ['现在 我 长{2} 高 了， 这 辆 车 不但 旧， 而且 太 矮 了。','Bây_giờ tôi cao lên rồi, chiếc xe này không_những cũ mà_còn quá thấp.',['我 现在 长{2} 高 了， 这 辆 车 不但 旧， 而且 太 矮 了。']],
 ['我 决定 送 给 弟弟， 大小 正 合适。','Tôi quyết_định tặng cho em_trai, kích_cỡ vừa_vặn.'],
 ['但是 他 说 车 太 旧 了， 他 想 要 新 的。','Nhưng em nói xe cũ quá, em muốn xe mới.'],
 ['星期天 我 和 爸爸 洗 了 车， 还{1} 在 上面 画 了 一 只{1} 小 鸟。','Chủ_nhật tôi và bố rửa xe, còn vẽ lên đó một con chim nhỏ.',['我 和 爸爸 星期天 洗 了 车， 还{1} 在 上面 画 了 一 只{1} 小 鸟。']],
 ['第 二 天 弟弟 一 看见 就 大 声 问， 这 是 谁 的 新 车？','Hôm sau em vừa nhìn_thấy đã hỏi to, đây là xe mới của ai?'],
 ['我 笑 着 说， 是 你 的， 快 骑 着 它 去 买 冰激凌 吧！','Tôi cười nói, là của em đấy, mau đạp nó đi mua kem nhé!']
]],
[307,'朋友 结婚 穿 什么','Mặc gì đi đám cưới bạn',[
 ['上 个 月 朋友 王丽 结婚， 请 我 和 丈夫 一起 去。','Tháng trước bạn tôi Vương_Lệ kết_hôn, mời tôi và chồng cùng đến.',['朋友 王丽 上 个 月 结婚， 请 我 和 丈夫 一起 去。']],
 ['天气 太 热 了， 丈夫 想 穿 短裤 去， 我 说 不 合适。','Trời nóng quá, chồng tôi muốn mặc quần_soóc đi, tôi nói không phù_hợp.'],
 ['我们 去 商场， 给 他 买 了 一 件 白色 的 衬衫， 好看 极 了。','Chúng_tôi đến trung_tâm_thương_mại, mua cho anh_ấy một chiếc áo_sơ_mi màu_trắng, đẹp vô_cùng.'],
 ['我 也 试 了 一 条 白色 的 裙子， 特别 喜欢。','Tôi cũng thử một chiếc váy màu_trắng, đặc_biệt thích.'],
 ['丈夫 说， 那 天 王丽 一定 穿 白色 的， 你 还是 换 一 条 吧。','Chồng tôi nói, hôm đó Vương_Lệ chắc_chắn mặc màu_trắng, em nên đổi chiếc khác đi.',['丈夫 说， 王丽 那 天 一定 穿 白色 的， 你 还是 换 一 条 吧。']],
 ['我 就 换 了 一 条 黄色 的， 两 件 一共 九百 块。','Thế_là tôi đổi sang một chiếc màu_vàng, hai món tổng_cộng chín_trăm tệ.'],
 ['结婚 那 天， 王丽 看见 我们 就 笑 了。','Hôm cưới, Vương_Lệ nhìn_thấy chúng_tôi liền cười.'],
 ['她 说， 你们 穿 得{1} 这么 漂亮， 大家 会{1} 以为 是 你们 结婚 呢！','Cô_ấy nói, hai bạn mặc đẹp thế này, mọi_người sẽ tưởng là hai bạn kết_hôn đấy!']
]],
[308,'朋友 来 医院 看 我','Bạn bè đến bệnh viện thăm tôi',[
 ['上 个 星期 我 突然 发烧， 耳朵 也 很 疼， 医生 让 我 住院。','Tuần_trước tôi đột_nhiên bị sốt, tai cũng rất đau, bác_sĩ bảo tôi nằm_viện.',['我 上 个 星期 突然 发烧， 耳朵 也 很 疼， 医生 让 我 住院。']],
 ['爸爸 妈妈 在 越南， 我 不 想 让 他们 担心， 就 没 告诉 他们。','Bố mẹ ở Việt_Nam, tôi không muốn để bố mẹ lo_lắng nên không nói cho bố mẹ biết.'],
 ['晚上 房间 里 只{2} 有 我 一 个 人， 我 心里 难过， 就 哭 了。','Buổi_tối trong phòng chỉ có một_mình tôi, trong_lòng buồn nên tôi khóc.'],
 ['第 二 天 下午， 几 个 朋友 带 着 一 个 大 蛋糕 来 看 我。','Chiều hôm sau, mấy người bạn mang một cái bánh_kem to đến thăm tôi.'],
 ['但是 医生 说， 我 现在 还{1} 不 能 吃 甜 的。','Nhưng bác_sĩ nói, bây_giờ tôi vẫn chưa được ăn đồ ngọt.',['但是 医生 说， 现在 我 还{1} 不 能 吃 甜 的。']],
 ['他们 就 坐 在 我 的 床 边， 帮 我 吃 完 了。','Thế_là các_bạn ngồi bên giường tôi, ăn hết giúp tôi.'],
 ['看 着 他们， 我 笑 得{1} 耳朵 都 不 疼 了。','Nhìn các_bạn, tôi cười đến_nỗi tai cũng hết đau.'],
 ['王明 说， 等 你 出院 了， 我们 再 买 一 个， 让 你 自己 吃！','Vương_Minh nói, đợi bạn xuất_viện, chúng_mình sẽ mua một cái nữa, để bạn tự ăn!']
]],
[308,'我 为什么 没 瘦','Vì sao tôi không gầy đi',[
 ['过年 以后， 我 胖 了 五 公斤， 裤子 都 穿 不 上 了。','Sau Tết, tôi béo lên năm ki_lô, quần cũng không mặc vừa nữa.',['我 过年 以后 胖 了 五 公斤， 裤子 都 穿 不 上 了。']],
 ['胡医生 告诉 我， 想 要 身体 健康， 就 得{3} 多 运动。','Bác_sĩ Hồ bảo tôi, muốn cơ_thể khỏe_mạnh thì phải vận_động nhiều.'],
 ['我 觉得 打 羽毛球 是 个 好 方法， 就 每 天 跟 王明 去 体育馆。','Tôi thấy đánh cầu_lông là một cách hay, nên hằng_ngày cùng Vương_Minh đến nhà_thi_đấu.'],
 ['开始 的 时候 腿 很 疼， 后来 就 习惯 了。','Lúc đầu chân rất đau, về_sau thì quen rồi.'],
 ['一 个 月 以后， 我 身体 好 多 了， 但是 一点儿 也 没 瘦。','Một tháng sau, người tôi khỏe hơn nhiều, nhưng chẳng gầy đi chút nào.'],
 ['我 问 王明， 这 是 为什么 呢？','Tôi hỏi Vương_Minh, vì_sao lại thế nhỉ?'],
 ['他 想 了 一下 说， 因为 每 次 打 完 球， 我们 都 去 吃 北京烤鸭。','Cậu_ấy nghĩ một_chút rồi nói, vì lần nào đánh xong chúng_mình cũng đi ăn vịt_quay Bắc_Kinh.'],
 ['我 决定 换 一 种 方法， 以后 只{2} 请 他 喝 水。','Tôi quyết_định đổi một cách khác, sau_này chỉ mời cậu_ấy uống nước.']
]],
[309,'我 得{2} 了 第 五 名','Tôi được hạng năm',[
 ['学校 要 开 运动会 了， 我们 班 没有 人 想 跑 三千 米。','Trường sắp tổ_chức hội_thao, lớp tôi không ai muốn chạy ba_nghìn mét.'],
 ['老师 来 问 我， 我 说 不行， 他 说， 你 的 腿 长{1}， 一定 行。','Thầy_giáo đến hỏi tôi, tôi nói không được, thầy nói, chân em dài, nhất_định được.'],
 ['为了 这 次 比赛， 我 每 天 早上 都 在 校园 里 练 跑步。','Vì cuộc_thi lần này, sáng nào tôi cũng tập chạy_bộ trong khuôn_viên trường.'],
 ['比赛 那 天， 好多 同学 来 看， 我 跑 得{1} 腿 都 疼 了。','Hôm thi_đấu, rất nhiều bạn_học đến xem, tôi chạy đến đau cả chân.'],
 ['晚上 妈妈 打电话 问 我， 成绩 怎么样？','Buổi_tối mẹ gọi_điện hỏi tôi, thành_tích thế_nào?',['妈妈 晚上 打电话 问 我， 成绩 怎么样？']],
 ['我 说， 我 得{2} 了 第 五 名， 她 高兴 极 了。','Tôi nói, con được hạng năm, mẹ vui vô_cùng.'],
 ['我 没 告诉 她， 参加 的 男生 一共 只{2} 有 五 个。','Tôi không nói với mẹ là tổng_cộng chỉ có năm nam_sinh tham_gia.']
]],
[309,'爸爸 看 比赛','Bố xem thi đấu',[
 ['爸爸 不 爱 运动， 但是 几乎 每 天 晚上 都 看 体育 比赛。','Bố không thích vận_động, nhưng hầu_như tối nào cũng xem thi_đấu thể_thao.'],
 ['昨天 的 网球 比赛 有 他 最 喜欢 的 运动员， 但是 晚上 十二 点{1} 才 开始。','Trận quần_vợt hôm_qua có vận_động_viên bố thích nhất, nhưng mười_hai giờ đêm mới bắt_đầu.'],
 ['为了 不 影响 我 和 妈妈 睡觉， 他 关 了 灯， 用 耳机 听。','Để không ảnh_hưởng đến giấc ngủ của tôi và mẹ, bố tắt đèn, nghe bằng tai_nghe.'],
 ['他 坐 在 沙发 上 喝 啤酒， 越 看 越 高兴。','Bố ngồi trên ghế_sofa uống bia, càng xem càng vui.'],
 ['突然， 他 大 声 叫： 得分 了！ 得分 了！','Đột_nhiên bố hét to: ghi_điểm rồi! Ghi_điểm rồi!'],
 ['我 和 妈妈 马上 跑 出来， 以为 家 里 出 了 什么 事。','Tôi và mẹ lập_tức chạy ra, tưởng trong nhà xảy_ra chuyện gì.'],
 ['爸爸 不好意思 地{1} 笑 了， 我们 就 坐 下来 跟 他 一起 看。','Bố ngượng_ngùng cười, thế_là hai mẹ con ngồi xuống xem cùng bố.'],
 ['比赛 两 点{1} 才 结束， 今天 早上 我们 三 个 人 都 迟到 了！','Hai giờ trận_đấu mới kết_thúc, sáng nay cả ba người chúng_tôi đều đến muộn!']
]],
[310,'弟弟 的 数学 作业','Bài tập toán của em trai',[
 ['弟弟 上 三 年级， 昨天 遇到 了 一 个 很 难 的 数学 题。','Em_trai tôi học lớp ba, hôm_qua gặp một bài toán rất khó.'],
 ['他 把 课本 看 了 好 几 遍， 还是 不 明白， 就 来 问 我。','Em đọc sách_giáo_khoa mấy lần liền mà vẫn không hiểu, bèn đến hỏi tôi.'],
 ['我 是 大学生， 当然 不好意思 说 我 也 不 会{1}。','Tôi là sinh_viên đại_học, đương_nhiên ngại nói là tôi cũng không biết làm.'],
 ['我 认真 地{1} 想 了 一 个 小时， 写 了 两 页 才 做 完。','Tôi nghiêm_túc suy_nghĩ một tiếng đồng_hồ, viết hai trang mới làm xong.'],
 ['我 又 给 弟弟 讲 了 两 遍， 他 终于 听 懂 了。','Tôi lại giảng cho em hai lần, cuối_cùng em cũng nghe hiểu.'],
 ['今天 下午， 弟弟 从 学校 回来， 把 作业 拿 给 我 看。','Chiều nay, em từ trường về, đưa bài_tập cho tôi xem.',['弟弟 今天 下午 从 学校 回来， 把 作业 拿 给 我 看。']],
 ['上面 老师 写 了 一 句： 请 你 哥哥 也 来 上 三 年级 的 数学 课。','Trên đó cô_giáo viết một câu: mời anh_trai em cũng đến học toán lớp ba.']
]],
[310,'每 天 写 一 句','Mỗi ngày viết một câu',[
 ['去年 我 来 北京 学 中文， 很 努力， 但是 成绩 还是 很 差。','Năm_ngoái tôi đến Bắc_Kinh học tiếng_Trung, rất cố_gắng, nhưng thành_tích vẫn rất kém.',['我 去年 来 北京 学 中文， 很 努力， 但是 成绩 还是 很 差。']],
 ['有 一 天， 李老师 让 我 去 办公室， 送 给 我 一 个 笔记本。','Một hôm, cô_Lý bảo tôi đến văn_phòng, tặng tôi một quyển vở_ghi_chép.'],
 ['她 要求 我 每 天 写 一 个 句子， 而且 不 能 一样。','Cô yêu_cầu tôi mỗi ngày viết một câu, hơn_nữa không được giống nhau.'],
 ['开始 我 写 天气， 写 了 十 天 就 不 知道 写 什么 了。','Lúc đầu tôi viết về thời_tiết, viết được mười ngày thì chẳng biết viết gì nữa.'],
 ['为了 找 新 的 句子， 我 经常 跟 司机 和 卖 水果 的 人 说话。','Để tìm câu mới, tôi thường_xuyên nói_chuyện với tài_xế và người bán hoa_quả.'],
 ['现在 本子 里 有 三百 多 个 句子， 我 的 中文 水平 也 提高 了。','Bây_giờ trong vở có hơn ba_trăm câu, trình_độ tiếng_Trung của tôi cũng nâng_cao rồi.'],
 ['昨天 我 对 李老师 说， 后年 我 想 去 北京大学 学 历史。','Hôm_qua tôi nói với cô_Lý, năm_sau nữa em muốn vào Đại_học Bắc_Kinh học lịch_sử.',['我 昨天 对 李老师 说， 后年 我 想 去 北京大学 学 历史。']],
 ['她 笑 着 说， 那 就 把 这 句 写 在 本子 里 吧！','Cô cười nói, vậy thì viết câu này vào vở đi!']
]],
[311,'给 经理 的 一 封 邮件','Bức email gửi giám đốc',[
 ['经理， 您 好！ 我 想 从 后天 开始 请假 五 天， 回 一 次 河内。','Chào giám_đốc! Tôi muốn xin_nghỉ năm ngày bắt_đầu từ ngày_kia, về Hà_Nội một chuyến.',['您 好， 经理！ 我 想 从 后天 开始 请假 五 天， 回 一 次 河内。']],
 ['我 妹妹 要 结婚 了， 家 里 有 很 多 事情 需要 我 帮忙。','Em_gái tôi sắp kết_hôn, trong nhà có rất nhiều việc cần tôi giúp.'],
 ['去年 过年 的 时候， 我 因为 工作 没 回 家， 妈妈 哭 了。','Dịp Tết năm_ngoái, tôi vì công_việc mà không về nhà, mẹ tôi đã khóc.',['去年 过年 的 时候， 因为 工作 我 没 回 家， 妈妈 哭 了。']],
 ['这 次 我 不 想 再 让 她 难过 了。','Lần này tôi không muốn để mẹ buồn nữa.',['我 这 次 不 想 再 让 她 难过 了。','这 次 我 不 想 让 她 再 难过 了。']],
 ['后天 的 会议， 同事 王丽 愿意 帮 我 参加。','Cuộc_họp ngày_kia, đồng_nghiệp Vương_Lệ sẵn_lòng dự giúp tôi.',['同事 王丽 愿意 帮 我 参加 后天 的 会议。']],
 ['我 已经 把 会议 的 地点 和 名单 发 到 您 的 邮箱 了。','Tôi đã gửi địa_điểm và danh_sách cuộc_họp vào hộp_thư của giám_đốc rồi.'],
 ['如果 遇到 不 能 解决 的 问题， 您 可以 给 我 打电话 或者 发 邮件。','Nếu gặp vấn_đề không_thể giải_quyết, giám_đốc có_thể gọi_điện hoặc gửi email cho tôi.',['您 如果 遇到 不 能 解决 的 问题， 可以 给 我 打电话 或者 发 邮件。']],
 ['谢谢 您！ 回来 的 时候， 我 给 大家 带 河内 的 咖啡。','Cảm_ơn giám_đốc! Khi quay_lại, tôi sẽ mang cà_phê Hà_Nội cho mọi_người.',['谢谢 您！ 我 回来 的 时候， 给 大家 带 河内 的 咖啡。']]
]],
[311,'离开 大 城市','Rời thành phố lớn',[
 ['别人 都 说 大 城市 机会 多， 我 就 去 了 上海 工作。','Người khác đều nói thành_phố lớn nhiều cơ_hội, thế_là tôi đến Thượng_Hải làm_việc.'],
 ['那 三 年， 我 每 天 都 很 晚 下班， 回 到 家 只{2} 想 睡觉。','Ba năm đó, ngày nào tôi cũng tan_làm rất muộn, về đến nhà chỉ muốn đi_ngủ.'],
 ['有 一 天， 妈妈 打电话 问 我， 昨天 晚饭 吃 了 什么？','Một hôm, mẹ gọi_điện hỏi tôi, bữa_tối hôm_qua con ăn gì?'],
 ['我 想 了 好久， 怎么 也 想 不 起来。','Tôi nghĩ rất lâu mà thế_nào cũng không nhớ ra.'],
 ['妈妈 说， 听 你 的 声音， 看来 你 过{1} 得{1} 不 太 好。','Mẹ nói, nghe giọng con, xem_ra con sống không được tốt lắm.'],
 ['那 天 晚上， 我 决定 离开 上海， 去 一 个 小 城市 生活。','Tối hôm đó, tôi quyết_định rời Thượng_Hải, đến một thành_phố nhỏ sinh_sống.'],
 ['现在 我 开 了 一 家 小 书店， 钱 没有 以前 多。','Bây_giờ tôi mở một hiệu_sách nhỏ, tiền không nhiều bằng trước_đây.',['我 现在 开 了 一 家 小 书店， 钱 没有 以前 多。']],
 ['但是 每 天 晚饭 吃 了 什么， 我 都 记得 很 清楚。','Nhưng mỗi ngày ăn_tối món gì, tôi đều nhớ rất rõ.']
]],
[312,'秋天 的 公园','Công viên mùa thu',[
 ['我 家 旁边 有 一 个 公园， 四季 都 很 漂亮。','Cạnh nhà tôi có một công_viên, bốn_mùa đều rất đẹp.'],
 ['春天 很 多 树 开花， 夏天 可以 坐 船， 但是 我 最 喜欢 秋天。','Mùa_xuân nhiều cây nở_hoa, mùa_hè có_thể ngồi thuyền, nhưng tôi thích nhất mùa_thu.'],
 ['那 时候 天气 凉快， 树 都 变成 了 黄色。','Khi đó trời mát_mẻ, cây đều chuyển thành màu_vàng.'],
 ['昨天 刮 了 一 天 的 风， 地{2} 上 也 变成 了 黄色。','Hôm_qua gió thổi cả ngày, mặt_đất cũng chuyển thành màu_vàng.'],
 ['我 听见 一 个 女孩儿 问 打扫 的 人， 可以 先 别 打扫 吗？','Tôi nghe_thấy một cô_bé hỏi người quét_dọn, có_thể tạm đừng quét được không ạ?'],
 ['她 说， 明天 奶奶 来， 我 想 让 她 也 看 看。','Cô_bé nói, ngày_mai bà đến, cháu muốn bà cũng được ngắm.',['她 说， 奶奶 明天 来， 我 想 让 她 也 看 看。']],
 ['那 个 人 笑 了 笑， 就 去 打扫 别的 地方 了。','Người đó mỉm_cười, rồi đi quét chỗ khác.'],
 ['今天 我 看见 她 和 奶奶 坐 在 椅子 上， 地{2} 上 还是 黄色 的。','Hôm_nay tôi thấy cô_bé và bà ngồi trên ghế, mặt_đất vẫn là màu_vàng.',['我 今天 看见 她 和 奶奶 坐 在 椅子 上， 地{2} 上 还是 黄色 的。']]
]],
[312,'一 把 伞 两 个 人','Hai người một chiếc ô',[
 ['上 个 月 有 一 天， 新闻 里 说 不 会{1} 下雨， 我 就 没 带 伞。','Một hôm tháng trước, bản tin nói trời sẽ không mưa, nên tôi không mang ô.'],
 ['没 想 到 天气 变 得{1} 这么 快， 下班 时 下 大 雨 了。','Không ngờ thời_tiết thay_đổi nhanh thế, lúc tan_làm thì mưa to.'],
 ['我 站{2} 在 商店 门口 等 的 时候， 一 个 男生 走 过来 问 我 去 哪儿。','Khi tôi đứng đợi ở cửa một cửa_hàng, một bạn nam đi tới hỏi tôi đi đâu.'],
 ['我 说 去 地铁 站{1}， 他 说 他 也 去， 让 我 跟 他 一起 走。','Tôi nói đến ga tàu_điện_ngầm, cậu_ấy nói cậu_ấy cũng đến đó, bảo tôi đi cùng.'],
 ['他 的 伞 很 小， 到 了 以后 我 才 发现 他 衣服 上 都 是 水。','Ô của cậu_ấy rất nhỏ, đến nơi tôi mới phát_hiện trên áo cậu_ấy toàn là nước.'],
 ['他 说 了 再见， 又 往 回 走， 我 问， 你 不 坐 地铁 吗？','Cậu_ấy nói tạm_biệt rồi lại đi ngược về, tôi hỏi, bạn không đi tàu_điện_ngầm à?'],
 ['他 说， 我 就 住 在 刚才 那 条 街 上。','Cậu_ấy nói, tôi ở ngay trên con phố lúc_nãy.'],
 ['从 那 天 开始， 我 常常 带 两 把 伞， 一 把 可以 借 给 别人。','Từ hôm đó, tôi thường mang hai chiếc ô, một chiếc để cho người khác mượn.']
]],
[313,'纸 上 的 鸡蛋','Mấy quả trứng trên giấy',[
 ['去年 冬天， 我 家 楼 上 搬 来 了 一 对 夫妻， 他们 来自 英国。','Mùa_đông năm_ngoái, tầng trên nhà tôi có một đôi vợ_chồng chuyển đến, họ đến từ nước Anh.'],
 ['一 天 晚上， 新 邻居 来 找 我， 说 了 好久 我 也 没 听 懂。','Một buổi_tối, anh hàng_xóm mới sang tìm tôi, nói rất lâu mà tôi nghe vẫn không hiểu.'],
 ['他 笑 了 笑， 拿 出 纸 和 笔， 画 了 一 只{1} 鸡。','Anh_ấy mỉm_cười, lấy giấy và bút ra, vẽ một con gà.'],
 ['我 以为 他 想 买 鸡， 他 又 在 鸡 下面 画 了 三 个 鸡蛋。','Tôi tưởng anh_ấy muốn mua gà, anh_ấy lại vẽ thêm ba quả trứng ở dưới con gà.'],
 ['我 终于 明白 了， 他 是 来 借 鸡蛋 的！','Cuối_cùng tôi cũng hiểu ra, anh_ấy sang mượn trứng!'],
 ['后来 我 才 知道， 他 是 一 位 画家， 来 中国 是 因为 喜欢 东方 文化。','Về_sau tôi mới biết anh_ấy là một họa_sĩ, đến Trung_Quốc là vì thích văn_hóa phương_Đông.',['我 后来 才 知道， 他 是 一 位 画家， 来 中国 是 因为 喜欢 东方 文化。']],
 ['现在 我们 常常 一边 喝 茶 一边 聊天儿， 遇到 不 懂 的 词， 他 就 画 出来。','Bây_giờ chúng_tôi thường vừa uống trà vừa trò_chuyện, gặp từ nào không hiểu thì anh_ấy vẽ ra.',['我们 现在 常常 一边 喝 茶 一边 聊天儿， 遇到 不 懂 的 词， 他 就 画 出来。']],
 ['有 纸 和 笔 的话， 语言 不同 也 没关系。','Nếu có giấy và bút thì ngôn_ngữ khác_nhau cũng không_sao.']
]],
[313,'鱼 里 放 不 放 糖','Nấu cá có cho đường không',[
 ['星期 六 我 请客， 几 个 同事 来 我 家 做客。','Thứ_bảy tôi mời khách, mấy đồng_nghiệp đến nhà tôi chơi.',['我 星期 六 请客， 几 个 同事 来 我 家 做客。']],
 ['李文 来自 南方， 王明 来自 北方， 他们 爱 吃 的 东西 很 不同。','Lý_Văn đến từ miền_Nam, Vương_Minh đến từ miền_Bắc, những món họ thích ăn rất khác_nhau.'],
 ['我 做 鱼 的 时候， 李文 走 过来 说， 加 一点儿 糖 的话 会{1} 更 好吃。','Lúc tôi nấu cá, Lý_Văn bước đến nói, nếu thêm một_chút đường thì sẽ ngon hơn.'],
 ['王明 听见 了， 马上 说， 不行， 鱼 里 不 能 放 糖！','Vương_Minh nghe_thấy, liền nói, không được, trong cá không_thể cho đường!'],
 ['我 说， 放心 吧， 我 做 两 条， 一 条 放 糖， 一 条 不 放。','Tôi nói, yên_tâm đi, tôi nấu hai con, một con cho đường, một con không cho.'],
 ['两 个 盘子 里 的 鱼 看 上去 一样， 大家 一边 喝 酒 一边 吃。','Cá trong hai cái đĩa trông giống_nhau, mọi_người vừa uống rượu vừa ăn.'],
 ['王明 吃 了 好多， 高兴 地{1} 说， 你们 看， 不 放 糖 才 好吃！','Vương_Minh ăn rất nhiều, vui_vẻ nói, các_bạn xem, không cho đường mới ngon!'],
 ['我 没 告诉 他， 他 吃 的 是 放 了 糖 的 那 条！','Tôi không nói cho anh_ấy biết, con cá anh_ấy ăn chính là con có cho đường!']
]],
[314,'书 里 的 一 封 信','Lá thư trong cuốn sách',[
 ['你好！ 我们 不 认识， 但是 你 手 里 的 这 本 书 我 也 看 过{2}。','Chào bạn! Chúng_ta không quen nhau, nhưng cuốn sách trong tay bạn, tôi cũng từng đọc.'],
 ['上 个 月 我 来 图书馆 的 时候， 它 被 别人 借 走 了。','Tháng trước lúc tôi đến thư_viện, nó đã bị người khác mượn mất rồi.',['我 上 个 月 来 图书馆 的 时候， 它 被 别人 借 走 了。']],
 ['那儿 的 老师 说， 我 最好 去 图书馆 的 网站 看 电子书。','Cô_giáo ở đó nói, tốt_nhất là tôi lên trang_web của thư_viện đọc sách_điện_tử.'],
 ['但是 我 不 习惯 看 电子书， 等 了 两 个 星期 才 借 到 它。','Nhưng tôi không quen đọc sách_điện_tử, đợi hai tuần mới mượn được nó.'],
 ['那 时 我 考试 没 考 好， 心里 很 难过。','Lúc đó tôi thi không tốt, trong lòng rất buồn.',['我 那 时 考试 没 考 好， 心里 很 难过。']],
 ['是 书 里 名人 的 故事 让 我 相信， 努力 的 人 一定 有 机会。','Chính câu_chuyện của những người nổi_tiếng trong sách khiến tôi tin rằng người cố_gắng nhất_định có cơ_hội.'],
 ['看 完 以后， 请 你 也 写 一 封 信， 放 在 最后 一 页。','Đọc xong, bạn cũng hãy viết một lá thư, để ở trang cuối_cùng nhé.'],
 ['别 忘记 还{2} 书， 后面 还{1} 有 人 在 等 它 呢！','Đừng quên trả sách, phía_sau còn có người đang đợi nó đấy!']
]],
[314,'一 人 一 句','Mỗi người một câu',[
 ['新年 晚会 上， 每 个 班级 都 要 表演 一 个 节目。','Trong đêm_hội năm_mới, lớp nào cũng phải biểu_diễn một tiết_mục.'],
 ['我们 班 都 是 留学生， 女生 先 跳舞， 然后 我 讲 课文 里 的 故事。','Lớp chúng_tôi toàn là du_học_sinh, các_bạn nữ múa trước, sau_đó tôi kể câu_chuyện trong bài_khóa.'],
 ['校长 坐 在 我 面前， 我 一 着急， 就 把 后面 的 句子 忘记 了！','Hiệu_trưởng ngồi trước_mặt tôi, tôi cuống lên, quên mất những câu phía_sau!'],
 ['怎么办？ 我 站{2} 在 那儿， 一 句 也 说 不 出来。','Làm_sao đây? Tôi đứng đó, không nói ra được câu nào.'],
 ['这 时， 王丽 跑 上来， 帮 我 说 了 一 句。','Lúc này, Vương_Lệ chạy lên, nói giúp tôi một câu.'],
 ['别的 同学 也 跟 着 跑 上来， 一 人 一 句， 把 故事 讲 完 了。','Các_bạn khác cũng chạy lên theo, mỗi người một câu, kể hết câu_chuyện.'],
 ['最后 校长 说， 一 人 讲 一 句， 这个 办法 真 好！','Cuối_cùng hiệu_trưởng nói, mỗi người kể một câu, cách này hay thật!'],
 ['晚会 结束 以后， 我 请 大家 一块儿 去 喝 奶茶。','Sau_khi đêm_hội kết_thúc, tôi mời mọi_người cùng_nhau đi uống trà_sữa.']
]],
[315,'家 门口 的 河','Con sông trước nhà',[
 ['我 家 在 西北 的 一 个 小 城市， 一 条 河 从 城市 中间 经过。','Nhà tôi ở một thành_phố nhỏ vùng tây_bắc, có một con sông chảy qua giữa thành_phố.'],
 ['小时候， 我们 每 天 放学 都 去 河 边 的 草地 上 玩 游戏。','Hồi nhỏ, ngày nào tan_học chúng_tôi cũng ra bãi_cỏ bên sông chơi trò_chơi.',['我们 小时候 每 天 放学 都 去 河 边 的 草地 上 玩 游戏。']],
 ['老人 们 坐 在 旁边 聊天儿， 直到 太阳 下 山 才 回 家。','Các cụ già ngồi bên_cạnh trò_chuyện, đến khi mặt_trời xuống núi mới về nhà.'],
 ['可是 后来 我 去 上海 工作， 平时 很 忙， 很 少 回来。','Nhưng về_sau tôi đến Thượng_Hải làm_việc, ngày_thường rất bận, rất ít khi về.',['可是 我 后来 去 上海 工作， 平时 很 忙， 很 少 回来。']],
 ['今年 夏天 回 家， 我 在 河 边 遇见 了 一 位 外地 游客。','Mùa_hè năm_nay về nhà, tôi tình_cờ gặp một du_khách từ nơi khác ở bờ_sông.',['我 今年 夏天 回 家， 在 河 边 遇见 了 一 位 外地 游客。']],
 ['他 问 我， 这 附近 有 什么 有名 的 地方？','Anh_ấy hỏi tôi, gần đây có nơi nào nổi_tiếng không?'],
 ['我 想 不 出来， 就 请 他 坐 在 草地 上 等 太阳 下 山。','Tôi nghĩ không ra, bèn mời anh_ấy ngồi trên bãi_cỏ đợi mặt_trời xuống núi.'],
 ['天 变成 了 红色， 他 一边 拍照 一边 说， 这里 应该 很 有名 才 对！','Bầu_trời chuyển sang màu_đỏ, anh_ấy vừa chụp_ảnh vừa nói, nơi này đáng_lẽ phải rất nổi_tiếng mới đúng!']
]],
[315,'小 狗 去 哪儿 了','Chú chó đi đâu rồi',[
 ['王丽 家 养 了 一 只{1} 小 狗， 爷爷 最 喜欢 它， 也 最 了解 它。','Nhà Vương_Lệ nuôi một chú chó nhỏ, ông_nội thích nó nhất, cũng hiểu nó nhất.'],
 ['今年 春天 他们 搬家， 从 河 东 搬 到 了 河 西。','Mùa_xuân năm_nay họ chuyển_nhà, từ bờ đông con sông sang bờ tây.',['他们 今年 春天 搬家， 从 河 东 搬 到 了 河 西。']],
 ['第 二 天， 小 狗 不见 了， 在 附近 怎么 找 也 找 不 到。','Hôm_sau, chú chó biến_mất, tìm quanh đó thế_nào cũng không thấy.'],
 ['爷爷 拿 着 它 的 照片， 遇见 谁 就 问 谁。','Ông_nội cầm ảnh của nó, gặp ai cũng hỏi.'],
 ['三 天 以后， 以前 的 邻居 打 来 电话， 说 小 狗 在 他 家 门口。','Ba ngày sau, người hàng_xóm cũ gọi_điện đến, nói chú chó đang ở trước cửa nhà ông_ấy.'],
 ['这 段 路 开车 也 要 半 个 小时， 可是 它 自己 走 回去 了！','Đoạn đường này lái_xe cũng mất nửa tiếng, vậy_mà nó tự đi về được!'],
 ['它 是 怎么 过{1} 河、 怎么 过{1} 马路 的， 谁 也 不 知道。','Nó qua sông thế_nào, qua đường thế_nào, không ai biết cả.'],
 ['爷爷 去 接 它 的 时候 说， 它 没 丢， 它 是 想 家 了。','Lúc đi đón nó, ông_nội nói, nó không bị lạc, nó nhớ nhà đấy.']
]],
[316,'大熊猫 像 爸爸','Gấu trúc giống bố',[
 ['周末， 爸爸 带 我 和 妹妹 去 动物园 玩。','Cuối_tuần, bố dẫn tôi và em_gái đi sở_thú chơi.',['爸爸 周末 带 我 和 妹妹 去 动物园 玩。']],
 ['妹妹 最 喜爱 的 动物 是 大熊猫， 家 里 有 好多 关于 它 的 书。','Loài động_vật em_gái yêu_thích nhất là gấu_trúc, ở nhà có rất nhiều sách về nó.'],
 ['看 大熊猫 的 人 很 多， 我们 等 了 半天 才 走 到 前面。','Người xem gấu_trúc rất đông, chúng_tôi đợi rất lâu mới lên được phía_trước.'],
 ['那 只{1} 大熊猫 坐 在 草地 上 一直 吃， 谁 也 不 看。','Con gấu_trúc đó ngồi trên bãi_cỏ ăn mãi, chẳng nhìn ai cả.'],
 ['吃 饱 以后， 它 张 着 嘴 就 睡 了。','Ăn no xong, nó há miệng ngủ luôn.'],
 ['妹妹 看 看 它， 又 看 看 爸爸， 觉得 很 奇怪。','Em_gái nhìn nó, lại nhìn bố, thấy rất lạ.'],
 ['她 问， 爸爸， 它 怎么 跟 你 周末 在 家 的 时候 一样？','Em hỏi, bố ơi, sao nó giống hệt bố lúc cuối_tuần ở nhà thế?'],
 ['旁边 的 大人 都 笑 了， 爸爸 也 不好意思 地{1} 笑 了。','Những người_lớn bên_cạnh đều bật_cười, bố cũng cười ngượng_ngùng.']
]],
[316,'这 是 谁 的 猫','Mèo nhà ai đây',[
 ['我 的 小 猫 是 白色 的， 又 干净 又 可爱。','Con mèo nhỏ của tôi màu_trắng, vừa sạch_sẽ vừa đáng_yêu.'],
 ['昨天 晚上 我 一 开 门， 就 看见 沙发 上 坐 着 一 只{1} 黑色 的 猫。','Tối_hôm_qua tôi vừa mở cửa đã thấy một con mèo màu_đen ngồi trên ghế_sofa.',['我 昨天 晚上 一 开 门， 就 看见 沙发 上 坐 着 一 只{1} 黑色 的 猫。']],
 ['它 从 头 到 脚 都 很 脏， 看见 我 也 不 跑。','Nó bẩn từ đầu đến chân, thấy tôi cũng không chạy.'],
 ['真 奇怪， 这 是 谁 家 的 猫？ 我 的 小 猫 呢？','Lạ thật, đây là mèo nhà ai? Mèo nhỏ của tôi đâu rồi?'],
 ['我 找 了 半天， 床 下面 和 冰箱 后面 都 没有。','Tôi tìm rất lâu, dưới gầm giường và sau tủ_lạnh đều không có.'],
 ['这 时， 那 只{1} 猫 走 到 我 身边， 张 开 嘴 叫 了 一 声。','Lúc này, con mèo đó đi đến bên_cạnh tôi, há miệng kêu một tiếng.'],
 ['这个 声音 我 认得， 它 就 是 我 的 小 猫 啊！','Tiếng kêu này tôi nhận_ra, nó chính là mèo nhỏ của tôi mà!'],
 ['我 给 它 洗澡， 洗 了 三 遍， 它 才 变 回 白色。','Tôi tắm cho nó, tắm ba lần nó mới trở_lại màu_trắng.']
]],
[317,'五 层 的 灯','Ngọn đèn ở tầng năm',[
 ['前天 晚上 我 下班 回来， 发现 电梯 坏 了。','Tối hôm_kia tôi tan_làm về, phát_hiện thang_máy bị hỏng.',['我 前天 晚上 下班 回来， 发现 电梯 坏 了。']],
 ['我 住 在 十二 层， 只能 一 层 一 层 地{1} 走 上去。','Tôi ở tầng mười_hai, đành_phải đi_bộ lên từng tầng một.'],
 ['楼梯 上 没有 灯， 手机 也 没 电 关机 了， 我 有点儿 害怕。','Trên cầu_thang không có đèn, điện_thoại cũng hết pin tắt_máy, tôi hơi sợ.'],
 ['到 了 五 层， 有 一 家 开 着 门， 屋子 里 的 灯 照 着 楼梯。','Lên đến tầng năm, có một nhà để cửa mở, đèn trong nhà chiếu ra cầu_thang.'],
 ['一 位 老 爷爷 坐 在 门口， 向 我 笑 了 笑。','Một ông_cụ ngồi ở cửa, mỉm_cười với tôi.'],
 ['他 说， 我 开 着 门， 大家 上 楼 就 不 害怕 了。','Ông nói, tôi để cửa mở thì mọi_người lên lầu sẽ không sợ nữa.'],
 ['我 在 这里 住 了 三 年， 这 是 第 一 次 跟 他 说话。','Tôi sống ở đây ba năm rồi, đây là lần đầu_tiên nói_chuyện với ông.'],
 ['今天 电梯 好 了， 可 我 没 坐， 我 想 走 楼梯 去 看 看 他。','Hôm_nay thang_máy đã sửa xong, nhưng tôi không đi, tôi muốn đi cầu_thang để ghé thăm ông.',['电梯 今天 好 了， 可 我 没 坐， 我 想 走 楼梯 去 看 看 他。']]
]],
[317,'爸爸 的 笔记本','Cuốn sổ của bố',[
 ['前年 我 告诉 爸爸， 我 想 去 中国 留学。','Năm_kia tôi nói với bố, tôi muốn đi Trung_Quốc du_học.',['我 前年 告诉 爸爸， 我 想 去 中国 留学。']],
 ['他 不 同意， 认为 一 个 人 在 别的 国家 生活 太 不 容易 了。','Bố không đồng_ý, cho_rằng sống một_mình ở nước khác chẳng dễ_dàng chút nào.'],
 ['我 很 生气， 好 几 天 没 跟 他 说话。','Tôi rất giận, mấy ngày liền không nói_chuyện với bố.'],
 ['有 一 天， 我 在 他 的 桌子 上 看见 了 一 个 笔记本。','Một hôm, tôi nhìn_thấy một cuốn sổ trên bàn của bố.'],
 ['里面 写 的 都 跟 留学 有关， 比如 哪个 城市 安全， 冬天 冷 不 冷。','Trong đó toàn ghi những điều liên_quan đến du_học, ví_dụ thành_phố nào an_toàn, mùa_đông có lạnh không.'],
 ['爸爸 不 太 会{1} 上网， 可 这些 都 是 他 一点儿 一点儿 查 出来 的。','Bố không rành lên_mạng lắm, nhưng những điều này đều do bố tra ra từng chút một.'],
 ['那 天 晚上 他 问， 你 能 照顾 好 自己 吗？ 我 马上 回答， 能！','Tối hôm đó bố hỏi, con có_thể tự chăm_sóc tốt bản_thân không? Tôi trả_lời ngay, được ạ!'],
 ['去年 我 出国 的 时候， 他 把 那个 笔记本 放 进 了 我 的 箱子。','Năm_ngoái khi tôi ra nước_ngoài, bố đã bỏ cuốn sổ đó vào va_li của tôi.',['我 去年 出国 的 时候， 他 把 那个 笔记本 放 进 了 我 的 箱子。']]
]],
[318,'阿姨 讲 的 事','Chuyện cô kể',[
 ['妈妈， 节日 快乐！ 今年 我 在 叔叔 阿姨 家 过节。','Mẹ ơi, chúc mẹ ngày lễ vui_vẻ! Năm_nay con đón lễ ở nhà chú và cô.',['妈妈， 节日 快乐！ 我 今年 在 叔叔 阿姨 家 过节。']],
 ['昨天 我 又 起 晚 了， 八 点{1} 才 出发， 大概 下午 两 点{1} 才 到。','Hôm_qua con lại dậy muộn, tám giờ mới xuất_phát, khoảng hai giờ chiều mới đến nơi.',['我 昨天 又 起 晚 了， 八 点{1} 才 出发， 大概 下午 两 点{1} 才 到。']],
 ['阿姨 一 见面 就 说， 你 长{2} 得{1} 真 像 你 妈妈！','Vừa gặp_mặt, cô đã nói, cháu trông giống mẹ cháu quá!'],
 ['晚上 她 给 我 讲 了 好多 你们 上 大学 时 发生 的 事。','Buổi_tối cô kể cho con nghe rất nhiều chuyện xảy_ra hồi mẹ với cô học đại_học.'],
 ['她 说 您 那 时 总 迟到， 上课 还{1} 常常 睡觉， 我 听 了 笑 了 半天。','Cô nói hồi đó mẹ toàn đi muộn, trong giờ_học còn hay ngủ, con nghe xong cười mãi.'],
 ['您 不 是 总 说 我 早上 起 不 来 吗？','Chẳng_phải mẹ toàn nói con sáng ra dậy không nổi sao?'],
 ['现在 我 明白 了， 我 是 像 您！','Bây_giờ con hiểu rồi, con giống mẹ mà!'],
 ['您 放心， 这 件 事 我 不 会{1} 告诉 爸爸 的！','Mẹ yên_tâm, chuyện này con sẽ không nói với bố đâu!']
]],
[318,'第 一 个 学期','Học kỳ đầu tiên',[
 ['这 是 我 做 老师 的 第 一 个 学期， 刚 开始 的 时候 真 难。','Đây là học_kỳ đầu_tiên tôi làm giáo_viên, lúc mới bắt_đầu thật khó.'],
 ['上课 时， 孩子 们 总 在 说话， 我 说 什么 他们 都 不 听。','Trong giờ_học, các em cứ nói_chuyện suốt, tôi nói gì các em cũng không nghe.'],
 ['有 一 次， 我 一 个 人 在 办公室 里 哭 了。','Có một lần, tôi đã khóc một_mình trong văn_phòng.'],
 ['王老师 告诉 我， 她 过去{2} 也 这样， 坚持 下去 就 会{1} 好 的。','Cô_Vương nói với tôi, trước_đây cô cũng như_vậy, cứ kiên_trì tiếp thì sẽ ổn thôi.'],
 ['从 那 天 起， 只要 他们 认真 听 课， 我 就 讲 一 个 故事。','Từ hôm đó, chỉ_cần các em chăm_chú nghe giảng là tôi kể một câu_chuyện.'],
 ['不久， 教室 里 就 安静 多 了。','Chẳng bao_lâu, lớp_học đã yên_tĩnh hơn nhiều.'],
 ['今天 是 学期 的 最后 一 天， 几 个 孩子 帮 我 扫 地{2}。','Hôm_nay là ngày cuối_cùng của học_kỳ, mấy em giúp tôi quét lớp.'],
 ['扫 完 以后 他们 问， 老师， 下 个 学期 您 还{1} 给 我们 讲 故事 吗？','Quét xong, các em hỏi, cô ơi, học_kỳ sau cô còn kể chuyện cho chúng_em nữa không ạ?']
]]
];
