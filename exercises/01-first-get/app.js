async function solve(baseUrl) {
  const response = await fetch(`${baseUrl}/overview`);
  const data = await response.json();

  console.log(data);

  return data.message;
}

module.exports = solve;