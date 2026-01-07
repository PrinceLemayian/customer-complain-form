
function setBorder(el, valid) {
  if (!el) return;
  el.style.border = valid ? '2px solid green' : '2px solid red';
}

function validateForm() {
  const fullNameEl = document.getElementById('full-name');
  const emailEl = document.getElementById('email');
  const orderNoEl = document.getElementById('order-no');
  const productCodeEl = document.getElementById('product-code');
  const quantityEl = document.getElementById('quantity');

  const complaintsFieldset = document.getElementById('complaints-group');
  const complaintOther = document.getElementById('other-complaint');
  const complaintDescEl = document.getElementById('complaint-description');

  const solutionsFieldset = document.getElementById('solutions-group');
  const solutionOther = document.getElementById('other-solution');
  const solutionDescEl = document.getElementById('solution-description');

  const fullNameValid = fullNameEl.value.trim() !== '';
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim());
  const orderNoValid = /^2024\d{6}$/.test(orderNoEl.value.trim());
  const productCodeValid = /^[A-Za-z]{2}\d{2}-[A-Za-z]\d{3}-[A-Za-z]{2}\d$/.test(productCodeEl.value.trim());

  const quantityVal = quantityEl.value;
  const quantityValid = quantityVal !== '' && Number.isInteger(Number(quantityVal)) && Number(quantityVal) > 0;

  const complaintsChecked = document.querySelectorAll('#complaints-group input[type="checkbox"]:checked').length > 0;
  const complaintDescValid = !complaintOther.checked || complaintDescEl.value.trim().length >= 20;

  const solutionSelected = document.querySelector('#solutions-group input[type="radio"]:checked') !== null;
  const solutionDescValid = !solutionOther.checked || solutionDescEl.value.trim().length >= 20;

  setBorder(fullNameEl, fullNameValid);
  setBorder(emailEl, emailValid);
  setBorder(orderNoEl, orderNoValid);
  setBorder(productCodeEl, productCodeValid);
  setBorder(quantityEl, quantityValid);

  setBorder(complaintsFieldset, complaintsChecked);
  if (complaintOther.checked) {
    setBorder(complaintDescEl, complaintDescValid);
  } else {
    // clear styling when not relevant
    complaintDescEl.style.border = '';
  }

  setBorder(solutionsFieldset, solutionSelected);
  if (solutionOther.checked) {
    setBorder(solutionDescEl, solutionDescValid);
  } else {
    solutionDescEl.style.border = '';
  }

  const result = {
    'full-name': fullNameValid,
    'email': emailValid,
    'order-no': orderNoValid,
    'product-code': productCodeValid,
    'quantity': quantityValid,
    'complaints-group': complaintsChecked,
    'complaint-description': complaintDescValid,
    'solutions-group': solutionSelected,
    'solution-description': solutionDescValid
  };

  return result;
}

function isValid(validationObj) {
  return Object.keys(validationObj).every(key => validationObj[key] === true);
}

// Expose functions for tests
window.validateForm = validateForm;
window.isValid = isValid;

// Add event listeners for change events
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('form');

  const inputs = ['full-name', 'email', 'order-no', 'product-code', 'quantity'];
  inputs.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', () => validateForm());
  });

  // Checkboxes in complaints group
  document.querySelectorAll('#complaints-group input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', () => validateForm());
  });

  // Complaint description textarea
  const complaintDescEl = document.getElementById('complaint-description');
  if (complaintDescEl) complaintDescEl.addEventListener('change', () => validateForm());

  // Radios in solutions group
  document.querySelectorAll('#solutions-group input[type="radio"]').forEach(r => {
    r.addEventListener('change', () => validateForm());
  });

  // Solution description textarea
  const solutionDescEl = document.getElementById('solution-description');
  if (solutionDescEl) solutionDescEl.addEventListener('change', () => validateForm());

  // Form submit
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const validation = validateForm();
      const ok = isValid(validation);
      const messageBox = document.getElementById('message-box');
      if (ok) {
        if (messageBox) {
          messageBox.textContent = 'Form successfully submitted.';
          messageBox.style.color = 'green';
        }
      } else {
        if (messageBox) {
          messageBox.textContent = 'Please fix the highlighted fields.';
          messageBox.style.color = 'red';
        }
        // Ensure all invalid fields are highlighted (validateForm already did this)
      }
    });
  }
});