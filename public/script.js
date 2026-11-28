

document.getElementById("calculate")
.addEventListener("click", calculate);

function calculate() {

    const d = Number(document.getElementById("d").value);
    const s1 = Number(document.getElementById("s1").value);
    const s0 = Number(document.getElementById("s0").value);

    const select = (s1 * 2) + s0;

    for (let i = 0; i < 4; i++) {

        const output = (i === select) ? d : 0;

        const element = document.getElementById("y" + i);

        element.innerText = "Y" + i + " = " + output;

        element.classList.toggle("active", output === 1);
    }

    document.getElementById("status").innerText =
        "Output calculated successfully!";
}
