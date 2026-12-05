const menuButton=document.querySelector(".menu");
const nav=document.querySelector("#nav");
if(menuButton&&nav){menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",open?"Close navigation":"Open navigation")});nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false")}))}
const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();

// Static-site enquiry: prepare a message in WhatsApp; the visitor reviews and sends it.
const enquiryForm=document.querySelector("#enquiry-form");
if(enquiryForm){enquiryForm.addEventListener("submit",event=>{event.preventDefault();if(!enquiryForm.reportValidity())return;const data=new FormData(enquiryForm);const message=["Bio Harvest Solutions enquiry","Name: "+data.get("name"),"Role: "+data.get("role"),"Contact: "+data.get("contact"),"Message: "+data.get("message")].join("\n");const status=document.querySelector("#form-status");status.textContent="WhatsApp is opening with your enquiry. Review the message and press Send.";const url="https://wa.me/256708159642?text="+encodeURIComponent(message);window.open(url,"_blank","noopener,noreferrer");trackEvent("generate_lead",{form_name:"website_enquiry",lead_method:"whatsapp"});});}

// Reveal the mobile CTA after approximately 40% page scroll.
const sticky=document.querySelector("#mobile-sticky-cta");
let stickyShown=false;
function updateSticky(){if(!sticky)return;const maxScroll=document.documentElement.scrollHeight-window.innerHeight;const progress=maxScroll>0?window.scrollY/maxScroll:0;if(progress>=0.4){sticky.classList.add("is-visible");document.body.classList.add("sticky-cta-visible");if(!stickyShown){stickyShown=true;trackEvent("scroll_depth",{percent_scrolled:40});}}else{sticky.classList.remove("is-visible");document.body.classList.remove("sticky-cta-visible");}}
window.addEventListener("scroll",updateSticky,{passive:true});window.addEventListener("resize",updateSticky);updateSticky();

// GA4: replace the placeholder with the property's Measurement ID to enable tracking.
const GA_MEASUREMENT_ID="G-XXXXXXXXXX";
function trackEvent(name,params={}){if(typeof window.gtag==="function")window.gtag("event",name,params);}
if(/^G-[A-Z0-9]+$/.test(GA_MEASUREMENT_ID)&&GA_MEASUREMENT_ID!=="G-XXXXXXXXXX"){
const gaScript=document.createElement("script");gaScript.async=true;gaScript.src="https://www.googletagmanager.com/gtag/js?id="+GA_MEASUREMENT_ID;document.head.appendChild(gaScript);window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};window.gtag("js",new Date());window.gtag("config",GA_MEASUREMENT_ID);
}
document.querySelectorAll("[data-cta]").forEach(link=>link.addEventListener("click",()=>trackEvent("cta_click",{cta_location:link.dataset.cta,cta_text:link.textContent.trim()})));