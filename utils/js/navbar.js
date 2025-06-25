import gsap from 'gsap'
import {Draggable} from 'gsap/Draggable'
import {InertiaPlugin} from 'gsap/InertiaPlugin'

import LOGO from '../image/logo.png'

gsap.registerPlugin(Draggable, InertiaPlugin)

const laptopWidth = window.matchMedia('(min-width: 1200px)')
const tabletWidth = window.matchMedia('(min-width: 600px) and (max-width: 1200px)')
const phoneWidth = window.matchMedia('(max-width: 600px)')

let pathName = window.location.pathname

if (pathName == '/index.html') pathName = '/'

let links = [
    {
        path: '/',
        name: 'HOME',
        link: '../index.html'
    },
    {
        path: '/profile.html',
        name: 'PROFILE',
        link: './profile.html'
    },
    {
        path: '/product.html',
        name: 'PRODUCT',
        link: './product.html'
    },
    {
        path: 'contact.html',
        name: 'CONTACT',
        link: './contact.html'
    },
    {
        path: '/about.html',
        name: 'ABOUT',
        link: './about.html'
    },
    {
        path: '/login.html',
        name: 'LOGIN',
        link: './login.html'
    }
]

let filtered_links = []

for (let i = 0; i < links.length; i++) {
    if (pathName != links[i].path) {
        filtered_links.push(links[i])
    }
}

$("body").prepend(`
    <div class="Navbar">
        <div></div>
        <div></div>
        <nav>
            <img src=${LOGO} alt="logo"/>
            ${
                filtered_links.map(link => (
                    `<a href="${link.link}" alt="${link.name}">${link.name}</a>`
                )).join('')
            }
        </nav>
    </div>
`)

// !! Find a way to make resize event listener without creating glitch effect
let NavbarCalc = $(".Navbar > nav")[0].getBoundingClientRect()
let NavbarWidth = NavbarCalc.width
let NavbarHeight = NavbarCalc.height

if (tabletWidth.matches) {
    Draggable.create(
        ".Navbar",
        {
            type: "x",
            bounds: {minX: -NavbarWidth + NavbarWidth/10, maxX: 0},
            inertia: true
        }
    )
} else if (phoneWidth.matches) {
    Draggable.create(
        ".Navbar",
        {
            type: "y",
            bounds: {minY: -NavbarHeight + NavbarHeight/15, maxY: 0},
            inertia: true
        }
    )
}

let mainNavbarBottom = $(".Navbar")[0].getBoundingClientRect().bottom
let scrollY = window.scrollY
let newScrollY
if (window.matchMedia('(min-width: 1200px)').matches) {
    window.addEventListener("scroll", ()=>{
        newScrollY = window.scrollY
        if (newScrollY > scrollY+100) {
            gsap.to(
                ".Navbar",
                {
                    duration: 0.5,
                    delay: 0.5,
                    y: -mainNavbarBottom-10
                }
            )
            scrollY = newScrollY
        } else if (newScrollY < scrollY-100) {
            gsap.to(
                ".Navbar",
                {
                    duration: 0.5,
                    delay: 0.5,
                    y: 0
                }
            )
            scrollY = newScrollY
        }
    })
}


