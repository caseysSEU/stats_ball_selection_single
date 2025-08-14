//Create our draw bag
//This is currently coded to accept Red Blue Green Purple Orange and Pink
var bag = [ //Bag A has Blue 7, Green 10, Orange 11, Pink 24, Purple 8
  "Blue",
  "Blue",
  "Blue",
  "Blue",
  "Blue", 
  "Blue", 
  "Blue", 
  "Green", 
  "Green", 
  "Green", 
  "Green", 
  "Green", 
  "Green", 
  "Green", 
  "Green", 
  "Green", 
  "Green", 
  "Orange",  
  "Orange",  
  "Orange",  
  "Orange",  
  "Orange",  
  "Orange",  
  "Orange",  
  "Orange",  
  "Orange",  
  "Orange",  
  "Orange",  
  "Pink",  
  "Pink",  
  "Pink",  
  "Pink",  
  "Pink",  
  "Pink",  
  "Pink",  
  "Pink",  
  "Pink",  
  "Pink",  
  "Pink",  
  "Pink",  
  "Pink",  
  "Pink",  
  "Pink",  
  "Pink",  
  "Pink",  
  "Pink",  
  "Pink",  
  "Pink",  
  "Pink", 
  "Pink",  
  "Pink",  
  "Pink",  
  "Purple",  
  "Purple",  
  "Purple",  
  "Purple",  
  "Purple",  
  "Purple",  
  "Purple",  
  "Purple"
];

//Run this function when the button is clicked
$("#btnDraw").click(function() {
  //Hide button
//  $("#btnDraw").hide();
  
  //Hide Result
  $("#divResult").hide();

  //Generate a random number between 0 and the bag size
  var index = getRandomInt(0, bag.length);

  //Get the item at that position in the bag
  var selection = bag[index];

  //Update Result text
  $(".resultTxt").html(selection);

  //Color ball and text based on rando selection
  switch (selection) {
    case "Red":
      $(".resultTxt").css("color", "#CB4335");
      $(".circle").css("background-color", "#CB4335");
      break;
    case "Blue":
      $(".resultTxt").css("color", "#2E86C1");
      $(".circle").css("background-color", "#2E86C1");
      break;
    case "Green":
      $(".resultTxt").css("color", "#229954");
      $(".circle").css("background-color", "#229954");
      break;
    case "Orange":
      $(".resultTxt").css("color", "#D68910");
      $(".circle").css("background-color", "#D68910");
      break;
    case "Purple":
      $(".resultTxt").css("color", "#884EA0");
      $(".circle").css("background-color", "#884EA0");
      break;
    case "Pink":
      $(".resultTxt").css("color", "#FFC0CB");
      $(".circle").css("background-color", "#FFC0CB");
      break;
    default:
      // code block
  }

  //Fade in graphic over 1000 milliseconds
  $("#divResult").fadeIn(1000);

});

function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min) + min); //The maximum is exclusive and the minimum is inclusive
}
