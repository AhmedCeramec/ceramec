/*
==========================================
ROYAL CERAMEC
Main JavaScript File
Version 1.0
==========================================
*/

"use strict";

/*=========================================
DOM Ready
=========================================*/

document.addEventListener("DOMContentLoaded", () => {

    initHeader();

    initScrollTop();

    initReveal();

    initSmoothScroll();

    initCurrentPage();

});

/*=========================================
Sticky Header
=========================================*/

function initHeader(){

    const header = document.querySelector("header");

    if(!header) return;

    window.addEventListener("scroll",()=>{

        if(window.scrollY > 60){

            header.classList.add("header-scrolled");

        }

        else{

            header.classList.remove("header-scrolled");

        }

    });

}

/*=========================================
Back To Top
=========================================*/

function initScrollTop(){

    const button = document.createElement("button");

    button.className = "scroll-top";

    button.innerHTML = "↑";

    document.body.appendChild(button);

    window.addEventListener("scroll",()=>{

        if(window.scrollY > 500){

            button.classList.add("show");

        }

        else{

            button.classList.remove("show");

        }

    });

    button.addEventListener("click",()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}

/*=========================================
Reveal Animation
=========================================*/

function initReveal(){

    const elements = document.querySelectorAll(

        ".card,.gallery img,.why-us li,section h2,.hero"

    );

    if(!elements.length) return;

    const observer = new IntersectionObserver(

        entries=>{

            entries.forEach(entry=>{

                if(entry.isIntersecting){

                    entry.target.classList.add("visible");

                }

            });

        },

        {

            threshold:0.15

        }

    );

    elements.forEach(el=>{

        el.classList.add("hidden");

        observer.observe(el);

    });

}

/*=========================================
Smooth Internal Links
=========================================*/

function initSmoothScroll(){

    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link=>{

        link.addEventListener("click",function(e){

            const target=document.querySelector(

                this.getAttribute("href")

            );

            if(!target) return;

            e.preventDefault();

            target.scrollIntoView({

                behavior:"smooth"

            });

        });

    });

}

/*=========================================
Active Navigation
=========================================*/

function initCurrentPage(){

    const current = location.pathname.split("/").pop();

    const links=document.querySelectorAll("nav a");

    links.forEach(link=>{

        const href = link.getAttribute("href");

        if(href===current || (current==="" && href==="index.html")){

            link.classList.add("active");

        }

    });

}

/*=========================================
Image Lazy Fade
=========================================*/

const images=document.querySelectorAll("img");

images.forEach(img=>{

    img.addEventListener("load",()=>{

        img.classList.add("loaded");

    });

});

/*=========================================
Prevent Empty Links
=========================================*/

document.querySelectorAll("a").forEach(link=>{

    if(link.getAttribute("href")==="#"){

        link.addEventListener("click",(e)=>{

            e.preventDefault();

        });

    }

});

/*=========================================
Console Signature
=========================================*/

console.log(

"%cROYAL CERAMIC WEBSITE",

"color:#0F3D91;font-size:16px;font-weight:bold;"

);

console.log(

"Optimized for GitHub Pages"

);
