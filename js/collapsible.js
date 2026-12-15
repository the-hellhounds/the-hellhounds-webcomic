var coll = document.getElementsByClassName("collapsible");
for (var i = 0; i < coll.length; i++) {
    coll[i].addEventListener("click", function() {
        this.classList.toggle("active");
        var content = this.nextElementSibling;
        
        var buttonText = this.querySelector("u");

        if (content.style.display === "block") {
            content.style.display = "none";
            buttonText.textContent = "View All"; // Change back when closed
        } else {
            content.style.display = "block";
            buttonText.textContent = "View Less"; // Change when opened
        }
    });
}