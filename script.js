document.getElementById("userform").addEventListener("submit", function(event) {
    event.preventDefault(); 

    const formData = new FormData(event.target);
    const queryParams = new URLSearchParams;

    formData.foreach((value, key) =>{
        if (key !== "password" && key !== "confirmPassword") {
    }
});

const photofile = document.getElementById("photo").files[0];
if(photofile){
    const reader = new FileReader();
    reader.onload = function(e){
        queryParams.append("photo", e.target.result);
        window.location.href = "output.html?" + queryParams.toString();
    };
    reader.readAsDataURL(photofile);
} else {
    window.location.href = "output.html?" + queryParams.toString();}
});