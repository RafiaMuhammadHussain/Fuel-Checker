function clearAll() {
    document.getElementById("message").innerHTML = "";
}

function fuelChecker() {
    let fuel = Number(document.getElementById("fuelInput").value);
    let result = document.getElementById("message");

    if (!fuel || fuel < 0) {
        result.innerHTML = "⚠ Please enter valid fuel amount";
        result.style.color = "orange";
    }
    else if (fuel <= 0.25) {
        result.innerHTML = "⛽ Please refill the fuel in your car";
        result.style.color = "red";
    }
    else {
        result.innerHTML = "✅ Your fuel is sufficient for your journey";
        result.style.color = "lightgreen";
    }
}