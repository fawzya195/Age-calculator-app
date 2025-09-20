

document.querySelector("#myform").addEventListener("submit",getAge);


function getAge(event){
    var day=document.querySelector("#D").value;
    var month=document.querySelector("#M").value;
    var year=document.querySelector("#Y").value;
    var d=new Date();
    var currentYear=d.getFullYear();
    var currentMonth=d.getMonth()+1;
    var currentDay=d.getDate();


    if(day=="")
    {
      document.querySelector("#day-war").innerHTML="Day is required";
      document.querySelector("#D").style.borderColor="red";
      document.querySelector("#day-war").style.color="red";
      document.querySelector(".day-block label").style.color="red";
    }else if(day>31 || day<1){
        document.querySelector("#day-war").innerHTML="Must be a valid day";
        document.querySelector("#D").style.borderColor="red";
         document.querySelector("#day-war").style.color="red";
          document.querySelector(".day-block label").style.color="red";
    }
    else{
       document.querySelector("#day-war").innerHTML="";
         document.querySelector("#D").style.borderColor="black";
          document.querySelector(".day-block label").style.color="black";
    }



    if(month=="")
    {
        document.querySelector("#month-war").innerHTML="Month is required";
        document.querySelector("#M").style.borderColor="red";
        document.querySelector("#month-war").style.color="red";
         document.querySelector(".month-block label").style.color="red";
    }else if(month>12 || month<1){
        document.querySelector("#month-war").innerHTML="Must be a valid month";
        document.querySelector("#M").style.borderColor="red";
        document.querySelector("#month-war").style.color="red";
         document.querySelector(".month-block label").style.color="red";
    }           
    else{
        document.querySelector("#month-war").innerHTML="";
        document.querySelector("#M").style.borderColor="black";
         document.querySelector(".month-block label").style.color="black";
    }



    if(year=="")
    {
        document.querySelector("#year-war").innerHTML="Year is required";
         document.querySelector("#Y").style.borderColor="red";
         document.querySelector("#year-war").style.color="red";
          document.querySelector(".year-block label").style.color="red";
        }else if(year>currentYear){
            document.querySelector("#year-war").innerHTML="Must be in the past";
            document.querySelector("#year-war").style.color="red";
            document.querySelector("#Y").style.borderColor="red";
             document.querySelector(".year-block label").style.color="red";
        }
        else{
            document.querySelector("#year-war").innerHTML="";
            document.querySelector("#Y").style.borderColor="black";
             document.querySelector(".year-block label").style.color="black";

             if(currentDay-day<0){
                currentMonth=currentMonth-1;
                currentDay=currentDay+new Date(year, month, 0).getDate();
             }
                if(currentMonth-month<0){
                    currentYear=currentYear-1;
                    currentMonth=currentMonth+12;
                }

       document.querySelector(".num-year").innerHTML=currentYear-year;
       document.querySelector(".num-month").innerHTML=currentMonth-month;
       document.querySelector(".num-day").innerHTML=currentDay-day;
       
    }  


event.preventDefault();
}