
// -------------------------------------------- //

// const tabbox = document.querySelector(".tabs-listed");
// let isDragging = false;
// arrowIcons = document.querySelectorAll(".icon");

// const handleIcons = () =>{
//   let scrollVal = Math.round(tabbox.scrollLeft);
//   let maxScrollableWidth = tabbox.scrollWidth - tabbox.clientWidth;
//   arrowIcons[0].parentElement.display = scrollVal > 0 ? "flex" : "none";
//   arrowIcons[1].parentElement.display = maxScrollableWidth > scrollVal > 1 ? "flex" : "none";
// }

// arrowIcons.forEach(icon => {
//   icon.addEventListener("click", () => {
//     console.log(icon.id);
//     tabbox.scrollLeft += icon.id === "leftMove" ? -350 : 350;
//     handleIcons();
//   });
// });



// const dragging = (e) => {
//   if (!isDragging) return;
//   tabbox.scrollLeft -= e.movementX;
//   tabbox.classList.add("dragging");
//   handleIcons();
// }

// const dragStop = () => {
//   isDragging = false;
//   tabbox.classList.remove("dragging");
// }


// tabbox.addEventListener("mousemove", dragging);
// tabbox.addEventListener("mousedown", () => isDragging = true );
// document.addEventListener("mouseup", dragStop);


const carousel = document.querySelector(".carousel-slider");
firstImage = document.querySelectorAll("img")[0];
arrowIcons = document.querySelectorAll(".icon");

let isDragstart = false, prevPageX, prevScrollLeft;
let firstImageWidth = firstImage.clientWidth + 14;


arrowIcons.forEach(icon => {
  icon.addEventListener("click", () => {
    carousel.scrollLeft += icon.id == "leftMove" ? firstImageWidth : firstImageWidth;
  });
});

const dragStart = (e) =>{
  isDragstart = true;
  prevPageX = e.pageX;
  prevScrollLeft = carousel.scrollLeft;
}

const dragStop = () => {
  isDragstart = false;
}

const dragging = (e) => {
  if(!isDragstart) return;
  e.preventDefault();
  let positionDiff = e.pageX - prevPageX;
  carousel.scrollLeft = e.pageX;
  carousel.scrollLeft = prevScrollLeft - positionDiff;
}


carousel.addEventListener("mousemove" , dragging);
carousel.addEventListener("mousedown", dragStart);
carousel.addEventListener("mouseup", dragStop);
