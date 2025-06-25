import Swiper from 'swiper/bundle'
import 'swiper/css/bundle'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import * as THREE from 'three'
import {GLTFLoader, DRACOLoader} from 'three/examples/jsm/Addons.js'

gsap.registerPlugin(ScrollTrigger) 

// smooth scroll
const lenis = new Lenis({
    duration: 2
})

function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}
requestAnimationFrame(raf)

// banners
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

// products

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
            onComplete: ()=>{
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
            }
        }
    }
)

const dracoLoader = new DRACOLoader()
const gltfLoader = new GLTFLoader()

dracoLoader.setDecoderPath('/draco/')
gltfLoader.setDRACOLoader(dracoLoader)

const size = {
    width: window.innerWidth,
    height: window.innerHeight
}

let aspectRatio = size.width/size.height

const scene = new THREE.Scene()
scene.background = null

const camera = new THREE.PerspectiveCamera(75, aspectRatio, 0.1, 100)
camera.position.set(0, 0, 20)
scene.add(camera)

const light = new THREE.AmbientLight(0xffffff, 4)
scene.add(light)

const renderer = new THREE.WebGLRenderer({
    canvas: $('.Product > canvas')[0],
    alpha: true
})
renderer.setSize(size.width, size.height)

gltfLoader.load(
    '/utils/3D/product.glb',
    mesh => {
        const meshes1 = []
        const meshes2 = []

        if (window.matchMedia('(min-width: 1200px)').matches) {
            let positionSpacing = -15

            for (let i = 0; i < 4; i++) {
                const clonedMesh = mesh.scene.clone()
                
                clonedMesh.rotation.y = Math.PI;
                clonedMesh.rotation.x = -Math.PI / 2;
                clonedMesh.rotation.z = -Math.PI / 2;

                const wrapper = new THREE.Object3D();
                wrapper.add(clonedMesh);
                
                wrapper.position.y = 10
                wrapper.position.x = positionSpacing + i*10

                scene.add(wrapper)
                meshes1.push(wrapper)
            }

            for (let i = 0; i < 4; i++) {
                const clonedMesh = mesh.scene.clone()
                
                clonedMesh.rotation.y = Math.PI;
                clonedMesh.rotation.x = -Math.PI / 2;
                clonedMesh.rotation.z = -Math.PI / 2;

                const wrapper = new THREE.Object3D();
                wrapper.add(clonedMesh);
                
                wrapper.position.y = -3
                wrapper.position.x = positionSpacing + i*10

                scene.add(wrapper)
                meshes2.push(wrapper)
            }
        } else if (window.matchMedia('(max-width: 1200px) and (min-width: 600px)').matches) {
            let positionSpacing = -5

            for (let i = 0; i < 3; i++) {
                const clonedMesh = mesh.scene.clone()
                
                clonedMesh.rotation.y = Math.PI;
                clonedMesh.rotation.x = -Math.PI / 2;
                clonedMesh.rotation.z = -Math.PI / 2;

                const wrapper = new THREE.Object3D();
                wrapper.add(clonedMesh);
                
                wrapper.position.y = positionSpacing + i*10
                wrapper.position.x = -6

                scene.add(wrapper)
                meshes1.push(wrapper)
            }

            for (let i = 0; i < 3; i++) {
                const clonedMesh = mesh.scene.clone()
                
                clonedMesh.rotation.y = Math.PI;
                clonedMesh.rotation.x = -Math.PI / 2;
                clonedMesh.rotation.z = -Math.PI / 2;

                const wrapper = new THREE.Object3D();
                wrapper.add(clonedMesh);
                
                wrapper.position.y = positionSpacing + i*10
                wrapper.position.x = 6

                scene.add(wrapper)
                meshes2.push(wrapper)
            }
        } else if (window.matchMedia('(max-width: 600px)').matches) {
            let positionSpacing = 0

            for (let i = 0; i < 2; i++) {
                const clonedMesh = mesh.scene.clone()
                
                clonedMesh.rotation.y = Math.PI;
                clonedMesh.rotation.x = -Math.PI / 2;
                clonedMesh.rotation.z = -Math.PI / 2;

                const wrapper = new THREE.Object3D();
                wrapper.add(clonedMesh);
                
                wrapper.position.y = positionSpacing + i*13
                wrapper.position.x = 0

                scene.add(wrapper)
                meshes1.push(wrapper)
            }
        }

        renderer.render(scene, camera);

        window.addEventListener('mousemove', event => {
            const mouse = new THREE.Vector2(
                ((event.clientX / size.width) * 2 - 1) * 5,
                (-(event.clientY / size.height) * 2 + 1) *5
            );
            const vector = new THREE.Vector3(mouse.x, mouse.y, 0.5);
            vector.unproject(camera);

            meshes1.forEach(mesh => {
                mesh.lookAt(vector)
            })
            meshes2.forEach(mesh => {
                mesh.lookAt(vector)
            })

            renderer.render(scene, camera);
        })
    }
)


