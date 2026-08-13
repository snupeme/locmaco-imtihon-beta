const desserts={
 red:{name:'Red Velvet',icon:'❤️',color:'Qizil',traits:['bright','bold'],tastes:['cream','classic'],ingredients:'Qizil biskvit va mayin krem-chiz',allergens:['sut','glyuten'],drink:'Vanilli Raf',desc:'Yorqin, xarizmatik va diqqat markazida bo‘lishni yoqtiradigan ruhingizga mos.'},
 pink:{name:'Safia pushti',icon:'🌸',color:'Pushti',traits:['romantic','gentle'],tastes:['vanilla','fruit'],ingredients:'Vanilli biskvit va bananli krem',allergens:['sut','glyuten'],drink:'Qulupnay siropli Latte',desc:'Nazokatli, romantik va iliq kayfiyatingizni nozik pushti estetika aks ettiradi.'},
 malinka:{name:'Malinka',icon:'🫐',color:'Pushti',traits:['gentle','airy'],tastes:['berry','fruit'],ingredients:'Malina, bananli krem va yumshoq biskvit',allergens:['sut','glyuten'],drink:'Malina siropli Iced coffee',desc:'Muloyim, yengil va rezavorlardek tetik xarakteringiz bilan uyg‘un.'},
 dari:{name:'Dari',icon:'🍓',color:'Oq-qizil',traits:['elegant','romantic'],tastes:['berry','cream'],ingredients:'Oq biskvit, malina konfiti va nafis krem',allergens:['sut','glyuten'],drink:'Cappuccino',desc:'Nafislik va hissiyot uyg‘unligini sevishingiz bu desertda yorqin namoyon bo‘ladi.'},
 berry:{name:'Berry Cake',icon:'🍒',color:'Rezavor',traits:['bright','airy'],tastes:['berry','fruit'],ingredients:'Rezavorlar, mevali konfit va yengil biskvit',allergens:['sut','glyuten'],drink:'Rezavor siropli Iced coffee',desc:'Quvnoq, ochiq va yangilikka chanqoq tabiatingiz uchun rangli tanlov.'},
 snickers:{name:'Snickers',icon:'🍫',color:'Shokolad',traits:['bold','active'],tastes:['chocolate','caramel'],ingredients:'Shokolad, iris va araxis',allergens:['yong‘oq','sut','glyuten'],drink:'Kuchli Americano',desc:'Qat’iyatli, quvvatga boy va kuchli ta’mlarni qadrlaydigan xarakteringizga mos.'},
 forest:{name:'Black Forest',icon:'🍫',color:'To‘q',traits:['bold','classic'],tastes:['chocolate','berry'],ingredients:'Shokoladli biskvit, qaymoq va olcha',allergens:['sut','glyuten'],drink:'Mocha',desc:'Salmoqli, ishonchli va chuqur didingizga boy shokolad-meva uyg‘unligi yarashadi.'},
 tiramisu:{name:'Tiramisu',icon:'☕',color:'Jigar rang',traits:['classic','elegant'],tastes:['coffee','cream'],ingredients:'Qahvali qatlam, maskarpone kremi va kakao',allergens:['sut','glyuten','tuxum'],drink:'Espresso',desc:'Klassik did, vazminlik va qahva muhabbatingizni bir desertda jamlaydi.'},
 raffaello:{name:'Raffaello',icon:'🥥',color:'Oq',traits:['airy','elegant'],tastes:['vanilla','cream'],ingredients:'Oq biskvit, kokos, krem va bodom',allergens:['yong‘oq','sut','glyuten'],drink:'Kokos siropli Latte',desc:'Toza estetika, yengillik va nafislikka bo‘lgan mehringizga juda mos.'},
 sebastian:{name:'San-Sebastian',icon:'🍰',color:'Krem',traits:['elegant','calm'],tastes:['cheese','cream'],ingredients:'Krem-chiz asosidagi pishirilgan chizkeyk',allergens:['sut','tuxum'],drink:'Cappuccino',desc:'Vazmin, estetik va detallarni qadrlaydigan tabiatingizga mos klassika.'},
 lotus:{name:'Lotus Cheesecake',icon:'🍮',color:'Oltinrang',traits:['classic','calm'],tastes:['caramel','cheese'],ingredients:'Krem-chiz, Lotus pechenyesi va karamel',allergens:['sut','glyuten'],drink:'Karamel siropli Latte',desc:'Iliq, xotirjam va shinam kayfiyatni sevishingiz oltinrang ta’mda aks etadi.'},
 fruit:{name:'Mevali shakarsiz desert',icon:'🌿',color:'Tabiiy',traits:['active','airy'],tastes:['fruit','berry'],ingredients:'Yangi mevalar va shakarsiz yengil asos',allergens:[],drink:'Siropsiz Americano',desc:'Faol, erkin va salomatlikka e’tiborli yashash tarzingizga mos yengil tanlov.'}
};
const colorMap={red:['red'],pink:['pink','malinka'],dark:['snickers','forest','tiramisu'],white:['raffaello','sebastian'],gold:['lotus'],berry:['dari','berry','malinka']};
const Q=[
['Rang','Sizga eng yoqadigan rang qaysi?',[['Qizil','color:red'],['Pushti','color:pink'],['Shokolad yoki jigar rang','color:dark'],['Oq yoki krem','color:white']]],
['Xarakter','O‘zingizni qaysi so‘z bilan ifodalaysiz?',[['Yorqin va sho‘x','bright'],['Nazokatli va romantik','romantic'],['Vazmin va estetik','elegant'],['Qat’iyatli va faol','bold']]],
['Ta’m','Qaysi ta’m sizni ko‘proq jalb qiladi?',[['Shokoladli','chocolate'],['Meva va rezavorli','berry'],['Vanilli va mayin','vanilla'],['Karamelli','caramel']]],
['Salomatlik','Yong‘oqqa allergiyangiz bormi?',[['Ha, qat’iyan mumkin emas','allergy:nut'],['Ehtiyot bo‘laman','allergy:nut'],['Yo‘q','classic'],['Bilmayman','allergy:nut']]],
['Energiya','Kundalik energiyangiz qanday?',[['Juda yuqori','active'],['Barqaror va kuchli','bold'],['Sokin','calm'],['Yengil, kayfiyatga bog‘liq','airy']]],
['Salomatlik','Sut yoki laktozaga cheklovingiz bormi?',[['Ha','allergy:milk'],['Kam iste’mol qilaman','allergy:milk'],['Yo‘q','cream'],['O‘simlik mahsulotini tanlayman','allergy:milk']]],
['Estetika','Qaysi ko‘rinish sizga yoqadi?',[['Minimalistik oq','color:white'],['Yorqin qizil','color:red'],['Nozik pushti','color:pink'],['Iliq oltinrang','color:gold']]],
['Salomatlik','Shakar bo‘yicha tanlovingiz qanday?',[['Shakarsiz','allergy:sugar'],['Parhezdaman','allergy:sugar'],['Me’yorida','gentle'],['Cheklovim yo‘q','bright']]],
['Ta’m','Qahvangiz qanday?',[['Espresso','coffee'],['Sutli Latte','cream'],['Mocha','chocolate'],['Mevali ichimlik','fruit']]],
['Salomatlik','Glyutenga cheklovingiz bormi?',[['Ha','allergy:gluten'],['Shubham bor','allergy:gluten'],['Yo‘q','classic'],['Kamroq iste’mol qilaman','allergy:gluten']]],
['Kayfiyat','Bugun sizga nima kerak?',[['Energiya','active'],['Sokinlik','calm'],['Romantika','romantic'],['Yangi taassurot','bright']]],
['Ta’m','Desert teksturasini tanlang',[['Kremsimon','cream'],['Yengil va havoyi','airy'],['Zich va boy','chocolate'],['Mevali','fruit']]],
['Xarakter','Qarorni qanday qabul qilasiz?',[['Tez va dadil','bold'],['O‘ylab, vazmin','elegant'],['Yuragim bilan','romantic'],['Erkin ravishda','airy']]],
['Rang','Bayram dasturxoni rangini tanlang',[['Rezavor ranglar','color:berry'],['Oq va krem','color:white'],['To‘q shokolad','color:dark'],['Oltinrang','color:gold']]],
['Ta’m','Qaysi hid sizga yoqadi?',[['Kakao','chocolate'],['Vanil','vanilla'],['Qahva','coffee'],['Rezavor','berry']]],
['Xarakter','Do‘stlaringiz sizni qanday biladi?',[['Samimiy','gentle'],['Xarizmatik','bright'],['Ishonchli','classic'],['Maqsadli','active']]],
['Ta’m','Desertdagi asosiy nota?',[['Pishloqli','cheese'],['Karamel','caramel'],['Malina','berry'],['Qaymoq','cream']]],
['Hayot tarzi','Ideal dam olish?', [['Faol sayohat','active'],['Shinam uy','calm'],['Chiroyli restoran','elegant'],['Bayram va do‘stlar','bright']]],
['Estetika','Suratda qaysi uslub yoqadi?',[['Yorqin','bright'],['Pastel','gentle'],['Klassik','classic'],['Minimal','elegant']]],
['Ta’m','Shirinlik og‘irligi qanday bo‘lsin?',[['Juda yengil','airy'],['Mayin','gentle'],['To‘yimli','bold'],['Muvozanatli','classic']]],
['Rang','Kiyimda qaysi rangni tanlaysiz?',[['Qizil','color:red'],['Pushti','color:pink'],['To‘q rang','color:dark'],['Oq-krem','color:white']]],
['Kayfiyat','Siz uchun mukammal oqshom?',[['Romantik','romantic'],['Jo‘shqin','bright'],['Sokin','calm'],['Faol','active']]],
['Ta’m','Meva tanlang',[['Malina','berry'],['Banan','fruit'],['Olcha','berry'],['Kokos','vanilla']]],
['Xarakter','Sovg‘ada nimani qadrlaysiz?',[['Nafislik','elegant'],['Hissiyot','romantic'],['Kutilmaganlik','bright'],['Foydalilik','active']]],
['Ichimlik','Qaysi ichimlik sizniki?',[['Americano','bold'],['Cappuccino','elegant'],['Latte','gentle'],['Iced coffee','bright']]],
['Estetika','Bezakni tanlang',[['Mevalar','berry'],['Shokolad','chocolate'],['Oq krem','cream'],['Karamel','caramel']]],
['Hayot tarzi','Tongingiz qanday boshlanadi?',[['Mashq bilan','active'],['Qahva bilan','coffee'],['Sekin va sokin','calm'],['Musiqa bilan','airy']]],
['Xarakter','Siz uchun muvaffaqiyat?',[['Cho‘qqi','bold'],['Muvozanat','calm'],['Muhabbat','romantic'],['E’tirof','bright']]],
['Ta’m','Oxirgi ta’m tanlovi',[['Boy shokolad','chocolate'],['Nafis krem','cream'],['Tetik meva','fruit'],['Iliq karamel','caramel']]],
['Yakun','Shirin lahzani kim bilan bo‘lishasiz?',[['Oila','classic'],['Sevimli inson','romantic'],['Do‘stlar','bright'],['O‘zim','elegant']]]
];
let total=0,index=0,history=[],scores={},limits={nut:false,milk:false,sugar:false,gluten:false};
const $=s=>document.querySelector(s),screens=['#start-screen','#quiz-screen','#result-screen'];
function show(s){screens.forEach(x=>$(x).classList.toggle('active',x===s))}
document.querySelectorAll('.mode').forEach(b=>b.onclick=()=>{total=+b.dataset.count;index=0;history=[];scores=Object.fromEntries(Object.keys(desserts).map(k=>[k,0]));limits={nut:false,milk:false,sugar:false,gluten:false};show('#quiz-screen');render()});
function render(){let q=Q[index];$('#progress-bar').style.width=`${index/total*100}%`;$('#progress-text').textContent=`${index+1} / ${total}`;$('#category').textContent=q[0];$('#question').textContent=q[1];$('#answers').innerHTML='';q[2].forEach((a,i)=>{let b=document.createElement('button');b.className='answer';b.innerHTML=`<b>${'ABCD'[i]}</b>${a[0]}`;b.onclick=()=>choose(a[1],i);$('#answers').append(b)})}
function apply(key,opt,dir=1){if(key.startsWith('allergy:')){let x=key.split(':')[1];if(dir>0)limits[x]=true;else limits[x]=history.slice(0,index).some(h=>h.key===key);return}if(key.startsWith('color:')){(colorMap[key.split(':')[1]]||[]).forEach(d=>scores[d]+=40*dir);return}let points=[30,20,10,20][opt];Object.entries(desserts).forEach(([d,p])=>{if(p.traits.includes(key)||p.tastes.includes(key))scores[d]+=points*dir})}
function choose(key,opt){history[index]={key,opt};apply(key,opt);if(++index>=total)result();else render()}
$('#back').onclick=()=>{if(!index)return;index--;let h=history[index];apply(h.key,h.opt,-1);render()};$('#quit').onclick=$('#restart').onclick=()=>show('#start-screen');
function result(){let allowed=Object.keys(desserts).filter(k=>{let a=desserts[k].allergens;return !(limits.nut&&a.includes('yong‘oq'))&&!(limits.milk&&a.includes('sut'))&&!(limits.gluten&&a.includes('glyuten'))});if(limits.sugar)allowed=['fruit'];if(!allowed.length)allowed=['fruit'];allowed.sort((a,b)=>scores[b]-scores[a]);let key=allowed[0],p=desserts[key],topColor=p.color;$('#dessert-icon').textContent=p.icon;$('#result-name').textContent=p.name;$('#match-value').textContent=`${scores[key]} ball`;$('#personality').textContent=p.desc;$('#aesthetic').textContent=`Sizning rang tanlovlaringiz ${topColor.toLowerCase()} estetika bilan uyg‘unlashdi. Bu shirinlik ko‘rinishi didingiz va kayfiyatingizni chiroyli ifodalaydi.`;$('#composition').textContent=p.ingredients;$('#drink').textContent=p.drink;let n=[];if(limits.nut)n.push('yong‘oq');if(limits.milk)n.push('sut/laktoza');if(limits.gluten)n.push('glyuten');if(limits.sugar)n.push('shakar');$('#safety').textContent=n.length?`${n.join(', ')} cheklovi hisobga olinib, mos kelmaydigan shirinliklar natijadan chiqarildi. Yakuniy tarkibni Safia xodimi bilan tasdiqlang.`:'Allergiya cheklovi ko‘rsatilmadi. Buyurtmadan oldin tarkibni xodim bilan tasdiqlash tavsiya etiladi.';show('#result-screen')}
