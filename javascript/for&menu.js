// code for form 
	    const scriptURL = 'https://script.google.com/macros/s/AKfycbzRvR2tBMm0viwub4oABDmrRjcww8osRzBZ_jMoivC2pWhpS0gsCZWRH52H5Vg36GgcUA/exec'
	    const form = document.forms['MY_FORM']
        const msg = document.getElementById("msg")
	    form.addEventListener('submit', e => {
		    e.preventDefault()
		    fetch(scriptURL, { method: 'POST', body: new FormData(form) })
			    .then(response => response.text())
			    .then(response => {
                    msg.innerHTML="Message sent successfully"
                    setTimeout(function(){
                        msg.innerHTML=""
                    },5000)
                    form.reset()
                })
			    .catch(error => console.error('Error!', error.message))
	}
    )
// for menu in mobile view 
        
        var sidemenu = document.getElementById("sidemenu");

        function openmenu(){
            sidemenu.style.right = "0"
        }
        function closemenu(){
            sidemenu.style.right = "-200px"
        }
