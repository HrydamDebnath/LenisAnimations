// Load Lenis
const lenis = new Lenis({
    smooth: true
});


gsap.registerPlugin(ScrollTrigger);


// Connect Lenis with ScrollTrigger
lenis.on("scroll", ScrollTrigger.update);


// Animation frame
function raf(time){
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);


// Wait until images exist
window.addEventListener("load",()=>{


    document.querySelectorAll(".elem").forEach((image)=>{

        let xTransform = gsap.utils.random(-100,100);


        gsap.timeline({
            scrollTrigger:{
                trigger:image,
                start:"top top",
                end:"bottom top",
                scrub:1
            }
        })

        .set(image,{
            transformOrigin:`${xTransform < 0 ? 0 : 100}% 50%`
        })

        .to(image,{
            scale:0,
            ease:"none"
        });


    });


    ScrollTrigger.refresh();

});