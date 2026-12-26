export interface StarKnowledge {
  name: string;
  element: string;
  nature: string;
  keywords: string[];
  coreMeaning: string;
  brightTrait: string;
  dimTrait: string;
  tianjiInsight: string;
}

export interface PalaceKnowledge {
  name: string;
  shortRole: string;
  description: string;
  triadNote: string;
}

export interface SiHuaKnowledge {
  key: 'lu' | 'quan' | 'ke' | 'ji';
  name: string;
  short: string;
  meaning: string;
  tianjiRule: string;
}

export const MAJOR_STAR_KNOWLEDGE: Record<string, StarKnowledge> = {
  'Tử Vi': {
    name: 'Tử Vi',
    element: 'Âm Thổ',
    nature: 'Đế tinh · Chủ tôn quý, điều phối',
    keywords: ['Lãnh đạo', 'Tự tôn', 'Bao quát', 'Ổn định'],
    coreMeaning:
      'Tử Vi là Bắc Đẩu chủ tinh, tượng của người đứng đầu và khả năng quy tụ. Người có Tử Vi thủ cung thường có khí chất đĩnh đạc, thích tự chủ, trọng thể diện và có năng lực hóa giải nhiều hung sát khi hội đủ cát tinh.',
    brightTrait:
      'Khi Miếu hoặc Vượng: bản lĩnh vững vàng, biết nhìn đại cục, dễ giữ vị trí chủ chốt và được cấp dưới lẫn cộng sự tôn trọng.',
    dimTrait:
      'Khi Bình hoặc thiếu Tả Phù, Hữu Bật: dễ rơi vào thế "cô quân", tự mình gánh vác nhiều việc, đôi lúc cố chấp hoặc nặng lòng tự ái.',
    tianjiInsight:
      'Trong Thiên Kỷ, Nghê Hải Hạ nhấn mạnh Tử Vi cần nhất Tả Hữu và Khôi Việt phò tá; nếu thiếu trợ tinh thì càng phải học cách lắng nghe và phân quyền thay vì đơn độc chiến đấu.',
  },
  'Thiên Cơ': {
    name: 'Thiên Cơ',
    element: 'Âm Mộc',
    nature: 'Thiện tinh · Chủ trí tuệ, mưu lược',
    keywords: ['Phân tích', 'Linh hoạt', 'Mưu lược', 'Nhạy bén'],
    coreMeaning:
      'Thiên Cơ là sao của trí tuệ, sự xoay chuyển và tính toán tinh tế. Chủ người học nhanh, nhiều ý tưởng, giàu lòng trắc ẩn và có tài hoạch định chiến lược, kỹ thuật hoặc tư vấn.',
    brightTrait:
      'Khi Miếu hoặc Vượng: tư duy sắc bén, ứng biến nhanh trước biến động, rất hợp nghề thiết kế hệ thống, nghiên cứu, tham mưu và giáo dục.',
    dimTrait:
      'Khi Hãm địa hoặc gặp nhiều sát tinh: dễ suy nghĩ quá nhiều, hay do dự trước ngã rẽ hoặc đổi hướng liên tục khiến công sức bị phân tán.',
    tianjiInsight:
      'Thiên Cơ thuộc "động tinh" — tâm trí không bao giờ ngừng nghỉ. Cách hóa giải tốt nhất là chuyển sự lo âu thành kế hoạch viết ra giấy và thực thi từng bước dứt khoát.',
  },
  'Thái Dương': {
    name: 'Thái Dương',
    element: 'Dương Hỏa',
    nature: 'Quý tinh · Chủ quang minh, cống hiến',
    keywords: ['Chính trực', 'Nhiệt huyết', 'Uy tín', 'Lan tỏa'],
    coreMeaning:
      'Thái Dương tượng trưng cho ánh sáng mặt trời, tinh thần cống hiến, sự minh bạch và năng lượng hướng ngoại. Chủ về danh tiếng, chức vị, lý tưởng rộng lớn và vai trò trụ cột.',
    brightTrait:
      'Khi Miếu hoặc Vượng (từ Dần đến Ngọ): khí độ rộng rãi, nhiệt tình giúp người, uy tín cao và dễ tạo ảnh hưởng tích cực trong cộng đồng.',
    dimTrait:
      'Khi Hãm địa (từ Tuất đến Tý): vất vả hơn để được ghi nhận, dễ lao tâm vì người khác mà thiệt thòi cho bản thân, cần chú ý thị lực và tim mạch.',
    tianjiInsight:
      'Thiên Kỷ xem Thái Dương là sao "tán phát" — tỏa sáng cho người khác trước rồi mới thu về cho mình. Giữ chữ tín và ranh giới sức lực giúp giữ ngọn lửa bền lâu.',
  },
  'Vũ Khúc': {
    name: 'Vũ Khúc',
    element: 'Âm Kim',
    nature: 'Tài tinh · Chủ tài chính, thực thi',
    keywords: ['Thực tế', 'Kỷ luật', 'Tài chính', 'Cương nghị'],
    coreMeaning:
      'Vũ Khúc là chính tài tinh đứng đầu về năng lực kiếm tiền và thực thi kỷ luật. Người mang sao này nói ít làm nhiều, thẳng thắn, trọng hiệu quả và không ngại va chạm thực chiến.',
    brightTrait:
      'Khi Miếu hoặc Vượng: đầu óc quản trị dòng tiền nhạy bén, ý chí sắt đá, dễ xây dựng tài sản thực vững chắc thông qua kinh doanh, tài chính hoặc kỹ thuật.',
    dimTrait:
      'Khi Hãm địa hoặc gặp Cô Quả/sát tinh: dễ cứng nhắc, thiếu mềm mỏng trong giao tiếp tình cảm, dễ cảm thấy cô đơn trên con đường sự nghiệp.',
    tianjiInsight:
      'Vũ Khúc là sao hành động cụ thể, không ưa lý thuyết suông. Khi biết kết hợp sự quyết đoán với thái độ ôn hòa trong gia đình và đối tác, tài vận sẽ bền vững gấp đôi.',
  },
  'Thiên Đồng': {
    name: 'Thiên Đồng',
    element: 'Dương Thủy',
    nature: 'Phúc tinh · Chủ ôn hòa, nhân duyên',
    keywords: ['Nhân hậu', 'Thẩm mỹ', 'Hài hòa', 'Phúc khí'],
    coreMeaning:
      'Thiên Đồng là phúc tinh biểu trưng cho tâm hồn trẻ trung, hiền hòa, yêu cái đẹp và biết tận hưởng giá trị cuộc sống. Thường gặp may mắn hóa giải khó khăn và có nhân duyên tốt.',
    brightTrait:
      'Khi Miếu hoặc Vượng: tinh thần lạc quan, giao tiếp dễ mến, giỏi điều hòa mâu thuẫn, thích hợp ngành dịch vụ, văn hóa, nghệ thuật, giáo dục và chăm sóc sức khỏe.',
    dimTrait:
      'Khi quá êm đềm thiếu kích thích: dễ ngại va chạm, thiếu sức bật hoặc trì hoãn những mục tiêu khó đòi hỏi kỷ luật cao.',
    tianjiInsight:
      'Nghê Hải Hạ nhận xét Thiên Đồng sợ "quá nhàn" hơn là sợ vất vả; đôi khi một chút thử thách từ Hóa Quyền hay sát tinh nhẹ lại là động lực giúp Thiên Đồng bứt phá thành công.',
  },
  'Liêm Trinh': {
    name: 'Liêm Trinh',
    element: 'Âm Hỏa',
    nature: 'Thứ đào hoa · Chủ nguyên tắc, nghệ thuật',
    keywords: ['Cá tính', 'Khí phách', 'Thẩm mỹ', 'Nguyên tắc'],
    coreMeaning:
      'Liêm Trinh là ngôi sao giàu nội lực, vừa mang nét sắc sảo, chuẩn mực công việc vừa có sức hút giao tiếp và gu thẩm mỹ tinh tế. Tính chất biến hóa mạnh tùy theo sao đi cùng.',
    brightTrait:
      'Khi Miếu hoặc Vượng: xử lý công việc nhanh gọn, giỏi đàm phán, có khí chất thu hút và rất sắc sảo trong thương trường hoặc nghệ thuật.',
    dimTrait:
      'Khi gặp Hóa Kỵ hoặc sát tinh: dễ nóng nảy, cực đoan hoặc vướng rắc rối về giấy tờ, nguyên tắc, tình cảm phức tạp.',
    tianjiInsight:
      'Thiên Kỷ coi Liêm Trinh là sao "giữ biên giới": khi tuân thủ rõ ràng luật chơi và đạo đức nghề nghiệp, Liêm Trinh tỏa sáng rực rỡ; ngược lại chỉ cần chủ quan là dễ vướng thị phi.',
  },
  'Thiên Phủ': {
    name: 'Thiên Phủ',
    element: 'Dương Thổ',
    nature: 'Lệnh tinh · Chủ tài khố, bảo toàn',
    keywords: ['Tích lũy', 'Điềm đạm', 'Quản trị', 'Vững vàng'],
    coreMeaning:
      'Thiên Phủ là Nam Đẩu chủ tinh, tượng của kho tàng và năng lực quản trị bền vững. Chủ sự chín chắn, thận trọng, biết giữ gìn thành quả và tạo cảm giác tin cậy cho người xung quanh.',
    brightTrait:
      'Khi Miếu hoặc Vượng (đặc biệt có Lộc Tồn/Hóa Lộc): "kho đầy thực lực", quản lý tài sản và nhân sự chắc tay, cuộc sống ổn định và giàu hậu vận.',
    dimTrait:
      'Khi gặp Không Kiếp (lộ khố): tài sản dễ hao hụt nếu thiếu cơ chế kiểm soát, đôi khi quá cầu toàn hoặc ngại đổi mới nên lỡ nhịp cơ hội.',
    tianjiInsight:
      'Thiên Phủ giỏi giữ và nhân rộng nền tảng đã có hơn là phá cũ xây mới. Nếu gặp Không Kiếp, nên gửi gắm tài sản vào tài sản thực an toàn và hợp tác với người giỏi khai phá.',
  },
  'Thái Âm': {
    name: 'Thái Âm',
    element: 'Âm Thủy',
    nature: 'Phú tinh · Chủ điền sản, tinh tế',
    keywords: ['Sâu lắng', 'Chu đáo', 'Điền sản', 'Nghệ thuật'],
    coreMeaning:
      'Thái Âm tượng trưng cho ánh trăng dịu nhẹ, sự tinh tế, trực giác nhạy bén và năng lực tích lũy tài sản bền bỉ (đặc biệt là nhà cửa, đất đai và giá trị lâu dài).',
    brightTrait:
      'Khi Miếu hoặc Vượng (từ Dậu đến Sửu): tâm hồn thanh nhã, quản trị tài chính âm thầm mà hiệu quả, sống tình cảm, có duyên với bất động sản và tài chính.',
    dimTrait:
      'Khi Hãm địa (từ Mão đến Mùi): dễ nhạy cảm quá mức, giữ nhiều tâm sự trong lòng, cần tránh cả nể khiến bản thân chịu áp lực âm ỉ.',
    tianjiInsight:
      'Khác với Thái Dương tỏa ra ngoài, Thái Âm gom tụ vào trong. Xây dựng kế hoạch dài hơi và tích sản đều đặn theo năm tháng là con đường vượng nhất của Thái Âm.',
  },
  'Tham Lang': {
    name: 'Tham Lang',
    element: 'Dương Mộc · Âm Thủy',
    nature: 'Đào hoa chủ · Chủ khát vọng, đa tài',
    keywords: ['Đa năng', 'Ngoại giao', 'Khát vọng', 'Nhạy thời cơ'],
    coreMeaning:
      'Tham Lang là sao của khát vọng, sự tò mò, tài giao tế và năng lực học hỏi đa lĩnh vực. Người có Tham Lang thường cuốn hút, sống động, nắm bắt tâm lý người khác rất nhanh.',
    brightTrait:
      'Khi Miếu hoặc Vượng (đặc biệt gặp Hỏa/Linh đúng cách): bùng nổ cơ hội kinh doanh, quan hệ rộng mở, dễ biến ý tưởng táo bạo thành tài sản lớn.',
    dimTrait:
      'Khi thiếu điểm tựa hoặc gặp Hóa Kỵ: dễ ôm đồm quá nhiều sở thích, cả thèm chóng chán hoặc chi tiêu theo cảm xúc.',
    tianjiInsight:
      'Thiên Kỷ xem Tham Lang là sao "tự tại hay đắm chìm do tâm định". Khi dồn đam mê vào một sự nghiệp hoặc môn học sâu sắc (kể cả huyền học, nghệ thuật, kinh doanh), Tham Lang đạt thành tựu rất lớn.',
  },
  'Cự Môn': {
    name: 'Cự Môn',
    element: 'Âm Thủy',
    nature: 'Ám tinh · Chủ ngôn ngữ, phản biện',
    keywords: ['Hùng biện', 'Đào sâu', 'Phản biện', 'Nghiên cứu'],
    coreMeaning:
      'Cự Môn chủ về lời nói, năng lực phân tích cặn kẽ và nhìn thấy những góc khuất người khác bỏ qua. Rất có duyên với nghề "dùng miệng và trí tuệ" như luật, giảng dạy, tư vấn, truyền thông.',
    brightTrait:
      'Khi Miếu, Vượng hoặc có Thái Dương sáng chiếu, Hóa Lộc/Quyền: lập luận sắc sảo, thuyết phục cao, uy tín lớn và dễ trở thành chuyên gia hàng đầu.',
    dimTrait:
      'Khi Hãm địa hoặc Hóa Kỵ: dễ đa nghi, nói thẳng gây mất lòng hoặc vướng chuyện thị phi, hiểu lầm không đáng có.',
    tianjiInsight:
      'Cự Môn như viên ngọc ẩn — càng mài càng sáng. Học cách nói lời xây dựng và dùng sự sắc sảo vào nghiên cứu chuyên môn sẽ biến "ám tinh" thành lợi thế vượt trội.',
  },
  'Thiên Tướng': {
    name: 'Thiên Tướng',
    element: 'Dương Thủy',
    nature: 'Ấn tinh · Chủ công minh, phò tá',
    keywords: ['Công bằng', 'Tín nhiệm', 'Hành chính', 'Chuẩn mực'],
    coreMeaning:
      'Thiên Tướng là sao Ấn tín — biểu tượng của sự ngay thẳng, chữ tín, phong thái lịch thiệp và năng lực điều phối hài hòa giữa các bên.',
    brightTrait:
      'Khi Miếu hoặc Vượng (đặc biệt cách Tài Ấm Giáp Ấn): được tổ chức và đối tác tín nhiệm tuyệt đối, hợp vai trò quản lý cấp cao, pháp chế, nhân sự hoặc điều hành dự án.',
    dimTrait:
      'Khi bị sát tinh kẹp hai bên (Hình Tù Giáp Ấn): dễ rơi vào thế khó xử giữa đôi bên, chịu áp lực từ quy định hoặc phải đứng mũi chịu sào thay người khác.',
    tianjiInsight:
      'Thiên Tướng mạnh nhất ở chữ "Tín" và sự công tâm. Luôn kiểm tra kỹ tính chất hai cung giáp cạnh để biết môi trường xung quanh đang nâng đỡ hay tạo áp lực.',
  },
  'Thiên Lương': {
    name: 'Thiên Lương',
    element: 'Dương Thổ',
    nature: 'Ấm tinh · Chủ che chở, y đạo',
    keywords: ['Nhân từ', 'Nguyên tắc', 'Hóa giải', 'Trường thọ'],
    coreMeaning:
      'Thiên Lương là sao che chở và giải ách, mang khí chất người trưởng thượng điềm đạm, trọng đạo lý, thích giúp đỡ và bảo vệ kẻ yếu.',
    brightTrait:
      'Khi Miếu hoặc Vượng: gặp hung hóa cát, rất hợp các ngành giáo dục, y dược, kiểm định, quản trị rủi ro, công tác xã hội hoặc cố vấn.',
    dimTrait:
      'Khi quá cứng nhắc: dễ mang tâm lý "lo hộ người khác", đôi lúc thích giảng giải hoặc tự đặt tiêu chuẩn đạo đức quá khắt khe.',
    tianjiInsight:
      'Trong Thiên Kỷ, Thiên Lương là sao giải ách hàng đầu nhưng không phải sao làm giàu kiểu đầu cơ; tiền tài của Thiên Lương đến bền nhất từ chuyên môn và phúc đức tích lũy.',
  },
  'Thất Sát': {
    name: 'Thất Sát',
    element: 'Âm Kim · Dương Hỏa',
    nature: 'Tướng tinh · Chủ quyết đoán, khai phá',
    keywords: ['Bản lĩnh', 'Quyết liệt', 'Tiên phong', 'Độc lập'],
    coreMeaning:
      'Thất Sát là vị tướng ngoài chiến trường: hành động nhanh, chịu áp lực cực tốt, thẳng thắn và có dũng khí bước vào những vùng đất khó khăn nhất.',
    brightTrait:
      'Khi Miếu hoặc Vượng (như cách Thất Sát Triều Đẩu): ý chí kiên cường, gánh vác được việc lớn, thường tự tay tạo dựng sự nghiệp rõ nét sau những lần thử lửa.',
    dimTrait:
      'Khi Hãm địa hoặc hội nhiều sát tinh: dễ nóng vội, chịu nhiều thăng trầm trong công việc và ít khi chịu nhún nhường trong giao tiếp.',
    tianjiInsight:
      'Thất Sát không sợ gian nan mà chỉ sợ đứng yên một chỗ. Đặt năng lượng mạnh mẽ này vào một mục tiêu dài hạn rõ ràng sẽ tạo ra bước đột phá ngoạn mục.',
  },
  'Phá Quân': {
    name: 'Phá Quân',
    element: 'Âm Thủy',
    nature: 'Hao tinh · Chủ đổi mới, tiên phong',
    keywords: ['Đột phá', 'Sáng tạo', 'Thay đổi', 'Bứt phá'],
    coreMeaning:
      'Phá Quân là sao tiên phong phá vỡ lối mòn cũ để kiến tạo cái mới. Giàu sáng tạo, dám thử nghiệm, không chịu an phận với sự nhàm chán.',
    brightTrait:
      'Khi Miếu, Vượng hoặc gặp Hóa Lộc/Quyền: có tài tái cấu trúc, đổi mới sản phẩm, khởi nghiệp hoặc dẫn dắt những cuộc chuyển đổi lớn.',
    dimTrait:
      'Khi Hãm địa hoặc thiếu Lộc chế hóa: dễ "phá trước khi kịp xây", hao tổn nguồn lực vì thay đổi kế hoạch quá nhanh trước khi thu quả ngọt.',
    tianjiInsight:
      'Thiên Kỷ dạy rằng Phá Quân gặp Hóa Lộc hay Hóa Quyền thì "phá cũ thành mới" cực kỳ rực rỡ. Nguyên tắc vàng là luôn chốt kế hoạch xây dựng xong rồi mới tháo bỏ cái cũ.',
  },
};

export const PALACE_KNOWLEDGE: Record<string, PalaceKnowledge> = {
  'Mệnh': {
    name: 'Mệnh',
    shortRole: 'Trục cốt lõi bản thân',
    description:
      'Phản ánh khí chất bẩm sinh, cách tư duy, thế mạnh cốt lõi và khuynh hướng phản ứng trước cuộc sống. Đây là điểm xuất phát để đọc toàn bộ 11 cung còn lại.',
    triadNote: 'Tam Phương Tứ Chính gồm: Mệnh – Tài Bạch – Quan Lộc và đối cung Thiên Di.',
  },
  'Huynh Đệ': {
    name: 'Huynh Đệ',
    shortRole: 'Anh chị em & dòng tiền dự trữ',
    description:
      'Thể hiện mối quan hệ với anh chị em ruột, bạn đồng hành thân thiết; đồng thời là "kho tiền mặt" (cung Điền của Tài Bạch), phản ánh sức chịu đựng tài chính thực tế.',
    triadNote: 'Tam hợp với Tật Ách và Điền Trạch; xung chiếu với cung Nô Bộc.',
  },
  'Phu Thê': {
    name: 'Phu Thê',
    shortRole: 'Hôn nhân & bạn đời',
    description:
      'Cho thấy mẫu người dễ thu hút, phong cách tương tác trong tình cảm – hôn nhân và sự hỗ trợ từ người bạn đời đối với sự nghiệp (đối cung của Quan Lộc).',
    triadNote: 'Tam hợp với Thiên Di và Phúc Đức; xung chiếu trực tiếp cung Quan Lộc.',
  },
  'Tử Tức': {
    name: 'Tử Tức',
    shortRole: 'Con cái, hậu bối & hợp tác',
    description:
      'Chủ về duyên phận con cái, cách giáo dưỡng, khả năng sáng tạo và mối quan hệ với học trò, cấp dưới hoặc đối tác góp vốn làm ăn.',
    triadNote: 'Tam hợp với Nô Bộc và Phụ Mẫu; xung chiếu cung Điền Trạch.',
  },
  'Tài Bạch': {
    name: 'Tài Bạch',
    shortRole: 'Năng lực kiếm tiền & dòng tiền',
    description:
      'Phản ánh cách tạo ra thu nhập, thái độ chi tiêu và lĩnh vực dễ sinh tài. Không chỉ nói về giàu nghèo mà chủ yếu cho biết "kiếm tiền theo phương thức nào".',
    triadNote: 'Tam hợp với Mệnh và Quan Lộc; xung chiếu với cung Phúc Đức.',
  },
  'Tật Ách': {
    name: 'Tật Ách',
    shortRole: 'Thể chất, sức khỏe & nội tâm',
    description:
      'Cho thấy điểm cần lưu tâm về sức khỏe, thể trạng, khả năng hồi phục và cách cơ thể phản ứng khi gặp áp lực dài ngày.',
    triadNote: 'Tam hợp với Huynh Đệ và Điền Trạch; xung chiếu với cung Phụ Mẫu.',
  },
  'Thiên Di': {
    name: 'Thiên Di',
    shortRole: 'Ra ngoài xã hội & cơ hội phương xa',
    description:
      'Thể hiện hình ảnh của bạn trong mắt người ngoài, mức độ thuận lợi khi đi xa, thay đổi môi trường, giao tiếp xã hội và khả năng gặp quý nhân bên ngoài.',
    triadNote: 'Xung chiếu trực tiếp cung Mệnh; tam hợp với Phu Thê và Phúc Đức.',
  },
  'Nô Bộc': {
    name: 'Nô Bộc',
    shortRole: 'Bạn bè, đồng nghiệp & cộng đồng',
    description:
      'Phản ánh chất lượng các mối quan hệ xã giao, đồng nghiệp, khách hàng, cấp dưới và mức độ nhận được sự trợ lực từ mạng lưới xung quanh.',
    triadNote: 'Tam hợp với Phụ Mẫu và Tử Tức; xung chiếu cung Huynh Đệ.',
  },
  'Quan Lộc': {
    name: 'Quan Lộc',
    shortRole: 'Sự nghiệp, chuyên môn & vị thế',
    description:
      'Cho biết khuynh hướng nghề nghiệp phù hợp, tác phong làm việc, năng lực gánh vác trách nhiệm và con đường phát triển công danh.',
    triadNote: 'Tam hợp với Mệnh và Tài Bạch; xung chiếu với cung Phu Thê.',
  },
  'Điền Trạch': {
    name: 'Điền Trạch',
    shortRole: 'Gia đạo, nhà cửa & tích sản',
    description:
      'Biểu thị không gian sống, nề nếp gia đình, khả năng tích lũy tài sản cố định (nhà đất, bất động sản) và môi trường làm việc lâu dài.',
    triadNote: 'Tam hợp với Huynh Đệ và Tật Ách; xung chiếu cung Tử Tức.',
  },
  'Phúc Đức': {
    name: 'Phúc Đức',
    shortRole: 'Đời sống tinh thần & phúc ấm',
    description:
      'Nói lên mức độ an yên trong tâm hồn, sở thích tinh thần, sức bền nội tâm và nền tảng phúc ấm dòng tộc (đối cung nuôi dưỡng cung Tài Bạch).',
    triadNote: 'Tam hợp với Phu Thê và Thiên Di; xung chiếu cung Tài Bạch.',
  },
  'Phụ Mẫu': {
    name: 'Phụ Mẫu',
    shortRole: 'Cha mẹ, trưởng bối & cấp trên',
    description:
      'Thể hiện duyên phận với cha mẹ, môi trường giáo dục thuở nhỏ, cách ứng xử với cấp trên, cơ quan quản lý và hồ sơ giấy tờ pháp lý.',
    triadNote: 'Tam hợp với Nô Bộc và Tử Tức; xung chiếu cung Tật Ách.',
  },
};

export const SIHUA_KNOWLEDGE: Record<'lu' | 'quan' | 'ke' | 'ji', SiHuaKnowledge> = {
  lu: {
    key: 'lu',
    name: 'Hóa Lộc',
    short: 'Lộc',
    meaning: 'Tăng trưởng, tài lộc, nhân duyên thuận lợi và sự mở rộng cơ hội.',
    tianjiRule:
      'Hóa Lộc rơi cung nào thì lĩnh vực đó có sinh khí, dễ nảy sinh thu nhập hoặc niềm vui; tuy nhiên cần tránh chủ quan quá mức mà để tài nguyên trôi tuột.',
  },
  quan: {
    key: 'quan',
    name: 'Hóa Quyền',
    short: 'Quyền',
    meaning: 'Quyền chủ động, năng lực kiểm soát, quyết đoán và sức bền vượt khó.',
    tianjiRule:
      'Hóa Quyền giúp củng cố vị thế và sức thực thi ở cung tọa thủ; khi biết tiết chế sự áp đặt sẽ tạo thành uy tín vững vàng.',
  },
  ke: {
    key: 'ke',
    name: 'Hóa Khoa',
    short: 'Khoa',
    meaning: 'Danh tiếng, học thuật, quý nhân nâng đỡ và năng lực hóa giải êm đẹp.',
    tianjiRule:
      'Hóa Khoa là "quý nhân tinh" của Tứ Hóa — giúp giảm nhẹ hung sát, mang lại sự sáng suốt, văn minh và tiếng thơm lâu bền.',
  },
  ji: {
    key: 'ji',
    name: 'Hóa Kỵ',
    short: 'Kỵ',
    meaning: 'Nút thắt, sự chấp niệm, bài học cần tập trung giải quyết và điểm dễ hao tâm.',
    tianjiRule:
      'Trong Thiên Kỷ, Hóa Kỵ không chỉ là bất lợi mà còn là nơi bạn đặt tâm huyết sâu nhất. Hiểu rõ cung có Hóa Kỵ giúp chủ động phòng ngừa rủi ro và chuyển hóa áp lực thành chuyên sâu.',
  },
};
