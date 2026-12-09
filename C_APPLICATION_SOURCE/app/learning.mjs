// Server only. Original practice material following the project's GS6 version A outline.
// Each item contains a prompt, three choices, a private zero-based key and a teaching note.
const lessons = [
  ['My New School', 'uniform – đồng phục • compass – com-pa • playground – sân chơi',
    'Hiện tại đơn diễn tả thói quen. Với he, she, it, thêm -s hoặc -es vào động từ.',
    'Mai walks to school with her brother. They arrive at seven. Before class, Mai reads a book in the library.',
    ['What do you use to draw a circle?', ['a uniform', 'a compass', 'a school bag'], 1, 'Com-pa giúp vẽ đường tròn.'],
    ['My sister ___ to school every day.', ['walk', 'walking', 'walks'], 2, 'My sister tương đương she. Động từ walk cần thêm -s.'],
    ['Where does Mai read before class?', ['In the library', 'In the playground', 'At home'], 0, 'Câu cuối cho biết Mai đọc sách trong thư viện.']],
  ['My House', 'shelf – kệ • cupboard – tủ đựng đồ • rug – thảm nhỏ',
    'Dùng on khi vật nằm trên một bề mặt, under khi ở bên dưới và between khi ở giữa hai vật.',
    'My bedroom has two windows. My desk is between them. There is a yellow rug under the desk. My cat sleeps on it.',
    ['Which item can cover part of the floor?', ['A rug', 'A window', 'A cupboard door'], 0, 'Rug là tấm thảm nhỏ trải sàn.'],
    ['The desk is ___ the two windows.', ['in', 'between', 'on'], 1, 'Between chỉ vị trí ở giữa hai cửa sổ.'],
    ['Where does the cat sleep?', ['On the desk', 'On a shelf', 'On the rug'], 2, 'It trong câu cuối thay cho a yellow rug.']],
  ['My Friends', 'kind – tốt bụng • shy – nhút nhát • curly – xoăn',
    'Dùng am/is/are + động từ thêm -ing để kể việc đang diễn ra.',
    'Leo is shy, but he loves music. Today he is playing the guitar for our class. His friend An is singing.',
    ['Which word describes hair?', ['kind', 'shy', 'curly'], 2, 'Curly hair là tóc xoăn.'],
    ['Look! An ___ a song.', ['is singing', 'sings', 'sing'], 0, 'Look! báo hiệu việc đang diễn ra. An đi với is singing.'],
    ['Who is playing the guitar?', ['An', 'Leo', 'The teacher'], 1, 'He trong câu thứ hai chỉ Leo.']],
  ['Review 1', 'classmate – bạn cùng lớp • behind – phía sau • friendly – thân thiện',
    'Phân biệt thói quen với every day và việc đang diễn ra với right now.',
    'Kim and I are classmates. We usually study at school. Right now we are making a poster at my house.',
    ['Who studies in your class?', ['Your classmate', 'Your driver', 'Your dentist'], 0, 'Classmate là người học cùng lớp.'],
    ['Kim usually ___ at school.', ['studying', 'study', 'studies'], 2, 'Với Kim, đổi y sau phụ âm thành ies trong động từ study.'],
    ['What are the friends making now?', ['A cake', 'A poster', 'A shelf'], 1, 'Right now cho biết hai bạn đang làm áp phích.']],
  ['My Neighbourhood', 'quiet – yên tĩnh • crowded – đông đúc • square – quảng trường',
    'So sánh hơn với tính từ ngắn thường dùng -er + than. Ví dụ: smaller than.',
    'Our street is quiet. The market is busier than our street. We go there on Saturdays to buy fruit.',
    ['Which word means full of people?', ['empty', 'crowded', 'quiet'], 1, 'Crowded miêu tả nơi có đông người.'],
    ['This road is ___ than that one.', ['longer', 'long', 'longest'], 0, 'Than báo hiệu so sánh hơn giữa hai con đường.'],
    ['Why do they visit the market?', ['To study', 'To play tennis', 'To buy fruit'], 2, 'Cụm to buy fruit chỉ mục đích đi chợ.']],
  ['Natural Wonders of Viet Nam', 'cave – hang động • waterfall – thác nước • island – đảo',
    'Sau must và must not dùng động từ nguyên mẫu. Must not chỉ điều bị cấm.',
    'We visit a cave with a guide. The path is wet. We must stay together and walk slowly.',
    ['What is a piece of land surrounded by water?', ['A cave', 'A waterfall', 'An island'], 2, 'Island là vùng đất có nước bao quanh.'],
    ['Visitors must ___ on the path.', ['stays', 'stay', 'staying'], 1, 'Sau must, dùng động từ nguyên mẫu stay.'],
    ['Why should the group walk slowly?', ['The path is wet.', 'It is dark outside.', 'The guide is late.'], 0, 'Đường bị ướt nên cả nhóm cần đi chậm.']],
  ['Our Tet Holiday', 'wish – lời chúc • decorate – trang trí • lucky money – tiền mừng tuổi',
    'Dùng should + động từ nguyên mẫu để đưa ra lời khuyên.',
    'Before Tet, I clean the living room. Dad buys flowers. On the first morning of Tet, we visit Grandma.',
    ['What can you do with flowers to make a room pretty?', ['Decorate it', 'Wash it', 'Close it'], 0, 'Decorate là trang trí cho đẹp.'],
    ['We should ___ our grandparents.', ['visits', 'visiting', 'visit'], 2, 'Động từ visit giữ nguyên sau should.'],
    ['Who buys flowers?', ['Grandma', 'Dad', 'The writer'], 1, 'Câu thứ hai nói bố mua hoa.']],
  ['Review 2', 'path – lối đi • bridge – cây cầu • litter – rác vứt bừa bãi',
    'Dùng must cho quy định bắt buộc và must not cho điều bị cấm.',
    'Our town has a new bridge. It is wider than the old one. A sign says: No bikes. Please walk across.',
    ['What helps people cross a river on foot?', ['A flower', 'A cave', 'A bridge'], 2, 'Cầu giúp người đi bộ qua sông.'],
    ['The sign says we ___ ride bikes here.', ['must not', 'must', 'should'], 0, 'No bikes là quy định cấm đi xe đạp.'],
    ['How is the new bridge different?', ['It is older.', 'It is wider.', 'It is shorter.'], 1, 'Wider than nghĩa là rộng hơn.']],
  ['Television', 'viewer – người xem • channel – kênh • cartoon – phim hoạt hình',
    'Dùng When để hỏi thời gian, Why để hỏi lý do và What để hỏi sự vật.',
    'I watch a science show on Channel Four at six. My little brother enjoys cartoons, so we watch one together after dinner.',
    ['What do we call a person watching TV?', ['A viewer', 'A printer', 'A dancer'], 0, 'Viewer là người xem chương trình.'],
    ['___ does the science show start? At six.', ['Why', 'When', 'Who'], 1, 'At six chỉ thời gian nên dùng When.'],
    ['What do the brothers watch after dinner?', ['A football match', 'The news', 'A cartoon'], 2, 'One thay cho một bộ phim hoạt hình.']],
  ['Sports and Games', 'racket – vợt • match – trận đấu • team – đội',
    'Quá khứ đơn dùng cho việc đã kết thúc. Play thành played, còn win thành won.',
    'Yesterday Linh played badminton with Sam. They played three games. Sam won the first game and Linh won the other two.',
    ['What do you hold when you play badminton?', ['A helmet', 'A racket', 'A ball'], 1, 'Racket là chiếc vợt để đánh cầu.'],
    ['Sam ___ the first game yesterday.', ['wins', 'winning', 'won'], 2, 'Yesterday chỉ quá khứ. Win đổi thành won.'],
    ['How many games did Linh win?', ['Two', 'One', 'Three'], 0, 'Linh thắng hai ván còn lại.']],
  ['Cities of the World', 'tower – tháp • museum – bảo tàng • postcard – bưu thiếp',
    'My, your, her đứng trước danh từ. Mine, yours, hers có thể đứng riêng để chỉ sự sở hữu.',
    'Lan and I are in Paris. We bought two postcards. Mine shows a tower. Hers shows a river.',
    ['Where can you see a collection of old objects?', ['At a bus stop', 'At a bank', 'At a museum'], 2, 'Museum là nơi trưng bày các hiện vật.'],
    ['This postcard belongs to me. It is ___.', ['mine', 'my', 'me'], 0, 'Mine thay cho my postcard.'],
    ['What is on Lan’s postcard?', ['A tower', 'A river', 'A bus'], 1, 'Hers chỉ bưu thiếp của Lan.']],
  ['Review 3', 'stadium – sân vận động • ticket – vé • show – chương trình',
    'Trong câu hỏi quá khứ đơn, dùng did + chủ ngữ + động từ nguyên mẫu.',
    'Last Sunday we went to a stadium in Da Nang. It started to rain, but the teams finished the match. We went home by bus.',
    ['Where can a large crowd watch a football match in person?', ['A stadium', 'A kitchen', 'A library'], 0, 'Stadium là nơi có khán đài xem thể thao.'],
    ['How did you ___ home?', ['went', 'go', 'going'], 1, 'Did đã biểu thị quá khứ nên dùng go.'],
    ['What happened during the match?', ['The bus broke down.', 'The teams stopped early.', 'It started to rain.'], 2, 'Trời bắt đầu mưa nhưng hai đội vẫn chơi hết trận.']],
  ['Our Houses in the Future', 'roof – mái nhà • solar panel – tấm pin mặt trời • smart – thông minh',
    'Will diễn tả dự đoán tương lai. Might thể hiện một khả năng chưa chắc chắn.',
    'My dream house will float on a lake. Solar panels on the roof will power the lights. I might grow flowers on the deck.',
    ['What turns sunlight into electricity?', ['A deck', 'A solar panel', 'A lake'], 1, 'Tấm pin mặt trời biến ánh sáng thành điện.'],
    ['I am not sure. I ___ grow flowers.', ['must', 'am', 'might'], 2, 'Not sure cho thấy việc trồng hoa chưa chắc chắn.'],
    ['Where will the house float?', ['On a lake', 'On a river', 'On the sea'], 0, 'Câu đầu mô tả căn nhà nổi trên hồ.']],
  ['Our Greener World', 'reuse – dùng lại • recycle – tái chế • waste – chất thải',
    'Điều kiện loại 1 dùng If + hiện tại đơn, sau đó là will + động từ nguyên mẫu.',
    'Our class reuses jars as plant pots. We put paper in a blue bin and cans in a red bin. A truck collects them on Fridays.',
    ['What does reuse mean?', ['Throw away', 'Buy more', 'Use again'], 2, 'Reuse là sử dụng lại đồ đã có.'],
    ['If we ___ bottles again, we will produce less waste.', ['use', 'will use', 'using'], 0, 'Vế sau If dùng hiện tại đơn với we.'],
    ['Which bin is for cans?', ['The blue one', 'The red one', 'The green one'], 1, 'Cans in a red bin nghĩa là lon được bỏ vào thùng đỏ.']],
  ['Robots', 'task – nhiệm vụ • lift – nâng • heavy – nặng',
    'So sánh nhất với tính từ ngắn thường có the + tính từ thêm -est, ví dụ the tallest.',
    'We have three robots. Pip carries books, Max lifts heavy boxes and Dot cleans desks. Dot is the smallest robot.',
    ['Which verb means to move something upwards?', ['Lift', 'Drop', 'Close'], 0, 'Lift là nâng vật lên.'],
    ['Dot is the ___ of the three robots.', ['small', 'smaller', 'smallest'], 2, 'So sánh một robot với cả nhóm ba robot nên dùng smallest.'],
    ['Which robot carries books?', ['Max', 'Pip', 'Dot'], 1, 'Đoạn văn cho biết Pip mang sách.']],
  ['Review 4', 'garden – vườn • collect – thu gom • save – tiết kiệm',
    'Dùng can cho khả năng ở hiện tại và will cho kết quả có thể xảy ra trong tương lai.',
    'Our school robot can collect rainwater. It uses the water in the garden. If we build a second robot, we will save more water.',
    ['What does collect mean in “collect rainwater”?', ['Heat up', 'Gather', 'Throw away'], 1, 'Collect rainwater là thu gom nước mưa.'],
    ['If we build another robot, we ___ save more water.', ['will', 'did', 'are'], 0, 'Vế kết quả của câu điều kiện loại 1 dùng will.'],
    ['Where does the robot use rainwater?', ['At the stadium', 'In a museum', 'In the garden'], 2, 'Câu thứ hai cho biết robot dùng nước mưa trong vườn.']],
];

const skills = ['vocab', 'grammar', 'reading'];
export const units = lessons.map(([title, vocabulary, grammar, reading, ...items], index) => ({
  id: index + 1, term: index < 8 ? 1 : 2, title, vocabulary, grammar, reading,
  questions: items.map(([prompt, options], i) => ({ id: skills[i], prompt, options: [...options] })),
}));

export function score(unitId, answers) {
  if (!Number.isInteger(unitId) || !units[unitId - 1] || !answers || typeof answers !== 'object'
    || Array.isArray(answers) || Object.keys(answers).length !== skills.length) return null;
  const feedback = [];
  for (const [index, id] of skills.entries()) {
    const [, options, key, explanation] = lessons[unitId - 1][index + 4];
    const choice = answers[id];
    if (!Object.hasOwn(answers, id) || !Number.isInteger(choice) || choice < 0 || choice >= options.length) return null;
    feedback.push({ id, correct: choice === key, explanation });
  }
  return { correct: feedback.filter(item => item.correct).length, total: feedback.length, feedback };
}

// Optional practice does not affect the chapter attempt or unlock progress.
const practiceBank = [
  [
    ['I draw a straight line with a ___.', ['globe', 'ruler', 'bag'], 1, 'Ruler là thước kẻ dùng để vẽ đường thẳng.'],
    ['Where can you borrow a book at school?', ['The library', 'The gate', 'The car park'], 0, 'Borrow a book nghĩa là mượn sách, thường ở thư viện.'],
    ['We wear the same clothes to school. We wear a ___.', ['subject', 'timetable', 'uniform'], 2, 'Uniform là đồng phục của học sinh.'],
    ['Which subject teaches you about numbers?', ['Music', 'Maths', 'Art'], 1, 'Maths là môn Toán. Numbers nghĩa là các con số.'],
    ['I made a pencil mistake. Please lend me your ___.', ['eraser', 'bottle', 'clock'], 0, 'Dùng eraser để tẩy nét bút chì.'],
    ['A list of class times is a ___.', ['dictionary', 'timetable', 'playground'], 1, 'Timetable cho biết giờ học các môn.'],
    ['Our English lesson ___ at eight every Monday.', ['starting', 'start', 'starts'], 2, 'Lesson là danh từ số ít nên thêm -s vào start.'],
    ['My friends ___ football after class.', ['play', 'plays', 'playing'], 0, 'Friends là số nhiều nên dùng play.'],
    ['___ Minh ride his bike to school?', ['Is', 'Do', 'Does'], 2, 'Minh là ngôi thứ ba số ít nên câu hỏi dùng Does.'],
    ['I ___ have lessons on Sundays.', ['does not', 'do not', 'am not'], 1, 'Chủ ngữ I dùng do not trước động từ have.'],
    ['Trang does not ___ lunch at school.', ['eat', 'eats', 'eating'], 0, 'Sau does not dùng động từ nguyên mẫu.'],
    ['Our science teacher ___ very kind.', ['are', 'am', 'is'], 2, 'Một giáo viên là chủ ngữ số ít nên dùng is.'],
    ['We have PE ___ Friday.', ['in', 'on', 'at'], 1, 'Dùng on trước tên thứ trong tuần.'],
    ['How often do you read? I read ___ day.', ['every', 'never', 'usually'], 0, 'Every day nghĩa là mỗi ngày.'],
    ['Mai has art before lunch and music after lunch. Which lesson comes first?', ['Music', 'PE', 'Art'], 2, 'Before lunch là trước bữa trưa nên giờ mỹ thuật đến trước.'],
    ['The bell rings at nine. Break ends ten minutes later. When does break end?', ['9:30', '9:10', '8:50'], 1, 'Ten minutes later nghĩa là mười phút sau chín giờ.'],
    ['Nam cycles to school but walks home. How does he get home?', ['On foot', 'By bike', 'By bus'], 0, 'Walk home nghĩa là đi bộ về nhà.'],
  ],
  [
    ['Which room do you usually cook in?', ['The bedroom', 'The hall', 'The kitchen'], 2, 'Kitchen là phòng bếp, nơi nấu ăn.'],
    ['I keep milk cold in the ___.', ['fridge', 'oven', 'wardrobe'], 0, 'Fridge là tủ lạnh giúp giữ sữa mát.'],
    ['Where do you hang your clothes?', ['In the sink', 'In the wardrobe', 'In the bath'], 1, 'Wardrobe là tủ để quần áo.'],
    ['I look in the ___ to see my face.', ['pillow', 'rug', 'mirror'], 2, 'Mirror là gương soi.'],
    ['Which item gives light at night?', ['A lamp', 'A blanket', 'A towel'], 0, 'Lamp là đèn chiếu sáng.'],
    ['We use the ___ to walk from the first floor to the second.', ['sofa', 'stairs', 'roof'], 1, 'Stairs là cầu thang nối các tầng.'],
    ['There ___ two chairs in the kitchen.', ['am', 'is', 'are'], 2, 'Two chairs là số nhiều nên dùng there are.'],
    ['There ___ a picture on my wall.', ['are', 'is', 'be'], 1, 'A picture là số ít nên dùng there is.'],
    ['___ there any windows in the bathroom?', ['Are', 'Is', 'Do'], 0, 'Đưa are lên đầu câu để hỏi về nhiều cửa sổ.'],
    ['The shoes are on the floor below the bed. They are ___ the bed.', ['on', 'in', 'under'], 2, 'Under chỉ vị trí bên dưới giường.'],
    ['The sofa is next ___ the window.', ['at', 'to', 'of'], 1, 'Next to là cụm từ chỉ vị trí ngay cạnh.'],
    ['The photo is on the wall, higher than the TV. It is ___ the TV.', ['above', 'under', 'inside'], 0, 'Above chỉ vị trí cao hơn một vật khác.'],
    ['My brother owns this room. It is my ___ room.', ['brothers', 'brother', 'brother’s'], 2, 'Thêm ’s vào brother để chỉ căn phòng thuộc về anh hoặc em trai.'],
    ['The keys are inside a box. They are ___ the box.', ['behind', 'in', 'on'], 1, 'Inside và in đều cho biết chìa khóa ở trong hộp.'],
    ['A red towel is in the bathroom. A blue one is in the kitchen. What colour is the kitchen towel?', ['Blue', 'Red', 'White'], 0, 'A blue one thay cho a blue towel.'],
    ['My home has two bedrooms upstairs and one downstairs. How many bedrooms are there?', ['One', 'Two', 'Three'], 2, 'Hai phòng ở tầng trên và một phòng ở tầng dưới là ba phòng.'],
    ['The dog is behind the sofa. The cat is under a chair. Which animal is behind the sofa?', ['The cat', 'The dog', 'A bird'], 1, 'Câu đầu miêu tả con chó ở phía sau ghế sofa.'],
  ],
];

const practiceKeys = new Map();
export const practice = practiceBank.flatMap((items, index) =>
  items.map(([prompt, options, key, explanation], i) => {
    const unitId = index + 1;
    const id = `u${unitId}-p${String(i + 1).padStart(2, '0')}`;
    practiceKeys.set(id, { key, explanation, count: options.length });
    return { id, unitId, prompt, options: [...options] };
  }));

export function gradePractice(id, choiceIndex) {
  const item = practiceKeys.get(id);
  if (!item || !Number.isInteger(choiceIndex) || choiceIndex < 0 || choiceIndex >= item.count) return null;
  return { correct: choiceIndex === item.key, explanation: item.explanation };
}
