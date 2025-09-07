
document.getElementById('calcElec').addEventListener('click', function(){
  const kwh = parseFloat(document.getElementById('kwh').value) || 0;
  const result = document.getElementById('result2');
  let total = 0;
  let remain = kwh;
  const tiers = [50,50,100,100,100,Infinity];
  const prices = [1678,1734,2014,2536,2834,2927]; // VND per kWh (example common rates)
  for(let i=0;i<tiers.length;i++){
    if(remain<=0) break;
    const used = Math.min(remain, tiers[i]);
    total += used * prices[i];
    remain -= used;
  }
  result.classList.remove('hidden');
  result.innerHTML = '<strong>Tổng tiền điện:</strong> ' + new Intl.NumberFormat('vi-VN').format(Math.round(total)) + '₫';
});
document.getElementById('reset2').addEventListener('click', function(){
  document.getElementById('kwh').value=0;document.getElementById('result2').classList.add('hidden');document.getElementById('result2').innerHTML='';
});
