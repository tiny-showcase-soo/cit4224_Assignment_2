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

let links1 = filtered_links.slice(0, 3)
let links2 = filtered_links.slice(3)

$("body").append(`
    <footer class="Footer">
        <div>
            <img src=${LOGO} alt="logo"/>
            ${
                links1.map(link => (`
                        <a href=${link.link} alt=${link.name}>${link.name}</a>    
                `)).join("")
            }
        </div>
        <div>
            ${
                links2.map(link => (`<a href=${link.link} alt=${link.name}>${link.name}</a>`)).join("")
            }
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3984.6074494187424!2d101.65088477324319!3d2.9286232544722703!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cdb6f1201f66df%3A0x4efa55289929be85!2sCyberjaya%2C%2063000%20Cyberjaya%2C%20Selangor!5e0!3m2!1sen!2smy!4v1750618906956!5m2!1sen!2smy" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
    </footer>
`)






