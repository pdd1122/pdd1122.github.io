const skills = [
    { name: "HTML5", level: 85 },
    { name: "CSS3 / Bootstrap", level: 75 },
    { name: "JavaScript", level: 70 },
    { name: "Open API (fetch)", level: 70 },
    { name: "Netlify / GitHub Pages", level: 65 }
];

function showSkills() {
    var box = document.getElementById("skillList");
    for (var i = 0; i < skills.length; i++) {
        var row = document.createElement("div");
        row.className = "skill-row";
        row.innerHTML = "<div class='d-flex justify-content-between'><span>" + skills[i].name + "</span><span>" + skills[i].level + "%</span></div>" +
            "<div class='progress' style='height:8px;'><div class='progress-bar' style='width:" + skills[i].level + "%'></div></div>";
        box.appendChild(row);
    }
}

window.addEventListener("load", showSkills);
