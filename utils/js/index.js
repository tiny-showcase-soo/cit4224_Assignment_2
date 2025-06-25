import Swiper from 'swiper/bundle'
import 'swiper/css/bundle'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger) 

new Swiper (
    ".Banner2",
    {
        wrapperClass: 'swiper-wrapper',
        slideClass: 'swiper-slide',
        pagination: {
            el: '.swiper-paginate',
            clickable: true
        }
    }
) 

if (window.matchMedia('(min-width: 1200px)').matches) {
    gsap.to(
        ".Banner",
        {
            scrollTrigger: {
                trigger: ".Banner",
                pin: true,
                pinSpacing: false,
                start: "top top",
                end: "bottom top"
            }
        }
    )
} else if (window.matchMedia('(max-width: 1200px)').matches) {
    gsap.to(
        ".Banner2",
        {
            scrollTrigger: {
                trigger: ".Banner2",
                pin: true,
                pinSpacing: false,
                start: "top top",
                end: "bottom top"
            }
        }
    )
}

let windowHeight = window.innerHeight

gsap.to(
    ".Product",
    {
        clipPath: 'circle(100% at 50% 50%)',
        scrollTrigger: {
            trigger: ".Product",
            pin: true,
            scrub: true,
            pinSpacing: false,
            start: "top top",
            end: "bottom top",
        }
    }
)

gsap.to(
    ".Product",
    {
        scrollTrigger: {
            trigger: ".Product",
            pin: true,
            pinSpacing: false,
            start: "bottom top",
            end: `bottom+=${windowHeight} top`,
        }
    }
)


