
// checking heat index

function classify_index() {

let num1 = document.getElementById('input1').value;
let num2 = document.getElementById('input2').value

// Temperature
switch (true) { 
   case (num1 >=20 && num1 <=24 && num2 >=30 && num2 <=50):
      document.getElementById('output').innerHTML
   = ("Comfortable / Cool");
   break;

      case (num1 >=25 && num1 <=27 && num2 >=40 && num2 <=60):
      document.getElementById('output').innerHTML
   = ("<i>Warm</i>");
   break;

      case (num1 >=28 && num1 <=31 && num2 >=50 && num2 <=70):
      document.getElementById('output').innerHTML
   = ("<u>Hot</u>");
   break;

      case (num1 >= 32 && num1 <=35 && num2 >=60 && num2 <=80):
      document.getElementById('output').innerHTML
   = ("<b>Very Hot / Caution</b>");
   break;

      case (num1 >= 36 && num2 >=70 && num2 <=100):
      document.getElementById('output').innerHTML
   = ("<u><b>Extreme Heat / Danger</b></u>");
   break;
   
      case (num1 <= -1 && num2 <=-1):
      window.alert("Please input a non-negative number.");
   break;
   


            default: (HeatIndex = num1 + (0.33 * num2) - 4);
    document.getElementById("output").innerHTML = "Heat Index: " + HeatIndex ;            
            break;
}




}

