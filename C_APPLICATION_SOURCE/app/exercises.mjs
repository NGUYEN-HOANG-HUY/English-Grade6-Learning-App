// Original Unit 1 practice. Keep answer keys and feedback on the server.
const bank = [
  ['true_false', 'Our lesson starts at eight. Ben gets here at 7:45. “Ben is late.” Nhập số của True hoặc False.',
    ['True', 'False'], '2', 'Ben đến sớm 15 phút nên câu nói sai.'],
  ['multi', 'Which things do you normally put in a pencil case? Chọn tất cả đáp án đúng, ngăn cách số bằng |.',
    ['Pencil', 'Desk', 'Eraser', 'Whiteboard'], '1|3', 'Bút chì và tẩy đều vừa hộp bút.'],
  ['fill', 'Linh ___ (go) to school by bus every morning. Nhập dạng đúng của động từ trong ngoặc.',
    [], 'goes', 'Linh là một người. Ở hiện tại đơn, go đổi thành goes.'],
  ['match', 'Nối lần lượt library, playground, classroom với nghĩa tương ứng. Nhập 3 số theo thứ tự, ngăn cách bằng |.',
    ['Sân chơi', 'Phòng học', 'Thư viện'], '3|1|2', 'Library là thư viện, playground là sân chơi và classroom là phòng học.'],
  ['order', 'Sắp xếp thành câu kể bắt đầu bằng We. Nhập 4 số theo thứ tự, ngăn cách bằng |.',
    ['on Mondays.', 'English', 'We', 'study'], '3|4|2|1', 'We study English on Mondays. Đặt chủ ngữ trước động từ, rồi đến môn học và thời gian.'],
  ['group', 'Phân nhóm lần lượt Maths, ruler, Art, pen. Nhập số nhóm cho từng từ, ngăn cách bằng |. Có thể lặp số.',
    ['Môn học', 'Đồ dùng học tập'], '1|2|1|2', 'Maths và Art là môn học. Ruler và pen là đồ dùng học tập.'],
  ['label', 'Sơ đồ lớp học: A là nơi giáo viên viết phấn, B là nơi em ngồi. Gắn nhãn A rồi B bằng hai số ngăn cách bằng |.',
    ['Chair', 'Blackboard', 'Window'], '2|1', 'Blackboard là bảng đen. Chair là ghế.'],
  ['tick', 'On Tuesdays I have Music and PE. Đánh dấu các môn có trong lịch thứ Ba bằng cách nhập số, ngăn cách bằng |.',
    ['History', 'Music', 'PE', 'Maths'], '2|3', 'Music là Âm nhạc và PE là Giáo dục thể chất.'],
  ['correction', 'Sửa lỗi trong “My friends plays chess.” Chỉ nhập từ thay thế cho plays.',
    [], 'play', 'Friends là danh từ số nhiều nên động từ không thêm -s.'],
  ['crossword', 'Ô chữ giao nhau ở chữ cái thứ hai của mỗi từ. Ngang (3 chữ): a school ___ carries books. Dọc (3 chữ): a pet that says meow. Nhập hai từ ngang|dọc.',
    [], 'bag|cat', 'Bag là cặp sách và cat là mèo. Hai từ giao nhau tại chữ a.'],
];

export const exercises = bank.map(([type, prompt, options]) => ({
  id: type, unitId: 1, type, prompt, options: [...options],
}));

export function gradeExercise(id, answer) {
  const item = bank.find(([type]) => type === id);
  if (!item || typeof answer !== 'string' || answer.length > 100) return null;
  const [, , options, expected, explanation] = item;
  const parts = answer.normalize('NFC').toLowerCase().split('|').map(word => word.trim());
  const multiple = id === 'multi' || id === 'tick';
  if (!multiple && parts.length !== expected.split('|').length) return null;
  if (options.length) {
    if (parts.some(n => !/^[1-9]$/.test(n) || Number(n) > options.length)) return null;
    if (id !== 'group' && new Set(parts).size !== parts.length) return null;
    if (multiple) parts.sort();
  } else if (parts.some(word => !/^[a-z]+$/.test(word))) {
    return null;
  }
  return { correct: parts.join('|') === expected, explanation };
}
