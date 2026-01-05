async function getWeather(){
  const city = document.getElementById('city').value;
  const result = document.getElementById('result');

  if(!city){
    result.innerText = 'Please enter a city name';
    return;
  }

  result.innerText = 'Loading...';

  try{
    const res = await fetch(
      `https://wttr.in/${city}?format=j1`
    );
    const data = await res.json();

    const temp = data.current_condition[0].temp_C;
    const desc = data.current_condition[0].weatherDesc[0].value;

    result.innerText = `🌡️ ${temp}°C — ${desc}`;
  }catch(err){
    result.innerText = 'Failed to load weather';
  }
}
