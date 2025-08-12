let inps = document.getElementById('inp');
let selc1 = document.getElementById('sel1');
let selc2 = document.getElementById('sel2');
let btn = document.getElementById('conv');
let rest = document.getElementById('res');
let ans=document.querySelector('.result');

btn.addEventListener('click', () => {
    let val1 = inps.value;       // amount
    let val2 = selc1.value;      // from currency
    let val3 = selc2.value;      // to currency
    console.log(val1, val2, val3);
    key(val1, val2, val3);
});

async function key(val1, val2, val3) {
    let apikey = "0b91c2127dfe797da6e9bfed";
    let url = await fetch(`https://v6.exchangerate-api.com/v6/${apikey}/latest/${val2}`);
    let data = await url.json();
    console.log(data);

    if (data.result === "success") {
        let rate = data.conversion_rates[val3]; // to currency ka rate
        let convertedAmount = (val1 * rate).toFixed(2);
        ans.innerText = `${val1} ${val2} = ${convertedAmount} ${val3}`;
    } else {
        rest.innerText = "Error: " + data['error-type'];
    }
}
rest.addEventListener('click',()=>{
    inps.value='';
    selc1.value='';
    ans.innerHTML='00';
    selc2.value='';
})