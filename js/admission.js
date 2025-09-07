
document.getElementById('checkPass').addEventListener('click', function(){
  const m1 = parseFloat(document.getElementById('m1').value) || 0;
  const m2 = parseFloat(document.getElementById('m2').value) || 0;
  const m3 = parseFloat(document.getElementById('m3').value) || 0;
  const area = parseFloat(document.getElementById('area').value) || 0;
  const target = parseFloat(document.getElementById('target').value) || 0;
  const cutoff = parseFloat(document.getElementById('cutoff').value) || 0;
  const result = document.getElementById('result1');

  if(m1 === 0 || m2 === 0 || m3 === 0){
    result.classList.remove('hidden');
    result.innerHTML = '<strong>KẾT QUẢ: RỚT (có điểm 0)</strong>';
    return;
  }
  const total = m1 + m2 + m3 + area + target;
  if(total >= cutoff){
    result.classList.remove('hidden');
    result.innerHTML = '<strong>KẾT QUẢ: ĐẬU</strong><div>Tổng điểm: '+ total.toFixed(2) +'</div>';
  } else {
    result.classList.remove('hidden');
    result.innerHTML = '<strong>KẾT QUẢ: RỚT</strong><div>Tổng điểm: '+ total.toFixed(2) +'</div>';
  }
});
document.getElementById('reset1').addEventListener('click', function(){
  document.getElementById('m1').value=0;document.getElementById('m2').value=0;document.getElementById('m3').value=0;
  document.getElementById('area').value='0';document.getElementById('target').value='0';document.getElementById('cutoff').value=20;
  document.getElementById('result1').classList.add('hidden');document.getElementById('result1').innerHTML='';
});
