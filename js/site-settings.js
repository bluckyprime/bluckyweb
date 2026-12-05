
(async function(){

    const BASE = "/bluckyweb/";

    try{

        const response = await fetch(
            BASE + "data/site-settings.json?v=" + Date.now(),
            {cache:"no-store"}
        );

        if(!response.ok) return;

        const settings = await response.json();


        // PROFILE IMAGE
        if(settings.profile_image){

            const imageURL =
                BASE + settings.profile_image;

            document.querySelectorAll(
                ".profile-trigger img, .profile-expanded img"
            ).forEach(img=>{

                img.src = imageURL;

                img.style.objectFit = "contain";

            });

        }


        // BACKGROUND IMAGE
        if(settings.background_image){

            const imageURL =
                BASE + settings.background_image;

            const style = document.createElement("style");

            style.textContent = `

                body{
                    position:relative;
                    isolation:isolate;
                }

                body::before{

                    content:"";

                    position:fixed;

                    inset:0;

                    z-index:-1;

                    pointer-events:none;

                    background-image:

                        linear-gradient(
                            rgba(7,15,35,.55),
                            rgba(7,15,35,.65)
                        ),

                        url("${imageURL}");

                    background-position:center;

                    background-size:cover;

                    background-repeat:no-repeat;

                }

            `;

            document.head.appendChild(style);

        }

    }catch(error){

        console.log("Website settings:",error);

    }

})();
