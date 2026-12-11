const m_noua=document.querySelector("#scriemisiune-noua");
const buton=document.querySelector("#buton");
const adaug_misiune=document.querySelector(".misiuni"); 
//document.querySelector selecteaza primul element HTML din pagina care coresp unui selector css specificat(tag,clasa,id etc)
buton.addEventListener("click", function()
{
    if(m_noua.value.trim()==="")
        return;
    const randNou=document.createElement("li"); //creaza un li si il pune in var randNou
    const casuta=document.createElement("input");
    casuta.type="checkbox";
    randNou.textContent=m_noua.value;
    randNou.prepend(casuta);
    adaug_misiune.appendChild(randNou); //in lista vei adauga var randNou
    m_noua.value=""; //dupa ce adaugi misiunea, searchbarul se goleste

});
