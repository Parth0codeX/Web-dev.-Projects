const cards = document.querySelectorAll(".card");
const lists = document.querySelectorAll(".list");
 for(const card of cards)
 {
    card.addEventListener("dragstart",dstart)
    card.addEventListener("dragend",dend) /// element.addEventListener("event", function);
 }
  for(const list of lists)
  {
    list.addEventListener("dragover",dover)
    list.addEventListener("dragenter",denter)
    list.addEventListener("dragleave",dleave)
    list.addEventListener("drop",Drop)

  }
   function dstart(e)
  {
    e.dataTransfer.setData("text/plain",this.id);

  }
  function dend(){
    console.log("event completed");
  }
  
  function dover(e){
    e.preventDefault();
  }
  function denter(e)
  {
    e.preventDefault();
    this.classList.add("over");
  }
  function dleave(e)
  {
    this.classList.remove("over");
  }
  function Drop(e)
  {
    const id = e.dataTransfer.getData("text/plain");
    const card  = document.getElementById(id);
    this.appendChild(card);
    this.classList.remove("over");
  }

