var menu_hamburger = document.getElementById("menu_hamburger");

        function open_menu(){
            menu_hamburger.style.right = "0px";
        }
        function close_menu(){
            menu_hamburger.style.right = "-200px"
        }

        var texte = document.querySelector("h1");
        var contenu = texte.innerHTML;
        
        texte.innerHTML = '';

        var index = 0;

        var timer = setInterval(function(){
            if (index < contenu.length){
                texte.innerHTML += contenu.charAt(index);
                index++;
            }
            else{
                clearInterval(timer);
            }
        }, 100)

        var text = document.querySelector("h3");
        var conten = text.innerHTML;
        
        text.innerHTML = '';

        var inde = 0;

        var time = setInterval(function(){
            if (inde < conten.length){
                text.innerHTML += conten.charAt(inde);
                inde++;
            }
            else{
                clearInterval(time);
            }
        }, 100)