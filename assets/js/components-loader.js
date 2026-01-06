async function loadComponent(elementId, filePath, callback) {
    try {
        const response = await fetch(filePath); 
        if (response.ok) {
            const htmlContent = await response.text();
            document.getElementById(elementId).innerHTML = htmlContent;
            // RUN callback AFTER component loads
            if (callback) callback();
       
        } 
    }
    catch (error) {
        console.error(`Error loading component from ${filePath}:`, error);
    }   
}

document.addEventListener("DOMContentLoaded", function() {
    loadComponent("header", "/components/header.html");
    loadComponent("hero", "/components/hero.html");
    loadComponent("appointment", "/components/appointment.html");
    loadComponent("departments", "/components/departments.html");
    loadComponent("doctors","/components/doctors.html");
    loadComponent("timing","/components/timing.html");
    loadComponent("emergency","/components/emergency.html");
    loadComponent("testimonial","/components/testimonial.html");
    loadComponent("services","/components/services.html");
    loadComponent("news","/components/news.html");
    loadComponent("footer","/components/footer.html");
    
})
