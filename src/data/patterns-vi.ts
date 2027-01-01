export interface ViPatternMeta {
  name: string;
  category: 'Thượng cách' | 'Phú quý' | 'Động cách' | 'Cần lưu ý';
  summary: string;
  advice: string;
}

export const PATTERNS_VI: Record<string, ViPatternMeta> = {
  // === Cách cục trong patterns.ts ===
  '君臣庆会': {
    name: 'Quân Thần Khánh Hội',
    category: 'Thượng cách',
    summary: 'Tử Vi cư Mệnh hội đủ Tả Phù, Hữu Bật cùng cát tinh phò tá. Chủ khí chất lãnh đạo, dễ tập hợp người tài và tạo dựng sự nghiệp bền vững.',
    advice: 'Phát huy năng lực điều phối, biết trọng dụng nhân tài thay vì tự ôm đồm mọi việc.',
  },
  '紫府同宫': {
    name: 'Tử Phủ Đồng Cung',
    category: 'Thượng cách',
    summary: 'Tử Vi và Thiên Phủ đồng tọa tại Dần hoặc Thân. Hai đế tinh gặp nhau, nội lực vững vàng, vừa có uy quyền vừa giỏi tích lũy tài chính.',
    advice: 'Tránh bảo thủ quá mức; khi thời vận mở ra nên mạnh dạn dẫn dắt đội nhóm lớn.',
  },
  '府相朝垣': {
    name: 'Phủ Tướng Triều Viên',
    category: 'Phú quý',
    summary: 'Thiên Phủ và Thiên Tướng cùng chiếu về cung Mệnh. Tượng cuộc sống ổn định, trọng chữ tín, dễ được quý nhân và tổ chức tin tưởng giao trọng trách.',
    advice: 'Phù hợp môi trường quản trị, tài chính, hành chính hoặc kinh doanh đường dài.',
  },
  '阳梁昌禄': {
    name: 'Dương Lương Xương Lộc',
    category: 'Thượng cách',
    summary: 'Thái Dương, Thiên Lương hội Văn Xương và Lộc Tồn (hoặc Hóa Lộc). Cách cục danh tiếng về học vấn, thi cử, nghiên cứu và chuyên môn sâu.',
    advice: 'Lấy tri thức, học vị và uy tín nghề nghiệp làm gốc, tiền tài tự nhiên theo sau.',
  },
  '武贪格': {
    name: 'Vũ Tham Đồng Hành',
    category: 'Phú quý',
    summary: 'Vũ Khúc gặp Tham Lang (đồng cung hoặc đối chiếu). Càng về trung vận càng phát mạnh, giàu thực lực kinh doanh và khả năng biến cơ hội thành tài sản.',
    advice: 'Theo Thiên Kỷ, cách này thường phát muộn (sau 30 tuổi); giai đoạn trẻ nên kiên nhẫn tích lũy kỹ năng và vốn.',
  },
  '杀破狼': {
    name: 'Sát Phá Lang',
    category: 'Động cách',
    summary: 'Thất Sát, Phá Quân, Tham Lang hội chiếu Tam Phương. Đây là trục cách cục biến động mạnh, tiên phong mở đường, không chịu gò bó trong khuôn khổ cũ.',
    advice: 'Nên chủ động tạo thay đổi tích cực (khởi nghiệp, đổi mới, đi xa lập nghiệp) thay vì chờ biến cố xảy ra.',
  },
  '机月同梁': {
    name: 'Cơ Nguyệt Đồng Lương',
    category: 'Phú quý',
    summary: 'Thiên Cơ, Thái Âm, Thiên Đồng, Thiên Lương hội hợp Tam Phương. Tượng của mưu lược, ổn định, khéo tổ chức và làm công tác chuyên môn, quản trị.',
    advice: 'Phát huy tốt nhất trong tổ chức lớn, tư vấn, giáo dục, y dược hoặc kỹ thuật chuyên sâu.',
  },
  '机月同梁三星会': {
    name: 'Cơ Nguyệt Đồng Lương Tam Tinh Hội',
    category: 'Phú quý',
    summary: 'Hội được ba trong bốn sao Cơ – Nguyệt – Đồng – Lương, thiên về sự điềm tĩnh, cẩn trọng và làm việc có hệ thống.',
    advice: 'Duy trì kế hoạch dài hạn, tránh đầu cơ mạo hiểm ngắn hạn.',
  },
  '廉贞天相格': {
    name: 'Liêm Trinh Thiên Tướng',
    category: 'Phú quý',
    summary: 'Liêm Trinh và Thiên Tướng đồng cung tại Tý hoặc Ngọ. Vừa có nguyên tắc, tài ngoại giao vừa giữ được sự ngay thẳng và khả năng xử lý việc lớn.',
    advice: 'Giữ vững chuẩn mực pháp lý và đạo đức nghề nghiệp, tránh nóng nảy khi bị kích động.',
  },
  '武曲七杀': {
    name: 'Vũ Khúc Thất Sát',
    category: 'Động cách',
    summary: 'Vũ Khúc và Thất Sát đồng cung (Mão/Dậu). Tính cách cực kỳ quyết đoán, dám nghĩ dám làm, giàu nghị lực vượt khó.',
    advice: 'Cân bằng giữa sự cương quyết và sự mềm mỏng trong giao tiếp để tránh xung đột không đáng có.',
  },
  '天同天梁格': {
    name: 'Thiên Đồng Thiên Lương',
    category: 'Phú quý',
    summary: 'Thiên Đồng và Thiên Lương đồng cung (Dần/Thân). Tâm tính nhân hậu, gặp dữ hóa lành, thường có duyên với y tế, giáo dục, tư vấn hoặc công tác xã hội.',
    advice: 'Giữ kỷ luật hành động để sự ung dung không biến thành chần chừ.',
  },
  '日月同宫': {
    name: 'Nhật Nguyệt Đồng Cung',
    category: 'Động cách',
    summary: 'Thái Dương và Thái Âm đồng tọa tại Sửu hoặc Mùi. Tính cách đa diện, vừa sôi nổi vừa sâu lắng, cuộc đời dễ trải qua nhiều giai đoạn chuyển biến rõ rệt.',
    advice: 'Tận dụng khả năng nhìn vấn đề từ hai chiều, tránh dao động tâm lý khi đứng trước quyết định lớn.',
  },
  '日月夹命': {
    name: 'Nhật Nguyệt Giáp Mệnh',
    category: 'Thượng cách',
    summary: 'Thái Dương và Thái Âm sáng sủa đứng hai bên giáp cung Mệnh. Tượng được âm dương che chở, dễ gặp thời và có nền tảng hỗ trợ vững chắc.',
    advice: 'Biết trân trọng các mối quan hệ gia đình, đồng sự và tận dụng lợi thế xuất phát điểm.',
  },
  '巨日同宫': {
    name: 'Cự Nhật Đồng Cung',
    category: 'Thượng cách',
    summary: 'Cự Môn gặp Thái Dương chiếu sáng (Dần hoặc Thân). Ánh mặt trời xua tan ám khí của Cự Môn, chủ tài hùng biện, uy tín và khả năng thuyết phục xuất sắc.',
    advice: 'Rất hợp nghề luật, truyền thông, giảng dạy, thương mại quốc tế hoặc quản lý đối ngoại.',
  },
  '石中隐玉': {
    name: 'Thạch Trung Ẩn Ngọc',
    category: 'Thượng cách',
    summary: 'Cự Môn cư Tý hoặc Ngọ gặp Hóa Lộc/Quyền/Khoa. Ví như ngọc quý ẩn trong đá, cần thời gian mài giũa và thử thách mới tỏa sáng rực rỡ.',
    advice: 'Kiên trì đào sâu một lĩnh vực mũi nhọn; tránh phô trương sớm khi nền tảng chưa đủ dày.',
  },
  '明珠出海': {
    name: 'Minh Châu Xuất Hải',
    category: 'Thượng cách',
    summary: 'Mệnh Vô Chính Diệu tại Mùi được Thái Dương tại Mão và Thái Âm tại Hợi sáng rực chiếu về. Tượng tài hoa xuất chúng, danh tiếng lan xa.',
    advice: 'Phát huy sự linh hoạt, khả năng học hỏi nhanh và tầm nhìn rộng mở.',
  },
  '紫微入命': {
    name: 'Tử Vi Nhập Mệnh',
    category: 'Phú quý',
    summary: 'Sao chủ tinh Tử Vi tọa thủ cung Mệnh. Có lòng tự trọng cao, độc lập trong tư duy và thích tự làm chủ con đường của mình.',
    advice: 'Lắng nghe góp ý trái chiều và mở rộng hợp tác để sức mạnh lãnh đạo được nhân lên.',
  },
  '辅弼夹命': {
    name: 'Phù Bật Giáp Mệnh',
    category: 'Phú quý',
    summary: 'Tả Phù và Hữu Bật đứng hai bên hỗ trợ cung Mệnh. Ra ngoài dễ gặp người cộng tác ăn ý và nhận được sự nâng đỡ đúng lúc.',
    advice: 'Xây dựng mạng lưới cộng sự lâu dài, chia sẻ thành quả công bằng.',
  },
  '昌曲夹命': {
    name: 'Xương Khúc Giáp Mệnh',
    category: 'Phú quý',
    summary: 'Văn Xương và Văn Khúc kẹp hai bên cung Mệnh. Thông minh, nhạy bén về ngôn từ, thẩm mỹ và có duyên với học thuật, sáng tạo.',
    advice: 'Biến năng khiếu viết lách, thiết kế hoặc phân tích thành sản phẩm thực tế.',
  },
  '魁钺夹命': {
    name: 'Khôi Việt Giáp Mệnh',
    category: 'Phú quý',
    summary: 'Thiên Khôi và Thiên Việt hai bên giáp Mệnh. Tượng quý nhân song hành, gặp khó khăn thường có người dẫn lối hoặc mở ra cơ hội mới.',
    advice: 'Chủ động kết nối với những người đi trước giàu kinh nghiệm.',
  },
  '双禄朝垣': {
    name: 'Song Lộc Triều Viên',
    category: 'Thượng cách',
    summary: 'Lộc Tồn và Hóa Lộc cùng hội chiếu về Mệnh. Tài lộc dồi dào, có duyên với kinh doanh, đầu tư và dòng tiền thuận lợi.',
    advice: 'Quản trị dòng tiền bài bản để tài lộc không chỉ đến dễ mà còn tích tụ lâu bền.',
  },
  '三奇加会': {
    name: 'Tam Kỳ Gia Hội',
    category: 'Thượng cách',
    summary: 'Hóa Lộc, Hóa Quyền, Hóa Khoa cùng hội trong Tam Phương Tứ Chính. Hội tụ đủ tài lộc, thực quyền và danh tiếng — một trong những đại cát cách hiếm gặp.',
    advice: 'Đặt mục tiêu tầm vóc lớn, giữ tâm thế khiêm nhường để phát huy trọn vẹn phúc lực.',
  },
  '羊陀夹忌': {
    name: 'Dương Đà Giáp Kỵ',
    category: 'Cần lưu ý',
    summary: 'Kình Dương và Đà La kẹp hai bên cung có Hóa Kỵ. Dễ nảy sinh áp lực kìm kẹp, rắc rối thị phi hoặc bế tắc nếu hành động vội vàng.',
    advice: 'Theo Thiên Kỷ, gặp cách này nên lấy tĩnh chế động, làm việc minh bạch giấy tờ và chú ý giữ gìn sức khỏe tinh thần.',
  },
  '火铃夹命': {
    name: 'Hỏa Linh Giáp Mệnh',
    category: 'Cần lưu ý',
    summary: 'Hỏa Tinh và Linh Tinh đứng hai bên giáp cung Mệnh. Tâm tính dễ bồn chồn, áp lực nội tâm cao, hoàn cảnh sống thường nhiều biến động đột ngột.',
    advice: 'Rèn thói quen kiểm soát cảm xúc, tránh đưa ra quyết định lớn lúc nóng giận hoặc mất kiên nhẫn.',
  },
  '空劫夹命': {
    name: 'Không Kiếp Giáp Mệnh',
    category: 'Cần lưu ý',
    summary: 'Địa Không và Địa Kiếp giáp hai bên cung Mệnh. Tư duy khác biệt, sáng tạo nhưng tài chính dễ thất thoát nếu thiếu kế hoạch phòng thủ.',
    advice: 'Rất hợp nghiên cứu, thiết kế, công nghệ hoặc triết học; về tiền bạc cần tuyệt đối tránh đầu cơ theo cảm hứng.',
  },
  '廉杀羊': {
    name: 'Liêm Sát Kình Dương',
    category: 'Cần lưu ý',
    summary: 'Liêm Trinh, Thất Sát gặp Kình Dương. Khí thế mạnh nhưng dễ va chạm, nóng nảy hoặc gặp sự cố bất ngờ về công việc và đi lại.',
    advice: 'Chú ý an toàn giao thông, kiểm soát cái tôi và chuyển năng lượng mạnh mẽ vào rèn luyện chuyên môn.',
  },
  '巨火羊': {
    name: 'Cự Hỏa Kình Dương',
    category: 'Cần lưu ý',
    summary: 'Cự Môn hội Hỏa Tinh và Kình Dương. Dễ vướng khẩu thiệt, tranh cãi gay gắt hoặc hiểu lầm trong giao tiếp.',
    advice: 'Uốn lưỡi trước khi phát ngôn, mọi thỏa thuận quan trọng nên ghi thành văn bản rõ ràng.',
  },
  '铃昌陀武': {
    name: 'Linh Xương Đà Vũ',
    category: 'Cần lưu ý',
    summary: 'Linh Tinh, Văn Xương, Đà La và Vũ Khúc hội tụ. Cổ thư cảnh báo dễ gặp bước ngoặt lớn về tài chính hoặc sự nghiệp nếu chủ quan.',
    advice: 'Luôn dự phòng rủi ro tài chính, kiểm tra kỹ hợp đồng và hạn chế đi lại vùng sông nước khi vận xấu.',
  },
  '马头带箭': {
    name: 'Mã Đầu Đới Kiếm',
    category: 'Động cách',
    summary: 'Kình Dương tọa tại cung Ngọ gặp chính tinh mạnh. Tượng tướng quân ra trận: chịu nhiều thử thách, ly hương lập nghiệp nhưng thành tựu lớn.',
    advice: 'Đừng ngại gian khổ hay phải đi xa; càng trải qua thực chiến khắc nghiệt càng khẳng định bản lĩnh.',
  },
  '马头带剑': {
    name: 'Mã Đầu Đới Kiếm',
    category: 'Động cách',
    summary: 'Kình Dương cư Ngọ kết hợp chính tinh hợp cách. Chủ sự bứt phá mạnh mẽ sau thử thách, thường lập công danh nơi phương xa.',
    advice: 'Giữ kỷ luật thép và tránh nóng vội trong các quyết định mang tính bước ngoặt.',
  },
  '化禄入财': {
    name: 'Hóa Lộc Nhập Tài Bạch',
    category: 'Phú quý',
    summary: 'Hóa Lộc tọa thẳng cung Tài Bạch. Có duyên kiếm tiền, nguồn thu đa dạng và tư duy tài chính cởi mở.',
    advice: 'Phát triển các nguồn thu dựa trên chuyên môn và thương hiệu cá nhân.',
  },
  '化权入官': {
    name: 'Hóa Quyền Nhập Quan Lộc',
    category: 'Phú quý',
    summary: 'Hóa Quyền tọa cung Quan Lộc. Năng lực điều hành nổi trội, có uy tín trong công việc và dễ nắm vị trí quản lý.',
    advice: 'Kết hợp sự quyết đoán với nghệ thuật lắng nghe để giữ đội ngũ gắn kết lâu dài.',
  },
  '辅弼同会': {
    name: 'Tả Hữu Đồng Hội',
    category: 'Phú quý',
    summary: 'Tả Phù và Hữu Bật cùng hội chiếu Tam Phương. Được nhiều người hỗ trợ, làm việc nhóm hiệu quả và dễ nhân rộng quy mô công việc.',
    advice: 'Ưu tiên hợp tác cùng phát triển thay vì làm việc đơn độc.',
  },
  '魁钺同会': {
    name: 'Khôi Việt Đồng Hội',
    category: 'Phú quý',
    summary: 'Thiên Khôi và Thiên Việt cùng hội trong Tam Phương Tứ Chính. Hay gặp cơ hội tốt, có duyên với thi cử, đề bạt và người dẫn dắt.',
    advice: 'Chuẩn bị sẵn năng lực để nắm bắt ngay khi quý nhân mở lời.',
  },
  '科权双会': {
    name: 'Khoa Quyền Song Hội',
    category: 'Phú quý',
    summary: 'Hóa Khoa và Hóa Quyền cùng hội chiếu. Vừa có thực quyền điều hành vừa có danh tiếng, học thức và sự nể trọng từ xung quanh.',
    advice: 'Xây dựng uy tín dựa trên năng lực thật, thích hợp vai trò chuyên gia kiêm lãnh đạo.',
  },

  // === Cách cục Định Quý (patterns-dinggui.ts) ===
  '日出扶桑': {
    name: 'Nhật Xuất Phù Tang',
    category: 'Thượng cách',
    summary: 'Thái Dương tọa thủ cung Mão (mặt trời lúc bình minh). Quang minh chính đại, giàu năng lượng, chí hướng lớn và dễ tạo dựng danh tiếng vững chắc.',
    advice: 'Phát huy tinh thần tiên phong, giữ sức bền đường dài để tỏa sáng đều đặn.',
  },
  '月落亥宫': {
    name: 'Nguyệt Lãng Thiên Môn',
    category: 'Thượng cách',
    summary: 'Thái Âm miếu vượng tọa thủ cung Hợi (trăng sáng giữa trời đêm). Tâm tính thanh cao, trí tuệ tinh tế, tài phú và phúc khí đều dồi dào.',
    advice: 'Rất hợp quản trị tài chính, bất động sản, nghệ thuật hoặc nghiên cứu chiều sâu.',
  },
  '月生沧海': {
    name: 'Nguyệt Sinh Thương Hải',
    category: 'Thượng cách',
    summary: 'Thái Âm kết hợp Thiên Đồng tại cung Tý. Tượng trăng sáng soi mặt biển: giàu cảm xúc, thông minh, cuộc sống thanh nhàn mà vẫn đủ đầy.',
    advice: 'Chọn công việc vừa nuôi dưỡng sự sáng tạo vừa đảm bảo nhịp sống cân bằng.',
  },
  '辅弼拱主': {
    name: 'Phù Bật Củng Chủ',
    category: 'Thượng cách',
    summary: 'Tử Vi tọa Mệnh được Tả Phù, Hữu Bật chầu về. Thế đứng vững chắc, có uy tín và nhiều trợ thủ đắc lực.',
    advice: 'Tập trung vào tầm nhìn chiến lược và trao quyền rõ ràng cho cộng sự.',
  },
  '财印夹禄': {
    name: 'Tài Ấn Giáp Lộc',
    category: 'Phú quý',
    summary: 'Vũ Khúc (tài) và Thiên Tướng (ấn) giáp cung có Lộc Tồn hoặc Hóa Lộc. Nguồn tài chính có chỗ dựa vững vàng, dễ giữ của và tăng trưởng đều.',
    advice: 'Chú trọng tích sản an toàn và xây dựng uy tín tài chính dài hạn.',
  },
  '禄马佩印': {
    name: 'Lộc Mã Bội Ấn',
    category: 'Phú quý',
    summary: 'Lộc Tồn/Hóa Lộc, Thiên Mã và Thiên Tướng hội hợp. Càng di chuyển, mở rộng thị trường hoặc giao thương xa càng sinh tài và có chức vị.',
    advice: 'Mạnh dạn vươn ra ngoài địa phương hoặc làm việc trong lĩnh vực giao thương, logistics, công nghệ.',
  },
  '坐贵向贵': {
    name: 'Tọa Quý Hướng Quý',
    category: 'Phú quý',
    summary: 'Thiên Khôi tọa Mệnh và Thiên Việt ở Thiên Di (hoặc ngược lại). Trong nhà lẫn ngoài xã hội đều gặp người nâng đỡ, tư chất sáng sủa.',
    advice: 'Giữ thái độ chân thành, trọng nghĩa để duy trì vòng tròn quý nhân bền lâu.',
  },
  '七杀朝斗': {
    name: 'Thất Sát Triều Đẩu',
    category: 'Thượng cách',
    summary: 'Thất Sát miếu vượng tọa Dần, Thân, Tý hoặc Ngọ. Bản lĩnh kiên cường, có tài tổ chức và đủ sức tự tay gây dựng cơ nghiệp từ hai bàn tay trắng.',
    advice: 'Thích hợp vai trò mở thị trường, quản lý dự án khó hoặc khởi nghiệp độc lập.',
  },
  '日月并明': {
    name: 'Nhật Nguyệt Tịnh Minh',
    category: 'Thượng cách',
    summary: 'Thái Dương và Thái Âm đều ở vị trí sáng rực cùng chiếu về cung Mệnh. Tượng công danh sớm mở, tư duy sáng suốt và được nhiều người tin cậy.',
    advice: 'Phát huy sự minh bạch và tầm nhìn bao quát để tiến xa trong sự nghiệp.',
  },
  '日月同临': {
    name: 'Nhật Nguyệt Đồng Lâm',
    category: 'Phú quý',
    summary: 'Thái Dương và Thái Âm đồng chiếu về Mệnh từ vị trí tốt, giúp cân bằng lý trí và trực giác.',
    advice: 'Kết hợp tư duy phân tích với sự nhạy cảm con người trong công việc.',
  },
  '刑囚夹印': {
    name: 'Hình Tù Giáp Ấn',
    category: 'Cần lưu ý',
    summary: 'Kình Dương (hình) và Liêm Trinh (tù) giáp hoặc hội sát quanh Thiên Tướng (ấn). Dễ vướng áp lực kỷ luật, pháp lý hoặc tranh chấp quyền hạn.',
    advice: 'Tuân thủ chặt chẽ quy định, minh bạch hồ sơ pháp lý và tránh hành động cảm tính.',
  },
  '科权禄拱': {
    name: 'Khoa Quyền Lộc Củng',
    category: 'Thượng cách',
    summary: 'Hóa Khoa, Hóa Quyền và Hóa Lộc cùng chầu về cung Mệnh. Năng lực toàn diện cả về uy tín, quyền hành lẫn tài lộc.',
    advice: 'Chủ động gánh vác những dự án có sức ảnh hưởng lớn.',
  },
  '贪火相逢': {
    name: 'Hỏa Tham Tương Phùng',
    category: 'Thượng cách',
    summary: 'Tham Lang gặp Hỏa Tinh đồng cung hoặc hội chiếu. Cách cục bùng nổ bất ngờ, dễ nắm bắt cơ hội lớn tạo bước nhảy vọt về tài sản.',
    advice: 'Biết chớp thời cơ nhanh nhưng vẫn phải chốt lời và bảo toàn thành quả.',
  },
  '武曲守垣': {
    name: 'Vũ Khúc Thủ Viên',
    category: 'Phú quý',
    summary: 'Vũ Khúc đắc vị miếu vượng tọa thủ cung Mệnh. Tinh thần thực tế, kỷ luật cao, rất giỏi quản lý tài chính và thực thi mục tiêu.',
    advice: 'Dành thời gian cân bằng đời sống tình cảm bên cạnh sự tập trung cho công việc.',
  },
  '紫府朝垣': {
    name: 'Tử Phủ Triều Viên',
    category: 'Thượng cách',
    summary: 'Tử Vi và Thiên Phủ cùng chiếu về cung Mệnh. Cuộc đời có hậu thuẫn tốt, dễ giữ vị trí ổn định và tích lũy tài sản bền vững.',
    advice: 'Tận dụng uy tín cá nhân để mở rộng những hợp tác dài hạn.',
  },
  '文星暗拱': {
    name: 'Văn Tinh Ám Củng',
    category: 'Phú quý',
    summary: 'Văn Xương, Văn Khúc cùng cát tinh âm thầm chiếu trợ cho cung Mệnh. Học nhanh, hiểu sâu, có khả năng nổi bật nhờ trí tuệ và văn chương.',
    advice: 'Đầu tư mạnh vào học vấn, kỹ năng chuyên sâu và xây dựng sản phẩm tri thức.',
  },
  '权禄生逢': {
    name: 'Quyền Lộc Sinh Phùng',
    category: 'Phú quý',
    summary: 'Hóa Quyền và Hóa Lộc cùng hội về Mệnh. Vừa có thực lực kiếm tiền vừa có khả năng điều hành và tạo ảnh hưởng.',
    advice: 'Kết hợp giữa kinh doanh thực tế và xây dựng hệ thống quản trị bài bản.',
  },
  '羊刃入庙': {
    name: 'Kình Dương Nhập Miếu',
    category: 'Động cách',
    summary: 'Kình Dương tọa đất Tứ Mộ (Thìn, Tuất, Sửu, Mùi) nhập miếu. Sát khí hóa thành nghị lực và sức chiến đấu bền bỉ, vượt nghịch cảnh để thành công.',
    advice: 'Rất hợp các ngành đòi hỏi kỷ luật, kỹ thuật chính xác, y khoa ngoại khoa hoặc kinh doanh cạnh tranh cao.',
  },
  '巨机居卯': {
    name: 'Cự Cơ Cư Mão',
    category: 'Thượng cách',
    summary: 'Cự Môn và Thiên Cơ đồng cung tại Mão. Trí tuệ sắc sảo, mưu lược linh hoạt và khả năng phân tích, thuyết phục nổi bật.',
    advice: 'Giữ lời ăn tiếng nói chừng mực để phát huy tối đa sức nặng của trí tuệ.',
  },
  '明禄暗禄': {
    name: 'Minh Lộc Ám Lộc',
    category: 'Thượng cách',
    summary: 'Một Lộc hiện rõ tại Mệnh và một Lộc nằm ở cung nhị hợp ngầm trợ lực. Nguồn thu cả chính lẫn phụ đều thuận lợi, có của để dành kín đáo.',
    advice: 'Duy trì nguồn thu chính vững chắc song song với kênh tích lũy dài hạn.',
  },
  '科明暗禄': {
    name: 'Khoa Minh Ám Lộc',
    category: 'Phú quý',
    summary: 'Hóa Khoa tỏa sáng tại Mệnh kết hợp Lộc ở cung nhị hợp. Danh tiếng và học thức mở đường cho tài lộc đến tự nhiên.',
    advice: 'Chú trọng xây dựng thương hiệu chuyên gia uy tín.',
  },
  '金舆扶驾': {
    name: 'Kim Dư Phù Giá',
    category: 'Thượng cách',
    summary: 'Tử Vi gặp Thái Dương và Thái Âm hai bên phò trợ. Khí thế đĩnh đạc, có tầm ảnh hưởng và dễ đạt địa vị cao.',
    advice: 'Lấy sự công tâm và trách nhiệm xã hội làm nền tảng phát triển.',
  },

  // === Cách cục Định Phú (patterns-dingfu.ts) ===
  '财荫夹印': {
    name: 'Tài Ấm Giáp Ấn',
    category: 'Thượng cách',
    summary: 'Vũ Khúc/Hóa Lộc (tài) và Thiên Lương (ấm) kẹp hai bên Thiên Tướng (ấn). Tài sản được bảo vệ chắc chắn, có phúc ấm gia đình và nền tảng kinh tế vững.',
    advice: 'Rất thuận lợi cho đầu tư giá trị, quản trị tài sản và nghề nghiệp đòi hỏi độ tin cậy cao.',
  },
  '日月夹财': {
    name: 'Nhật Nguyệt Giáp Tài',
    category: 'Phú quý',
    summary: 'Thái Dương và Thái Âm giáp hai bên cung Tài Bạch hoặc Vũ Khúc/Thiên Phủ. Năng lực tạo và giữ dòng tiền rất tốt.',
    advice: 'Khai thác song song thu nhập chủ động và tài sản sinh dòng tiền bền vững.',
  },
  '财禄夹马': {
    name: 'Tài Lộc Giáp Mã',
    category: 'Phú quý',
    summary: 'Vũ Khúc và Lộc Tồn/Hóa Lộc kẹp hai bên Thiên Mã. Tượng đi xa sinh tài, càng năng động giao thương càng giàu có.',
    advice: 'Mở rộng thị trường liên vùng hoặc làm việc trong lĩnh vực thương mại, xuất nhập khẩu.',
  },
  '荫印拱身': {
    name: 'Ấm Ấn Củng Thân',
    category: 'Phú quý',
    summary: 'Thiên Lương và Thiên Tướng cùng chầu về cung Thân. Càng về hậu vận càng an nhàn, được người xung quanh quý trọng và hỗ trợ.',
    advice: 'Tích đức, giữ chữ tín từ sớm để hậu vận thêm trọn vẹn.',
  },
  '日月照璧': {
    name: 'Nhật Nguyệt Chiếu Bích',
    category: 'Phú quý',
    summary: 'Thái Dương và Thái Âm chiếu sáng cung Điền Trạch (đặc biệt đất Tứ Mộ). Có duyên lớn với nhà cửa, đất đai và tích lũy bất động sản.',
    advice: 'Nên ưu tiên tích lũy tài sản thực và nhà đất khi có nguồn vốn dư dả.',
  },
  '金灿光辉': {
    name: 'Kim Xán Quang Huy',
    category: 'Thượng cách',
    summary: 'Thái Dương tọa cung Ngọ (mặt trời chính ngọ rực rỡ nhất). Uy danh lớn, tầm nhìn xa, sức ảnh hưởng mạnh mẽ trong tập thể và xã hội.',
    advice: 'Biết tiết chế cái tôi và tránh làm việc quá sức vì ôm đồm trách nhiệm.',
  },

  // === Cách cục Định Bần / Cần lưu ý (patterns-dingpin.ts) ===
  '生不逢时': {
    name: 'Sinh Bất Phùng Thời',
    category: 'Cần lưu ý',
    summary: 'Chính tinh bị Không Kiếp tác động mạnh tại Mệnh. Ý tưởng thường đi trước thời đại hoặc dễ gặp cảm giác công sức chưa được đền đáp tương xứng ngay lập tức.',
    advice: 'Chọn con đường chuyên môn độc đáo, kiên trì chờ vận mở và không chạy theo số đông.',
  },
  '禄逢两杀': {
    name: 'Lộc Phùng Lưỡng Sát',
    category: 'Cần lưu ý',
    summary: 'Lộc Tồn/Hóa Lộc bị Không Kiếp hoặc sát tinh xung phá. Tiền bạc đến rồi dễ bị chi tiêu đột xuất hoặc hao hụt vì đầu tư thiếu an toàn.',
    advice: 'Chia nhỏ danh mục tích lũy, tách quỹ dự phòng riêng và tránh đứng tên bảo lãnh tài chính.',
  },
  '马落空亡': {
    name: 'Mã Lạc Không Vong',
    category: 'Cần lưu ý',
    summary: 'Thiên Mã gặp Tuần/Triệt hoặc Địa Không/Địa Kiếp. Di chuyển, thay đổi công việc nhiều nhưng dễ vất vả mà chưa tích tụ được kết quả tương xứng.',
    advice: 'Định rõ mục tiêu trước khi chuyển hướng; tránh đứng núi này trông núi nọ.',
  },
  '日月藏辉': {
    name: 'Nhật Nguyệt Tàng Huy',
    category: 'Cần lưu ý',
    summary: 'Thái Dương và Thái Âm đều ở vị trí hãm địa (phản bối). Thường phải tự lực cánh sinh nhiều hơn, công việc giai đoạn đầu vất vả.',
    advice: 'Theo Thiên Kỷ, cách này cần lấy nỗ lực bền bỉ và chuyên môn kỹ thuật làm điểm tựa, đi xa lập nghiệp thường thuận hơn ở quê.',
  },
  '财与囚仇': {
    name: 'Tài Dữ Tù Cừu',
    category: 'Cần lưu ý',
    summary: 'Vũ Khúc (tài) gặp Liêm Trinh (tù) kèm sát kỵ xung phá. Dễ nảy sinh tranh chấp hoặc rắc rối liên quan đến tiền bạc và hợp tác.',
    advice: 'Minh bạch tài chính ngay từ đầu trong mọi quan hệ hợp tác làm ăn.',
  },
  '一生孤贫': {
    name: 'Phá Quân Hội Sát',
    category: 'Cần lưu ý',
    summary: 'Chính tinh hãm địa lại hội nhiều sát tinh xung chiếu. Cổ thư gọi nặng lời nhưng thực tế thời nay cho thấy người này phải tự lập rất sớm và trải qua nhiều va vấp để trưởng thành.',
    advice: 'Rèn một nghề tinh thông, giữ nếp sống kỷ luật và quản trị tài chính chặt chẽ sẽ cải thiện vận trình rõ rệt.',
  },
  '君子在野': {
    name: 'Quân Tử Tại Dã',
    category: 'Cần lưu ý',
    summary: 'Cát tinh rơi vào thế yếu hoặc bị sát tinh quấy nhiễu. Có tài năng và phẩm chất tốt nhưng ít thích luồn cúi nên chậm gặp môi trường ghi nhận.',
    advice: 'Tự xây dựng uy tín độc lập và tìm đúng cộng đồng đề cao năng lực thực chất.',
  },
  '两重华盖': {
    name: 'Lưỡng Trùng Hoa Cái',
    category: 'Cần lưu ý',
    summary: 'Lộc Tồn hoặc Hóa Lộc gặp Không Kiếp trùng điệp. Nội tâm sâu sắc, có duyên với triết học, tâm linh hoặc nghệ thuật nhưng dễ xem nhẹ chuyện tranh giành danh lợi.',
    advice: 'Cân bằng giữa đời sống tinh thần và các mục tiêu tài chính thực tế.',
  },

  // === Cách cục Định Tạp (patterns-dingza.ts) ===
  '风云际会': {
    name: 'Phong Vân Tế Hội',
    category: 'Phú quý',
    summary: 'Gặp hội hợp cát tinh và thời vận ăn khớp, dễ có cơ hội bứt phá khi bước vào đúng Đại Hạn.',
    advice: 'Chuẩn bị kỹ năng từ trước để tận dụng giai đoạn vận lên.',
  },
  '锦上添花': {
    name: 'Cẩm Thượng Thiêm Hoa',
    category: 'Phú quý',
    summary: 'Bản mệnh vốn đã vững vàng lại thêm cát tinh, Tứ Hóa tốt bồi đắp. Thuận lợi nối tiếp thuận lợi.',
    advice: 'Giữ sự khiêm tốn và tiếp tục bồi đắp nền tảng cốt lõi.',
  },
  '禄衰马困': {
    name: 'Lộc Suy Mã Khốn',
    category: 'Cần lưu ý',
    summary: 'Lộc và Mã đều gặp cản trở. Giai đoạn vận hạn dễ cảm thấy làm nhiều nhưng tiến chậm.',
    advice: 'Tập trung tối ưu quy trình, giảm dàn trải và chờ đúng nhịp thị trường.',
  },
  '衣锦还乡': {
    name: 'Y Cẩm Hoàn Hương',
    category: 'Phú quý',
    summary: 'Đi xa lập nghiệp, trải qua rèn luyện rồi gặt hái thành quả vẻ vang trở về.',
    advice: 'Đừng ngại rời khỏi vùng an toàn ở tuổi trẻ.',
  },
  '步数无依': {
    name: 'Bộ Số Vô Y',
    category: 'Cần lưu ý',
    summary: 'Cung Mệnh ít trợ tinh phò tá, phải dựa vào sức mình là chính.',
    advice: 'Rèn tính tự chủ cao và chủ động tìm kiếm cố vấn đáng tin cậy.',
  },
  '水上驾星': {
    name: 'Thủy Thượng Giá Tinh',
    category: 'Động cách',
    summary: 'Mệnh mang tính linh hoạt, giỏi thích nghi với hoàn cảnh thay đổi nhanh.',
    advice: 'Giữ một nguyên tắc cốt lõi bất biến giữa môi trường luôn biến động.',
  },
  '吉凶相伴': {
    name: 'Cát Hung Tương Bạn',
    category: 'Động cách',
    summary: 'Trong cát có ẩn thử thách, trong khó khăn lại có cơ hội mở ra. Thành bại phụ thuộc lớn vào sự tỉnh táo khi lựa chọn.',
    advice: 'Luôn có phương án dự phòng trước mỗi quyết định lớn.',
  },
  '枯木逢春': {
    name: 'Khô Mộc Phùng Xuân',
    category: 'Phú quý',
    summary: 'Sau giai đoạn trầm lắng hoặc thử thách, gặp vận tốt bỗng bật lên mạnh mẽ và khởi sắc trở lại.',
    advice: 'Không bỏ cuộc ở những năm khó khăn; kiên trì tích lũy sẽ đón bước ngoặt sáng.',
  },
  // === Cách cục sinh động trong patterns.ts ===
  '天马入命': {
    name: 'Thiên Mã Nhập Mệnh',
    category: 'Động cách',
    summary: 'Sao Thiên Mã tọa thủ ngay cung Mệnh. Tính cách năng động, thích dịch chuyển, không chịu ngồi yên một chỗ; càng đi xa hoặc thay đổi môi trường tích cực càng mở ra cơ hội mới.',
    advice: 'Đừng ngại cơ hội công tác xa, làm việc liên vùng hoặc chủ động đổi mới phương thức làm việc.',
  },
  '天马在迁': {
    name: 'Thiên Mã Cư Thiên Di',
    category: 'Động cách',
    summary: 'Thiên Mã đóng tại cung Thiên Di chiếu về Mệnh. Ra ngoài hay gặp cơ hội bất ngờ, có duyên đi xa, giao thương hoặc mở rộng quan hệ ở môi trường mới.',
    advice: 'Chủ động bước ra khỏi vùng an toàn để gặp đúng thời cơ và quý nhân phương xa.',
  },
  '昌曲坐命': {
    name: 'Xương Khúc Tọa Mệnh',
    category: 'Phú quý',
    summary: 'Văn Xương và Văn Khúc cùng tọa tại cung Mệnh. Thông minh, nhạy bén ngôn ngữ, giàu khiếu thẩm mỹ, học hành và thi cử thuận lợi.',
    advice: 'Biến năng khiếu viết lách, truyền đạt hoặc sáng tạo nghệ thuật thành thế mạnh nghề nghiệp lâu dài.',
  },
  '昌曲同会': {
    name: 'Xương Khúc Đồng Hội',
    category: 'Phú quý',
    summary: 'Văn Xương và Văn Khúc hội chiếu trong Tam Phương Tứ Chính. Tăng mạnh năng lực học thuật, tư duy mạch lạc và khả năng thuyết phục.',
    advice: 'Ưu tiên các lĩnh vực cần chuyên môn sâu, trình bày, nghiên cứu hoặc thiết kế.',
  },
  '化科入命': {
    name: 'Hóa Khoa Nhập Mệnh',
    category: 'Phú quý',
    summary: 'Hóa Khoa tọa thẳng cung Mệnh. Tính cách điềm đạm, trọng danh dự, học nhanh hiểu sâu và hay gặp quý nhân hỗ trợ khi gặp khó khăn.',
    advice: 'Xây dựng uy tín cá nhân và thương hiệu chuyên môn làm tài sản bền vững nhất.',
  },
  '化科入身': {
    name: 'Hóa Khoa Nhập Thân',
    category: 'Phú quý',
    summary: 'Hóa Khoa tọa tại cung An Thân. Càng về trung và hậu vận càng được nể trọng nhờ uy tín, học thức và phong thái đĩnh đạc.',
    advice: 'Duy trì thói quen học hỏi suốt đời và giữ chữ tín trong mọi cam kết.',
  },
  '火贪格': {
    name: 'Hỏa Tham Cách',
    category: 'Thượng cách',
    summary: 'Tham Lang gặp Hỏa Tinh đồng cung hoặc hội chiếu. Tượng cơ hội bùng nổ mạnh mẽ, dễ tạo bước ngoặt lớn về tài chính hoặc sự nghiệp khi nắm đúng thời cơ.',
    advice: 'Nhanh nhạy chớp thời cơ nhưng luôn đặt ngưỡng bảo toàn thành quả sau mỗi bước tiến lớn.',
  },
  '铃贪格': {
    name: 'Linh Tham Cách',
    category: 'Thượng cách',
    summary: 'Tham Lang gặp Linh Tinh hội hợp. Tài lộc và cơ hội thường đến theo chiều sâu, âm thầm tích tụ rồi bứt phá bất ngờ.',
    advice: 'Kiên nhẫn theo đuổi chiến lược dài hơi và giữ sự tỉnh táo khi mở rộng quy mô.',
  },
};

import { translateStar } from './vi-dict';

export function translatePatternName(zhName: string): ViPatternMeta {
  if (PATTERNS_VI[zhName]) {
    return PATTERNS_VI[zhName];
  }
  const huaLuMatch = zhName.match(/^(.+)化禄入命$/);
  if (huaLuMatch) {
    const starVi = translateStar(huaLuMatch[1]);
    return {
      name: `${starVi} Hóa Lộc Nhập Mệnh`,
      category: 'Phú quý',
      summary: `Sao ${starVi} mang Hóa Lộc tọa thẳng cung Mệnh. Tăng sinh khí, sự lạc quan, nhân duyên tốt và khả năng tự tạo ra cơ hội tài lộc bằng năng lực bản thân.`,
      advice: `Phát huy đúng thế mạnh của ${starVi} và giữ kỷ luật tích lũy để tài lộc đến đều và bền.`,
    };
  }
  return {
    name: 'Cách Cục Đặc Biệt',
    category: 'Động cách',
    summary: 'Tổ hợp sao đặc biệt trong Tam Phương Tứ Chính tạo nên sắc thái riêng cho lá số.',
    advice: 'Xem kỹ sự phối hợp giữa chính tinh, Tứ Hóa và Đại Hạn để đánh giá mức độ phát huy.',
  };
}
