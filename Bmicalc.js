function calculate() {
    
    let weight = document.getElementById("weight").value;
    let height = document.getElementById("height").value;
    let Bmi = document.getElementById("Bmi").value;

    if (weight > 0 && height > 0) {
        Bmi = weight / (height * height);
         Bmi = Bmi.toFixed(2);
    }

    if (weight <= 0 && height <= 0) {
        alert("Please fill all fields correctly!")
    }
     
    if (Bmi < 18.5 && Bmi >= 1) {
         alert("Your Bmi is" + Bmi + ". You are Underweight")
    } else if (Bmi >= 18.5 && Bmi < 24.9) {
         alert("Your Bmi is" + Bmi + ". You are Healthy Weight")
    } else if (Bmi >= 25 && Bmi <= 29.9) {
         alert("Your Bmi is" + Bmi + ". You are Overweight")
    } else if (Bmi >= 30) {
        alert("Your Bmi is" + Bmi + ". You are Obese")
    }

    if (height > 100) {
        alert("Please enter your height in meters!")
    }
}
window.alert = function(msg) {
    createModal(msg)
};

function createModal(message) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.tabIndex = -1;

    const modalDialog = document.createElement('div');
    modalDialog.className = 'modal-dialog';
    modal.appendChild(modalDialog);

    const content = document.createElement('div');
    content.className = 'modal-content';
    modalDialog.appendChild(content);

    // header
    const header = document.createElement('div');
    header.className = 'modal-header';
    content.appendChild(header);

    const title = document.createElement('h5');
    title.className = 'modal-title';
    title.innerText = 'Alert';
    header.appendChild(title);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'btn-close';
    closeBtn.setAttribute('data-bs-dismiss', 'modal');
    closeBtn.setAttribute('aria-label', 'Close');
    header.appendChild(closeBtn);

    // body
    const body = document.createElement('div');
    body.className = 'modal-body';
    content.appendChild(body);

    const p = document.createElement('p');
    p.innerText = message;
    body.appendChild(p);

    // footer
    const footer = document.createElement('div');
    footer.className = 'modal-footer';
    content.appendChild(footer);

    const footerBtn = document.createElement('button');
    footerBtn.type = 'button';
    footerBtn.className = 'btn btn-secondary';
    footerBtn.setAttribute('data-bs-dismiss', 'modal');
    footerBtn.innerText = 'Close';
    footer.appendChild(footerBtn);

    document.body.appendChild(modal);
    const bsModal = new bootstrap.Modal(modal);
    bsModal.show();

    return modal;
}



