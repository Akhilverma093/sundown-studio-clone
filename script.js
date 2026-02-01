// const scroll = new LocomotiveScroll({
//   el: document.querySelector("#main"),
//   smooth: true,
// });


// cursor on main page
function cursorani(){
let main=document.querySelector("#main")
let cursor=document.querySelector("#cursor")
let page4=document.querySelector("#designproexe")
let page7=document.querySelector("#page7")
main.addEventListener("mousemove",function(dets){
  gsap.to(cursor,{
    x:dets.x,
    y:dets.y,
    duration:0.7,
  })

})

designproexe.addEventListener("mouseenter",function(){
 cursor.innerHTML=""
  gsap.to(cursor,{
    backgroundColor:"#fff",
    scale:1.5
  })
})
designproexe.addEventListener("mouseleave",function(){
 cursor.innerHTML=""
  gsap.to(cursor,{
    backgroundColor:"#000000",
    scale:1
  })
})
page7.addEventListener("mouseenter",function(){
 cursor.innerHTML=""
  gsap.to(cursor,{
    backgroundColor:"#fff",
    scale:1.5
  })
})
page7.addEventListener("mouseleave",function(){
 cursor.innerHTML=""
  gsap.to(cursor,{
    backgroundColor:"#000000",
    scale:1
  })
})
}
cursorani();




function page4animation(){
   var elemC = document.querySelector("#elem-container")
    var fixed = document.querySelector("#fixed-image")
    elemC.addEventListener("mouseenter", function () {
        fixed.style.display = "block"
    })
    elemC.addEventListener("mouseleave", function () {
        fixed.style.display = "none"
    })


    // let elem1=document.querySelector("#elem1")
    // elem1.addEventListener("mouseenter",function(){
    //   var image = elem1.getAttribute("data-image")
    //   fixed.style.backgroundImage =`url(${image})`
    // })

    let elems=document.querySelectorAll(".elem")
    elems.forEach(function(e){
      e.addEventListener("mouseenter",function(){
        var image=e.getAttribute("data-image")
        fixed.style.backgroundImage=`url(${image})`
      })

    })
}
page4animation();


    //page4 click system
  //   let linetext=document.querySelectorAll("#linetext")
  //   let h1=document.querySelector("#linetext")

  // linetext.forEach(function(e){
  //   e.addEventListener("click",function(){
  //     h1.style.color="#fff"

  //   })
  // })

// swiper code

function swiperAnimation(){
  var swiper = new Swiper(".mySwiper", {
      slidesPerView: "auto",
      centeredSlides: true,
      spaceBetween: 60,
    
    });

}
swiperAnimation();
 
//menu
 function menuani(){
   var menu = document.querySelector("nav h3")
    var full = document.querySelector("#full-scr")
    var navimg = document.querySelector("nav img")
    var flag = 0
    menu.addEventListener("click", function () {
        if (flag == 0) {
            full.style.top = 0
            navimg.style.opacity = 0
            flag = 1
        } else {
            full.style.top = "-100%"
            navimg.style.opacity = 1
            flag = 0
        }
    })

 }
 menuani();


 //loader animation
var loader=document.querySelector("#loader")
 setTimeout(function(){
loader.style.top="-100%"
 },4000)

