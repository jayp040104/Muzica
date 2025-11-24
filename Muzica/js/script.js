let closePlayer = document.querySelector('#close-player');
let musicPlayer = document.querySelector('.music-player');
let boxContainer = document.querySelector('.container .box-container');

closePlayer.onclick = () =>{
	closePlayer.classList.toggle('fa-times');
	musicPlayer.classList.toggle('active');
	boxContainer.classList.toggle('active');
}

let boxes = document.querySelectorAll('.container .box-container .box');

boxes.forEach(box => {
    box.onclick = () => {
    
        let src = box.getAttribute('data-src');
        let text = box.querySelector('.content h3').innerText;
        let contentElement = box.querySelector('.content h3');
        
        closePlayer.classList.add('fa-times');
        musicPlayer.classList.add('active');
        boxContainer.classList.add('active');
        musicPlayer.querySelector('audio').src = src;
        musicPlayer.querySelector('audio').play();
    }
});

let username = "jaypablo@music.com";
let password = "12345678";

function login() {
    let enteredUsername = document.getElementById("username").value;
    let enteredPassword = document.getElementById("psswrd").value;

    if (enteredUsername === username && enteredPassword === password) {
        
        window.location.href = "Library.html";
    } else {
        alert("Invalid username or password. Please try again.");
    }
}

    function showLibrary() {
            document.getElementById("library").style.display = "block";
            document.getElementById("playlist").style.display = "none";
        }

        function showPlaylist() {
            document.getElementById("library").style.display = "none";
            document.getElementById("playlist").style.display = "block";
        }

document.addEventListener("DOMContentLoaded", function () {
            let audioPlayer = document.getElementById("audioPlayer");
            let nextButton = document.getElementById("nextButton");
            let prevButton = document.getElementById("prevButton"); // Corrected the ID
            let boxContainers = document.querySelectorAll(".box");

            let currentIndex = 0;

            function playNext() {
                currentIndex = (currentIndex + 1) % boxContainers.length;
                let nextAudioSrc = boxContainers[currentIndex].getAttribute("data-src");
                let nextTitle = boxContainers[currentIndex].querySelector('.content h3').innerText;
            
                audioPlayer.src = nextAudioSrc;
                audioPlayer.play();
                
                printTitle(nextTitle);
            }

            function playPreview() {
                currentIndex = (currentIndex - 1 + boxContainers.length) % boxContainers.length;
                let prevAudioSrc = boxContainers[currentIndex].getAttribute("data-src");
                let prevTitle = boxContainers[currentIndex].querySelector('.content h3').innerText;
            
                audioPlayer.src = prevAudioSrc;
                audioPlayer.play();
                
                printTitle(prevTitle);
            }

            nextButton.addEventListener("click", playNext);
            prevButton.addEventListener("click", playPreview);
        });
        function updateTitle() {
            let audio = document.getElementById('audioPlayer');
            let currentBox = document.querySelector('.box[data-src="' + audio.src + '"]');
        
            if (currentBox) {
                let title = currentBox.querySelector('h3').innerText;
                console.log(title);
        
                let titleElement = document.getElementById('currentSongTitle');
                console.log(titleElement);
        
                if (titleElement) {
                    titleElement.innerText = title;
                }
            }
        }
        function printTitle(text) {
            el = document.getElementById("currentSongTitle");
            console.log(el.innerText);
            el.innerHTML = text;
          }
          function searchLibrary() {
            let searchQuery = document.getElementById("searchBar").value.toLowerCase();
        
            boxes.forEach(box => {
                let title = box.querySelector('.content h3').innerText.toLowerCase();
                if (title.includes(searchQuery)) {
                    box.style.display = "block"; 
                } else {
                    box.style.display = "none";
                    innerHTML = " The music doesn't exist..."
                }
            });
        }
        function logout() {
    alert("Logging out..."); 
}