let menu_hamburger = document.getElementById("menu");

        function open_menu(){
            menu_hamburger.style.right = "0px";
        }
        function close_menu(){
            menu_hamburger.style.right = "-200px"
        }

        let texte = document.querySelector("h1");
        let contenu = texte.innerHTML;
        
        texte.innerHTML = '';

        let index = 0;

        let timer = setInterval(function(){
            if (index < contenu.length){
                texte.innerHTML += contenu.charAt(index);
                index++;
            }
            else{
                clearInterval(timer);
            }
        }, 100)

        let text = document.querySelector("h3");
        let conten = text.innerHTML;
        
        text.innerHTML = '';

        let index2 = 0;

        let time = setInterval(function(){
            if (index2 < conten.length){
                text.innerHTML += conten.charAt(index2);
                index2++;
            }
            else{
                clearInterval(time);
            }
        }, 100)