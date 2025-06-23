import LOGO from '../image/logo.png'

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




