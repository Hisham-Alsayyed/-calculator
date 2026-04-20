    const display = document.getElementById('display');

    function appendValue(value) {
        display.value += value;
    }

    function clearDisplay() {
        display.value = '';
    }

    function calculateResult() {
        try {
            display.value = eval(display.value);
        } catch (error) {
            display.value = 'خطأ';
        }
    }

    function calculateSquareRoot() {
        try {
            let currentValue = eval(display.value);
            
            
            display.value = Math.sqrt(currentValue);
        } catch (error) {
            display.value = 'خطأ';
        }
    }

   
    function calculateSquare() {
        try {
            
            let currentValue = eval(display.value);
            
            
            display.value = currentValue * currentValue;
        } catch (error) {
            display.value = 'خطأ';
        }
    }
