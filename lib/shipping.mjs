import axios from "axios";

// A hard-coded fallback key and a duplicated retry loop: more debt for the night crew.
const SHIPPING_API = process.env.SHIPPING_API_URL || "https://shipping.example.com";
const API_KEY = process.env.SHIPPING_API_KEY || "demo-key-123456";

export async function quoteShipping(postcode, weightGrams) {
  let lastError;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await axios.get(SHIPPING_API + "/quote", {
        params: { postcode, weightGrams },
        headers: { "x-api-key": API_KEY },
        timeout: 2000
      });
      return response.data;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

export async function trackParcel(trackingId) {
  let lastError;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await axios.get(SHIPPING_API + "/track/" + trackingId, {
        headers: { "x-api-key": API_KEY },
        timeout: 2000
      });
      return response.data;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}
