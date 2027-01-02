/* Dữ liệu "Góc viết văn – Tiếng Việt 3". Nội dung do AI soạn, không chép từ sách.
   Đánh dấu trong câu: {ss|so sánh} {nh|nhân hóa} {gq|giác quan} {cx|cảm xúc} {hl|từ/cụm được nâng cấp}
   Câu bài mẫu có tiền tố "i|" = số thứ tự nhánh ý trong sơ đồ. */
(function (w) {
  var V = w.VAN = {};
  V.plain = function (s) { return String(s).replace(/\{\w+\|([^}]*)\}/g, '$1').replace(/^\d+\|/, ''); };
  /* Chuẩn hóa để tra file giọng đọc: bỏ đánh dấu, dấu ngoặc kép, emoji */
  V.nk = function (s) {
    return V.plain(s).replace(/[“”"]/g, '').replace(/[\u2600-\u27BF\uD83C-\uDBFF\uDC00-\uDFFF\uFE0F]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
  };

  V.SAY = {
    home: 'Chào con! Mình là Cú Văn. Viết văn hay không khó đâu. Con chỉ cần nhìn kỹ, nghĩ ra nhiều ý, rồi nói thành câu. Mình đi từng chặng nhé!',
    senses: 'Nhà văn giỏi là người quan sát giỏi. Hãy chọn một thứ, rồi dùng năm giác quan để khám phá nó nhé.',
    up: 'Cùng nâng cấp câu văn nào. Thay vì viết câu đơn giản, hãy viết câu có hình ảnh, có âm thanh, có cảm xúc.',
    wk: 'Đây là xưởng viết văn. Ba bước thôi: tìm ý bằng sơ đồ, xếp thành dàn ý, rồi viết thành bài.',
    wk1: 'Bước một, tìm ý. Con bấm vào từng nhánh, trả lời câu hỏi, rồi chọn hoặc tự viết ý của mình nhé.',
    wk2: 'Bước hai: dàn ý. Sắp xếp các ý của thân bài theo thứ tự con muốn kể.',
    wk3: 'Bước ba: viết bài. Mỗi ý con viết một đến hai câu, rồi ghép lại thành bài văn.',
    sample: 'Đọc bài mẫu nhé. Con bấm vào từng nhánh ý để xem những câu nào thuộc ý đó.',
    play: 'Vừa chơi vừa học nhé. Chọn câu hay hơn, sắp xếp câu cho mạch lạc, hoặc ghép câu đơn giản với câu nâng cấp.'
  };

  /* ---------- 5 giác quan ---------- */
  V.SENSE = {
    mat: { e: '👀', n: 'Mắt', ask: 'Mắt em thấy gì? Hãy nhìn thật kỹ màu sắc và hình dáng.', lead: 'Nhìn kỹ, em thấy ' },
    tai: { e: '👂', n: 'Tai', ask: 'Tai em nghe thấy những âm thanh nào?', lead: 'Lắng nghe, em nghe thấy ' },
    mui: { e: '👃', n: 'Mũi', ask: 'Mũi em ngửi thấy mùi gì?', lead: 'Hít nhẹ, em ngửi thấy ' },
    tay: { e: '🖐️', n: 'Tay', ask: 'Tay chạm vào, em cảm thấy thế nào?', lead: 'Chạm vào, em cảm thấy ' },
    vi: { e: '👅', n: 'Lưỡi', ask: 'Lưỡi nếm thử, em thấy vị gì?', lead: 'Nếm thử, em thấy ' }
  };
  V.OBJ = [
    { id: 'cam', e: '🍊', n: 'quả cam',
      mat: ['vỏ vàng ươm bóng loáng', 'hình tròn như quả bóng nhỏ', 'những chấm li ti trên vỏ', 'cuống xanh còn tươi'],
      tai: ['tiếng “rẹt” khi bóc vỏ', 'tiếng nước cam tí tách', 'tiếng cắn giòn tan'],
      mui: ['mùi thơm dịu nhẹ', 'hương cam thoang thoảng cả phòng', 'mùi chua ngọt dễ chịu'],
      tay: ['vỏ hơi sần sùi', 'quả nặng trĩu trong lòng bàn tay', 'múi cam mềm và mọng nước'],
      vi: ['vị ngọt thanh xen chút chua', 'nước cam mát lạnh', 'múi cam mọng nước tan trong miệng'] },
    { id: 'mua', e: '🌧️', n: 'cơn mưa',
      mat: ['bầu trời xám xịt', 'những hạt mưa trắng xóa', 'vũng nước loang loáng trên sân', 'lá cây xanh bóng nước'],
      tai: ['tiếng mưa lộp độp trên mái', 'tiếng gió ào ào', 'tiếng sấm rền xa xa'],
      mui: ['mùi đất ẩm thoang thoảng', 'mùi cỏ ướt tươi mát'],
      tay: ['hạt mưa mát lạnh trên tay', 'gió se lạnh lùa vào áo'] },
    { id: 'phuong', e: '🌺', n: 'hoa phượng',
      mat: ['cánh hoa đỏ rực', 'những chùm hoa như đốm lửa', 'tán lá xanh um', 'cánh hoa rụng thành thảm đỏ'],
      tai: ['tiếng ve ran trên cành', 'tiếng gió xào xạc trong tán lá'],
      mui: ['mùi nắng hè nồng nàn', 'hương thơm nhẹ của lá'],
      tay: ['cánh hoa mỏng mềm như lụa', 'thân cây xù xì'] },
    { id: 'trong', e: '🔔', n: 'tiếng trống trường',
      mat: ['chiếc trống tròn, da căng bóng', 'dùi trống gõ đều tay bác bảo vệ', 'các bạn ùa ra sân'],
      tai: ['tiếng “tùng, tùng, tùng” vang xa', 'nhịp trống dồn dập giục giã', 'tiếng cười nói rộn ràng theo sau'],
      tay: ['mặt trống rung nhẹ khi chạm vào', 'dùi trống chắc tay'] },
    { id: 'com', e: '🍚', n: 'bát cơm nóng',
      mat: ['những hạt cơm trắng muốt', 'làn khói mỏng bay lên', 'đĩa rau xanh mướt bên cạnh'],
      tai: ['tiếng bát đũa lạch cạch', 'tiếng cả nhà trò chuyện'],
      mui: ['mùi cơm thơm lừng', 'mùi cá kho đậm đà'],
      tay: ['bát cơm nóng hổi', 'hạt cơm dẻo dính đầu đũa'],
      vi: ['vị ngọt dẻo của hạt cơm', 'vị mặn đậm đà của món kho'] },
    { id: 'meo', e: '🐱', n: 'chú mèo',
      mat: ['bộ lông vàng óng', 'đôi mắt tròn xoe sáng long lanh', 'bộ ria trắng vểnh lên', 'cái đuôi ve vẩy'],
      tai: ['tiếng “meo meo” nhỏ nhẹ', 'tiếng gừ gừ khi nằm trong lòng em'],
      mui: ['mùi lông ấm thoang thoảng nắng'],
      tay: ['bộ lông mềm mượt như nhung', 'thân hình ấm áp'] }
  ];
  V.senseAsk = function () { var o = []; for (var k in V.SENSE) o.push(V.SENSE[k].ask); return o; };

  /* ---------- Thay vì viết → Hãy viết ---------- */
  V.PAIRS = [
    { t: '☀️ Thời tiết, bầu trời', p: [
      ['Trời nắng.', '{Nắng vàng ươm} rải khắp sân trường.', 'Từ gợi hình'],
      ['Trời mưa to.', 'Mưa {ào ào} đổ xuống, {như ai đổ nước từ trên trời}.', 'So sánh'],
      ['Trời lạnh.', 'Gió {lạnh buốt} len vào cổ áo, em {co ro} kéo chặt áo khoác.', 'Cảm giác'],
      ['Trời tối.', 'Màn đêm {buông xuống}, những vì sao {nhấp nháy như đang nháy mắt}.', 'Nhân hóa'],
      ['Trời sáng.', 'Ông mặt trời {thức dậy}, ánh nắng {len lỏi} qua khe cửa.', 'Nhân hóa']] },
    { t: '🌳 Cây cối, hoa lá', p: [
      ['Cây to.', 'Cây to {như chiếc ô khổng lồ}, hai bạn ôm mới hết.', 'So sánh'],
      ['Hoa đẹp.', 'Hoa nở {đỏ thắm}, cánh mỏng {như lụa}.', 'Miêu tả cụ thể'],
      ['Lá cây xanh.', 'Lá cây {xanh mướt}, đung đưa {như đang vẫy chào}.', 'Nhân hóa'],
      ['Cây có quả.', 'Cành cây {trĩu quả}, những quả chín {vàng ươm} lấp ló sau tán lá.', 'Từ gợi hình'],
      ['Cây cho bóng mát.', 'Tán cây {xòe rộng như chiếc ô}, che mát cả góc sân.', 'So sánh']] },
    { t: '🐾 Con vật', p: [
      ['Con mèo có lông vàng.', 'Bộ lông mèo {vàng óng, mượt như nhung}.', 'So sánh'],
      ['Con chó chạy nhanh.', 'Chú chó {phóng vụt đi như mũi tên}.', 'So sánh'],
      ['Con chim hót.', 'Chim sẻ hót {ríu rít} trên cành, {như đang kể chuyện}.', 'Âm thanh'],
      ['Con cá bơi.', 'Đàn cá {lượn lờ} dưới nước, vảy {lấp lánh như bạc}.', 'So sánh'],
      ['Con gà trống gáy.', 'Gà trống {vươn cổ} gáy {ò ó o}, báo một ngày mới bắt đầu.', 'Âm thanh']] },
    { t: '🎒 Đồ vật', p: [
      ['Cái bút đẹp.', 'Chiếc bút {xanh biếc}, thân {thon thả}, cầm vào rất {vừa tay}.', 'Miêu tả cụ thể'],
      ['Quyển sách dày.', 'Quyển sách {dày cộp}, trang giấy {thơm mùi mực mới}.', 'Giác quan'],
      ['Cái đồng hồ kêu.', 'Đồng hồ {tích tắc} đều đều {như nhịp tim của căn phòng}.', 'So sánh'],
      ['Cái cặp nặng.', 'Chiếc cặp {nặng trĩu} sách vở, đeo lên vai {hơi oằn xuống}.', 'Cảm giác']] },
    { t: '😊 Cảm xúc', p: [
      ['Em rất vui.', 'Em {vui sướng}, tim {đập rộn ràng}.', 'Cảm xúc'],
      ['Em buồn.', 'Em {buồn bã}, nước mắt {chực trào ra}.', 'Cảm xúc'],
      ['Em sợ.', 'Em {run run}, tim {đập thình thịch}.', 'Cảm xúc'],
      ['Em xấu hổ.', 'Mặt em {đỏ bừng}, em {cúi gằm xuống}.', 'Cảm xúc'],
      ['Em tự hào.', 'Em {ưỡn ngực}, lòng {ấm áp và tự hào}.', 'Cảm xúc']] },
    { t: '🏃 Hoạt động', p: [
      ['Em chạy nhanh.', 'Em {chạy như bay}, gió {vút bên tai}.', 'So sánh'],
      ['Bạn ấy đi chậm.', 'Bạn ấy {lững thững} bước, {thong thả} ngắm phố phường.', 'Từ gợi hình'],
      ['Em ăn cơm.', 'Em xúc từng thìa cơm {nóng hổi}, ăn {ngon lành}.', 'Giác quan'],
      ['Chúng em chơi.', 'Chúng em {tung tăng} chạy nhảy, {tiếng cười vang cả sân}.', 'Âm thanh'],
      ['Em học bài.', 'Em {chăm chú} nhìn từng dòng chữ, {ngòi bút lướt nhẹ} trên trang giấy.', 'Miêu tả cụ thể']] },
    { t: '🔔 Âm thanh, mùi hương', p: [
      ['Có tiếng mưa.', 'Mưa rơi {lộp độp} trên mái tôn.', 'Âm thanh'],
      ['Hoa thơm.', 'Hoa sữa {thơm ngát}, hương {thoang thoảng} khắp con phố.', 'Mùi hương'],
      ['Tiếng trống trường.', 'Tiếng trống trường {vang lên dồn dập}, {giục giã} các bạn vào lớp.', 'Âm thanh'],
      ['Cơm nấu thơm.', 'Nồi cơm {thơm lừng}, mùi thơm {bay khắp nhà}.', 'Mùi hương']] },
    { t: '👨‍👩‍👧 Người thân', p: [
      ['Mẹ em rất hiền.', 'Mẹ em có {nụ cười hiền hậu}, ánh mắt {dịu dàng} mỗi khi nhìn em.', 'Miêu tả cụ thể'],
      ['Bà em già.', 'Mái tóc bà {bạc trắng như cước}, đôi tay {nhăn nheo mà ấm áp}.', 'So sánh'],
      ['Cô giáo dạy giỏi.', 'Cô giảng bài {nhẹ nhàng, dễ hiểu}, ánh mắt cô {khích lệ} cả lớp.', 'Miêu tả cụ thể'],
      ['Bố em cao.', 'Bố em {cao lớn, vững chãi} như một {cây cổ thụ}.', 'So sánh'],
      ['Em yêu ông bà.', 'Em {quấn quýt} bên ông bà, lòng {ấm áp} như được ủ bằng chăn bông.', 'So sánh']] }
  ];

  /* ---------- Kho từ ---------- */
  V.VOCAB = [
    { t: 'Thay từ “đẹp”', w: [['lung linh', 'Ánh đèn lung linh trong đêm hội.'], ['rực rỡ', 'Vườn hoa rực rỡ sắc màu.'], ['duyên dáng', 'Bạn Mai múa thật duyên dáng.'], ['xinh xắn', 'Con búp bê xinh xắn.'], ['thơ mộng', 'Dòng sông thơ mộng buổi chiều.']] },
    { t: 'Thay từ “to”, “lớn”', w: [['khổng lồ', 'Cây đa khổng lồ giữa làng.'], ['sừng sững', 'Ngọn núi sừng sững trước mặt.'], ['bao la', 'Biển cả bao la.'], ['đồ sộ', 'Tòa nhà đồ sộ.'], ['to tròn', 'Đôi mắt to tròn.']] },
    { t: 'Thay từ “nhỏ”', w: [['nhỏ xíu', 'Chiếc lá nhỏ xíu.'], ['bé tí', 'Chú kiến bé tí.'], ['li ti', 'Hạt sương li ti.'], ['tí hon', 'Ngôi nhà tí hon.'], ['xinh xinh', 'Đôi tay xinh xinh.']] },
    { t: 'Thay từ “vui”', w: [['hớn hở', 'Em hớn hở khoe điểm mười.'], ['phấn khởi', 'Cả lớp phấn khởi đi dã ngoại.'], ['rạo rực', 'Lòng em rạo rực chờ đến hội xuân.'], ['háo hức', 'Em háo hức mở quà.'], ['tươi cười', 'Mẹ tươi cười đón em.']] },
    { t: 'Thay từ “buồn”', w: [['buồn bã', 'Bé buồn bã vì mất chú mèo.'], ['ủ rũ', 'Bông hoa ủ rũ dưới nắng.'], ['bịn rịn', 'Em bịn rịn chia tay bạn.'], ['lo lắng', 'Em lo lắng chờ kết quả.'], ['thẫn thờ', 'Bạn ngồi thẫn thờ bên cửa sổ.']] },
    { t: 'Thay từ “chạy”, “đi”', w: [['tung tăng', 'Các bạn tung tăng đến trường.'], ['thoăn thoắt', 'Sóc chuyền cành thoăn thoắt.'], ['lững thững', 'Chú trâu lững thững về chuồng.'], ['rón rén', 'Mèo rón rén lại gần.'], ['chạy vụt', 'Chú thỏ chạy vụt qua.']] },
    { t: 'Thay từ “nhìn”', w: [['ngắm', 'Em ngắm bức tranh rất lâu.'], ['nhìn chăm chú', 'Bạn nhìn chăm chú lên bảng.'], ['liếc', 'Mèo liếc nhìn con chuột.'], ['trông theo', 'Em trông theo chiếc diều bay.'], ['chiêm ngưỡng', 'Mọi người chiêm ngưỡng cảnh đẹp.']] },
    { t: 'Màu sắc', w: [['đỏ rực', 'Hoa phượng đỏ rực.'], ['xanh mướt', 'Đồng lúa xanh mướt.'], ['vàng ươm', 'Nắng vàng ươm.'], ['trắng muốt', 'Đám mây trắng muốt.'], ['đen nhánh', 'Mái tóc đen nhánh.']] },
    { t: 'Âm thanh', w: [['rì rào', 'Gió thổi lá cây rì rào.'], ['ríu rít', 'Chim hót ríu rít.'], ['lộp độp', 'Mưa rơi lộp độp.'], ['xào xạc', 'Lá khô xào xạc.'], ['rộn ràng', 'Tiếng trống rộn ràng.']] },
    { t: 'Mùi hương, cảm giác', w: [['thơm ngát', 'Hoa bưởi thơm ngát.'], ['thơm lừng', 'Nồi cơm thơm lừng.'], ['mềm mại', 'Bộ lông mềm mại.'], ['mát rượi', 'Gió mát rượi.'], ['ấm áp', 'Vòng tay mẹ ấm áp.']] }
  ];
  V.vocabText = function (x) { return x[0] + '. ' + x[1]; };

  /* ---------- Thêm nhiều cặp "Thay vì viết → Hãy viết" ---------- */
  function addP(i, arr) { V.PAIRS[i].p = V.PAIRS[i].p.concat(arr); }
  function newT(t, arr) { V.PAIRS.push({ t: t, p: arr }); }
  addP(0, [
    ['Trời nóng.', 'Nắng {như đổ lửa}, không khí {oi bức}, mồ hôi {nhễ nhại} trên trán.', 'So sánh'],
    ['Gió thổi.', 'Gió {hiu hiu} thổi, mang theo {hơi mát của đồng nội}.', 'Giác quan'],
    ['Có cầu vồng.', 'Sau cơn mưa, cầu vồng {bảy sắc} {uốn cong} trên nền trời {như chiếc cầu khổng lồ}.', 'So sánh'],
    ['Có mây.', 'Đám mây trắng {bồng bềnh} trôi, {hình thù như những chú cừu non}.', 'So sánh']]);
  addP(1, [
    ['Rễ cây nổi lên.', 'Rễ cây {ngoằn ngoèo} nổi trên mặt đất, {như những con rắn khổng lồ đang ngủ}.', 'So sánh'],
    ['Hoa nở.', 'Nụ hoa {hé nở}, {khoe sắc} dưới nắng mai.', 'Nhân hóa'],
    ['Lá rụng.', 'Lá vàng {lả tả} rơi, {phủ kín lối đi như tấm thảm}.', 'So sánh'],
    ['Vườn có nhiều hoa.', 'Vườn hoa {rực rỡ sắc màu}, ong bướm {tấp nập} bay lượn.', 'Từ gợi hình']]);
  addP(2, [
    ['Con thỏ chạy.', 'Chú thỏ {nhảy tung tăng}, đôi tai dài {dựng đứng} lắng nghe.', 'Miêu tả cụ thể'],
    ['Con trâu đi.', 'Trâu {lững thững} bước, đuôi {phe phẩy} đuổi ruồi.', 'Từ gợi hình'],
    ['Con ong bay.', 'Ong {vo ve} bay từ bông hoa này sang bông hoa khác, {cần mẫn như người thợ}.', 'So sánh'],
    ['Con voi to.', 'Chú voi {to lừng lững}, chiếc vòi dài {như cái vòi rồng}.', 'So sánh']]);
  addP(3, [
    ['Cái bàn học.', 'Chiếc bàn học {nhẵn bóng}, in {vân gỗ nâu sẫm}, sách vở {ngăn nắp}.', 'Miêu tả cụ thể'],
    ['Cái đèn sáng.', 'Ngọn đèn bàn {tỏa ánh sáng vàng ấm}, {soi rõ} từng trang sách.', 'Giác quan'],
    ['Cái áo mới.', 'Chiếc áo mới {thơm mùi vải}, màu {xanh tươi}, mặc vào {vừa vặn}.', 'Giác quan'],
    ['Quả bóng tròn.', 'Quả bóng {tròn xoe}, nảy {tưng tưng} {như chú thỏ con}.', 'So sánh']]);
  addP(4, [
    ['Em lo lắng.', 'Em {bồn chồn}, đi đi lại lại, tay {vặn vẹo} vạt áo.', 'Cảm xúc'],
    ['Em ngạc nhiên.', 'Em {tròn mắt}, {há hốc miệng} vì không tin nổi.', 'Cảm xúc'],
    ['Em tức giận.', 'Em {giậm chân}, mặt {đỏ bừng}, {nắm chặt tay}.', 'Cảm xúc'],
    ['Em nhớ bạn.', 'Em {nhớ bạn da diết}, cứ {ngóng} ra cửa sổ mong đến ngày gặp lại.', 'Cảm xúc']]);
  addP(5, [
    ['Em bơi.', 'Em {sải tay} bơi, nước {bắn tung tóe} quanh người.', 'Từ gợi hình'],
    ['Em đọc sách.', 'Em {say sưa} đọc, ngón tay {lật khẽ} từng trang sách.', 'Miêu tả cụ thể'],
    ['Các bạn nhảy dây.', 'Sợi dây {vun vút} quay, các bạn nhảy {nhịp nhàng}, tiếng cười {giòn tan}.', 'Âm thanh'],
    ['Em vẽ tranh.', 'Em {nghiêng đầu}, từng nét bút {lướt nhẹ}, bức tranh dần {hiện lên} rực rỡ.', 'Miêu tả cụ thể']]);
  addP(6, [
    ['Có tiếng gió.', 'Gió {rì rào} trong tán lá, {như ai đang thì thầm}.', 'Âm thanh'],
    ['Có tiếng ve.', 'Tiếng ve {inh ỏi} vang lên, {báo hiệu} mùa hè đến.', 'Âm thanh'],
    ['Mùi bánh.', 'Mùi bánh mới nướng {thơm phức}, {làm bụng em réo lên}.', 'Mùi hương'],
    ['Mùi đất sau mưa.', 'Mùi đất sau mưa {ngai ngái}, {dễ chịu} lạ thường.', 'Mùi hương']]);
  addP(7, [
    ['Bà kể chuyện.', 'Bà kể chuyện bằng {giọng chậm rãi, ấm áp}, em nghe {say sưa}.', 'Cảm giác'],
    ['Mẹ nấu cơm.', 'Mẹ {tất bật} trong bếp, hương thơm {lan khắp nhà}.', 'Giác quan'],
    ['Bố đưa em đi học.', 'Bố {chở em trên chiếc xe đạp cũ}, {bàn tay to ấm} giữ chặt tay em.', 'Miêu tả cụ thể'],
    ['Chị chăm em.', 'Chị {dịu dàng} chải tóc cho em, tiếng cười {vang cả phòng}.', 'Miêu tả cụ thể']]);
  newT('🏫 Trường lớp', [
    ['Lớp học đông.', 'Lớp học {rộn ràng}, tiếng các bạn {ríu ran như bầy chim}.', 'So sánh'],
    ['Cô giáo vào lớp.', 'Cô bước vào lớp, {nở nụ cười hiền}, cả lớp {đứng dậy} chào cô.', 'Miêu tả cụ thể'],
    ['Giờ ra chơi.', 'Tiếng trống {vang lên}, các bạn {ùa ra sân} {như đàn ong vỡ tổ}.', 'So sánh'],
    ['Sân trường rộng.', 'Sân trường {rộng thênh thang}, hàng phượng đứng {như những người lính canh}.', 'So sánh'],
    ['Thư viện yên tĩnh.', 'Thư viện {yên ắng}, chỉ nghe {tiếng lật sách sột soạt}.', 'Âm thanh'],
    ['Em làm bài kiểm tra.', 'Lớp học {im phăng phắc}, em {chăm chú} viết, tim {đập thình thịch}.', 'Cảm xúc'],
    ['Bạn giúp em.', 'Bạn {nhẹ nhàng} cho em mượn bút, ánh mắt {thân thiện}.', 'Cảm xúc'],
    ['Cả lớp vỗ tay.', 'Tiếng vỗ tay {giòn giã} vang lên, {rộn ràng cả lớp}.', 'Âm thanh']]);
  newT('🏞️ Cảnh quê hương', [
    ['Cánh đồng lúa.', 'Cánh đồng lúa {vàng óng}, gió thổi {gợn sóng như biển vàng}.', 'So sánh'],
    ['Dòng sông.', 'Dòng sông {hiền hòa}, nước {trong xanh} uốn quanh làng {như dải lụa}.', 'So sánh'],
    ['Con đường làng.', 'Con đường làng {nhỏ hẹp}, hai bên rặng tre xanh {cúi đầu} chào khách.', 'Nhân hóa'],
    ['Buổi chiều quê.', 'Buổi chiều, khói bếp {lãng đãng} bay lên, đàn trâu {thong thả} về làng.', 'Từ gợi hình'],
    ['Núi đồi.', 'Dãy núi {trùng điệp}, đỉnh núi {ẩn hiện trong mây}.', 'Từ gợi hình'],
    ['Biển.', 'Biển {xanh thẳm}, sóng {vỗ rì rào} vào bờ cát {trắng mịn}.', 'Âm thanh'],
    ['Chợ quê.', 'Chợ quê {tấp nập}, tiếng mời chào {râm ran}, hàng hóa {đủ sắc màu}.', 'Âm thanh'],
    ['Vườn nhà.', 'Vườn nhà {xanh mát}, bưởi chín {vàng ươm} lấp ló sau tán lá.', 'Từ gợi hình']]);
  newT('🌙 Đêm và ngày', [
    ['Trăng sáng.', 'Vầng trăng {tròn vành vạnh}, {sáng như chiếc đĩa bạc} treo trên trời.', 'So sánh'],
    ['Sao đêm.', 'Bầu trời đêm {lấp lánh} sao, {như ai rắc kim cương}.', 'So sánh'],
    ['Bình minh.', 'Bình minh {ló dạng}, chân trời {ửng hồng}, gà gáy {râm ran}.', 'Từ gợi hình'],
    ['Hoàng hôn.', 'Hoàng hôn {nhuộm đỏ} chân trời, mặt trời {từ từ chìm xuống} {như quả cầu lửa}.', 'So sánh'],
    ['Đêm yên tĩnh.', 'Đêm {tĩnh lặng}, chỉ còn {tiếng dế kêu rả rích}.', 'Âm thanh'],
    ['Buổi trưa.', 'Buổi trưa {nắng gắt}, cả xóm {chìm trong giấc ngủ}.', 'Từ gợi hình'],
    ['Sáng sớm.', 'Sáng sớm, sương {giăng mờ} khắp lối, không khí {trong lành, mát lạnh}.', 'Giác quan'],
    ['Trời mưa đêm.', 'Mưa đêm {rả rích}, {nhẹ nhàng ru em vào giấc ngủ}.', 'Nhân hóa']]);
  newT('🍜 Đồ ăn, thức uống', [
    ['Bát phở nóng.', 'Bát phở {nghi ngút khói}, nước dùng {ngọt thanh}, {thơm lừng}.', 'Giác quan'],
    ['Quả dưa hấu.', 'Quả dưa hấu vỏ {xanh sẫm}, ruột {đỏ au}, ngọt {mát lịm}.', 'Giác quan'],
    ['Bánh sinh nhật.', 'Chiếc bánh {thơm phức}, kem {trắng mịn} điểm vài quả dâu {đỏ thắm}.', 'Miêu tả cụ thể'],
    ['Ly sữa.', 'Ly sữa {trắng ngần}, {ấm nóng}, uống vào thấy {ngọt dịu}.', 'Giác quan'],
    ['Quả xoài.', 'Quả xoài {vàng ươm}, thịt {mềm, ngọt lịm}, {thơm nức}.', 'Giác quan'],
    ['Món canh.', 'Bát canh {nóng hổi}, vị {chua chua, ngọt ngọt}, khói bay {nghi ngút}.', 'Giác quan'],
    ['Kem mát.', 'Que kem {mát lạnh}, {tan dần trong miệng}, vị {ngọt dịu}.', 'Giác quan'],
    ['Bữa cơm gia đình.', 'Cả nhà {quây quần} bên mâm cơm, tiếng nói cười {rộn ràng}.', 'Cảm xúc']]);
  newT('🧒 Bạn bè, bản thân', [
    ['Bạn em cao.', 'Bạn em {cao lênh khênh}, dáng {thon thả} {như cây tre non}.', 'So sánh'],
    ['Bạn em hay cười.', 'Bạn có {nụ cười tươi}, đôi mắt {cong cong như vầng trăng khuyết}.', 'So sánh'],
    ['Bạn em đáng yêu.', 'Bạn có đôi má {bầu bĩnh}, {hồng hào như quả đào}.', 'So sánh'],
    ['Bạn em học giỏi.', 'Bạn {chăm chỉ}, giờ học nào cũng {giơ tay phát biểu}.', 'Miêu tả cụ thể'],
    ['Tóc bạn dài.', 'Tóc bạn {đen nhánh}, dài xõa vai, {mượt như suối}.', 'So sánh'],
    ['Em thấp bé.', 'Em {nhỏ nhắn}, đứng giữa các bạn {như chú chim non}.', 'So sánh'],
    ['Bạn hay giúp đỡ.', 'Bạn luôn {sẵn lòng} giúp đỡ mọi người, tấm lòng {ấm áp}.', 'Cảm xúc'],
    ['Bạn thân.', 'Hai đứa em {quấn quýt} bên nhau, {chia nhau} từng cái kẹo.', 'Miêu tả cụ thể']]);
  newT('🎉 Lễ hội, ngày vui', [
    ['Tết đến.', 'Tết đến, nhà nhà {rộn ràng}, hoa đào {nở thắm} khắp phố.', 'Từ gợi hình'],
    ['Trung thu.', 'Đêm Trung thu, lồng đèn {lung linh}, tiếng trống {rộn rã}.', 'Âm thanh'],
    ['Sinh nhật.', 'Tiếng hát chúc mừng {vang lên}, ánh nến {lung linh} trên bánh.', 'Âm thanh'],
    ['Lễ chào cờ.', 'Sân trường {rực rỡ cờ hoa}, các bạn {hớn hở} trong bộ đồng phục mới.', 'Từ gợi hình'],
    ['Văn nghệ.', 'Tiếng đàn {ngân vang}, các bạn múa hát {say sưa}, khán giả {vỗ tay nồng nhiệt}.', 'Âm thanh'],
    ['Đi dã ngoại.', 'Xe lăn bánh, cả lớp {hát vang}, ai cũng {háo hức}.', 'Cảm xúc'],
    ['Ngày 8 tháng 3.', 'Em tặng mẹ {bông hoa tự làm}, mẹ {cười rạng rỡ}, {ôm em thật chặt}.', 'Cảm xúc'],
    ['Ngày khai trường.', 'Tiếng trống khai trường {vang lên}, em {bước vào lớp mới}, tim {đập rộn ràng}.', 'Cảm xúc']]);
  newT('🚗 Phố phường, xe cộ', [
    ['Xe chạy nhanh.', 'Xe {lao vút} trên đường, {để lại tiếng gầm rú}.', 'Âm thanh'],
    ['Phố đông người.', 'Phố {đông đúc}, xe cộ {nườm nượp}, tiếng còi {inh ỏi}.', 'Âm thanh'],
    ['Đèn giao thông.', 'Đèn đỏ {bật sáng}, dòng xe {dừng lại} ngay ngắn.', 'Miêu tả cụ thể'],
    ['Tàu hỏa.', 'Tàu hỏa {ì ạch} vào ga, tiếng còi {hú dài} vang xa.', 'Âm thanh'],
    ['Xe buýt.', 'Xe buýt {đỗ lại}, hành khách lên xuống {tấp nập}.', 'Miêu tả cụ thể'],
    ['Con phố nhỏ.', 'Phố nhỏ {yên bình}, mùi bánh mì thơm {bay ra} từ quán đầu ngõ.', 'Mùi hương'],
    ['Cầu vượt.', 'Chiếc cầu {bắc ngang} con sông, xe qua lại {nối đuôi nhau}.', 'Từ gợi hình'],
    ['Chiều tan học.', 'Tan học, cổng trường {chật kín} phụ huynh, tiếng gọi nhau {ồn ã}.', 'Âm thanh']]);
  newT('🦋 Côn trùng, chim chóc', [
    ['Con bướm.', 'Bướm có đôi cánh {rực rỡ}, {chập chờn} bay lượn {như nàng tiên}.', 'So sánh'],
    ['Con kiến.', 'Đàn kiến {nối đuôi nhau} thành hàng dài, mỗi con {cõng} một hạt gạo.', 'Miêu tả cụ thể'],
    ['Con chim sẻ.', 'Chim sẻ {nhỏ xíu}, {nhảy tanh tách} trên sân, {mổ từng hạt thóc}.', 'Từ gợi hình'],
    ['Con bồ câu.', 'Bồ câu {trắng muốt}, {vỗ cánh} bay lên {nhẹ như áng mây}.', 'So sánh'],
    ['Con chuồn chuồn.', 'Chuồn chuồn đậu trên cành, đôi cánh {mỏng như tờ giấy}.', 'So sánh'],
    ['Con cò.', 'Con cò {trắng muốt}, đứng {lặng lẽ} giữa ruộng.', 'Từ gợi hình'],
    ['Con dế.', 'Dế {rả rích} gáy trong bụi cỏ, tiếng kêu {ngân dài} suốt đêm.', 'Âm thanh'],
    ['Con châu chấu.', 'Châu chấu {nhảy vọt} qua bờ cỏ, đôi chân {khỏe như lò xo}.', 'So sánh']]);
  newT('🏠 Ngôi nhà, căn phòng', [
    ['Nhà em nhỏ.', 'Nhà em {nhỏ xinh}, mái ngói {đỏ tươi}, {ấm áp} tiếng cười.', 'Miêu tả cụ thể'],
    ['Phòng học của em.', 'Phòng em {gọn gàng}, bàn học kê cạnh cửa sổ, nắng {chiếu vào} sáng bừng.', 'Miêu tả cụ thể'],
    ['Cái bếp.', 'Gian bếp {thơm lừng}, nồi canh {sôi lục bục}, khói {bay lên} nghi ngút.', 'Âm thanh'],
    ['Sân nhà.', 'Sân nhà {rộng rãi}, giàn hoa giấy {rủ xuống} {như thác hồng}.', 'So sánh'],
    ['Cửa sổ.', 'Cửa sổ {mở toang}, gió {ùa vào} mang theo {hương hoa}.', 'Nhân hóa'],
    ['Chiếc giường.', 'Chiếc giường {êm ái}, chăn {thơm mùi nắng}, em ngủ {say} lúc nào không hay.', 'Giác quan'],
    ['Mái nhà.', 'Mưa rơi {lộp độp} trên mái ngói, nghe {như ai gõ nhịp}.', 'So sánh'],
    ['Cổng nhà.', 'Cổng nhà {hé mở}, tiếng mèo {meo meo} {chào đón em}.', 'Nhân hóa']]);
  newT('🔥 Hành động nhỏ', [
    ['Em cười.', 'Em {cười toe toét}, {lộ hàm răng trắng đều}.', 'Từ gợi hình'],
    ['Em khóc.', 'Nước mắt em {lăn dài} trên má, tiếng nấc {nghẹn ngào}.', 'Cảm xúc'],
    ['Em nói.', 'Em nói {nhỏ nhẹ}, giọng {trong trẻo} {như tiếng chim hót}.', 'So sánh'],
    ['Em viết.', 'Em {nắn nót} viết từng chữ, nét chữ {tròn trịa, đều đặn}.', 'Miêu tả cụ thể'],
    ['Em ngủ.', 'Em ngủ {say sưa}, hơi thở {đều đều} {như tiếng sóng}.', 'So sánh'],
    ['Em nhìn.', 'Em {chăm chú} nhìn, đôi mắt {không rời} khỏi bức tranh.', 'Miêu tả cụ thể'],
    ['Em bước.', 'Em {rón rén} bước, {sợ đánh thức} em bé đang ngủ.', 'Từ gợi hình'],
    ['Em chờ.', 'Em {đứng chờ} ở cổng, mắt {dõi theo} từng bóng người qua lại.', 'Miêu tả cụ thể']]);
  newT('💧 Nước, gió, lửa', [
    ['Nước chảy.', 'Nước {róc rách} chảy qua khe đá, {trong vắt} nhìn thấy đáy.', 'Âm thanh'],
    ['Sóng biển.', 'Sóng {cuộn lên}, {vỗ bờ} rì rầm, để lại bọt {trắng xóa}.', 'Âm thanh'],
    ['Lửa cháy.', 'Ngọn lửa {bập bùng}, {tỏa hơi ấm} khắp gian bếp.', 'Giác quan'],
    ['Bão tới.', 'Gió {gào thét}, cây cối {nghiêng ngả}, trời {tối sầm}.', 'Từ gợi hình'],
    ['Giếng nước.', 'Giếng nước {trong mát}, múc lên {lạnh buốt} cả tay.', 'Giác quan'],
    ['Mưa rào.', 'Mưa rào {bất chợt} đổ xuống, hạt mưa {trắng xóa} cả mặt đường.', 'Từ gợi hình'],
    ['Giọt sương.', 'Giọt sương {long lanh} trên lá, {như hạt ngọc} nhỏ.', 'So sánh'],
    ['Ánh nắng.', 'Nắng {len qua kẽ lá}, {rắc vàng} xuống mặt đất.', 'Nhân hóa']]);
  newT('❤️ Tình cảm, biết ơn', [
    ['Em yêu mẹ.', 'Em yêu mẹ nhiều lắm, vòng tay mẹ {ấm như chiếc chăn}.', 'So sánh'],
    ['Em biết ơn cô giáo.', 'Em {luôn ghi nhớ} công ơn cô, cô {như ngọn đèn} soi đường cho em.', 'So sánh'],
    ['Em thương em bé.', 'Em bé {bụ bẫm} cười toe, em {thương em} lắm.', 'Cảm xúc'],
    ['Em xin lỗi.', 'Em {cúi đầu}, nói lời xin lỗi {nhỏ nhẹ}, lòng {nhẹ nhõm} hẳn.', 'Cảm xúc'],
    ['Em cảm ơn.', 'Em {mỉm cười}, nói lời cảm ơn {chân thành}.', 'Cảm xúc'],
    ['Em nhớ ông bà.', 'Em {nhớ ông bà}, nhớ mái nhà {thơm mùi rơm} ngày nào.', 'Cảm xúc'],
    ['Em tự hào về trường.', 'Em {tự hào} khi mặc chiếc áo có huy hiệu, lòng {rạo rực}.', 'Cảm xúc'],
    ['Em quý bạn.', 'Em {quý bạn} lắm, bạn luôn {chia sẻ} niềm vui với em.', 'Cảm xúc']]);

  /* Thêm nhóm từ vào Kho từ */
  [
    { t: 'Thay từ “nói”', w: [['thì thầm', 'Em thì thầm vào tai bạn.'], ['hồ hởi', 'Bạn hồ hởi kể chuyện.'], ['lí nhí', 'Em lí nhí nói lời xin lỗi.'], ['tíu tít', 'Các bạn tíu tít trò chuyện.'], ['rổn rảng', 'Bạn nói rổn rảng cả lớp nghe.']] },
    { t: 'Thay từ “cười”', w: [['mỉm cười', 'Mẹ mỉm cười nhìn em.'], ['cười toe toét', 'Bé cười toe toét.'], ['cười khúc khích', 'Hai bạn cười khúc khích.'], ['cười rạng rỡ', 'Cô giáo cười rạng rỡ.'], ['cười giòn tan', 'Tiếng cười giòn tan vang lên.']] },
    { t: 'Thay từ “nhanh”, “chậm”', w: [['nhanh như chớp', 'Mèo chạy nhanh như chớp.'], ['thoăn thoắt', 'Bà đan len thoăn thoắt.'], ['chầm chậm', 'Xe chầm chậm lăn bánh.'], ['thong thả', 'Ông thong thả uống trà.'], ['khoan thai', 'Cô bước đi khoan thai.']] },
    { t: 'Thay từ “sáng”, “tối”', w: [['sáng rực', 'Căn phòng sáng rực đèn.'], ['sáng trong', 'Bầu trời sáng trong.'], ['mờ ảo', 'Sương mù mờ ảo.'], ['tối om', 'Hang động tối om.'], ['leo lét', 'Ngọn đèn leo lét.']] },
    { t: 'Thay từ “nhiều”', w: [['la liệt', 'Sách vở để la liệt.'], ['chi chít', 'Sao trời chi chít.'], ['đông đúc', 'Phố xá đông đúc.'], ['nườm nượp', 'Người qua lại nườm nượp.'], ['muôn vàn', 'Muôn vàn vì sao lấp lánh.']] },
    { t: 'Thay từ “thơm”, “ngon”', w: [['thơm phức', 'Bánh mì thơm phức.'], ['ngào ngạt', 'Hoa sữa thơm ngào ngạt.'], ['ngon lành', 'Em ăn ngon lành.'], ['ngọt lịm', 'Quả xoài ngọt lịm.'], ['béo ngậy', 'Miếng bơ béo ngậy.']] },
    { t: 'Thay từ “ngạc nhiên”, “sợ”', w: [['bỡ ngỡ', 'Em bỡ ngỡ ngày đầu đi học.'], ['sửng sốt', 'Em sửng sốt trước món quà.'], ['run rẩy', 'Chú mèo run rẩy vì lạnh.'], ['hốt hoảng', 'Bạn hốt hoảng chạy ra.'], ['thấp thỏm', 'Em thấp thỏm chờ kết quả.']] },
    { t: 'Thay từ “chăm chỉ”, “giỏi”', w: [['cần mẫn', 'Ong cần mẫn hút mật.'], ['siêng năng', 'Bạn siêng năng học bài.'], ['tỉ mỉ', 'Em tỉ mỉ cắt từng chi tiết.'], ['xuất sắc', 'Bạn làm bài xuất sắc.'], ['nhanh nhẹn', 'Bạn nhanh nhẹn giúp cô.']] }
  ].forEach(function (g) { V.VOCAB.push(g); });

  /* Trong dữ liệu cặp câu, {…} đánh dấu chỗ được nâng cấp; đổi thành {hl|…} để hiển thị tô vàng */
  V.PAIRS.forEach(function (g) { g.p.forEach(function (x) { x[1] = x[1].replace(/\{([^|}]+)\}/g, '{hl|$1}'); }); });

  /* ---------- Mẹo viết ---------- */
  V.TIPS = [
    { i: '👀', t: 'Đừng chỉ nói “đẹp”, hãy cho người đọc thấy đẹp', bad: 'Bông hoa rất đẹp.', good: 'Bông hoa nở đỏ thắm, từng cánh mỏng như lụa, thơm nhẹ cả góc sân.', why: 'Hỏi mình: nó đẹp ở chỗ nào? Màu gì? Hình dáng ra sao? Mùi thế nào?' },
    { i: '🖐️', t: 'Dùng cả năm giác quan', bad: 'Buổi sáng ở sân trường rất vui.', good: 'Tiếng trống vang rộn ràng, gió mát rượi, hương hoa sữa thoang thoảng, các bạn cười nói râm ran.', why: 'Mắt thấy, tai nghe, mũi ngửi, tay chạm, lưỡi nếm. Mỗi bài chọn ít nhất hai hoặc ba giác quan.' },
    { i: '🔗', t: 'So sánh: A như B', bad: 'Mái tóc bạn Lan đen và mượt.', good: 'Mái tóc bạn Lan đen nhánh, mượt như dòng suối.', why: 'Chọn B là thứ em đã nhìn thấy thật, giống A ở một điểm rõ ràng.' },
    { i: '🪄', t: 'Nhân hóa: cho đồ vật biết làm như người', bad: 'Gió thổi, lá cây rung.', good: 'Gió nhẹ nhàng vuốt ve, lá cây đung đưa chào buổi sáng.', why: 'Cho cây, gió, mặt trời những việc người làm: chào, ôm, cười, thì thầm.' },
    { i: '🔁', t: 'Tránh lặp từ, lặp cách bắt đầu câu', bad: 'Em thấy cây. Em thấy hoa. Em thấy chim. Em thấy bướm.', good: 'Trong vườn, cây xanh um, hoa đua nở. Chim hót trên cành, bướm lượn quanh những đóa hoa.', why: 'Mỗi câu đổi cách bắt đầu: bằng nơi chốn, thời gian, hoặc chính sự vật.' },
    { i: '📏', t: 'Câu ngắn xen câu dài', bad: 'Con mèo nhà em nó có cái lông rất là mượt mà nó hay ngủ ở ngoài sân mà nó còn hay bắt chuột nữa.', good: 'Mướp có bộ lông mượt. Nó thích nằm ngủ ngoài sân, thỉnh thoảng lại rình bắt chuột.', why: 'Một câu chỉ nên nói một ý chính. Quá dài thì chia nhỏ.' },
    { i: '🧱', t: 'Bài văn có ba ngăn: Mở, Thân, Kết', bad: 'Viết một mạch không xuống dòng.', good: 'Mở bài giới thiệu. Thân bài tả hoặc kể chi tiết. Kết bài nói tình cảm, lời hứa.', why: 'Xuống dòng mỗi ngăn. Thân bài chiếm phần nhiều nhất.' },
    { i: '🔊', t: 'Viết xong, đọc to lên', bad: 'Đọc thấy vấp, thấy dài thòng.', good: 'Chỗ nào vấp thì sửa: cắt câu ngắn lại, đổi từ cho mượt.', why: 'Tai giúp mắt phát hiện chỗ lủng củng.' }
  ];
  V.tipText = function (t) { return t.t + '. Chưa hay: ' + t.bad + ' Hay hơn: ' + t.good; };

  /* ---------- 6 đề: sơ đồ + bài mẫu ---------- */
  V.STARTERS = {
    mo: ['Trong…, em có…', 'Nhà em có…', 'Em rất thích…', 'Hôm ấy, em…'],
    than: ['Đầu tiên,', 'Đặc biệt,', 'Nhìn kỹ, em thấy…', 'Điều em thích nhất là…', 'Mỗi khi…,', 'Sau đó,'],
    ket: ['Em rất yêu…', 'Em hứa sẽ…', 'Nhờ có…, em…', 'Em mong…']
  };
  V.TOPICS = [
    { id: 'cap', e: '🎒', t: 'Tả chiếc cặp sách', kind: 'Tả đồ vật', lab: ['Mở bài', 'Thân bài', 'Kết bài'],
      br: [
        { n: 'Giới thiệu', e: '👋', r: 'mo', q: ['Em định tả đồ vật gì?', 'Ai tặng em, hoặc em có từ khi nào?'], w: ['chiếc cặp xanh', 'bạn đồng hành', 'mẹ mua tặng', 'đầu năm học'] },
        { n: 'Hình dáng, màu', e: '🔷', r: 'than', q: ['Cặp có hình gì? To hay nhỏ?', 'Màu gì? Có hình vẽ nào?'], w: ['hình chữ nhật', 'xanh da trời', 'in hình gấu', 'vuông vức'] },
        { n: 'Chất liệu', e: '🧵', r: 'than', q: ['Sờ vào thấy thế nào?', 'Làm bằng gì?'], w: ['mềm mại', 'chắc chắn', 'bóng loáng', 'vải dù'] },
        { n: 'Bộ phận', e: '🔧', r: 'than', q: ['Quai đeo trông ra sao?', 'Khóa kéo kêu thế nào?'], w: ['hai quai', 'khóa kéo', 'túi bên', 'nắp cặp'] },
        { n: 'Công dụng', e: '📚', r: 'than', q: ['Cặp đựng những gì?', 'Em dùng cặp khi nào?'], w: ['đựng sách vở', 'hộp bút', 'chai nước', 'đi học mỗi sáng'] },
        { n: 'Tình cảm', e: '❤️', r: 'ket', q: ['Em giữ gìn cặp thế nào?', 'Em nghĩ gì về cặp?'], w: ['yêu quý', 'giữ gìn', 'bạn thân', 'thật lâu'] }],
      s: {
        mo: ['0|Trong góc học tập của em, có một người bạn luôn đi cùng em mỗi sáng.', '0|Đó là chiếc cặp sách màu xanh da trời.'],
        than: ['1|Chiếc cặp hình chữ nhật, to bằng cái khay bánh.', '1|{ss|Màu xanh của nó như bầu trời mùa thu}, trên nắp còn in hình chú gấu nâu tròn xoe.', '3|Hai chiếc quai đeo mềm mại, {nh|ôm lấy đôi vai em} mỗi khi đến trường.', '3|{gq|Mỗi lần kéo khóa, tiếng “rẹt” vang lên thật vui tai.}', '4|Bên trong có ba ngăn: ngăn lớn đựng sách vở, ngăn nhỏ đựng hộp bút, ngăn ngoài đựng chai nước.'],
        ket: ['5|Em rất yêu quý chiếc cặp.', '5|Em hứa sẽ giữ gìn để nó {nh|đồng hành cùng em} thật lâu.'] } },
    { id: 'meo', e: '🐱', t: 'Tả con mèo nhà em', kind: 'Tả con vật', lab: ['Mở bài', 'Thân bài', 'Kết bài'],
      br: [
        { n: 'Giới thiệu', e: '👋', r: 'mo', q: ['Em tả con vật nào? Tên là gì?', 'Nó ở đâu, em nuôi từ khi nào?'], w: ['chú mèo tên Mướp', 'nhà em nuôi', 'bạn nhỏ', 'cả nhà yêu'] },
        { n: 'Bộ lông', e: '🧶', r: 'than', q: ['Lông màu gì? Sờ vào thế nào?', 'Có đốm hay vằn không?'], w: ['vàng óng', 'mượt như nhung', 'trắng muốt', 'vằn vện'] },
        { n: 'Mắt, tai, ria', e: '👀', r: 'than', q: ['Đôi mắt to hay nhỏ? Ban đêm thế nào?', 'Tai và bộ ria trông ra sao?'], w: ['tròn xoe', 'sáng long lanh', 'tai dựng đứng', 'ria vểnh'] },
        { n: 'Dáng đi, hoạt động', e: '🐾', r: 'than', q: ['Khi đi, mèo bước thế nào?', 'Mèo thích làm gì cả ngày?'], w: ['rón rén', 'nhẹ nhàng', 'nhảy vọt', 'cuộn tròn'] },
        { n: 'Tiếng kêu', e: '🔊', r: 'than', q: ['Mèo kêu thế nào khi đói, khi vui?'], w: ['meo meo', 'gừ gừ', 'kêu khe khẽ', 'đòi ăn'] },
        { n: 'Tình cảm', e: '❤️', r: 'ket', q: ['Em chăm sóc mèo ra sao?', 'Em thấy mèo thế nào?'], w: ['thân thiết', 'chăm sóc', 'bạn nhỏ', 'cho ăn'] }],
      s: {
        mo: ['0|Nhà em nuôi một chú mèo tên là Mướp.', '0|Mướp là người bạn nhỏ của cả nhà.'],
        than: ['1|Bộ lông Mướp vàng óng, {ss|mượt như nhung}.', '2|Đôi mắt tròn xoe {ss|sáng như hai viên bi ve}, ban đêm lấp lánh.', '2|Hai tai nhỏ dựng đứng, lắng nghe từng tiếng động.', '2|Bộ ria trắng {nh|vểnh lên như đang mỉm cười}.', '3|Khi đi, Mướp {gq|bước nhẹ không một tiếng động}.', '4|Lúc đói, nó {nh|kêu “meo meo” đòi em cho ăn}; lúc no, nó cuộn tròn và kêu “gừ gừ” rất dễ thương.'],
        ket: ['5|Em rất yêu Mướp.', '5|Em sẽ chăm sóc Mướp thật tốt.'] } },
    { id: 'phuong', e: '🌳', t: 'Tả cây phượng ở sân trường', kind: 'Tả cây cối', lab: ['Mở bài', 'Thân bài', 'Kết bài'],
      br: [
        { n: 'Giới thiệu', e: '👋', r: 'mo', q: ['Cây ở đâu?', 'Em thấy cây khi nào?'], w: ['giữa sân trường', 'cây phượng già', 'mỗi giờ ra chơi', 'từ năm lớp một'] },
        { n: 'Thân, rễ', e: '🪵', r: 'than', q: ['Thân cây to cỡ nào? Vỏ ra sao?', 'Rễ có nổi lên mặt đất không?'], w: ['xù xì', 'hai bạn ôm', 'nâu xám', 'rễ ngoằn ngoèo'] },
        { n: 'Tán lá', e: '🍃', r: 'than', q: ['Tán lá rộng hay hẹp?', 'Lá hình dạng thế nào?'], w: ['xòe rộng', 'xanh um', 'lá nhỏ xíu', 'che mát'] },
        { n: 'Hoa, quả', e: '🌺', r: 'than', q: ['Hoa màu gì? Nở khi nào?', 'Hoa rụng trông thế nào?'], w: ['đỏ rực', 'nở rộ', 'rơi lả tả', 'cánh mỏng'] },
        { n: 'Theo mùa', e: '🗓️', r: 'than', q: ['Mùa nào cây đẹp nhất?', 'Tiếng gì vang lên khi hè đến?'], w: ['mùa hè', 'tiếng ve', 'báo hiệu', 'thay lá'] },
        { n: 'Tình cảm', e: '❤️', r: 'ket', q: ['Cây giúp gì cho em và các bạn?', 'Em làm gì để bảo vệ cây?'], w: ['bóng mát', 'giữ gìn', 'không bẻ cành', 'kỷ niệm'] }],
      s: {
        mo: ['0|Giữa sân trường em có một cây phượng già.', '0|Cây đã chứng kiến bao thế hệ học trò lớn lên.'],
        than: ['1|Thân cây to, hai bạn ôm mới hết, vỏ xù xì màu nâu xám.', '2|{ss|Tán lá xòe rộng như chiếc ô khổng lồ}, che mát cả một góc sân.', '2|Lá phượng nhỏ xíu, xếp đều {ss|như những chiếc lông chim}.', '3|Đến tháng năm, hoa nở đỏ rực, {ss|cả cây như đang bừng cháy}.', '3|{gq|Gió thổi qua, cánh hoa rơi lả tả như cơn mưa đỏ.}', '4|Tiếng ve {nh|hòa ca trên cành}, báo hiệu mùa hè đã về.'],
        ket: ['5|Em rất yêu cây phượng.', '5|Em sẽ giữ gìn, không bẻ cành hái hoa.'] } },
    { id: 'sang', e: '🌅', t: 'Tả buổi sáng ở sân trường', kind: 'Tả cảnh', lab: ['Mở bài', 'Thân bài', 'Kết bài'],
      br: [
        { n: 'Giới thiệu', e: '👋', r: 'mo', q: ['Em tả cảnh nào, vào lúc nào?', 'Em thích cảnh đó không?'], w: ['buổi sáng', 'sân trường', 'đến sớm', 'rộn ràng'] },
        { n: 'Bầu trời, nắng', e: '☀️', r: 'than', q: ['Mặt trời lên chưa? Nắng màu gì?', 'Bầu trời thế nào?'], w: ['nắng vàng', 'ló lên', 'trong xanh', 'ửng hồng'] },
        { n: 'Cảnh vật', e: '🌳', r: 'than', q: ['Cây cối, sân trường, cột cờ ra sao?', 'Có sương đọng trên lá không?'], w: ['sương long lanh', 'hàng cây', 'cột cờ', 'sân rộng'] },
        { n: 'Âm thanh', e: '🔔', r: 'than', q: ['Em nghe thấy tiếng gì?'], w: ['tiếng trống', 'rộn ràng', 'ríu rít', 'râm ran'] },
        { n: 'Con người', e: '🧒', r: 'than', q: ['Các bạn, thầy cô, bác bảo vệ làm gì?'], w: ['tung tăng', 'chào cờ', 'đọc sách', 'cười nói'] },
        { n: 'Cảm xúc', e: '😊', r: 'ket', q: ['Em thấy thế nào khi đứng ở đó?'], w: ['vui vẻ', 'yêu trường', 'háo hức', 'ấm áp'] }],
      s: {
        mo: ['0|Em rất thích buổi sáng ở trường.', '0|Sân trường lúc ấy đẹp và rộn ràng lắm.'],
        than: ['1|Mặt trời vừa ló lên, {nh|rải nắng vàng xuống sân trường}.', '2|Những giọt sương đọng trên lá {ss|long lanh như hạt ngọc}.', '2|Hàng cây xanh {nh|đung đưa chào đón các bạn}.', '3|{gq|Tiếng cười nói, tiếng trống trường vang lên rộn ràng.}', '4|Các bạn nhỏ mặc đồng phục, tung tăng chạy nhảy.', '4|Bác bảo vệ đứng ở cổng, mỉm cười hiền hậu.'],
        ket: ['5|Buổi sáng ở trường thật vui.', '5|{cx|Em thấy yêu ngôi trường của mình hơn.}'] } },
    { id: 'nauan', e: '🍚', t: 'Kể việc em giúp mẹ nấu cơm', kind: 'Kể việc đã làm', lab: ['Mở bài', 'Thân bài', 'Kết bài'],
      br: [
        { n: 'Khi nào, ở đâu', e: '🕑', r: 'mo', q: ['Việc xảy ra lúc nào?', 'Ở đâu?'], w: ['chiều Chủ nhật', 'trong bếp', 'hôm qua', 'buổi tối'] },
        { n: 'Ai cùng làm', e: '👩', r: 'than', q: ['Em làm cùng ai?', 'Ai nhờ em?'], w: ['mẹ nhờ', 'cùng chị', 'một mình', 'bà ngoại'] },
        { n: 'Làm gì trước, sau', e: '🔢', r: 'than', q: ['Việc đầu tiên là gì?', 'Sau đó em làm gì?'], w: ['đầu tiên', 'sau đó', 'tiếp theo', 'cuối cùng'] },
        { n: 'Em nghĩ, em thấy', e: '💭', r: 'than', q: ['Em lo lắng hay vui?', 'Mẹ nói gì với em?'], w: ['hơi lo', 'tự hào', 'mỉm cười', 'khen'] },
        { n: 'Kết quả, bài học', e: '🌟', r: 'ket', q: ['Kết quả thế nào?', 'Em rút ra điều gì?'], w: ['cơm ngon', 'đỡ vất vả', 'biết ơn', 'lần sau'] }],
      s: {
        mo: ['0|Chủ nhật vừa rồi, em đã giúp mẹ nấu cơm chiều.', '0|Đó là một buổi chiều em nhớ mãi.'],
        than: ['1|Mẹ nhờ em nhặt rau muống.', '2|Em ngồi xuống, tỉ mỉ ngắt từng ngọn non, {nh|những cọng rau xanh mướt nằm gọn trong rổ}.', '2|Rồi em vo gạo, {gq|nghe tiếng nước chảy rì rào}.', '3|Em hơi lo vì sợ đổ nước, nhưng mẹ mỉm cười: “Con làm giỏi lắm!”.', '3|Lúc ấy, {cx|lòng em ấm áp và tự hào}.'],
        ket: ['4|Khi cả nhà ngồi vào mâm, ai cũng khen cơm ngon.', '4|Qua việc này, em biết làm việc nhà giúp mẹ đỡ vất vả.', '4|Em sẽ giúp mẹ nhiều hơn.'] } },
    { id: 'thu', e: '✉️', t: 'Viết thư cho một người bạn', kind: 'Viết thư', lab: ['Đầu thư', 'Nội dung', 'Cuối thư'],
      br: [
        { n: 'Lời chào', e: '👋', r: 'mo', q: ['Em viết ở đâu, ngày nào?', 'Chào bạn thế nào cho thân mật?'], w: ['thân mến', 'gửi bạn', 'cậu', 'mình'] },
        { n: 'Hỏi thăm', e: '🤗', r: 'than', q: ['Bạn khỏe không? Học hành thế nào?'], w: ['có khỏe không', 'dạo này', 'nhớ bạn', 'gia đình'] },
        { n: 'Kể tin của em', e: '📰', r: 'than', q: ['Gần đây em có chuyện gì vui?', 'Em học được gì?'], w: ['mình vừa', 'điều thú vị', 'cả lớp', 'kể cậu nghe'] },
        { n: 'Lời mời, hẹn', e: '🎈', r: 'than', q: ['Em muốn hẹn bạn điều gì?'], w: ['mong sớm gặp', 'hè này', 'mời cậu', 'hứa'] },
        { n: 'Lời chúc, ký tên', e: '💌', r: 'ket', q: ['Em chúc bạn điều gì?', 'Ký tên thế nào?'], w: ['chúc cậu', 'thân ái', 'bạn của cậu', 'tên em'] }],
      s: {
        mo: ['0|Hà Nội, ngày 10 tháng 3', '0|Lan thân mến,', '1|Đã lâu không gặp, mình nhớ cậu lắm! Cậu có khỏe không?'],
        than: ['2|Dạo này lớp mình đang tập văn nghệ cho ngày 8 tháng 3.', '2|Mình được hát bài “Bàn tay mẹ” và {cx|tim mình đập thình thịch vì hồi hộp}.', '2|{gq|Mỗi chiều, tiếng đàn và tiếng hát vang cả sân trường.}', '3|Mình mong hè này cậu ra thăm mình, chúng ta sẽ cùng đạp xe quanh hồ.'],
        ket: ['4|Chúc cậu luôn khỏe và học thật giỏi.', '4|Hẹn sớm gặp lại!', '4|Bạn của cậu,', '4|Hà'] } }
  ];

  /* ---------- Chọn câu hay hơn (a là câu hay) ---------- */
  V.QUIZ = [
    { a: 'Chiếc cặp màu xanh da trời của em trông như một mảnh trời nhỏ.', b: 'Cái cặp của em rất đẹp.', w: 'Câu hay cho người đọc thấy đẹp (màu, so sánh), không chỉ nói “đẹp”.' },
    { a: 'Bộ lông của chú mèo vàng óng, mượt như nhung.', b: 'Con mèo nhà em nó có cái lông, cái lông nó màu vàng, cái lông nó rất mượt.', w: 'Câu kia lặp “cái lông, nó” nhiều lần. Nói gọn một lần là đủ.' },
    { a: 'Trên đường đi học, em thấy hàng cây nở đầy hoa.', b: 'Em đi học. Em thấy cây. Em thấy hoa.', w: 'Gộp các câu ngắn rời rạc thành một câu có nơi chốn, mạch lạc hơn.' },
    { a: 'Cây phượng to, hai bạn ôm mới hết.', b: 'Cây phượng rất to và to.', w: 'Câu kia lặp từ “to”. Dùng ví dụ cụ thể để người đọc hình dung.' },
    { a: 'Mặt trời vừa ló lên, rải nắng vàng xuống sân.', b: 'Mặt trời lên và mặt trời chiếu nắng.', w: 'Tránh lặp “mặt trời”. Dùng nhân hóa: mặt trời “rải nắng”.' },
    { a: 'Em yêu mẹ vì mẹ luôn chăm sóc em từng bữa ăn, giấc ngủ.', b: 'Em rất yêu mẹ em vì mẹ em rất yêu em.', w: 'Nêu lý do cụ thể, không nói quay vòng.' },
    { a: 'Tiếng trống trường vang lên, giục giã các bạn vào lớp.', b: 'Tiếng trống vang lên rất là to.', w: 'Thêm chi tiết (giục giã vào lớp) thay cho “rất là to”.' },
    { a: 'Mình rất nhớ cậu. Mình mong sớm được gặp cậu.', b: 'Mình nhớ cậu mà mình nhớ cậu lắm mình nhớ.', w: 'Câu ngắn, rõ ý, có dấu chấm. Đừng viết một mạch.' }
  ];

  /* Danh sách mọi câu cần giọng đọc sẵn (dùng cho tools/gen-audio) */
  V.speakables = function () {
    var o = [], k, i, j;
    for (k in V.SAY) o.push(V.SAY[k]);
    o = o.concat(V.senseAsk());
    V.VOCAB.forEach(function (g) { g.w.forEach(function (x) { o.push(V.vocabText(x)); }); });
    V.PAIRS.forEach(function (g) { g.p.forEach(function (x) { o.push(x[0]); o.push(x[1]); }); });
    V.TIPS.forEach(function (t) { o.push(V.tipText(t)); });
    V.QUIZ.forEach(function (q) { o.push(q.a); });
    V.TOPICS.forEach(function (T) {
      o.push(T.t);
      T.br.forEach(function (b) { o.push(V.brText(b)); });
      ['mo', 'than', 'ket'].forEach(function (p) { T.s[p].forEach(function (s) { o.push(s); }); });
    });
    var seen = {}, out = [];
    o.forEach(function (s) { var n = V.nk(s); if (n && !seen[n]) { seen[n] = 1; out.push(V.plain(s).replace(/[“”]/g, '')); } });
    return out;
  };
  V.brText = function (b) { return 'Nhánh ' + b.n + '. Con tự hỏi: ' + b.q.join(' '); };
})(typeof window !== 'undefined' ? window : globalThis);
