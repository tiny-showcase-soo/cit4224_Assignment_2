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

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function() {
    // form - try both form and button
    $('.Email > form').on("submit", function(event){
        event.preventDefault()
        console.log('Form submission prevented') // Debug log
        return false; // Extra prevention
    })
    
    // Also prevent on button click
    $('.Email button[type="submit"]').on("click", function(event){
        event.preventDefault()
        console.log('Button click prevented')
        return false;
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

