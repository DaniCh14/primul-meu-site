const m_noua=document.querySelector("#scriemisiune-noua");
const buton=document.querySelector("#buton");
const adaug_misiune=document.querySelector(".misiuni"); 
const afisajXp=document.querySelector("#pt-xp");
let xp= 0;//let pt a se putea schimba val lui xp
//document.querySelector selecteaza primul element HTML din pagina care coresp unui selector css specificat(tag,clasa,id etc)
buton.addEventListener("click", function()
{
    if(m_noua.value.trim()==="")
        return;

    const randNou=document.createElement("li"); //creaza un li si il pune in var randNou
    const casuta=document.createElement("input");
    casuta.type="checkbox";
    const textMisiune=document.createElement("span");
    textMisiune.textContent=m_noua.value;
    randNou.append(casuta, textMisiune);

    casuta.addEventListener("change", function()
    {
        sterge.disabled=!casuta.checked;
        if(casuta.checked)
            xp+=10;
        else
            xp-=10;

        afisajXp.textContent=xp;
    randNou.classList.toggle("gata",casuta.checked); //asta va lucra doar pe randurile noi
    });
    const sterge=document.createElement("button"); //cream un elem de tip "button, mai exact butonul pt stergere"
    sterge.disabled=true;

    sterge.classList.add("sterge"); //adauga clasa sterge butonului de stergere
    sterge.textContent="Sterge";
    sterge.addEventListener("click", function()
    {
        randNou.remove(); //sterge randul 
    });

    randNou.append(sterge);

    adaug_misiune.appendChild(randNou); //in lista vei adauga var randNou
    m_noua.value=""; //dupa ce adaugi misiunea, searchbarul se goleste



});
