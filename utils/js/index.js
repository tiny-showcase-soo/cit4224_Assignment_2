import Swiper from 'swiper/bundle'
import 'swiper/css/bundle'

const swiper = new Swiper (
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


