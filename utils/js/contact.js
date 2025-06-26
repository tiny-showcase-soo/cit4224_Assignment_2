import Lenis from 'lenis'

// smooth scroll
const lenis = new Lenis({
    duration: 2
})

function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}
requestAnimationFrame(raf)

document.addEventListener('DOMContentLoaded', function() {
    $('.Email > form').on("submit", function(event){
        event.preventDefault()
    })

    // chat
    let toggle = false;
    $('.Chat').on("click", function(){
        if (!toggle) {
            $('.ChatDisplay').css({
                'display': 'flex'
            })
            toggle = true;
        } else {
            $('.ChatDisplay').css({
                'display': 'none'
            })
            toggle = false;
        }
    })
})

