function validateForm() {

    let a = document.getElementById("a").value.trim();
    let b = document.getElementById("b").value.trim();
    let c = document.getElementById("c").value;
    let d = document.getElementById("d").value;
    let e = document.getElementById("e").value;
    let f = document.getElementById("f").checked;

    if (a == "" || b == "" || c == "" || d == "" || e == "") {
        alert("All fields are mandatory!");
        return false;
    }

    else if (a.length < 3) {
        alert("Name must contain at least 3 characters!");
        return false;
    }

    else if (c.length < 8) {
        alert("Password must be at least 8 characters long!");
        return false;
    }

    else if (e < 18) {
        alert("Age must be 18 or above!");
        return false;
    }

    else if (c != d) {
        alert("Passwords must be the same!");
        return false;
    }

    else if (!f) {
        alert("You must agree to the terms and conditions!");
        return false;
    }

    else {
        localStorage.setItem("Name",a);
        localStorage.setItem("Email",b);
        localStorage.setItem("Password",c);
        localStorage.setItem("Confirmed Password",d);
        localStorage.setItem("Age",e);
        localStorage.setItem("Checkbox",f);
        return true;
    }
}