async function getWeather() {
  const city = document.getElementById("city").value;

  const url = `https://api.weatherapi.com/v1/current.json?key=25e6a70e36eb4948bd695444260305&q=${city}`;

  const response = await fetch(url);
  const data = await response.json();

  const temp = data.current.temp_c;

  document.getElementById("result").innerText =
    `Temperature in ${city}: ${temp}°C`;
}