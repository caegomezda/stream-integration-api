const axios = require('axios');

const STREAM_BASE_URL = 'https://api.streamorders.com';

async function getStores() {
  const response = await axios.get(
    `${STREAM_BASE_URL}/stores`,
    {
      headers: {
        Authorization: `Bearer TU_API_KEY`
      }
    }
  );

  return response.data;
}

module.exports = {
  getStores
};
