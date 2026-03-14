

const apiKey = 'LFJ9MNYAMNPEC5QJ3BE6AGKEB';
const unitGroup = 'metric';
const contentType = 'json';
const include = 'days,current';

async function fetchWeatherData(location) {
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=${unitGroup}&key=${apiKey}&contentType=${contentType}&include=${include}`;

   
        const response = await fetch(url);
      
        const data = await response.json();
      
        if (!response.ok) {
          throw new Error(data?.message || "API request failed");
        }
      
        return data;
      
}

export default fetchWeatherData