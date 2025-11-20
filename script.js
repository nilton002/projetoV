const fNome=document.getElementById('f_nome')
const fNota=document.getElementById('f_nota')
const fMsg=document.getElementById('f_Msg')

document.querySelector('#btn_validar').addEventListener('click',(evt)=>{

evt.preventDefault();
  let msg='';
  const nome=fNome.value;
  const nota=parseFloat(fNota.value);


  if(!fNota.checkValidity()){
    msg=fNota.validationMessage;
  }else{
    if(nota > 5){
      msg=`aprovado Nome: ${nome}, Nota: ${nota}`
    }else{
      msg=`reprovado Nome: ${nome}, Nota:${nota}`
    }
  }
  fMsg.innerText=msg;
})



























