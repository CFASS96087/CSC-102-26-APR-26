function getMood() 
{
  // Variable that the user input will be in lower case.
  var input = document.getElementById("userInput").value.toLowerCase();
  // Variable will provide the correct output after the loop and if/else is run.
  var result = document.getElementById("result");
  // Variable will provide the corrersponding image to the result.
  var moodImage = document.getElementById("mood");

  // This is the "thinking" stage of the program waiting the loop and if/else is run.
  result.innerHTML = "Thinking";
  
  // The loop creates the dots one by one.
  for (var i = 1; i <= 3; i++) 
  {
    setTimeout(function() 
    {
      result.innerHTML += ".";
    }, i * 500); // Dot 1 at 0.5s, Dot 2 at 1s, Dot 3 at 1.5s.
  }

  // The delayed result runs after 2 seconds.
  setTimeout(function() 
  {
    // if the user inputs happy in lower case which is equal to "happy" the great day statement and happy image will be displayed otherwise moves to "else if".
    if (input === "happy") 
    {
      result.innerHTML = "So glad you're having a great day! ☀️";
      moodImage.src = "monsterhappy.jpg"; 
    } 
    // if else the user inputs sad in lower case which is equal to "sad" the sad statement and sad image will be displayed others moves to "else".
    else if (input === "sad") 
    {
      result.innerHTML = "Cheer up! Life is great! 🫂";
      moodImage.src = "monstersad.jpg";
    } 
    // if anything but happy or sad is input in lower case, the else statement will always profide the "feeling" statement with monster question image.
    else 
    {
      result.innerHTML = "Not quite sure how you are feeling ❓❓❓";
      moodImage.src = "monsterquestion.jpg";
    }
  }, 2000); // 2000 milliseconds = 2 seconds
}