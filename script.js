const textarea = document.getElementById('textoInput');
const contadorCaracteres = document.getElementById('contadorCaracteres');
const contadorPalavras = document.getElementById('contadorPalavras');

textarea.addEventListener('input', function() {
    const textoDigitado = textarea.value; 
    const numCaracteres = textoDigitado.length; 
    
    contadorCaracteres.textContent = numCaracteres;

    const textoLimpo = textoDigitado.trim();
    
    if (textoLimpo === '') {
        contadorPalavras.textContent = 0;
        return; 
    }
    
    const arrayPalavras = textoLimpo.split(/\s+/);
    const numPalavras = arrayPalavras.length;
    
    contadorPalavras.textContent = numPalavras;
});