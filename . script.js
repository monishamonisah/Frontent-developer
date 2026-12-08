function login() {

    var user = document.getElementById("username").value;
    var pass = document.getElementById("password").value;

    if (user == "admin" && pass == "12345") {

        document.getElementById("message").innerHTML =
        "Login Successful! Welcome " + user;

    } else {

        document.getElementById("message").innerHTML =
        "Invalid Username or Password!";
    }

    return false;
}
