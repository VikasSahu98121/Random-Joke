        const apibody = document.querySelector(".api_body");
        const apiurl = "https://icanhazdadjoke.com";

        const fetchdata = () => {
            fetch(apiurl, {
                headers: {
                    'Accept': 'application/json'  
                }
            })
            .then((res) => {
                return res.json();
            })
            .then((data) => {
                console.log(data.joke);
                apibody.innerHTML = data.joke;
            })
            .catch((err) => {
                console.error(err);
                apibody.innerHTML = "Failed to fetch a joke."; 
            });
        }
   fetchdata()
        document.getElementById("fetch").addEventListener("click", fetchdata);