function validateForm() {
            let user = document.getElementById("username").value.trim();
            let pass = document.getElementById("password").value.trim();
            let errorMsg = document.getElementById("errorMsg");

            if (user == "" || pass == "") {
                errorMsg.style.display = "block";
                alert('Username dan Password tidak boleh kosng.');
                return false;
            }

            errorMsg.style.display = "none";
            return true;
        }