export * from './value-object';

const apiKey = process.env.API_KEY || '';
const githubToken = process.env.GITHUB_TOKEN || '';

export function fetchData() {
  fetch(`https://api.example.com/data?api_key=${apiKey}`)
    .then((response) => response.json())
    .then((data) => console.log(data))
    .catch((error) => console.error('Error:', error));
}
