import { Easyimghtml } from "./scripts/Easy.js";
import { Mediumimghtml } from "./scripts/Medium.js";
import { Hardimghtml } from "./scripts/Hard.js";


/*calling sections*/
const Easy = document.getElementById("Eclick");
const Medium = document.getElementById("Mclick");
const Hard = document.getElementById("Hclick");

const level=document.getElementById("level")
const EasyLevel = document.getElementById("Easylevel");
const MediumLevel = document.getElementById("Mediumlevel");
const HardLevel = document.getElementById("Hardlevel");

Easy.addEventListener("click",()=>{
   level.style.display="none";
   EasyLevel.style.display = "block";
   MediumLevel.style.display = "none";
   HardLevel.style.display = "none";
  
})


Medium.addEventListener("click", () => {
  level.style.display = "none";
  EasyLevel.style.display = "none";
  MediumLevel.style.display = "block";
  HardLevel.style.display = "none";
});

Hard.addEventListener("click", () => {
  level.style.display = "none";
  EasyLevel.style.display = "none";
  MediumLevel.style.display = "none";
  HardLevel.style.display = "block";
});

/*easy,Medium,hard section code for image container*/

document.getElementById("image-container-e").innerHTML =Easyimghtml;
document.getElementById("image-container-m").innerHTML = Mediumimghtml;
document.getElementById("image-container-h").innerHTML = Hardimghtml;


