function go(site){

const links = {

vtu:"https://results.vtu.ac.in",

notes:"https://vtucircle.com/",

java:"https://www.youtube.com/@Telusko",

c:"https://www.youtube.com/@programmingwithmosh",

mern:"https://youtube.com/playlist?list=PLbtI3_MArDOkXRLxdMt1NOMtCS-84ibHH&si=fZhehNfFz4WtHVJj",

spring:"https://www.youtube.com/@Telusko",

algo:"https://www.youtube.com/@abdul_bari",

course:"https://online.vtu.ac.in/",

resumeworded:"https://resumeworded.com/",

enhance:"https://enhancv.com",

model:"https://vtustudent.com",

tools:"https://toolfk.com",

previous:"https://ajiet.edu.in/library-vtu-question-papers.php"

};

window.open(links[site], "_blank");

}



function showATS(){

let section = document.getElementById("atsTools");

if(section.style.display === "none"){

section.style.display = "flex";

}else{

section.style.display = "none";

}

}
function downloadResume(){

window.open("Kalyani_Sharath_Resume_2026.pdf");

}