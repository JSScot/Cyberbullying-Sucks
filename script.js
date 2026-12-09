/* .js files add interaction to your website */

//array of facts
var facts = [
"Cyberbullies can falsely report victims as a tactic to kick them off social media networks",
  "Ostracism is a type of cyberbullying where a large group of friends ignore you online or via texts.",
  "Cyberbullies are not all evil and misguided, their lives can contribute to their actions",  
  "There are no federal laws against cyberbullying.",
  "Most people who see cyberbullying online do nothing about it.",
  "Cyberbullying has led to emotional and physical harm among teens.",
  "1 in 3 teens get cyberbullied."
]

console.log(facts[2])

//variables
var fact = document.getElementById("facts");
var button = document.getElementById("myButton");
var count = 0;

if(button)
{
  button.addEventListener("click",showFact)
}

// show and change facts with buttons
function showFact()
{
  fact.innerHTML = facts[count];
  count++;
  if(count == facts.length)
  {
    count=0;
  }
  console.log(count);
}
