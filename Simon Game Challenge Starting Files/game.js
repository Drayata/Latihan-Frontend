var userClickedPattern= [];

var buttonColours= ["red","blue","green","yellow"];

var gamePattern= [];

var started=false;

var level= 0;

//Sequences
function nextSequence(){
    var randomNumber = Math.floor(Math.random()*4);
    var randomChosenColour= buttonColours[randomNumber];
    gamePattern.push(randomChosenColour);
    $("#" + randomChosenColour).fadeIn(100).fadeOut(100).fadeIn(100);
    playSound(randomChosenColour);
    started=true;
    level++;
    $("h1").text("Level "+ level)
    userClickedPattern=[];
}

//fail
function checkAnswer(currentLevel){
    if (userClickedPattern[currentLevel]===gamePattern[currentLevel]) {
        console.log("success");
        if (gamePattern.length===userClickedPattern.length){
        setTimeout(function(){
            nextSequence()
        }, 1000);
        }
    }
    else {
        console.log("Failed");
        $("h1").text("Failed, Press Any Key to Restart");
        started=false;
        level=0;
        gamePattern=[];
        $("body").addClass("game-over");
        setTimeout(function(){
            $("body").removeClass("game-over");
        }, 200);
        var wrong= new Audio("./sounds/wrong.mp3");
        wrong.play();
    }
}

//press to start
$("body").on("keydown", function(){
    if (started===false){
        nextSequence();
    } else if (started===true) {
        console.log("Game Started!");
    }
});

//Button click
$(".btn").on("click",function(event){
    var userChosenColour= event.target.id;
    userClickedPattern.push(userChosenColour);
    playSound(userChosenColour);
    animatePress(userChosenColour);
    checkAnswer(userClickedPattern.length-1);
});

//sound effect
function playSound(name){
    var audio= new Audio("./sounds/" + name + ".mp3");
    audio.play();
}

//button animation
function animatePress(currentColour){
    $("#" + currentColour).addClass("pressed");
    setTimeout(function(){
        $("#" + currentColour).removeClass("pressed");
    },100)
}



