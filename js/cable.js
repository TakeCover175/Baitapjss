
// Cable bill calculation per PDF
const custType = document.getElementById('customerType');
const connLabel = document.getElementById('connectionsLabel');
function updateConn(){ connLabel.style.display = custType.value === 'business' ? 'block' : 'none'; }
custType.addEventListener('change', updateConn);
updateConn();

document.getElementById('calcCable').addEventListener('click', function(){
  const id = document.getElementById('customerId').value.trim();
  const type = document.getElementById('customerType').value;
  const conn = parseInt(document.getElementById('connections').value,10) || 0;
  const ch = parseInt(document.getElementById('premiumChannels').value,10) || 0;
  const result = document.getElementById('result4');
  if(!id){ alert('Nhập mã khách hàng'); return; }
  let total = 0;
  if(type === 'residential'){
    total = 4.5 + 20.5 + 7.5 * ch;
  } else {
    const processing = 15;
    let basic = 75;
    if(conn > 10) basic = 75 + (conn - 10) * 5;
    total = processing + basic + 50 * ch;
  }
  result.classList.remove('hidden');
  result.innerHTML = '<strong>Tổng tiền:</strong> $' + total.toFixed(2);
});
document.getElementById('reset4').addEventListener('click', function(){
  document.getElementById('customerId').value='KH001';document.getElementById('customerType').value='residential';
  document.getElementById('connections').value=0;document.getElementById('premiumChannels').value=0;updateConn();
  document.getElementById('result4').classList.add('hidden');document.getElementById('result4').innerHTML='';
});
