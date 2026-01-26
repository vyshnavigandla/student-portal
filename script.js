let form=document.getElementById("surveyForm");
let output=document.getElementById("output");
form.addEventListener("submit",function(e)
{
    e.preventDefault();
    let name=document.getElementById("name").value;
    let dept=document.getElementById("dept").value;
    let rating=document.getElementById("rating").value;
    document.getElementById("nameErr").innerHTML=name?"":"required";
      document.getElementById("deptErr").innerHTML=dept?"":"required";
        document.getElementById("ratingErr").innerHTML=rating?"":"required";
        if(!name||!dept||!rating) return;
    let data=JSON.parse(localStorage.getItem("surveyData"))||[];
    data.push({
        name:name,
        dept:dept,
        rating:rating
    });
    localStorage.setItem("surveyData",JSON.stringify(data));
    output.innerHTML+=`${name} ${dept} ${rating}<br>`;
    form.reset();

    });