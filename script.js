let runningTotal = 0;
let buffer = "0";
let previousOpertator;

const screen = document.querySelector('.screen');

function buttonClick(value){
    if(isNaN(value)){
        handleSymbol(value);
    }else{
        handleNumber(value);
    }
    screen.innerText = buffer;
}

function handleSymbol(symbol){
    switch(symbol){
        case 'C':
            buffer = '0';
            runningTotal = 0;
            break;
        case '=':
            if(previousOpertator === null){
                return
            }
            flushOperation(parseInt(buffer));
            previousOpertator = null;
            buffer = runningTotal;
            runningTotal = 0;
            break;
        case '←':
            if(buffer.length ===1){
                buffer = '0';
            }else{
                buffer = buffer.substring(0, buffer.length - 1);
            }
            break;
        case '+':
        case '−':
        case '×':
        case '÷':
            handleMath(symbol);
            break;
    }   
}

function handleMath(symbol){
    if(buffer === '0'){
        return;
    }

    const intBuffer = parseInt(buffer);

    if(runningTotal === 0){
        runningTotal = intBuffer;
    }else{
        flushOperation(intBuffer);
    }
    previousOpertator = symbol;
    buffer = '0';
}

function flushOperation(intBuffer){
    if(previousOpertator === '+'){
        runningTotal += intBuffer;
    }else if(previousOpertator === '−'){
        runningTotal -= intBuffer;
    }else if(previousOpertator === '×'){
        runningTotal *= intBuffer;
    }else if(previousOpertator === '÷'){
        runningTotal /= intBuffer;
    }
}

function handleNumber(numberString){
    if(buffer === '0'){
        buffer = numberString;
    }else{
        buffer += numberString;
    }
}

function init(){
    document.querySelector('.clac-buttons').addEventListener('click', function(event){
        buttonClick(event.target.innerText);
    })
}

init();