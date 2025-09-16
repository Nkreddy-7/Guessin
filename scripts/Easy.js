const Eimg = [
  { img: "Easyimg/1" },
  { img: "Easyimg/2" },
  { img: "Easyimg/3" },
  { img: "Easyimg/4" },
];

export let Easyimghtml='';
Eimg.forEach((i)=>{
    Easyimghtml += `<img src="${i.img}.jpg" alt="${i.img}">`;
})
