const Eimg = [
  { img: "Mediumimg/1" },
  { img: "Mediumimg/2" },
  { img: "Mediumimg/3" },
  { img: "Mediumimg/4" },
];

export let Mediumimghtml = "";
Eimg.forEach((i) => {
  Mediumimghtml += `<img src="${i.img}.jpg" alt="${i.img}">`;
});
