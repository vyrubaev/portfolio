const { useState, useMemo } = React;
const goodMapping = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.78,
    JPY: 156.7
};
const valuts = Object.keys(goodMapping);
console.log(valuts)

export function CurrencyConverter() {
  const [inValut, setInValut] = useState(valuts[0]);
  const [outValut, setOutValut] = useState(valuts[1]);
  const [amount, setAmount]= useState(0);

  const resultCache = useMemo( () => {
    const inRate = goodMapping[inValut];
    return amount/inRate
  }, [amount, inValut])
  
  const outRate = goodMapping[outValut];
  const result= (resultCache*outRate).toFixed(2)

  return (<div id="container"> 
      <h1>Converter</h1>
      <input 
        type="number"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
      />
      <select 
        id ={inValut}
        value={inValut}
        onChange={(e) => setInValut(e.target.value)}>
        {valuts.map( valut => (
        <option key={valut} value={valut}>{valut}</option>
        ))}
      </select>
      <p><span>To:</span></p>
      <select
       id ={outValut} 
       value={outValut}
       onChange={(e)=> {setOutValut(e.target.value)
       }}>
      {valuts.map( valut => (
        <option key={valut} value={valut}>{valut}</option>
      ))}
      </select>
      <p>Result:</p>
      <p id="result">{result} {outValut}</p>
  </div>)  
}
