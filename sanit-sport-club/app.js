const T = {credits:['Photo credits','เครดิตภาพ'],mock:['Demo. Not an official Sanit Sport Club app.','เดโม ไม่ใช่แอปทางการของ Sanit Sport Club'],
signin:['Sign in','เข้าสู่ระบบ'],phoneHint:['Your phone number','เบอร์โทรศัพท์ของคุณ'],sendCode:['Send me a code','ส่งรหัสให้ฉัน'],
enterCode:['Enter the code','ใส่รหัส'],codeHint:['Sent by SMS to','ส่งทาง SMS ไปที่'],enter:['Enter the gym','เข้ายิม'],changeNumber:['Change number','เปลี่ยนเบอร์'],otherLang:['ภาษาไทย','English'],
back:['Back','กลับ'],profile:['My profile','โปรไฟล์ของฉัน'],nextEvent:['Next event','กิจกรรมถัดไป'],logWorkout:['Log workout','บันทึกการฝึก'],inGym:['In the gym now','อยู่ที่ยิมตอนนี้'],news:['News','ข่าว'],moreEvents:['More events','กิจกรรมอื่น'],photo:['Profile picture','รูปโปรไฟล์'],addPhoto:['Add picture','เพิ่มรูป'],changePhoto:['Change picture','เปลี่ยนรูป'],library:['Choose from my photos','เลือกจากรูปของฉัน'],camera:['Take a photo','ถ่ายรูป'],removePhoto:['Remove picture','ลบรูป'],cancel:['Cancel','ยกเลิก'],upNow:['Up now','กำลังแข่ง'],ranking:['Live ranking','อันดับสด'],seeLive:['See the live ranking','ดูอันดับสด'],coming:['Coming up','เร็วๆ นี้'],allEvents:['All events','กิจกรรมทั้งหมด'],events:['Events','กิจกรรม'],
name:['Name','ชื่อ'],language:['Language','ภาษา'],signOut:['Sign out','ออกจากระบบ'],del:['Delete account','ลบบัญชี'],delSure:['Tap again to delete everything','แตะอีกครั้งเพื่อลบทั้งหมด'],
home:['Home','หน้าแรก'],log:['Log','บันทึก'],progress:['My progress','ผลของฉัน'],ladder:['Ladder board','อันดับ'],friends:['Friends','เพื่อน'],
choose:['Choose exercise','เลือกท่า'],newPR:['New PR','PR ใหม่'],fewer:['Fewer reps','ลดจำนวนครั้ง'],moreReps:['More reps','เพิ่มจำนวนครั้ง'],addSet:['Add set','เพิ่มเซต'],save:['Save','บันทึก'],removeSet:['Remove set','ลบเซต'],delLog:['Delete','ลบ'],
repsToday:['reps today','ครั้งวันนี้'],reps:['reps','ครั้ง'],week:['My week','สัปดาห์นี้'],month:['My month','เดือนนี้'],gymDays:['gym days','วันที่มายิม'],gymDaysCap:['Gym days','วันที่มายิม'],prMeans:['Your best set','เซตที่ดีที่สุด'],kg:['kg','กก.'],kgReps:['kg × reps','กก. × ครั้ง'],lessKg:['Less weight','ลดน้ำหนัก'],moreKg:['More weight','เพิ่มน้ำหนัก'],
last7:['Reps, last 7 days','จำนวนครั้ง 7 วันล่าสุด'],gym:['Whole gym','ทั้งยิม'],addFriend:['Add friend','เพิ่มเพื่อน'],everyone:['Everyone else','เพื่อนคนอื่น'],you:['You','คุณ'],
remove:['Remove friend','ลบเพื่อน'],removeSure:['Tap again to remove','แตะอีกครั้งเพื่อลบ'],myCode:['My code','โค้ดของฉัน'],scan:['Scan','สแกน'],qrHint:['Let your friend scan this to add you','ให้เพื่อนสแกนโค้ดนี้เพื่อเพิ่มคุณ'],scanHint:["Point the camera at your friend's code",'หันกล้องไปที่โค้ดของเพื่อน'],
lockDate:['Monday 28 December','จันทร์ 28 ธันวาคม'],pushTitle:['Mint is at the gym','Mint อยู่ที่ยิม'],pushBody:['Just logged squats. Want to join?','เพิ่งบันทึกสควอท ไปด้วยกันไหม?']
};
const X = {squat:['Squat','สควอท'],bench:['Bench press','เบนช์เพรส'],dead:['Deadlift','เดดลิฟต์'],pull:['Pull-up','พูลอัพ'],push:['Push-up','วิดพื้น'],row:['Barbell row','บาร์เบลโรว์'],lunge:['Lunge','ลันจ์'],press:['Shoulder press','โชลเดอร์เพรส']};
// Lifts are logged as kg and reps; the rest are bodyweight, reps only. LIFT is the weight a new log starts at.
const LIFT = {squat:60,bench:50,dead:80,row:40,press:25};
// Best set: [reps, day in December, kg]
const PR = {squat:[8,9,80],bench:[8,18,60],dead:[5,16,100],pull:[9,18],push:[22,12],row:[10,12,50],lunge:[14,23],press:[8,14,35]};
// A heavier set wins, then more reps at the same weight.
const score = (r,k) => (k||0)*1000+r;
const HIST = [{d:28,items:[{x:'squat',s:[12,10,8],k:[60,65,70]},{x:'pull',s:[8,6,5]}]},{d:26,items:[{x:'bench',s:[12,10,9],k:[45,50,52.5]},{x:'push',s:[15,13,12]}]},{d:25,items:[{x:'dead',s:[8,8,6],k:[80,85,90]},{x:'row',s:[12,10,10],k:[40,45,45]},{x:'pull',s:[5,5]}]},{d:23,items:[{x:'squat',s:[12,12,10],k:[55,60,60]},{x:'lunge',s:[14,12,12]}]}];
const EARLY = {1:58,3:66,5:70,7:52,9:61,12:74,14:48,16:69,18:55,20:63};
const WD = [['Mon','จ.'],['Tue','อ.'],['Wed','พ.'],['Thu','พฤ.'],['Fri','ศ.'],['Sat','ส.'],['Sun','อา.']];
const FR = {
mint:{name:'Mint',reps:431,days:5,now:'squat',ago:10,pr:{squat:55,bench:30,dead:70,pull:15,push:25}},
bank:{name:'Bank',reps:344,days:4,now:'dead',ago:25,pr:{squat:100,bench:80,dead:120,pull:14,push:20}},
fern:{name:'Fern',reps:262,days:3,last:['Yesterday','เมื่อวาน'],pr:{squat:50,bench:27.5,dead:65,pull:4,push:18}},
non:{name:'Non',reps:187,days:2,last:['Saturday','วันเสาร์'],pr:{squat:85,bench:62.5,dead:110,pull:9,push:24}},
jane:{name:'Jane',reps:301,days:4,last:['Today','วันนี้'],pr:{squat:52.5,bench:30,dead:60,pull:12,push:19}}};
const GYM = [['Golf',612],['Ploy',548],['Arm',402],['Tor',231]];
// Every photo here is made with AI: these people do not exist.
const PIC = Object.fromEntries(['pullup','whey','squat','pizza','duathlon','price','muaythai','friend','hours','classes','mint','beam','bank','non','fern','golf','ploy','arm','jane'].map(k=>[k,'img/'+k+'.jpg']));
const DET=['Details','รายละเอียด'], WHERE=['Where','สถานที่'], PRICE=['Price','ค่าสมัคร'], SPOTS=['Spots','จำนวนที่'], SIGN=['Sign up','สมัคร'], TIME=['Time','เวลา'];
const DESK=['At the front desk','ที่เคาน์เตอร์'];
const POSTS = [
{id:'pullup',pic:'pullup',ev:1,live:1,day:['Live','สด'],mon:['now','ตอนนี้'],title:['Monthly pull\u2060-\u2060up contest','แข่งพูลอัพ ประจำเดือน'],when:['Since 17:00','ตั้งแต่ 17:00 น.'],short:['Golf leads with 21 reps. Arm is up now.','Golf นำอยู่ที่ 21 ครั้ง ตอนนี้ถึงคิว Arm'],spots:['Golf leads with 21 reps','Golf นำอยู่ที่ 21 ครั้ง'],
body:['One set, as many clean pull-ups as you can. Your count goes up live on the big screen by the free weights, so bring people to cheer.','หนึ่งเซต ทำพูลอัพให้ได้มากที่สุด จำนวนครั้งจะขึ้นสดบนจอใหญ่ข้างโซนฟรีเวท ชวนเพื่อนมาเชียร์ได้เลย'],
parts:[{h:DET,w:84,rows:[[WHERE,['Free weights area','โซนฟรีเวท']],[PRICE,['Free for members, 300 baht for guests','สมาชิกฟรี บุคคลทั่วไป 300 บาท']],[SPOTS,['18 of 24 taken','สมัครแล้ว 18 จาก 24 ที่']],[SIGN,['Closed, the contest has started','ปิดรับสมัครแล้ว การแข่งเริ่มแล้ว']]]},
{h:['On the day','กำหนดการ'],w:84,rows:[['16:30',['Check in and warm up','ลงทะเบียนและวอร์มอัพ']],['17:00',['First group','กลุ่มแรก']],['17:45',['Second group','กลุ่มที่สอง']],['18:30',['Prizes and photos','มอบรางวัลและถ่ายรูป']]]},
{h:['Prizes','รางวัล'],w:84,rows:[['1',['3 months of membership','สมาชิกฟรี 3 เดือน']],['2',['1 month of membership','สมาชิกฟรี 1 เดือน']],['3',['Sanit Sport Club T-shirt','เสื้อยืด Sanit Sport Club']]]},
{h:['Rules','กติกา'],w:84,rows:[['1',['Start from a dead hang, arms straight','เริ่มจากท่าห้อยตัว แขนเหยียดตรง']],['2',['Chin over the bar on every rep','คางต้องพ้นบาร์ทุกครั้ง']],['3',['No swinging or kicking','ห้ามเหวี่ยงตัวหรือเตะขา']]]}]},
{id:'whey',pic:'whey',ev:1,by:'Khun Whey',day:'13',mon:['Jan','ม.ค.'],title:['Free whey tasting','ชิมเวย์ฟรี'],when:['Wednesday, 17:00','วันพุธ 17:00 น.'],short:['Try 4 flavours after your workout.','ชิมฟรี 4 รสหลังออกกำลังกาย'],spots:['200 free shakes','แจกฟรี 200 แก้ว'],
body:['Khun Whey is at the front desk for one evening with cold shakes for everyone who trains. Try all four flavours and take a free sachet home.','คุณเวย์มาตั้งบูธหน้าเคาน์เตอร์หนึ่งเย็น แจกเชคเย็นๆ ให้ทุกคนที่มาออกกำลังกาย ชิมได้ครบ 4 รส พร้อมรับซองทดลองกลับบ้าน'],
parts:[{h:DET,w:84,rows:[[TIME,['17:00 to 21:00','17:00 ถึง 21:00 น.']],[WHERE,['Next to the front desk','ข้างเคาน์เตอร์']],[PRICE,['Free for members and guests','ฟรีทั้งสมาชิกและบุคคลทั่วไป']],[SPOTS,['200 shakes, until they run out','200 แก้ว จนกว่าของจะหมด']]]},
{h:['Flavours','รสชาติ'],w:84,rows:[['1',['Dark chocolate','ดาร์กช็อกโกแลต']],['2',['Thai tea','ชาไทย']],['3',['Banana','กล้วย']],['4',['Strawberry','สตรอว์เบอร์รี']]]},
{h:['Only on the day','เฉพาะวันงาน'],w:84,rows:[['20%',['Off any Khun Whey tub at the front desk','ส่วนลดเวย์ทุกกระปุกที่เคาน์เตอร์']],[['Free','ฟรี'],['A shaker with every 2 lb tub','แก้วเชคเมื่อซื้อกระปุก 2 ปอนด์']]]},
{h:['Allergies','ข้อมูลผู้แพ้อาหาร'],w:84,rows:[[['Contains','มีส่วนผสม'],['Milk and soy','นมและถั่วเหลือง']]]}]},
{id:'squat',pic:'squat',ev:1,day:'23',mon:['Jan','ม.ค.'],title:['Squat party','สควอทปาร์ตี้'],when:['Saturday, 15:00','วันเสาร์ 15:00 น.'],short:['Loud music, and everyone squats together.','เปิดเพลงดังๆ แล้วสควอทไปด้วยกัน'],spots:['21 of 30 spots taken','สมัครแล้ว 21 จาก 30 ที่'],
body:['Every rack is open and the music is up. We squat together in teams of three, and the whole room tries to reach 3,000 reps before 17:00.','เปิดทุกแร็ก เปิดเพลงดังๆ สควอทด้วยกันเป็นทีม ทีมละ 3 คน ทั้งห้องช่วยกันทำให้ครบ 3,000 ครั้งก่อน 17:00 น.'],
parts:[{h:DET,w:84,rows:[[WHERE,['Squat racks','โซนแร็กสควอท']],[PRICE,['Free for members, 300 baht for guests','สมาชิกฟรี บุคคลทั่วไป 300 บาท']],[SPOTS,['21 of 30 taken','สมัครแล้ว 21 จาก 30 ที่']],[SIGN,DESK]]},
{h:['On the day','กำหนดการ'],w:84,rows:[['15:00',['Warm up together','วอร์มอัพพร้อมกัน']],['15:20',['Pick teams of three','จับทีม ทีมละ 3 คน']],['15:30',['3,000 reps, counted on the big screen','สควอท 3,000 ครั้ง นับสดบนจอใหญ่']],['17:00',['Group photo and cold drinks','ถ่ายรูปหมู่และเครื่องดื่มเย็นๆ']]]},
{h:['Bring','สิ่งที่ต้องเตรียม'],w:84,rows:[['1',['Flat shoes','รองเท้าพื้นเรียบ']],['2',['A towel and water','ผ้าเช็ดตัวและน้ำดื่ม']]]}]},
{id:'pizza',pic:'pizza',ev:1,day:'29',mon:['Jan','ม.ค.'],title:['Pizza night','คืนพิซซ่า'],when:['Friday, 19:30','วันศุกร์ 19:30 น.'],short:['Train first, then eat together.','ออกกำลังกายก่อน แล้วกินด้วยกัน'],spots:['26 of 40 spots taken','สมัครแล้ว 26 จาก 40 ที่'],
body:['Do a workout together at 18:30, then stay for pizza. It is a good night to meet the people you see at the gym every week.','ออกกำลังกายด้วยกันตอน 18:30 น. แล้วอยู่กินพิซซ่าต่อ มาทำความรู้จักคนที่เจอกันที่ยิมทุกสัปดาห์'],
parts:[{h:DET,w:84,rows:[[WHERE,['Class room','ห้องคลาส']],[PRICE,['100 baht for members, 200 baht for guests','สมาชิก 100 บาท บุคคลทั่วไป 200 บาท']],[SPOTS,['26 of 40 taken','สมัครแล้ว 26 จาก 40 ที่']],[SIGN,['At the front desk, before Wednesday 27 January','ที่เคาน์เตอร์ ก่อนวันพุธที่ 27 มกราคม']]]},
{h:['On the menu','เมนู'],w:84,rows:[['1',['Pepperoni','เปปเปอโรนี']],['2',['Chicken and mushroom','ไก่และเห็ด']],['3',['Vegetarian','มังสวิรัติ']]]}]},
{id:'duathlon',pic:'duathlon',ev:1,day:'07',mon:['Feb','ก.พ.'],title:['Sanit Duathlon, round 2','Sanit Duathlon ครั้งที่ 2'],when:['Sunday, 09:00','วันอาทิตย์ 09:00 น.'],short:['5 km bike, 2 km run, all inside the gym.','ปั่น 5 กม. วิ่ง 2 กม. แข่งในยิม'],spots:['22 of 40 places taken','สมัครแล้ว 22 จาก 40 ที่'],
body:['Ride 5 km on a stationary bike, then run 2 km on the treadmill. Race alone, or as a mixed team of two. Your time goes up live on the big screen.','ปั่นจักรยานในยิม 5 กม. แล้ววิ่งบนลู่ 2 กม. ลงเดี่ยวหรือจับคู่ชายหญิงก็ได้ เวลาของคุณขึ้นสดบนจอใหญ่'],
parts:[{h:DET,w:84,rows:[[WHERE,['Cardio area','โซนคาร์ดิโอ']],[PRICE,['Free for members, 300 baht for guests','สมาชิกฟรี บุคคลทั่วไป 300 บาท']],[SPOTS,['22 of 40 taken','สมัครแล้ว 22 จาก 40 ที่']],[SIGN,DESK]]},
{h:['Categories','ประเภทการแข่ง'],w:84,rows:[[['Solo','เดี่ยว'],['Ages 31–40, 41–50 and 51–60, 45 minute limit','อายุ 31–40, 41–50 และ 51–60 ปี จำกัดเวลา 45 นาที']],[['Team','ทีม'],['One man and one woman, 60 minute limit','ชาย 1 หญิง 1 จำกัดเวลา 60 นาที']]]},
{h:['Rules','กติกา'],w:84,rows:[['1',['The clock keeps running between bike and run','เวลาเดินต่อเนื่องระหว่างปั่นและวิ่ง']],['2',['Teams tag hands to change over','ทีมต้องแตะมือก่อนเปลี่ยนตัว']],['3',['Sportswear and running shoes','สวมชุดกีฬาและรองเท้าวิ่ง']]]}]},
{id:'bring',pic:'friend',ev:1,day:'20',mon:['Feb','ก.พ.'],title:['Bring a friend day','วันพาเพื่อนมายิม'],when:['Saturday, all day','วันเสาร์ ทั้งวัน'],short:['Your friend trains free.','เพื่อนฝึกฟรี'],spots:['No sign-up needed','ไม่ต้องสมัครล่วงหน้า'],
body:['Bring one friend and they train free for the whole day. If they join that day, you both get a free month.','พาเพื่อนมาหนึ่งคน เพื่อนฝึกฟรีทั้งวัน ถ้าเพื่อนสมัครสมาชิกวันนั้น รับฟรีคนละหนึ่งเดือน'],
parts:[{h:DET,w:84,rows:[[TIME,['06:00 to 18:00','06:00 ถึง 18:00 น.']],[PRICE,['Free, one friend per member','ฟรี สมาชิกหนึ่งคนพาเพื่อนได้หนึ่งคน']],[['Bring','เตรียมมา'],['Your friend’s ID card','บัตรประชาชนของเพื่อน']]]}]},
{id:'hours',pic:'hours',title:['Closed for New Year, back on 4 January','หยุดปีใหม่ เปิดอีกครั้ง 4 มกราคม'],when:['Today, 09:00','วันนี้ 09:00 น.'],short:['Closed 30 December to 3 January.','หยุด 30 ธันวาคม ถึง 3 มกราคม'],
body:['The gym is closed from 30 December to 3 January and opens as usual on Monday 4 January. Happy New Year!','ยิมหยุดวันที่ 30 ธันวาคม ถึง 3 มกราคม เปิดตามปกติวันจันทร์ที่ 4 มกราคม สวัสดีปีใหม่ทุกท่าน'],
parts:[{h:['Opening hours','เวลาเปิดบริการ'],w:104,rows:[[['Mon to Fri','จันทร์-ศุกร์'],'06:00–21:00'],[['Sat and Sun','เสาร์-อาทิตย์'],'06:00–18:00'],[['7 January','7 มกราคม'],['06:00–18:00, staff party','06:00–18:00 งานเลี้ยงพนักงาน']]]},{h:['Contact','ติดต่อ'],w:104,rows:[[['Phone','โทร'],'033-641-108'],[['Address','ที่อยู่'],['By Mabprachan Lake, Pong, Pattaya','ริมอ่างเก็บน้ำมาบประชัน โป่ง พัทยา']]]}]},
{id:'classes',pic:'classes',title:['January class timetable','ตารางคลาส มกราคม'],when:['Yesterday, 18:20','เมื่อวาน 18:20 น.'],short:['29 classes a week, all in your membership.','สัปดาห์ละ 29 คลาส รวมในค่าสมาชิกแล้ว'],
body:['Spinning, yoga, Pilates, TRX, Zumba and more, Monday to Friday. Every class is included in your membership.','สปินนิ่ง โยคะ พิลาทิส TRX ซุมบ้า และอีกมากมาย วันจันทร์ถึงศุกร์ สมาชิกเข้าได้ทุกคลาส'],
parts:[{h:['Morning','ช่วงเช้า'],w:84,rows:[[['Mon','จันทร์'],'09:00 Spinning, Pilates · 10:00 Yoga, TRX'],[['Tue','อังคาร'],'09:00 Crossfit · 10:00 Zumba, Pilates'],[['Wed','พุธ'],'09:00 Tabata · 10:00 Yoga, TRX'],[['Thu','พฤหัส'],'07:20 Aerobic · 09:00 Fitball, Power Pump · 10:00 Zumba, Pilates'],[['Fri','ศุกร์'],'09:00 Spinning · 10:00 Yoga, Core Body']]},{h:['Evening','ช่วงเย็น'],w:84,rows:[[['Mon','จันทร์'],'18:30 Aerobic, Yoga · 19:15 Power Pump'],[['Tue','อังคาร'],'18:30 Spinning · 19:15 TRX'],[['Wed','พุธ'],'18:30 Power Pump · 19:30 Core Body'],[['Thu','พฤหัส'],'18:00 Pilates · 19:15 Fighting Mix'],[['Fri','ศุกร์'],'18:30 Step · 19:15 Step Body Fit']]}]},
{id:'price',pic:'price',title:['Everything from 2,499 baht a month','ครบทุกอย่าง เริ่มเดือนละ 2,499 บาท'],when:['26 Dec, 11:05','26 ธ.ค. 11:05 น.'],short:['Gym, classes, pool, sauna and Muay Thai.','ฟิตเนส คลาส สระว่ายน้ำ ซาวน่า และมวยไทย'],
body:['One membership covers the gym, every class, the pool, the sauna and group Muay Thai.','สมาชิกเล่นได้ทุกอย่าง ทั้งฟิตเนส ทุกคลาส สระว่ายน้ำ ห้องซาวน่า และมวยไทยแบบกรุ๊ปคลาส'],
parts:[{h:['Prices','ราคา'],w:124,rows:[[['New member','สมาชิกใหม่'],['from 2,499 baht a month','เริ่มต้นเดือนละ 2,499 บาท']],[['Past member','สมาชิกเก่า'],['1,999 baht a month','เดือนละ 1,999 บาท']],[['One day','รายวัน'],['300 baht','300 บาท']],[['Swimming','ว่ายน้ำ'],['100 baht','100 บาท']]]}]},
{id:'muaythai',pic:'muaythai',title:['Muay Thai is in your membership','สมาชิกเข้าคลาสมวยไทยได้'],when:['24 Dec, 10:15','24 ธ.ค. 10:15 น.'],short:['Join a group class in the Sanit ring.','คลาสกรุ๊ปที่เวทีสานิตย์มวยไทย'],
body:['Never tried it? Group Muay Thai at Sanit Muay Thai Gym is part of every membership, and beginners are welcome.','ยังไม่เคยลองใช่ไหม สมาชิกทุกคนเข้าคลาสมวยไทยแบบกรุ๊ปที่ Sanit Muay Thai Gym ได้ มือใหม่ก็มาได้'],
parts:[{h:['Before your first class','ก่อนเข้าคลาสแรก'],w:84,rows:[['1',['Ask the front desk for this week’s class times','สอบถามเวลาคลาสสัปดาห์นี้ที่เคาน์เตอร์']],['2',['Bring a towel and water','เตรียมผ้าเช็ดตัวและน้ำดื่ม']],['3',['Come 10 minutes early to wrap your hands','มาก่อน 10 นาทีเพื่อพันมือ']]]}]}];
const IC = {home:'M3 11l9-7 9 7v9h-6v-6H9v6H3z',log:'M5 4h14v16H5zM9 9h6M9 13h6',progress:'M3 17l6-7 4 4 8-9M15 5h6v6',events:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',ladder:'M7 3v18M17 3v18M7 7h10M7 12h10M7 17h10',friends:'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.500 20c0-4 3-6 6.500-6s6.500 2 6.500 6M16 4.500a3.500 3.500 0 0 1 0 6.500M18 14.500c2.300.8 3.500 2.800 3.500 5.500'};
// Y accent, YT accent as text on dark, ON text on the accent, K page, C1 and C2 cards, G quiet text
const Y='#FFD20A',YT='#FFD20A',ON='#0B0B0C',K='#0B0B0C',C1='#1A1917',C2='#2E2C28',G='#B8B4AB',W='#FFFFFF';
const sum = a => a.reduce((x,y)=>x+y,0);
// Sample contest: these have finished, and Arm is on the bar.
const DONE=[['Golf',21],['Ploy',17],['Mint',15],['Bank',14],['Jane',12],['Non',9]], UP=['Arm',18];
class Component extends DCLogic {
state = {screen:null,stack:[],lang:null,hist:HIST,ids:['mint','bank','fern','non'],phone:'081 234 5678',code:'482916',toast:null,confirm:null,fresh:[],c:9};
componentDidMount(){if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;this.tm=setInterval(()=>{const s=this.state;if((s.screen==='post'?s.post==='pullup':!s.screen&&this.props.start==='event')&&s.c<=UP[1])this.setState({c:s.c+1});},1100);}
componentWillUnmount(){clearInterval(this.tm);}
renderVals() {
const start=this.props.start||'signin';
let S=this.state;
if(start==='saved'&&!S.screen)S={...S,screen:'log',fresh:['bench'],hist:[{d:28,items:[{x:'bench',s:[10,12,13],k:[50,55,60]},...HIST[0].items]},...HIST.slice(1)],toast:{a:'New PR Bench press 60\u00a0kg\u00a0×\u00a013',b:'You passed Fern. Now #3 among friends.'}};
const FIRST={code:'signin',gym:'ladder',scan:'add',event:'post',newspost:'post',newsclasses:'post',whey:'post',pizza:'post',photosheet:'profile',photo:'profile'};
const photo=S.photo!==undefined?S.photo:PIC.beam;
const face=(name,pic)=>({pic:pic||'',hasPic:!!pic,noPic:!pic,ini:name[0]});
const sheet=S.sheet!==undefined?S.sheet:start==='photosheet';
const screen=S.screen||FIRST[start]||start;
const step=S.step||(start==='code'?'code':'phone');
const scope=S.scope||(start==='gym'?'gym':'friends');
const qr=S.qr||(start==='scan'?'scan':'mine');
const postId=S.post||({newspost:'hours',newsclasses:'classes',whey:'whey',pizza:'pizza'}[start]||'pullup');
const fid=S.friend||'mint';
const lang=S.lang||(this.props.language==='Thai'?'th':'en'), L=lang==='th'?1:0;
const t={}; for(const k in T) t[k]=T[k][L];
const xn=k=>X[k][L];
const set=o=>this.setState(o);
const go=(s,o)=>set({toast:null,confirm:null,sheet:false,...(o||{}),stack:[...S.stack,screen],screen:s});
const tab=s=>set({toast:null,confirm:null,sheet:false,stack:[],screen:s});
const HOMEOF={ladder:'events',post:POSTS.find(p=>p.id===postId).ev?'events':'home',profile:'home',credits:'home',pick:'log',sets:'log',friend:'friends',add:'friends'};
const back=()=>{const st=S.stack.slice();const p=st.pop()||HOMEOF[screen]||'home';set({toast:null,confirm:null,stack:st,screen:p});};
// numbers
const tot=d=>sum(d.items.map(i=>sum(i.s)));
const calc=hist=>{const by={...EARLY};hist.forEach(d=>{by[d.d]=tot(d);});let wk=0;for(let i=22;i<=28;i++)wk+=by[i]||0;
 const pr={};for(const k in PR)pr[k]={r:PR[k][0],d:PR[k][1],k:PR[k][2]};hist.forEach(d=>d.items.forEach(i=>i.s.forEach((r,j)=>{const k=i.k&&i.k[j];if(score(r,k)>score(pr[i.x].r,pr[i.x].k))pr[i.x]={r,k,d:d.d};})));return{by,wk,pr};};
const N=calc(S.hist);
const people=(wk,sc)=>{const a=S.ids.map(id=>({id,name:FR[id].name,reps:FR[id].reps}));if(sc==='gym'){GYM.forEach(g=>a.push({name:g[0],reps:g[1]}));if(!S.ids.includes('jane'))a.push({name:'Jane',reps:FR.jane.reps});['mint','bank','fern','non'].forEach(id=>{if(!S.ids.includes(id))a.push({name:FR[id].name,reps:FR[id].reps});});}a.push({me:1,name:t.you,reps:wk});return a.sort((x,y)=>y.reps-x.reps);};
const list=people(N.wk,scope), my=list.findIndex(p=>p.me), top=list[0].reps, above=list[my-1];
const gap=above?above.reps-N.wk+1:0;
const dm=d=>d+(L?' ธ.ค.':' Dec');
const openFriend=id=>()=>go('friend',{friend:id});
const post=p=>{const w=x=>x[L];return{title:w(p.title),when:w(p.when),short:w(p.short),spots:p.spots?w(p.spots):'',day:Array.isArray(p.day)?w(p.day):p.day,df:p.live?'38px':'68px',big:p.live?'80px':'92px',live:!!p.live,mon:p.mon&&w(p.mon),isEvent:!!p.ev,hasBy:!!p.by,by:p.by?(L?'สนับสนุนโดย '+p.by:'With '+p.by):'',isNews:!p.ev,body:w(p.body),pic:PIC[p.pic],bg:p.ev?Y:K,fg:p.ev?ON:W,pb:p.ev?'22px':'0px',pt:p.ev?'22px':'14px',parts:p.parts.map(q=>({h:w(q.h),w:q.w+'px',rows:q.rows.map(z=>({a:Array.isArray(z[0])?w(z[0]):z[0],b:Array.isArray(z[1])?w(z[1]):z[1]}))})),open:()=>go('post',{post:p.id,c:9})};};
const evs=POSTS.filter(p=>p.ev);
const fr=id=>{const f=FR[id];return{...face(f.name,PIC[id]),name:f.name,doing:f.now?xn(f.now):'',ago:f.ago?(L?f.ago+' นาทีที่แล้ว':f.ago+' min ago'):'',last:f.last?f.last[L]:'',open:openFriend(id)};};
// set logger
const demo=start==='sets'&&!S.sets;
const best=p=>p.k?p.k+'\u00a0'+t.kg+'\u00a0×\u00a0'+p.r:p.r+'\u00a0'+t.reps;
const one=(r,k)=>k?k+'×'+r:r;
const cx=S.x||'bench', lift=!!LIFT[cx], kgs=lift?(S.kg||[50,55,60]):null, sets=S.sets||[10,12,13], act=demo?2:(S.act||0), editing=S.edit||null;
const base=calc(editing?S.hist.map(d=>d.d===editing.d?{...d,items:d.items.filter((_,i)=>i!==editing.i)}:d):S.hist).pr[cx];
const put=(s,a,k)=>set({x:cx,sets:s,kg:k||kgs,act:a,confirm:null});
const beats=(r,j)=>score(r,kgs&&kgs[j])>score(base.r,base.k);
const isPR=beats(sets[act],act);
const save=()=>{let h=S.hist.map(d=>({...d,items:d.items.slice()}));
 if(editing)h.find(d=>d.d===editing.d).items[editing.i]={x:cx,s:sets,k:kgs};
 else{let d=h.find(q=>q.d===28);if(!d){d={d:28,items:[]};h=[d,...h];}d.items.unshift({x:cx,s:sets,k:kgs});}
 const M=calc(h),b=people(N.wk,'friends').findIndex(p=>p.me),after=people(M.wk,'friends'),a=after.findIndex(p=>p.me);
 const pr=sets.some(beats);
 const A=pr?t.newPR+' '+xn(cx)+' '+best(M.pr[cx]):(L?'บันทึกแล้ว':'Saved');
 const B=a<b?(L?'แซง '+after[a+1].name+' แล้ว ตอนนี้อันดับ '+(a+1)+' ในกลุ่มเพื่อน':'You passed '+after[a+1].name+'. Now #'+(a+1)+' among friends.'):(editing?'':(L?'เพื่อนๆ รู้แล้วว่าคุณอยู่ที่ยิม':'Your friends know you are at the gym.'));
 set({hist:h,screen:'log',stack:[],sets:null,x:null,act:0,edit:null,confirm:null,toast:{a:A,b:B},fresh:pr?[...S.fresh,cx]:S.fresh});};
const pickPhoto=e=>{const file=e.target.files&&e.target.files[0];if(!file)return;const rd=new FileReader();
 rd.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),n=Math.min(im.width,im.height);c.width=c.height=400;c.getContext('2d').drawImage(im,(im.width-n)/2,(im.height-n)/2,n,n,0,0,400,400);
 set({photo:c.toDataURL('image/jpeg',.85),sheet:false,toast:{a:L?'เปลี่ยนรูปแล้ว':'Looking good',b:L?'เพื่อนจะเห็นรูปนี้บนหน้าอันดับ':'Your picture now shows on the ladder board.'}});};im.onerror=()=>set({sheet:false,toast:{a:L?'เปิดรูปนี้ไม่ได้':'Can’t open that file',b:L?'ลองเลือกรูปอื่น':'Try another picture.'}});im.src=rd.result;};rd.readAsDataURL(file);};
const removeSet=()=>{if(sets.length>1){const s=sets.filter((_,i)=>i!==act);put(s,Math.min(act,s.length-1),kgs&&kgs.filter((_,i)=>i!==act));return;}
 if(!editing){back();return;}
 const h=S.hist.map(d=>d.d===editing.d?{...d,items:d.items.filter((_,i)=>i!==editing.i)}:d).filter(d=>d.items.length);
 set({hist:h,screen:'log',stack:[],sets:null,x:null,edit:null,toast:{a:L?'ลบแล้ว':'Deleted',b:xn(cx)}});};
const pill=(on,label,pick)=>({on,label,pick,bg:on?Y:C2,fg:on?ON:W});
const wd=d=>WD[d%7][L]; // 28 Dec 2026 is a Monday
const weekD=[22,23,24,25,26,27,28], mx=Math.max(...weekD.map(d=>N.by[d]||0),1);
const td=S.hist.find(d=>d.d===28)||{d:28,items:[]};
const gd=Object.keys(N.by).filter(k=>N.by[k]>0);
const fin=S.c>UP[1], count=Math.min(S.c,UP[1]);
const board=[...DONE,...(fin?[UP]:[])].sort((a,b)=>b[1]-a[1]);
const ahead=board.filter(p=>p[1]>=count&&p[0]!==UP[0]).pop();
const contest={...face(UP[0],PIC.arm),name:UP[0],count,note:fin?(L?'จบที่อันดับ ':'Finishes #')+(board.findIndex(p=>p[0]===UP[0])+1):(L?'อีก '+(ahead[1]-count+1)+' ครั้ง แซง '+ahead[0]:(ahead[1]-count+1)+' more to beat '+ahead[0]),
 rows:board.map((p,i)=>{const id=p[0].toLowerCase(),on=p[0]===UP[0];return{...face(p[0],PIC[id]),n:i+1,name:p[0],reps:p[1],w:Math.round(52+48*p[1]/board[0][1])+'%',bg:on?Y:C2,fg:on?ON:W,rankColor:on?YT:G,open:S.ids.includes(id)?openFriend(id):()=>{}};})};
const cells=[{n:'',bg:'transparent',fg:W}];for(let i=1;i<=31;i++){const g=N.by[i]>0;cells.push({n:i,bg:g?Y:i>28?'transparent':C1,fg:g?ON:G});}
const f=FR[fid];
const cmp=(label,a,b)=>({label,me:a,them:b,mc:a>=b?YT:G,tc:b>=a?W:G});
const TB=['home','events','log','progress','friends'];
const noTabs=['signin','sets','lock'].includes(screen);
const curTab=HOMEOF[screen]||screen;
const is={};['signin','home','events','post','profile','log','pick','sets','progress','ladder','friends','friend','add','lock','credits'].forEach(k=>{is[k]=k===screen;});
return {
t,lang,is,me:face('Beam',photo),them:face(FR[fid].name,PIC[fid]),sheet:sheet&&screen==='profile',photoLabel:photo?t.changePhoto:t.addPhoto,openSheet:()=>set({sheet:true,toast:null}),closeSheet:()=>set({sheet:false}),removePhoto:()=>set({photo:null,sheet:false}),pickPhoto,
later:evs.slice(1).map(post),topNews:post(POSTS.find(p=>!p.ev)),dl:L?1.4:1.08,rootH:(+this.props.tall||844)+'px',back,
phone:S.phone,code:S.code,setPhone:e=>set({phone:e.target.value}),setCode:e=>set({code:e.target.value.replace(/[^0-9]/g,'')}),
isPhone:step==='phone',isCode:step==='code',toCode:()=>set({screen:'signin',step:'code'}),toPhone:()=>set({screen:'signin',step:'phone'}),enter:()=>tab('home'),
flipLang:()=>set({lang:L?'en':'th'}),
openProfile:()=>go('profile'),openCredits:()=>go('credits'),openEvents:()=>tab('events'),openLadder:()=>go('ladder'),logNew:()=>go('pick'),openAdd:()=>go('add',{qr:'mine'}),openMint:openFriend('mint'),
next:{...post(evs[0]),pic:'img/header.jpg'},events:evs.map((p,i)=>({...post(p),bg:i===0?Y:C1,fg:i===0?ON:W,head:i===1})),live:contest,news:POSTS.filter(p=>!p.ev).slice(1).map(post),post:post(POSTS.find(p=>p.id===postId)),
inGym:S.ids.filter(i=>FR[i].now).map(fr),others:S.ids.filter(i=>!FR[i].now).map(fr),
langs:[pill(!!L,'ไทย',()=>set({lang:'th'})),pill(!L,'English',()=>set({lang:'en'}))],
signOut:()=>set({screen:'signin',step:'phone',stack:[],confirm:null}),
askDelete:()=>S.confirm==='del'?set({screen:'signin',step:'phone',stack:[],confirm:null}):set({confirm:'del'}),deleteLabel:S.confirm==='del'?t.delSure:t.del,
days:S.hist.map(d=>({n:d.d,color:d.d===28?YT:W,wd:d.d===28?(L?'วันนี้':'Today'):wd(d.d),total:tot(d)+' '+t.reps,items:d.items.map((i,k)=>({name:xn(i.x),unit:i.k?t.kgReps:t.reps,aria:xn(i.x)+', '+(i.k?t.kgReps:t.reps)+': '+i.s.map((r,j)=>one(r,i.k&&i.k[j])).join(', '),sets:i.s.map((r,j)=>one(r,i.k&&i.k[j])),open:()=>go('sets',{x:i.x,sets:i.s.slice(),kg:i.k?i.k.slice():null,act:0,edit:{d:d.d,i:k}})}))})),
exercises:Object.keys(X).map(k=>({name:xn(k),pr:best(N.pr[k]),pick:()=>go('sets',{x:k,sets:[LIFT[k]?10:Math.min(10,N.pr[k].r-1)],kg:LIFT[k]?[LIFT[k]]:null,act:0,edit:null})})),
cur:{name:xn(cx),reps:sets[act],kg:kgs&&kgs[act],lift,body:!lift,setLabel:(lift?(L?'เซต ':'Set '):(L?'จำนวนครั้ง เซต ':'Reps in set '))+(act+1),isPR,notPR:!isPR,prText:(L?'PR ของคุณ ':'Your PR ')+best(base),sets:sets.map((r,i)=>({r:one(r,kgs&&kgs[i]),f:lift?'20px':'26px',on:i===act,aria:(L?'เซต ':'Set ')+(i+1)+', '+one(r,kgs&&kgs[i])+' '+(lift?t.kgReps:t.reps),bg:i===act?Y:C2,fg:i===act?ON:W,pick:()=>put(sets,i)}))},
minus:()=>put(sets.map((r,i)=>i===act?Math.max(1,r-1):r),act),plus:()=>put(sets.map((r,i)=>i===act?Math.min(99,r+1):r),act),
lessKg:()=>put(sets,act,kgs.map((k,i)=>i===act?Math.max(2.5,k-2.5):k)),moreKg:()=>put(sets,act,kgs.map((k,i)=>i===act?Math.min(300,k+2.5):k)),
addSet:()=>put([...sets,sets[sets.length-1]],sets.length,kgs&&[...kgs,kgs[kgs.length-1]]),save,removeSet,removeLabel:sets.length>1?t.removeSet:t.delLog,
today:{total:tot(td),items:td.items.map(i=>({name:xn(i.x),unit:i.k?t.kgReps:t.reps,sets:i.s.slice(0,4).map((r,j)=>one(r,i.k&&i.k[j]))}))},
week:{total:N.wk,days:weekD.map(d=>{const v=N.by[d]||0;return{label:v||'',wd:wd(d),h:v?Math.round(24+76*v/mx)+'px':'6px',bg:!v?C2:d===28?Y:'#85817A'};})},
month:{days:gd.length,cells,text:L?'รวม '+sum(gd.map(k=>N.by[k]))+' ครั้งในเดือนธันวาคม':sum(gd.map(k=>N.by[k]))+' reps in December'},
prs:Object.keys(X).map(k=>({r:N.pr[k].k||N.pr[k].r,unit:LIFT[k]?t.kg:t.reps,sub:N.pr[k].k?N.pr[k].r+' '+t.reps+', ':'',name:xn(k),date:dm(N.pr[k].d),bg:S.fresh.includes(k)?Y:C1,fg:S.fresh.includes(k)?ON:W})),
scopes:[pill(scope==='friends',t.friends,()=>set({scope:'friends'})),pill(scope==='gym',t.gym,()=>set({scope:'gym'}))],
rank:{n:my+1,text:above?(L?'อีก '+gap+' ครั้ง แซง '+above.name:gap+' reps to pass '+above.name):(L?'คุณอยู่อันดับหนึ่ง':'You are on top')},
rungs:list.map((p,i)=>({...face(p.me?'Beam':p.name,p.me?photo:PIC[p.name.toLowerCase()]),n:i+1,name:p.name,reps:p.reps,w:Math.round(52+48*p.reps/top)+'%',bg:p.me?Y:C2,fg:p.me?ON:W,rankColor:p.me?YT:G,open:p.me?()=>tab('progress'):p.id?openFriend(p.id):()=>{}})),
vs:{me:N.wk,them:f.reps,name:f.name,rows:[cmp(t.gymDaysCap,weekD.filter(d=>N.by[d]).length,f.days),...Object.keys(f.pr).map(k=>cmp('PR '+xn(k)+' ('+(LIFT[k]?t.kg:t.reps)+')',N.pr[k].k||N.pr[k].r,f.pr[k]))]},
askRemove:()=>S.confirm==='rm'?set({ids:S.ids.filter(i=>i!==fid),screen:'friends',stack:[],confirm:null,toast:{a:L?'ลบเพื่อนแล้ว':'Friend removed',b:f.name}}):set({confirm:'rm'}),removeFriendLabel:S.confirm==='rm'?t.removeSure:t.remove,
qrMine:qr==='mine',qrScan:qr==='scan',qrTabs:[pill(qr==='mine',t.myCode,()=>set({qr:'mine'})),pill(qr==='scan',t.scan,()=>set({qr:'scan'}))],
scan:()=>set({ids:S.ids.includes('jane')?S.ids:[...S.ids,'jane'],screen:'friends',stack:[],toast:{a:L?'เพิ่ม Jane แล้ว':'Jane added',b:L?'ตอนนี้เห็นผลของกันและกันได้แล้ว':'You can now see each other’s progress.'}}),
hasToast:!!S.toast,toast:S.toast||{a:'',b:''},hasTabs:!noTabs,
tabs:TB.map(k=>({label:t[k],d:IC[k],go:()=>tab(k),cur:curTab===k?'page':undefined,fg:curTab===k?W:G,bg:curTab===k?Y:'transparent',ic:curTab===k?ON:G}))
};
}
}
