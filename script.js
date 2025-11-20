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










































/*const fNome = document.getElementById('f_nome');
const fNota = document.getElementById('f_nota');
const fMsg  = document.getElementById('f_Msg');  // Certifique-se que esse ID existe no HTML

document.querySelector('#btn_validar').addEventListener('click', (evt) => {
  evt.preventDefault();

  let msg = "";
  const nome = fNome.value;
  const nota = parseFloat(fNota.value); // converte para número

  // Verifica primeiro se a validação HTML está ok
  if (!fNota.checkValidity()) {
    msg = fNota.validationMessage;  // mensagem nativa de erro
  } else {
    // Aqui, a nota passou pela validação HTML (ex: required, min, max)
    // Agora checamos se a nota é maior que 5 para aprovar
    if (nota > 5) {
      msg = `Aprovado! Nome: ${nome}, Nota: ${nota}`;
    } else {
      msg = `Reprovado. Nome: ${nome}, Nota: ${nota}`;
    }
  }

  fMsg.innerText = msg;
});*/

