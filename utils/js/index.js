import Swiper from 'swiper'

const swiper = new Swiper (
    ".Banner2",
    {
        navigation: {
            nextEl: '.Banner2 > button:nth-of-type(1)',
            prevEl: '.Banner2 > button:nth-of-type(2)'
        }
    }
) 


