function analyze() {

    let number = Number(document.getElementById("number").value);
    let percentage = Number(document.getElementById("percentage").value);
    let profit = Number(document.getElementById("profit").value);
    let time = Number(document.getElementById("time").value);
    let ratio = Number(document.getElementById("ratio").value);

    let result = "";

    if (number < 50)
        result += "Practice Number System<br>";

    if (percentage < 50)
        result += "Practice Percentage<br>";

    if (profit < 50)
        result += "Practice Profit and Loss<br>";

    if (time < 50)
        result += "Practice Time and Work<br>";

    if (ratio < 50)
        result += "Practice Ratio and Proportion<br>";

    if (result == "")
        result = "Good! All topics are strong.";

    document.getElementById("result").innerHTML = result;
}
