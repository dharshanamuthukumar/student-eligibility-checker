function login() {
    let u = document.getElementById("username").value;
    let p = document.getElementById("password").value;
    if (u === "student" && p === "1234") {
        window.location.href = "eligibility.html";
    } else {
        document.getElementById("loginResult").innerText = "Invalid Login";
    }
}

function checkEligibility() {
    let skills = document.getElementById("skills").value.toLowerCase().split(",");
    let company = document.getElementById("company").value;
    let req = {
        google: ["java", "python", "data structures"],
        amazon: ["java", "aws", "sql"],
        microsoft: ["c#", "sql", "problem solving"]
    };
    let ok = req[company].every(s => skills.map(x => x.trim()).includes(s));
    document.getElementById("result").innerText =
        ok ? "Eligible for " + company.toUpperCase() : "Not eligible for " + company.toUpperCase();
}
