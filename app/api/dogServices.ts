const axios = require('axios');

export const API_BASE_URL = 'https://dog.ceo/api/';

export const getRandomDog = async() => {
  try {
    const response = await axios.get(API_BASE_URL + 'breeds/image/random');
    return response;
  } catch (error) {
    console.error(error);
  }
}

export const getMultipleRandomDog = async(count: number) => {
  try {
    const response = await axios.get(API_BASE_URL + 'breeds/image/random/' + count);
    return response;
  } catch (error) {
    console.error(error);
  }
}