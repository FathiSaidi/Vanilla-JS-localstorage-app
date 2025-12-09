
let fonts = document.querySelector("#fonts");
let colors = document.querySelector("#colors");
let sizes = document.querySelector("#sizes");
let bd = document.body;
let local = window.localStorage;

if (local.getItem("fonts")) {
    bd.style.fontFamily = `${local.getItem("fonts")} , sans-serif`;
    setSelectedValue(fonts,local.getItem("fonts"));
}

if (local.getItem("colors")) {
    bd.style.color = local.getItem("colors");
    setSelectedValue(colors,local.getItem("colors"));
}
     
if (local.getItem("sizes")) {
    bd.style.fontSize = local.getItem("sizes");
    setSelectedValue(sizes,local.getItem("sizes"));
}

function setSelectedValue(selectObj, valueToSet) {
    for (var i = 0; i < selectObj.options.length; i++) {
        if (selectObj.options[i].text== valueToSet) {
            selectObj.options[i].selected = true;
            return;
        }
    }
}

document.addEventListener ("change" , function (e) {
    switch (e.target.id) {
        case "fonts":
            bd.style.fontFamily = `"${e.target.value}",sans-serif`;
            local.setItem("fonts", e.target.value);
            break;
        case "colors":
            bd.style.color = e.target.value;
            local.setItem("colors", e.target.value);
            break;
        case "sizes":
            bd.style.fontSize = e.target.value;
            local.setItem("sizes", e.target.value);
            break;
    }
});