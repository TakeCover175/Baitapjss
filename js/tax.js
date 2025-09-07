
document.getElementById('calcTax').addEventListener('click', function(){
  const fullname = document.getElementById('fullname').value.trim();
  const income = parseFloat(document.getElementById('income').value) || 0; // VND
  const dependents = parseInt(document.getElementById('dependents').value,10) || 0;
  const result = document.getElementById('result3');
  if(!fullname){ alert('Vui lòng nhập họ tên'); return; }

  // Deduction: 4,000,000 + dependents*1,600,000 (VND)
  const deduction = 4000000 + dependents * 1600000;
  const taxable = income - deduction;
  let tax = 0;
  if(taxable <= 0){
    tax = 0;
  } else {
    const tMillion = taxable / 1000000; // convert to million to compare with table
    if(tMillion <= 60) tax = taxable * 0.05;
    else if(tMillion <= 120) tax = taxable * 0.10;
    else if(tMillion <= 210) tax = taxable * 0.15;
    else if(tMillion <= 384) tax = taxable * 0.20;
    else if(tMillion <= 624) tax = taxable * 0.25;
    else if(tMillion <= 960) tax = taxable * 0.30;
    else tax = taxable * 0.35;
  }
  result.classList.remove('hidden');
  result.innerHTML = '<strong>Thuế phải nộp:</strong> ' + new Intl.NumberFormat('vi-VN').format(Math.round(tax)) + '₫' +
    '<div><strong>Thu nhập chịu thuế:</strong> ' + new Intl.NumberFormat('vi-VN').format(Math.max(0, taxable)) + '₫</div>';
});
document.getElementById('reset3').addEventListener('click', function(){
  document.getElementById('fullname').value='';document.getElementById('income').value=120000000;document.getElementById('dependents').value=0;
  document.getElementById('result3').classList.add('hidden');document.getElementById('result3').innerHTML='';
});
