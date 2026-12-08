/* ============ RASMLARNI ALMASHTIRISH ============
 1) Rasmni images/ papkasiga tashlang (JPG/PNG/WEBP).
 2) Quyidagi yo'lni (masalan 'images/han.jpg') o'zingizning fayl nomingizga o'zgartiring
    yoki rasmni aynan shu nom bilan saqlang - boshqa hech narsa kerak emas.
 Fayl topilmasa, images/placeholder.svg ko'rsatiladi. */
const SITE={
  hero:'images/sas2.jpg',
  tech:'images/sas2.jpg',
  about:['images/sas2.jpg','images/sas.jpg','images/sas2.jpg'],
  /* Rang tugmalari: agar images/hero-<id>.jpg bo'lsa o'sha rasm chiqadi, bo'lmasa taxminiy CSS rang filtri */
  colors:[
    {id:'red',hex:'#c8102e',f:'sepia(1) saturate(5) hue-rotate(-35deg)'},
    {id:'silver',hex:'#c9ccd1',f:'grayscale(1) brightness(1.3)'},
    {id:'navy',hex:'#1e3a8a',f:'sepia(1) saturate(5) hue-rotate(170deg) brightness(.8)'},
    {id:'gray',hex:'#6b7280',f:'none'},
    {id:'graphite',hex:'#3b4252',f:'grayscale(1) brightness(.7)'},
    {id:'sky',hex:'#7fb4e0',f:'sepia(1) saturate(3) hue-rotate(165deg) brightness(1.1)'},
    {id:'stone',hex:'#8a8a8a',f:'grayscale(1) brightness(.9)'},
    {id:'black',hex:'#111111',f:'grayscale(1) brightness(.45)'},
    {id:'green',hex:'#2f7d4f',f:'sepia(1) saturate(4) hue-rotate(70deg) brightness(.85)'}
  ]
};
/* Modellar (demo ma'lumot, rasmiy emas). Yangi model qo'shish uchun qator nusxalang. */
const MODELS=[
 {id:'han',name:'BYD Han',cat:'sedan',img:'images/han.jpg',price:38000,bat:'85.4 kWh',range:605,speed:185,acc:3.9},
 {id:'qin-plus',name:'BYD Qin Plus',cat:'sedan',img:'images/qin-plus.jpg',price:25000,bat:'53.8 kWh',range:510,speed:180,acc:7.3},
 {id:'atto-3',name:'BYD Atto 3',cat:'suv',img:'images/atto-3.jpg',price:29000,bat:'60.5 kWh',range:420,speed:160,acc:7.3},
 {id:'song-plus',name:'BYD Song Plus',cat:'suv',img:'images/song-plus.jpg',price:33000,bat:'71.7 kWh',range:505,speed:170,acc:8.6},
 {id:'seal-u',name:'BYD Seal U',cat:'suv',img:'images/seal-u.jpg',price:35000,bat:'71.8 kWh',range:500,speed:175,acc:7.9},
 {id:'seal',name:'BYD Seal',cat:'sedan',img:'images/seal.jpg',price:42000,bat:'82.5 kWh',range:570,speed:180,acc:3.8},
 {id:'tang',name:'BYD Tang',cat:'suv',img:'images/tang.jpg',price:48000,bat:'86.4 kWh',range:530,speed:180,acc:4.6},
 {id:'dolphin',name:'BYD Dolphin',cat:'hatch',img:'images/dolphin.jpg',price:19000,bat:'44.9 kWh',range:405,speed:150,acc:7.0},
 {id:'sealion-7',name:'BYD Sealion 7',cat:'suv',img:'images/sealion-7.jpg',price:45000,bat:'82.5 kWh',range:550,speed:215,acc:4.5},
 {id:'yuan-plus',name:'BYD Yuan Plus',cat:'suv',img:'images/yuan-plus.jpg',price:27000,bat:'60.5 kWh',range:430,speed:160,acc:7.3}
];
const FEATURED=['seal','tang','dolphin','atto-3','han','song-plus'];
const DEALERS=['Tashkent','Samarkand','Bukhara','Andijan'];
